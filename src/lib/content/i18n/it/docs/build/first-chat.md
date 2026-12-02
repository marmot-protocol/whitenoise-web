# Costruisci una chat a due

In questo tutorial costruisci un piccolo programma Rust in cui due persone, Alice e Bob, creano account, condividono un gruppo cifrato e si scambiano un messaggio. Tutto viene eseguito sul tuo computer con un relay temporaneo, quindi nessun account né messaggio raggiunge un relay pubblico.

## Prerequisiti

- git e Rust 1.97.1, la versione che MDK imposta nel suo file toolchain
- Un compilatore C, make e Perl. SQLCipher e OpenSSL vengono compilati a partire dal codice sorgente.
- Circa 10 GB di spazio libero su disco per la build di debug

## Cosa fa il programma

1. Avvia un relay Nostr all’interno del programma su una porta locale casuale.
2. Dà ad Alice e Bob una directory di dati ciascuno, come se fossero su due dispositivi.
3. Crea un account per ciascuna persona e pubblica il materiale crittografico necessario per invitare ciascuna persona.
4. Alice crea un gruppo con Bob. Bob riceve l’invito e lo accetta.
5. Alice invia «Hello, Bob!» e Bob riceve e decifra il messaggio.
6. Entrambi chiudono le proprie app. La directory di dati di Bob viene riaperta per mostrare che il gruppo e il messaggio sono stati salvati.

## Passaggi

1. Crea un progetto:

```sh
cargo new two-party-example
cd two-party-example
```

2. Fissa la versione di Rust salvando questo contenuto come `rust-toolchain.toml`:

```toml
[toolchain]
channel = "1.97.1"
```

3. Sostituisci `Cargo.toml` con quanto segue. Vincola ogni crate di MDK allo stesso commit. La sezione `[patch]` è copiata dal `Cargo.toml` di MDK a quel commit; Cargo applica le patch solo dal progetto di primo livello, quindi il tuo deve ripeterla.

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

4. Sostituisci `src/main.rs` con:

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

5. Eseguilo:

```sh
cargo run
```

La prima compilazione di MDK e delle sue dipendenze può richiedere diversi minuti. Le esecuzioni successive riutilizzano quella build; sulla nostra macchina il programma ha poi terminato in circa 25 secondi.

## Risultato atteso

L’output è simile a questo. La porta e i due id degli account cambiano a ogni esecuzione.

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

Abbiamo eseguito questo programma al commit MDK `4d525102389ea8fc053b4be1e3904fe23eb9b931` con Rust 1.97.1 su Linux e abbiamo ottenuto questo output in tre esecuzioni consecutive. Non è stato testato su macOS né su Windows.

## Cosa questo non mostra

- **Archiviazione delle chiavi.** `AccountHome::open` conserva ogni chiave privata in un file nella directory dei dati, cosa che va bene per un test. Ogni `secret.json` in `chat-data` contiene una chiave privata in chiaro, quindi aggiungi `chat-data/` a `.gitignore` e non condividere mai quella directory. Un’app dovrebbe usare `AccountHome::open_with_keychain` o un proprio archivio dei segreti.
- **Relay pubblici.** Il relay viene eseguito all’interno del programma e perde i dati quando si ferma. Un’app reale sceglie relay che entrambe le persone possono raggiungere. Il programma consente un relay `127.0.0.1` solo perché imposta `with_allow_loopback_relay_endpoints(true)`; in un’app lascialo disattivato.
- **Riconnessione.** Dopo il riavvio, Bob legge i dati salvati senza avviare un runtime. Per continuare a ricevere messaggi, un’app chiama di nuovo `start()`.
- **Altre funzioni.** Non sono coperti l’aggiunta o la rimozione di membri, l’invio di contenuti multimediali e la consegna a un dispositivo che era offline quando il messaggio è stato inviato.

## Se fallisce

1. Se una build di debug si ferma con uno stack overflow, controlla che `main` crei ancora il runtime con stack dei thread da 8 MiB.
2. Righe `WARN MEMORY sqlcipher_mlock` ripetute significano che nel `Cargo.toml` manca la patch di `libsqlite3-sys`.
3. Un timeout in attesa di un evento significa che Bob non ha ricevuto l’invito o il messaggio entro 30 secondi. Controlla che nulla blocchi le connessioni a 127.0.0.1.
4. Un errore di compilazione nel codice di MDK può significare che Cargo ha scelto una versione delle dipendenze più recente di quella che abbiamo testato. Un nuovo progetto non riutilizza il `Cargo.lock` di MDK, quindi Cargo sceglie le versioni alla prima compilazione. Controlla che i valori `rev` corrispondano ancora al commit indicato sopra e includi il tuo `Cargo.lock` se segnali l’errore.

Se continua a fallire, apri una issue nel repository MDK con il commit, la tua versione di Rust, il tuo sistema operativo e l’output completo. La pagina Contribuire elenca cosa rimuovere prima di pubblicare.

## Passi successivi

- Leggi il README di `marmot-app` allo stesso commit per il resto dell’API del runtime.
- Leggi Stato ed errori prima di salvare conversazioni reali.
- Usa MarmotKit (Swift e Kotlin) o l’interfaccia C se la tua interfaccia non è scritta in Rust.
