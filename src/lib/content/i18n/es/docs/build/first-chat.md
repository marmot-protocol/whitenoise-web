# Crea un chat de dos personas

En este tutorial creas un pequeño programa en Rust en el que dos personas, Alice y Bob, crean cuentas, comparten un grupo cifrado e intercambian un mensaje. Todo se ejecuta en tu computadora contra un relé temporal, así que ninguna cuenta ni mensaje llega a un relé público.

## Requisitos previos

- git y Rust 1.97.1, la versión que MDK fija en su archivo de toolchain
- Un compilador de C, make y Perl. La compilación genera SQLCipher y OpenSSL desde el código fuente.
- Unos 10 GB de espacio libre en disco para la compilación de depuración

## Qué hace el programa

1. Inicia un relé de Nostr dentro del propio programa, en un puerto local aleatorio.
2. Da a Alice y a Bob su propio directorio de datos, como si estuvieran en dos dispositivos.
3. Crea una cuenta para cada persona y publica el material de claves que otros necesitan para invitarlas.
4. Alice crea un grupo en el que está Bob. Bob recibe la invitación y la acepta.
5. Alice envía «Hello, Bob!», y Bob recibe y descifra el mensaje.
6. Ambos cierran sus apps. Se vuelve a abrir el directorio de datos de Bob para mostrar que el grupo y el mensaje se guardaron.

## Pasos

1. Crea un proyecto:

```sh
cargo new two-party-example
cd two-party-example
```

2. Fija la versión de Rust guardando esto como `rust-toolchain.toml`:

```toml
[toolchain]
channel = "1.97.1"
```

3. Sustituye `Cargo.toml` por lo siguiente. Fija todos los crates de MDK a un solo commit. La sección `[patch]` está copiada del `Cargo.toml` del propio MDK en ese commit; Cargo solo aplica los parches del proyecto de nivel superior, así que el tuyo tiene que repetirla.

```toml
[package]
name = "two-party-example"
version = "0.1.0"
edition = "2024"
publish = false

[dependencies]
marmot-app = { git = "https://github.com/marmot-protocol/mdk", rev = "4d525102389ea8fc053b4be1e3904fe23eb9b931" }
marmot-account = { git = "https://github.com/marmot-protocol/mdk", rev = "4d525102389ea8fc053b4be1e3904fe23eb9b931" }
cgka-traits = { git = "https://github.com/marmot-protocol/mdk", rev = "4d525102389ea8fc053b4be1e3904fe23eb9b931" }
nostr-relay-builder = "0.44"
tokio = { version = "1", features = ["rt-multi-thread", "macros", "time"] }

# Copied from MDK's own Cargo.toml at the same commit. Cargo only applies
# [patch] from the top-level project, so a project that depends on MDK has
# to repeat it. Without the libsqlite3-sys patch, SQLCipher prints a
# "WARN MEMORY sqlcipher_mlock" line for every failed mlock() call.
[patch.crates-io]
hax-lib-macros = { git = "https://github.com/cryspen/hax.git", rev = "8f9cb576e58f6cc7e9ed249a7d4439b0f7ed0da7" }
libsqlite3-sys = { git = "https://github.com/rusqlite/rusqlite.git", rev = "5ae7fdf83085c595fd54f977b3a56ccacabaf16b" }
```

4. Sustituye `src/main.rs` por:

```rust
//! Two people, one encrypted group, one message, using MDK's app-level API.
//!
//! Alice and Bob each get their own data directory (as if they were on two
//! different phones). Both talk to one Nostr relay that runs inside this
//! process, so nothing touches the public network.

use std::error::Error;
use std::path::Path;
use std::time::Duration;

use cgka_traits::TransportEndpoint;
use marmot_account::AccountHome;
use marmot_app::{
    AccountSetupRequest, MarmotApp, MarmotAppConfig, MarmotAppEvent, MarmotAppRuntime,
};
use nostr_relay_builder::MockRelay;
use tokio::sync::broadcast;
use tokio::time::timeout;

type Result<T> = std::result::Result<T, Box<dyn Error>>;

/// Open (or create) one person's local Marmot installation in `root`.
fn open_app(root: &Path, relay_url: &str) -> Result<MarmotApp> {
    let config = MarmotAppConfig::default()
        // Our relay is on 127.0.0.1. Real apps leave loopback refused.
        .with_allow_loopback_relay_endpoints(true);
    let app = MarmotApp::try_with_relays_and_account_home_and_config(
        root,
        vec![relay_url.to_owned()],
        // Development key store: the secret key is a file under `root`.
        AccountHome::open(root),
        config,
    )?;
    Ok(app)
}

/// Create a new Nostr identity, publish its relay lists, profile and
/// KeyPackage to our relay, and return its account id (hex public key).
async fn create_account(runtime: &MarmotAppRuntime, relay_url: &str) -> Result<String> {
    let relay = TransportEndpoint(relay_url.to_owned());
    let setup = runtime
        .create_identity(AccountSetupRequest {
            default_relays: vec![relay.clone()],
            bootstrap_relays: vec![relay],
            publish_initial_key_package: true,
            ..AccountSetupRequest::default()
        })
        .await?;
    Ok(setup.account.account_id_hex)
}

/// Wait up to 30 seconds for the first event that `pick` accepts.
async fn wait_for<T>(
    events: &mut broadcast::Receiver<MarmotAppEvent>,
    mut pick: impl FnMut(MarmotAppEvent) -> Option<T>,
) -> Result<T> {
    let found = timeout(Duration::from_secs(30), async {
        loop {
            match events.recv().await {
                Ok(event) => {
                    if let Some(found) = pick(event) {
                        return Ok(found);
                    }
                }
                Err(broadcast::error::RecvError::Lagged(_)) => continue,
                Err(err) => return Err(err),
            }
        }
    })
    .await??;
    Ok(found)
}

fn main() -> Result<()> {
    // MDK's async call chains are deep; unoptimized (debug) builds overflow
    // Tokio's default 2 MiB worker stacks. Give every thread 8 MiB.
    tokio::runtime::Builder::new_multi_thread()
        .worker_threads(2)
        .thread_stack_size(8 * 1024 * 1024)
        .enable_all()
        .build()?
        .block_on(run())
}

async fn run() -> Result<()> {
    // Start a throwaway relay on a random local port.
    let relay = MockRelay::run().await?;
    let relay_url = relay.url().await.to_string();
    println!("relay running at {relay_url}");

    // Fresh data directories for every run.
    let data = Path::new("chat-data");
    if data.exists() {
        std::fs::remove_dir_all(data)?;
    }
    let (alice_dir, bob_dir) = (data.join("alice"), data.join("bob"));
    std::fs::create_dir_all(&alice_dir)?;
    std::fs::create_dir_all(&bob_dir)?;

    // 1. Each person opens their own app and creates an account.
    let alice = open_app(&alice_dir, &relay_url)?.runtime();
    let bob = open_app(&bob_dir, &relay_url)?.runtime();
    let alice_id = create_account(&alice, &relay_url).await?;
    let bob_id = create_account(&bob, &relay_url).await?;
    println!("alice = {alice_id}");
    println!("bob   = {bob_id}");

    // 2. Both start their runtimes, which connect to the relay and listen.
    let mut bob_events = bob.subscribe();
    alice.start().await?;
    bob.start().await?;

    // 3. Alice creates a group with Bob in it. MDK fetches Bob's KeyPackage
    //    from the relay and sends him an encrypted Welcome.
    let group_id = alice
        .create_group(&alice_id, "Tutorial chat", &[bob_id.clone()], None)
        .await?;
    println!("alice created group, inviting bob");

    // 4. Bob's runtime receives the Welcome and shows a pending invite.
    wait_for(&mut bob_events, |event| match event {
        MarmotAppEvent::GroupJoined { group_id: id, .. } if id == group_id => Some(()),
        _ => None,
    })
    .await?;
    let group = bob.accept_group_invite(&bob_id, &group_id).await?;
    println!("bob accepted invite to \"{}\"", group.profile.name);

    // 5. Alice sends a message; Bob receives and decrypts it.
    alice
        .send_message(&alice_id, &group_id, b"Hello, Bob!".to_vec())
        .await?;
    let received = wait_for(&mut bob_events, |event| match event {
        MarmotAppEvent::MessageReceived(m) if m.message.group_id == group_id => Some(m.message),
        _ => None,
    })
    .await?;
    let from = if received.sender == alice_id { "alice" } else { "?" };
    println!("bob received from {from}: {}", received.plaintext);

    // 6. Shut down cleanly: this closes every database and releases locks.
    alice.shutdown_and_close().await?;
    bob.shutdown_and_close().await?;
    drop((alice, bob));

    // 7. "Restart" Bob: open his data directory again and read what was
    //    stored, without starting a runtime or touching the network.
    let bob_again = open_app(&bob_dir, &relay_url)?;
    for group in bob_again.groups(&bob_id)? {
        println!("after restart, bob is in group \"{}\"", group.profile.name);
    }
    for message in bob_again.messages(&bob_id)? {
        if message.kind == 9 {
            println!("after restart, bob has message: {}", message.plaintext);
        }
    }
    Ok(())
}
```

5. Ejecútalo:

```sh
cargo run
```

La primera compilación genera MDK y sus dependencias y puede tardar varios minutos. Las ejecuciones siguientes reutilizan esa compilación; en nuestra máquina, el programa terminó entonces en unos 25 segundos.

## Resultado esperado

La salida tiene este aspecto. El puerto y los dos identificadores de cuenta son distintos en cada ejecución.

```text
relay running at ws://127.0.0.1:34067
alice = bf95e7c8a9f099ef9f7314f8b27acac9c00cfbcdc77b65b27d308115854c04e5
bob   = a33c25186f7cc88921fd032be5ec92e7cad231594fd3fab80cf5f42833e84f4b
alice created group, inviting bob
bob accepted invite to "Tutorial chat"
bob received from alice: Hello, Bob!
after restart, bob is in group "Tutorial chat"
after restart, bob has message: Hello, Bob!
```

Ejecutamos este programa con el commit `4d525102389ea8fc053b4be1e3904fe23eb9b931` de MDK y Rust 1.97.1 en Linux, y obtuvimos esta salida en tres ejecuciones consecutivas. No se ha probado en macOS ni en Windows.

## Qué no muestra esto

- **Almacenamiento de claves.** `AccountHome::open` guarda cada clave privada en un archivo dentro del directorio de datos, lo cual está bien para una prueba. Cada `secret.json` dentro de `chat-data` contiene una clave privada en texto plano, así que añade `chat-data/` a `.gitignore` y no compartas nunca ese directorio. Una app debe usar `AccountHome::open_with_keychain` o su propio almacén de secretos.
- **Relés públicos.** El relé se ejecuta dentro del programa y lo olvida todo cuando se detiene. Una app real elige relés a los que ambas personas puedan llegar. El programa permite un relé en `127.0.0.1` solo porque establece `with_allow_loopback_relay_endpoints(true)`; déjalo desactivado en una app.
- **Reconexión.** Después del reinicio, Bob lee los datos guardados sin iniciar un runtime. Para seguir recibiendo mensajes, una app vuelve a llamar a `start()`.
- **Otras funciones.** Este programa no cubre añadir o quitar miembros, enviar archivos multimedia ni entregar mensajes a un dispositivo que estaba sin conexión cuando se enviaron.

## Si falla

1. Si una compilación de depuración se detiene con un desbordamiento de pila, comprueba que `main` sigue creando el runtime con pilas de hilo de 8 MiB.
2. Si aparecen repetidas líneas `WARN MEMORY sqlcipher_mlock`, falta el parche de `libsqlite3-sys` en `Cargo.toml`.
3. Un tiempo de espera agotado mientras se espera un evento significa que Bob no recibió la invitación o el mensaje en 30 segundos. Comprueba que nada bloquee las conexiones a 127.0.0.1.
4. Un error de compilación en el código de MDK puede significar que Cargo eligió una versión de dependencia más reciente que la que probamos. Un proyecto nuevo no reutiliza el `Cargo.lock` de MDK, así que Cargo elige las versiones en la primera compilación. Comprueba que los valores de `rev` siguen coincidiendo con el commit indicado arriba e incluye tu `Cargo.lock` si informas del error.

Si sigue fallando, abre una incidencia en el repositorio de MDK con el commit, tu versión de Rust, tu sistema operativo y la salida completa. La página Contribuir enumera lo que debes eliminar antes de publicar.

## Próximos pasos

- Lee el README de `marmot-app` en el mismo commit para conocer el resto de la API del runtime.
- Lee Estado y errores antes de guardar conversaciones reales.
- Usa MarmotKit (Swift y Kotlin) o la interfaz en C si tu interfaz no está escrita en Rust.
