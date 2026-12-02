# Créer une discussion à deux

Dans ce tutoriel, vous écrivez un petit programme Rust dans lequel deux personnes, Alice et Bob, créent des comptes, partagent un groupe chiffré et échangent un message. Tout s’exécute sur votre ordinateur, avec un relais temporaire : aucun compte ni aucun message n’atteint un relais public.

## Prérequis

- git et Rust 1.97.1, la version que MDK définit dans son fichier de chaîne d’outils
- Un compilateur C, make et Perl. SQLCipher et OpenSSL sont compilés à partir de leur code source.
- Environ 10 Go d’espace disque libre pour la compilation en mode debug

## Ce que fait le programme

1. Démarre un relais Nostr à l’intérieur du programme, sur un port local aléatoire.
2. Donne à Alice et à Bob leur propre répertoire de données, comme s’ils utilisaient deux appareils.
3. Crée un compte pour chaque personne et publie les éléments de clé dont les autres ont besoin pour les inviter.
4. Alice crée un groupe dans lequel se trouve Bob. Bob reçoit l’invitation et l’accepte.
5. Alice envoie « Hello, Bob! », et Bob reçoit et déchiffre le message.
6. Tous deux ferment leur application. Le répertoire de données de Bob est rouvert pour montrer que le groupe et le message ont été stockés.

## Étapes

1. Créez un projet :

```sh
cargo new two-party-example
cd two-party-example
```

2. Figez la version de Rust en enregistrant ceci sous `rust-toolchain.toml` :

```toml
[toolchain]
channel = "1.97.1"
```

3. Remplacez `Cargo.toml` par ce qui suit. Cela fixe chaque crate MDK à un seul commit. La section `[patch]` est copiée du `Cargo.toml` de MDK à ce commit ; Cargo n’applique les correctifs que depuis le projet de niveau supérieur, donc le vôtre doit la répéter.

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

4. Remplacez `src/main.rs` par :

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

5. Exécutez-le :

```sh
cargo run
```

La première compilation de MDK et de ses dépendances peut prendre plusieurs minutes. Les exécutions suivantes réutilisent cette compilation ; sur notre machine, le programme s’est alors terminé en environ 25 secondes.

## Résultat attendu

La sortie ressemble à ceci. Le port et les deux identifiants de compte changent à chaque exécution.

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

Nous avons exécuté ce programme au commit MDK `4d525102389ea8fc053b4be1e3904fe23eb9b931` avec Rust 1.97.1 sous Linux et obtenu cette sortie lors de trois exécutions consécutives. Il n’a pas été testé sous macOS ni sous Windows.

## Ce que cela ne montre pas

- **Stockage des clés.** `AccountHome::open` conserve chaque clé privée dans un fichier du répertoire de données, ce qui convient pour un test. Chaque `secret.json` sous `chat-data` contient une clé privée en clair : ajoutez donc `chat-data/` à `.gitignore` et ne partagez jamais ce répertoire. Il est recommandé d’utiliser `AccountHome::open_with_keychain` dans une application ou son propre stockage de secrets.
- **Relais publics.** Le relais s’exécute à l’intérieur du programme et oublie tout quand il s’arrête. Une vraie application choisit des relais que les deux personnes peuvent joindre. Le programme n’autorise un relais `127.0.0.1` que parce qu’il appelle `with_allow_loopback_relay_endpoints(true)` ; laissez cette option désactivée dans une application.
- **Reconnexion.** Après le redémarrage, Bob lit les données stockées sans démarrer d’environnement d’exécution. Pour continuer à recevoir des messages, une application appelle de nouveau `start()`.
- **Autres fonctionnalités.** L’ajout ou le retrait de membres, l’envoi de médias et la remise à un appareil qui était hors ligne au moment de l’envoi du message ne sont pas couverts.

## En cas d’échec

1. Si une compilation en mode debug s’arrête sur un dépassement de pile, vérifiez que `main` construit toujours l’environnement d’exécution avec des piles de threads de 8 MiB.
2. Des lignes `WARN MEMORY sqlcipher_mlock` répétées signifient que le correctif `libsqlite3-sys` manque dans `Cargo.toml`.
3. Un délai dépassé en attendant un événement signifie que Bob n’a pas reçu l’invitation ou le message en 30 secondes. Vérifiez que rien ne bloque les connexions vers 127.0.0.1.
4. Une erreur de compilation dans le code de MDK peut signifier que Cargo a choisi une version de dépendance plus récente que celle que nous avons testée. Un nouveau projet ne réutilise pas le `Cargo.lock` de MDK, donc Cargo choisit les versions à la première compilation. Vérifiez que les valeurs `rev` correspondent toujours au commit indiqué plus haut, et joignez votre `Cargo.lock` si vous signalez l’erreur.

Si cela échoue toujours, ouvrez un ticket dans le dépôt MDK avec le commit, votre version de Rust, votre système d’exploitation et la sortie complète. La page Contribuer liste ce qu’il faut retirer avant de publier.

## Étapes suivantes

- Lisez le README de `marmot-app` au même commit pour le reste de l’API de l’environnement d’exécution.
- Lisez État et erreurs avant de stocker de vraies conversations.
- Utilisez MarmotKit (Swift et Kotlin) ou l’interface C si votre interface n’est pas écrite en Rust.
