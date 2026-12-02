# Rakenna kahden hengen keskustelu

Tässä oppaassa rakennat pienen Rust-ohjelman, jossa kaksi ihmistä, Alice ja Bob, luovat tilit, jakavat salatun ryhmän ja vaihtavat viestin. Ohjelma ja väliaikainen rele toimivat tietokoneellasi, joten mikään tili tai viesti ei päädy julkiseen releeseen.

## Edellytykset

- git ja Rust 1.97.1, eli versio, jonka MDK asettaa toolchain-tiedostossaan
- C-kääntäjä, make ja Perl. Rakennus kääntää SQLCipherin ja OpenSSL:n lähdekoodista.
- Noin 10 Gt vapaata levytilaa debug-rakennusta varten

## Mitä ohjelma tekee

1. Käynnistää Nostr-releen ohjelman sisällä satunnaisessa paikallisessa portissa.
2. Antaa Alicelle ja Bobille omat datahakemistonsa, ikään kuin he olisivat kahdella laitteella.
3. Luo kummallekin tilin ja julkaisee avainmateriaalin, jota muut tarvitsevat heidän kutsumiseensa.
4. Alice luo ryhmän, jossa Bob on mukana. Bob saa kutsun ja hyväksyy sen.
5. Alice lähettää viestin ”Hello, Bob!”, ja Bob vastaanottaa viestin ja purkaa sen salauksen.
6. Molemmat sulkevat sovelluksensa. Bobin datahakemisto avataan uudelleen sen osoittamiseksi, että ryhmä ja viesti tallennettiin.

## Vaiheet

1. Luo projekti:

```sh
cargo new two-party-example
cd two-party-example
```

2. Kiinnitä Rust-versio tallentamalla tämä tiedostoon `rust-toolchain.toml`:

```toml
[toolchain]
channel = "1.97.1"
```

3. Korvaa `Cargo.toml` seuraavalla. Se kiinnittää jokaisen MDK-crateen yhteen commitiin. Osio `[patch]` on kopioitu MDK:n `Cargo.toml`-tiedostosta kyseisestä commitista. Cargo käyttää vain pääprojektin korvausmäärityksiä, joten osio on kopioitava omaan tiedostoosi.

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

4. Korvaa `src/main.rs` seuraavalla:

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

5. Aja se:

```sh
cargo run
```

Ensimmäinen rakennus kääntää MDK:n ja sen riippuvuudet ja voi kestää useita minuutteja. Myöhemmät ajot käyttävät sitä rakennusta uudelleen; meidän koneellamme ohjelma valmistui silloin noin 25 sekunnissa.

## Odotettu tulos

Tuloste näyttää tältä. Portti ja molempien tilien tunnisteet ovat eri joka ajolla.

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

Ajoimme tämän ohjelman MDK-commitissa `4d525102389ea8fc053b4be1e3904fe23eb9b931` Rustin versiolla 1.97.1 Linuxilla ja saimme tämän tulosteen kolmella peräkkäisellä ajolla. Sitä ei ole testattu macOS:llä tai Windowsilla.

## Mitä tämä ei osoita

- **Avainten tallennus.** `AccountHome::open` säilyttää jokaisen yksityisen avaimen tiedostossa datahakemiston alla, mikä sopii testiin. Jokainen `secret.json` hakemiston `chat-data` alla sisältää yksityisen avaimen selkotekstinä, joten lisää `chat-data/` tiedostoon `.gitignore` äläkä koskaan jaa kyseistä hakemistoa. Sovelluksen pitäisi käyttää `AccountHome::open_with_keychain` -toimintoa tai omaa suojattua säilytyspaikkaa avaimille.
- **Julkiset releet.** Rele toimii ohjelman sisällä ja unohtaa kaiken, kun se pysähtyy. Oikea sovellus valitsee releet, jotka kumpikin ihminen tavoittaa. Ohjelma sallii releen osoitteessa `127.0.0.1` vain siksi, että se asettaa `with_allow_loopback_relay_endpoints(true)`; jätä tämä pois sovelluksesta.
- **Uudelleenyhdistäminen.** Uudelleenkäynnistyksen jälkeen Bob lukee tallennetut tiedot käynnistämättä ajonaikaista ympäristöä. Jotta sovellus voi jatkaa viestien vastaanottamista, se kutsuu `start()` uudelleen.
- **Muut ominaisuudet.** Jäsenten lisäämistä tai poistamista, median lähettämistä ja toimitusta laitteelle, joka oli offline-tilassa viestin lähettämisen aikaan, ei käsitellä.

## Jos se epäonnistuu

1. Jos debug-rakennus pysähtyy pinon ylivuotoon, tarkista, että `main` yhä rakentaa ajonaikaisen ympäristön 8 MiB:n säiepinoilla.
2. Toistuvat `WARN MEMORY sqlcipher_mlock` -rivit tarkoittavat, että `libsqlite3-sys`-patch puuttuu tiedostosta `Cargo.toml`.
3. Aikakatkaisu tapahtumaa odotettaessa tarkoittaa, ettei Bob saanut kutsua tai viestiä 30 sekunnin kuluessa. Tarkista, ettei mikään estä yhteyksiä osoitteeseen 127.0.0.1.
4. MDK-koodin käännösvirhe voi tarkoittaa, että Cargo valitsi uudemman riippuvuusversion kuin se, jonka testasimme. Uusi projekti ei käytä uudelleen MDK:n `Cargo.lock`-tiedostoa, joten Cargo valitsee versiot ensimmäisellä rakennuksella. Tarkista, että `rev`-arvot vastaavat yhä yllä olevaa commitia, ja liitä mukaan oma `Cargo.lock`-tiedostosi, jos ilmoitat virheestä.

Jos se yhä epäonnistuu, avaa issue MDK-repositoriossa ja liitä mukaan commit, Rust-versiosi, käyttöjärjestelmäsi ja koko tuloste. Osallistu-sivulla luetellaan, mitä on poistettava ennen julkaisemista.

## Seuraavat vaiheet

- Lue `marmot-app`-kirjaston README samasta commitista nähdäksesi muun ajonaikaisen rajapinnan.
- Lue Tila ja virheet, ennen kuin tallennat oikeita keskusteluja.
- Käytä MarmotKitiä (Swift ja Kotlin) tai C-rajapintaa, jos käyttöliittymääsi ei ole kirjoitettu Rustilla.
