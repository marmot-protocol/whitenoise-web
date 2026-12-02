# Chat für zwei Personen bauen

In diesem Tutorial baust du ein kleines Rust-Programm, in dem zwei Personen, Alice und Bob, Konten erstellen, eine verschlüsselte Gruppe teilen und eine Nachricht austauschen. Alles läuft auf deinem Computer mit einem temporären Relay, sodass kein Konto und keine Nachricht ein öffentliches Relay erreicht.

## Voraussetzungen

- git und Rust 1.97.1, die Version, die MDK in seiner Toolchain-Datei festlegt
- Ein C-Compiler, make und Perl. Der Build kompiliert SQLCipher und OpenSSL aus dem Quellcode.
- Etwa 10 GB freier Speicherplatz für den Debug-Build

## Was das Programm macht

1. Startet ein Nostr-Relay innerhalb des Programms auf einem zufälligen lokalen Port.
2. Gibt Alice und Bob jeweils ein eigenes Datenverzeichnis, als wären sie auf zwei Geräten.
3. Erstellt für jede Person ein Konto und veröffentlicht das Schlüsselmaterial, das andere zum Einladen brauchen.
4. Alice erstellt eine Gruppe, in der Bob ist. Bob erhält die Einladung und nimmt sie an.
5. Alice sendet „Hello, Bob!“, und Bob empfängt und entschlüsselt die Nachricht.
6. Beide schließen ihre Apps. Bobs Datenverzeichnis wird erneut geöffnet, um zu zeigen, dass Gruppe und Nachricht gespeichert wurden.

## Schritte

1. Erstelle ein Projekt:

```sh
cargo new two-party-example
cd two-party-example
```

2. Lege die Rust-Version fest, indem du dies als `rust-toolchain.toml` speicherst:

```toml
[toolchain]
channel = "1.97.1"
```

3. Ersetze `Cargo.toml` durch Folgendes. Die Datei legt jede MDK-Crate auf einen Commit fest. Der Abschnitt `[patch]` stammt aus der eigenen `Cargo.toml` von MDK bei diesem Commit; Cargo wendet Patches nur aus dem Projekt der obersten Ebene an, deshalb musst du ihn in deinem Projekt wiederholen.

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

4. Ersetze `src/main.rs` durch:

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

5. Führe es aus:

```sh
cargo run
```

Der erste Build kompiliert MDK und seine Abhängigkeiten und kann einige Minuten dauern. Spätere Läufe verwenden diesen Build wieder; auf unserem Rechner war das Programm dann in etwa 25 Sekunden fertig.

## Erwartetes Ergebnis

Die Ausgabe sieht so aus. Der Port und beide Konto-IDs sind bei jedem Lauf anders.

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

Wir haben dieses Programm mit MDK-Commit `4d525102389ea8fc053b4be1e3904fe23eb9b931` und Rust 1.97.1 unter Linux ausgeführt und bei drei aufeinanderfolgenden Läufen diese Ausgabe erhalten. Unter macOS oder Windows wurde es nicht getestet.

## Was dies nicht zeigt

- **Schlüsselspeicherung.** `AccountHome::open` legt jeden privaten Schlüssel in einer Datei im Datenverzeichnis ab, was für einen Test in Ordnung ist. Jede `secret.json` unter `chat-data` enthält einen privaten Schlüssel als Klartext. Füge daher `chat-data/` zu `.gitignore` hinzu und teile dieses Verzeichnis niemals. Eine App sollte `AccountHome::open_with_keychain` oder einen eigenen Speicher für Geheimnisse verwenden.
- **Öffentliche Relays.** Das Relay läuft innerhalb des Programms und vergisst alles, sobald es stoppt. Eine echte App wählt Relays, die beide Personen erreichen können. Das Programm erlaubt ein Relay auf `127.0.0.1` nur, weil es `with_allow_loopback_relay_endpoints(true)` setzt; lass das in einer App weg.
- **Wiederverbinden.** Nach dem Neustart liest Bob gespeicherte Daten, ohne eine Laufzeitumgebung zu starten. Um weiter Nachrichten zu empfangen, ruft eine App erneut `start()` auf.
- **Weitere Funktionen.** Nicht abgedeckt sind das Hinzufügen oder Entfernen von Mitgliedern, das Senden von Medien und die Zustellung an ein Gerät, das offline war, als die Nachricht gesendet wurde.

## Wenn es fehlschlägt

1. Wenn ein Debug-Build mit einem Stack Overflow abbricht, prüfe, ob `main` die Laufzeitumgebung weiterhin mit 8-MiB-Thread-Stacks baut.
2. Wiederholte Zeilen `WARN MEMORY sqlcipher_mlock` bedeuten, dass der Patch für `libsqlite3-sys` in `Cargo.toml` fehlt.
3. Ein Timeout beim Warten auf ein Event bedeutet, dass Bob die Einladung oder Nachricht nicht innerhalb von 30 Sekunden erhalten hat. Prüfe, ob etwas Verbindungen zu 127.0.0.1 blockiert.
4. Ein Kompilierfehler in MDK-Code kann bedeuten, dass Cargo eine neuere Abhängigkeitsversion gewählt hat als die, die wir getestet haben. Ein neues Projekt verwendet die `Cargo.lock` von MDK nicht wieder, deshalb wählt Cargo beim ersten Build die Versionen aus. Prüfe, ob die `rev`-Werte weiterhin zum Commit oben passen, und hänge deine `Cargo.lock` an, wenn du den Fehler meldest.

Wenn es weiterhin fehlschlägt, eröffne ein Issue im MDK-Repository mit dem Commit, deiner Rust-Version, deinem Betriebssystem und der vollständigen Ausgabe. Die Seite „Mitwirken“ nennt, was du vor dem Posten entfernen solltest.

## Nächste Schritte

- Lies die README von `marmot-app` beim selben Commit für den Rest der Runtime-API.
- Lies „Zustand und Fehler“, bevor du echte Unterhaltungen speicherst.
- Nutze MarmotKit (Swift und Kotlin) oder die C-Schnittstelle, wenn deine Oberfläche nicht in Rust geschrieben ist.
