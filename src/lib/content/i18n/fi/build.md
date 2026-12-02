# Rakenna Marmotilla

## Aloitus

Marmot on protokolla. Marmot-kirjasto on lähtökohtasi, ja sovelluksesi tarjoaa käyttöliittymän tileille, keskusteluille ja viesteille.

Marmot Development Kit (MDK) on Rust-kirjasto, jota White Noise käyttää. Suurin osa Marmotin tutkimuksesta ja kehityksestä keskittyy MDK:hon.

Marmot-kirjastoja on saatavilla myös muille kielille:

- TypeScript: [marmot-ts](https://github.com/marmot-protocol/marmot-ts)
- Kotlin: [marmot-kmp](https://github.com/vitorpamplona/marmot-kmp), erotettu Amethystista
- C#: [Scramble.Marmot](https://github.com/DavidGershony/Scramble/tree/master/src/Scramble.Marmot.Engine), Scramblen taustalla toimiva moottori
- Odin: [mdk-odin](https://gitworkshop.dev/cyberguy.fyi/relay.ngit.dev/mdk-odin)
- Common Lisp: [cl-marmot](https://github.com/modus-lisp/cl-marmot)

Alla olevat repositoriot sisältävät kirjastoja ja olemassa olevia sovelluksia, joista voit ottaa mallia.

## Miksi Marmot

Marmot sopii sovelluksiin, joissa ihmiset tai agentit keskustelevat päästä päähän salatuissa ryhmissä, tunnistautuvat Nostr-avaimilla ja vaihtavat viestejä releiden kautta, joita kuka tahansa voi ylläpitää.

Saat mukaasi:

- Rust-moottorin, jota White Noise käyttää Androidilla ja iOS:llä, sekä Swift- ja Kotlin-sidokset (MarmotKit) ja C-rajapinnan.
- Messaging Layer Securityyn (MLS) perustuvan ryhmäsalauksen, mukaan lukien jäsenten lisäämisen ja poistamisen.
- Tilin identiteetin Nostr-avaimista ilman puhelinnumeroa tai sähköpostiosoitetta.
- MIT-lisensioidun lähdekoodin.

Sovelluksesi vastuulla on:

- Pitää jokaisen tilin yksityinen avain ja paikallinen tietokanta turvassa. Jommankumman menettäminen voi tarkoittaa tilin tai sen keskusteluhistorian menettämistä kyseiseltä laitteelta.
- Valita releet. Jokaisen osallistujan on tavoitettava releet, joihin muut julkaisevat kutsuja ja viestejä.
- Kertoa ihmisille, mitä releet näkevät: salatut viestit, viestien ajoituksen ja verkkoyhteyden tiedot.

Jokin toinen lähestymistapa voi sopia paremmin, jos tarvitset palvelimen, joka lukee, hakee tai moderoi viestien sisältöä, tai yhteystietojen löytämistä puhelinnumeron avulla.

Jos sovelluksessasi on jo yksityisviestit, säilytä se toimintatapa pilotin ajan ja kokeile Marmotia ryhmille rinnalla.

[Rakenna kahden hengen keskustelu](/docs/build/first-chat) nähdäksesi, miten yksi tili hyväksyy kutsun ja vastaanottaa salatun viestin väliaikaisen paikallisen Nostr-releen kautta. Opas tarkistaa myös, että ryhmä ja viesti ovat yhä olemassa uudelleenkäynnistyksen jälkeen.

## MDK

Marmot Development Kit on Rust-työtila viestisovellusten rakentamiseen. Se sisältää sovelluksen ajoympäristön, tilien ja ryhmien hallinnan, salatun tallennuksen ja verkkokuljetuksen.

Aloita sovellusta varten kirjastosta `marmot-app`. Kielisidokset ovat saatavilla kirjaston `marmot-uniffi` kautta. Matalamman tason kirjastot ovat käytettävissä, kun tarvitset enemmän hallintaa.

Tutustu työtilaan asentamalla sen toolchain-tiedostossa määritetty Rust-versio ja suorita sitten:

```sh
git clone https://github.com/marmot-protocol/mdk.git
cd mdk
cargo test -p cgka-engine
```

[Täydellinen MDK-dokumentaatio GitHubissa](https://github.com/marmot-protocol/mdk/blob/master/README.md)

## TypeScript

marmot-ts tarjoaa asiakas-, ryhmä-, tallennus- ja verkkorajapinnat TypeScript-projekteihin.

```sh
npm install @internet-privacy/marmot-ts
```

Kirjasto on alfavaiheessa; sen ylläpitäjät eivät suosittele sen käyttöä tuotannossa.

[Täydellinen TypeScript-dokumentaatio GitHubissa](https://github.com/marmot-protocol/marmot-ts/blob/master/README.md)

## Asiakasohjelman tehtävät

Perusviestisovelluksen on:

1. Luotava tai ladattava tilin identiteetti.
2. Julkaistava avainmateriaali, jota muut tarvitsevat sen kutsumiseen.
3. Luotava ryhmä tai hyväksyttävä kutsu.
4. Lähetettävä ja vastaanotettava salattuja viestejä ryhmän kautta.
5. Tallennettava paikallinen tila, jotta keskustelut voivat jatkua uudelleenkäynnistyksen jälkeen.

Toteuta nämä vaiheet MDK:n ryhmä- ja viestitoiminnoilla.

## Protokollan perusteet

Marmot käyttää Nostr-julkisia avaimia tilin identiteettinä ja Messaging Layer Securityä (MLS) ryhmän salauksen hallintaan. Asiakasohjelmat toimittavat salatut viestit yleensä Nostr-releiden kautta.

Yhteensopivien asiakasohjelmien on sovittava siitä, miten identiteetit, kutsut ja ryhmämuutokset käsitellään. Määrittely kuvaa nämä säännöt, ja MDK toteuttaa ne sovellustasi varten.

[Täydellinen protokollamäärittely GitHubissa](https://github.com/marmot-protocol/marmot/blob/master/README.md)
