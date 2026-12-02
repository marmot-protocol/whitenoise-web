# Crie um chat entre duas pessoas

Neste tutorial você cria um pequeno programa em Rust no qual duas pessoas, Alice e Bob, criam contas, compartilham um grupo criptografado e trocam uma mensagem. Tudo roda no seu computador, com um relay temporário, então nenhuma conta nem mensagem chega a um relay público.

## Pré-requisitos

- git e Rust 1.97.1, a versão que o MDK define no arquivo de toolchain dele
- Um compilador C, make e Perl. A compilação gera o SQLCipher e o OpenSSL a partir do código-fonte.
- Cerca de 10 GB de espaço livre em disco para a compilação de depuração

## O que o programa faz

1. Inicia um relay Nostr dentro do programa, em uma porta local aleatória.
2. Dá a Alice e a Bob um diretório de dados próprio para cada um, como se estivessem em dois dispositivos.
3. Cria uma conta para cada pessoa e publica o material criptográfico necessário para convidar cada pessoa.
4. Alice cria um grupo com Bob. Bob recebe o convite e o aceita.
5. Alice envia "Hello, Bob!", e Bob recebe e descriptografa a mensagem.
6. Os dois fecham os apps. O diretório de dados de Bob é aberto de novo para mostrar que o grupo e a mensagem foram armazenados.

## Passos

1. Crie um projeto:

```sh
cargo new two-party-example
cd two-party-example
```

2. Fixe a versão do Rust salvando isto como `rust-toolchain.toml`:

```toml
[toolchain]
channel = "1.97.1"
```

3. Substitua o `Cargo.toml` pelo conteúdo a seguir. Ele fixa todos os crates do MDK em um único commit. A seção `[patch]` é copiada do próprio `Cargo.toml` do MDK nesse commit; o Cargo só aplica patches do projeto de nível superior, então o seu precisa repeti-la.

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

4. Substitua o `src/main.rs` por:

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

5. Execute-o:

```sh
cargo run
```

A primeira compilação gera o MDK e as dependências dele e pode levar vários minutos. As execuções seguintes reaproveitam essa compilação; na nossa máquina, o programa então terminou em cerca de 25 segundos.

## Resultado esperado

A saída é parecida com esta. A porta e os dois identificadores de conta são diferentes a cada execução.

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

Executamos este programa no commit `4d525102389ea8fc053b4be1e3904fe23eb9b931` do MDK, com Rust 1.97.1 no Linux, e obtivemos esta saída em três execuções seguidas. Ele não foi testado no macOS nem no Windows.

## O que isto não mostra

- **Armazenamento de chaves.** O `AccountHome::open` guarda cada chave privada em um arquivo no diretório de dados, o que não tem problema para um teste. Cada `secret.json` em `chat-data` contém uma chave privada em texto simples, então adicione `chat-data/` ao `.gitignore` e nunca compartilhe esse diretório. Um app deve usar `AccountHome::open_with_keychain` ou o próprio armazenamento de segredos.
- **Relays públicos.** O relay roda dentro do programa e perde todos os dados quando é encerrado. Um app de verdade escolhe relays que as duas pessoas consigam alcançar. O programa só permite um relay em `127.0.0.1` porque define `with_allow_loopback_relay_endpoints(true)`; deixe isso desativado em um app.
- **Reconexão.** Depois da reinicialização, Bob lê os dados armazenados sem iniciar um runtime. Para continuar recebendo mensagens, um app chama `start()` de novo.
- **Outros recursos.** Adicionar ou remover membros, enviar mídia e entregar a um dispositivo que estava offline quando a mensagem foi enviada não são abordados.

## Se falhar

1. Se uma compilação de depuração parar com um estouro de pilha, confira se o `main` ainda cria o runtime com pilhas de thread de 8 MiB.
2. Linhas `WARN MEMORY sqlcipher_mlock` repetidas indicam que o patch do `libsqlite3-sys` está faltando no `Cargo.toml`.
3. Um timeout ao esperar por um evento significa que Bob não recebeu o convite ou a mensagem em 30 segundos. Confira se nada bloqueia conexões com 127.0.0.1.
4. Um erro de compilação no código do MDK pode significar que o Cargo escolheu uma versão de dependência mais nova do que a que testamos. Um projeto novo não reaproveita o `Cargo.lock` do MDK, então o Cargo escolhe as versões na primeira compilação. Confira se os valores de `rev` ainda correspondem ao commit indicado acima e inclua o seu `Cargo.lock` se você relatar o erro.

Se ainda falhar, abra uma issue no repositório do MDK com o commit, a sua versão do Rust, o seu sistema operacional e a saída completa. A página Contribua lista o que remover antes de publicar.

## Próximos passos

- Leia o README do `marmot-app` no mesmo commit para ver o restante da API do runtime.
- Leia Estado e erros antes de armazenar conversas reais.
- Use o MarmotKit (Swift e Kotlin) ou a interface em C se a sua interface não for escrita em Rust.
