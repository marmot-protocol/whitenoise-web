# Создайте чат для двоих

В этом руководстве вы напишете небольшую программу на Rust, в которой два человека, Алиса и Боб, создают учётные записи, общаются в одной зашифрованной группе и обмениваются сообщением. Всё выполняется на вашем компьютере с временным реле, поэтому ни одна учётная запись и ни одно сообщение не попадают на публичное реле.

## Что понадобится

- git и Rust 1.97.1, версия, указанная MDK в его файле toolchain
- Компилятор C, make и Perl. При сборке SQLCipher и OpenSSL компилируются из исходного кода.
- Около 10 ГБ свободного места на диске для отладочной сборки

## Что делает программа

1. Запускает реле Nostr внутри программы на случайном локальном порту.
2. Выдаёт Алисе и Бобу собственные каталоги данных, как будто они на двух устройствах.
3. Создаёт учётную запись для каждого и публикует ключевые данные, которые нужны другим, чтобы их пригласить.
4. Алиса создаёт группу и приглашает Боба. Боб получает приглашение и принимает его.
5. Алиса отправляет «Hello, Bob!», а Боб получает и расшифровывает сообщение.
6. Оба закрывают свои приложения. Каталог данных Боба открывается снова, чтобы показать, что группа и сообщение сохранились.

## Шаги

1. Создайте проект:

```sh
cargo new two-party-example
cd two-party-example
```

2. Зафиксируйте версию Rust, сохранив этот файл как `rust-toolchain.toml`:

```toml
[toolchain]
channel = "1.97.1"
```

3. Замените `Cargo.toml` следующим содержимым. Он привязывает каждый крейт MDK к одному коммиту. Раздел `[patch]` скопирован из собственного `Cargo.toml` MDK на этом коммите; Cargo применяет патчи только из проекта верхнего уровня, поэтому в вашем проекте его нужно повторить.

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

4. Замените `src/main.rs` на:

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

5. Запустите программу:

```sh
cargo run
```

При первой сборке компилируются MDK и его зависимости, и это может занять несколько минут. Последующие запуски используют эту сборку; на нашем компьютере программа после этого завершалась примерно за 25 секунд.

## Ожидаемый результат

Вывод выглядит так. Порт и оба идентификатора учётных записей при каждом запуске разные.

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

Мы запускали эту программу на коммите MDK `4d525102389ea8fc053b4be1e3904fe23eb9b931` с Rust 1.97.1 в Linux и получили этот вывод при трёх запусках подряд. На macOS и Windows она не проверялась.

## Чего это не показывает

- **Хранение ключей.** `AccountHome::open` хранит каждый закрытый ключ в файле внутри каталога данных, что подходит для теста. Каждый `secret.json` в `chat-data` содержит закрытый ключ открытым текстом, поэтому добавьте `chat-data/` в `.gitignore` и никогда не передавайте этот каталог другим. Приложению следует использовать `AccountHome::open_with_keychain` или собственное хранилище секретов.
- **Публичные реле.** Реле работает внутри программы и забывает всё, когда останавливается. Настоящее приложение выбирает реле, доступные обоим собеседникам. Программа разрешает реле `127.0.0.1` только потому, что устанавливает `with_allow_loopback_relay_endpoints(true)`; в приложении оставьте этот параметр выключенным.
- **Повторное подключение.** После перезапуска Боб читает сохранённые данные, не запуская среду выполнения. Чтобы продолжать получать сообщения, приложение снова вызывает `start()`.
- **Другие возможности.** Добавление и удаление участников, отправка медиафайлов и доставка на устройство, которое было офлайн в момент отправки сообщения, не рассматриваются.

## Если не получается

1. Если отладочная сборка останавливается из-за переполнения стека, проверьте, что `main` по-прежнему создаёт среду выполнения со стеками потоков по 8 МиБ.
2. Повторяющиеся строки `WARN MEMORY sqlcipher_mlock` означают, что в `Cargo.toml` отсутствует патч `libsqlite3-sys`.
3. Тайм-аут при ожидании события означает, что Боб не получил приглашение или сообщение в течение 30 секунд. Проверьте, что ничто не блокирует соединения с 127.0.0.1.
4. Ошибка компиляции в коде MDK может означать, что Cargo выбрал более новую версию зависимости, чем та, которую мы проверяли. Новый проект не использует `Cargo.lock` из MDK, поэтому Cargo выбирает версии при первой сборке. Проверьте, что значения `rev` по-прежнему совпадают с коммитом выше, и приложите свой `Cargo.lock`, если сообщаете об ошибке.

Если проблема не исчезла, откройте обращение (issue) в репозитории MDK, указав коммит, свою версию Rust, операционную систему и полный вывод. Что нужно удалить перед публикацией, перечислено на странице «Участие в разработке».

## Дальнейшие шаги

- Прочитайте README `marmot-app` на том же коммите, чтобы узнать об остальном API среды выполнения.
- Прочитайте «Состояние и ошибки», прежде чем хранить настоящие беседы.
- Используйте MarmotKit (Swift и Kotlin) или интерфейс на C, если ваш интерфейс написан не на Rust.
