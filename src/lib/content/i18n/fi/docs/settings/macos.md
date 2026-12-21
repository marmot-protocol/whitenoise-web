# macOS-asetukset

Valitse **White Noise > Asetukset…** tai paina komento-pilkku. Asetukset avautuvat pääikkunaan, ja sivut luetellaan sivupalkissa. Etsi asetusta nimellä kirjoittamalla sivupalkin yläosan **Hae**-kenttään.

Ohjeet perustuvat [tarkistettuun macOS-lähdekoodiin](/docs/compatibility#macos).

Ensimmäinen sivuryhmä koskee tiliäsi. Siihen kuuluvat **Profiili**, **Profiilin avaimet**, **Laitteet**, **Ilmoitukset**, **Ulkoasu**, **Yksityisyys ja suojaus**, **Datan käyttö**, **Releet** ja **Tekoälyagentit**. Toinen ryhmä koskee sovellusta. Siihen kuuluvat **Yleiset**, **Tuki**, **Lahjoita** ja **Kehittäjätyökalut**. **Laitteet** näkyy vain, kun laitteiden linkitys on käytettävissä. Sivupalkin alaosassa juuri version ja koontinumeron yläpuolella ovat **Poista profiili** ja **Kirjaudu ulos…**.

## Tilin asetussivut

- **Profiili** ja **Profiilin avaimet** sisältävät julkisen profiilisi, npub-avaimen ja yksityisen avaimen varmuuskopioinnin. Katso [Profiilisi](/docs/using/profiles/macos) ja [Tilin varmuuskopiointi ja palautus](/docs/using/recovery/macos).
- Kohdassa **Laitteet** voit linkittää tämän Macin muihin laitteisiisi ja tarkistaa kirjautumisia. Katso [Linkitä tämä Mac toiseen laitteeseen](/docs/using/recovery/macos#link-this-mac-to-another-device).
- **Ilmoitukset**. Katso [Ilmoitukset](/docs/using/notifications/macos).
- **Yksityisyys ja suojaus** sisältää etäsisällön, estetyt käyttäjät, diagnostiikan ja sovellustietojen tyhjentämisen. Katso [Yksityisyys- ja suojausasetukset](/docs/using/privacy/macos) sekä [macOS:n diagnostiikka ja paikalliset lokit](/docs/settings/macos/diagnostics).
- **Datan käyttö** sisältää latauskansion, tallennusrajat ja mediavälimuistin. Katso [Media ja lataukset](/docs/using/media/macos#download-location-and-storage).

## Ulkoasu

- Valitse kohdassa **Ulkoasu** **Järjestelmä**, **Vaalea** tai **Tumma**.
- Asetuksen **Kieli** valinta **Järjestelmä** noudattaa Macin kieltä. Muut valinnat vaihtavat White Noisen kielen heti.
- **Kaksoisklikkausreaktio** määrittää emojin, joka lisätään, kun kaksoisnapsautat viestiä.

<figure><a href="/docs/macos/appearance.svg"><img src="/docs/macos/appearance.svg" alt="Macin White Noisen Ulkoasu-asetukset, joissa näkyvät Ulkoasu-teema, Kieli ja Kaksoisklikkausreaktio." loading="lazy" width="760" height="672" /></a><figcaption class="type-small">Ulkoasu hallitsee teemaa, sovelluksen kieltä ja kaksoisklikkausreaktiota. Suurenna kuva valitsemalla se.</figcaption></figure>

## Yleiset

**Käynnistys**

- **Käynnistä White Noise kirjautuessa** avaa White Noisen ikkunan, kun kirjaudut Maciin. Jos macOS pyytää hyväksyntää, valitse **Avaa kirjautumiskohteiden asetukset** ja salli White Noise siellä.
- **Palauta viimeksi valittu keskustelu** palaa viimeksi auki olleeseen keskusteluun sovelluksen käynnistyessä ja profiilia vaihdettaessa.

**Pikareaktiot** määrittää viestin toimintojen yhteydessä näkyvät emojit. Vaihda reaktio napsauttamalla sitä tai siirrä sitä napsauttamalla ctrl-näppäin painettuna. **Palauta oletukset** palauttaa alkuperäiset reaktiot.

<figure><a href="/docs/macos/preferences.svg"><img src="/docs/macos/preferences.svg" alt="Macin White Noisen Yleiset-asetukset, joissa näkyvät Käynnistys, Pikareaktiot, Käännös ja Sanelu." loading="lazy" width="760" height="672" /></a><figcaption class="type-small">Yleiset sisältää kohdat Käynnistys, Pikareaktiot, Käännös ja Sanelu. Suurenna kuva valitsemalla se.</figcaption></figure>

### Käännös

Valitse kohdassa **Yleiset > Käännös** kieli kentästä **Kohdekieli**. **Sama kuin sovelluksen kieli** noudattaa **Kieli**-asetustasi.

Käännä saapunut viesti valitsemalla sen valikosta **Käännä**. Apple Translation kääntää viestin tällä Macilla ja lataa tarvittavan kielen ensimmäisellä käyttökerralla. Jos käännöstoiminto ei ole käytettävissä Macillasi, siitä kerrotaan tässä kohdassa.

### Sanelu

macOS 26:ssa ja uudemmissa versioissa **Yleiset** sisältää myös kohdan **Sanelu**. Ota **Sanele viestejä** käyttöön, napsauta viestikentän aaltomuotopainiketta ja puhu. Sanasi tulevat kenttään, jossa voit tarkistaa ne ennen lähettämistä. macOS muuntaa puheen tekstiksi tällä Macilla ja lataa puhemallin Applelta. Ääntä ei tallenneta eikä lähetetä. Jos kohdassa **Puhemalli** näkyy **Lataa**, valitse se ensin.

## Releet

Releiden avulla tili voi julkaista profiilinsa ja vastaanottaa kutsuja uusiin keskusteluihin. Avaa **Releet**, niin näet luettelon **Tilin releet** ja kunkin releen tilan.

- Valitse **Lisää rele…**, anna `wss://`-alkuinen **Releen URL-osoite** ja valitse **Lisää**. Salaamattomat `ws://`-osoitteet sallitaan vain tällä Macilla toimiville releille.
- Napsauta relettä, niin näet sen kohdat **URL** ja **Tila**. Kohdan **Käyttötarkoitus** kytkimet tulevat voimaan heti. **Profiili** julkaisee tämän tilin profiilin ja releluettelon. **Saapuvat viestit** vastaanottaa kutsuja uusiin keskusteluihin ja ryhmiin.
- **Poista rele…** lopettaa releen käytön tällä tilillä. Et voi poistaa käyttötarkoituksen ainoaa relettä. Lisää ensin toinen.

**Ennen oletusten palauttamista.** **Palauta oletukset…** korvaa tilin molemmat releluettelot oletusluetteloilla ja poistaa lisäämäsi releet.

Katso oppaasta [Releet](/docs/settings/relays), miten releet toimivat.

<figure><a href="/docs/macos/relays.svg"><img src="/docs/macos/relays.svg" alt="Macin White Noisen Releet-asetukset, joissa näkyvät Tilin releet, yhteyden tila, Palauta oletukset ja Lisää rele." loading="lazy" width="760" height="672" /></a><figcaption class="type-small">Releet näyttää kohdat Tilin releet, yhteyden tila, Palauta oletukset ja Lisää rele. Suurenna kuva valitsemalla se.</figcaption></figure>

## Tekoälyagentit

Agentti toimii omalla koneellasi tai palvelimellasi erillisenä tilinä. Voit keskustella sen kanssa kuten muidenkin kontaktien kanssa. Käytä vain luottamaasi agenttia.

Valitse kohdassa **Connectorit** **Esikatsele kehotetta**, niin voit lukea asennuskehotteen. Valitse sitten **Kopioi kehote** ja liitä se agenttiisi. Kehote sisältää julkisen npub-avaimesi. Yksityistä avaintasi ei sisällytetä koskaan. Kohdassa **Manuaalinen käyttöönotto** ovat **Kopioi julkinen avain** ja linkki **Agentin connector-ohjeet**.

## Tuki ja lahjoitukset

- Pyydä apua tai lähetä ehdotus valitsemalla **Tuki** ja kohdassa **White Noisen tuki** **Aloita keskustelu**. Jos sinulla on jo tukikeskustelu, painikkeessa lukee **Avaa keskustelu**. **Muita tapoja saada apua** sisältää linkit **Verkkosivusto** ja **Lähetä sähköpostia tukeen**. Katso [Ilmoita ongelmasta](/docs/troubleshooting/report-problem).
- Valitse kohdassa **Lahjoita** **Lahjoitustapa**, niin näet osoitteen ja QR-koodin, tai valitse **Lahjoita luottokortilla**.

## Kehittäjätyökalut

Ota **Kehittäjätila** käyttöön, jos tarvitset vianetsintätyökaluja, kuten tarkastuslokien vientiä tai sivuja **Avainpaketit** ja **Karanteenissa olevat ryhmät**. Katso [macOS:n diagnostiikka ja paikalliset lokit](/docs/settings/macos/diagnostics#other-tools).

## Version tarkistaminen ja päivitykset

Versio näkyy asetusten sivupalkin alaosassa tekstin **White Noise ·** perässä. Koontinumero näkyy sulkeissa. Ilmoita molemmat, kun ilmoitat ongelmasta.

Suorat DMG-koontiversiot tarkistavat päivitykset automaattisesti Sparkle 2:n kautta, ja sovellusvalikossa on **White Noise > Tarkista päivitykset…**. Lähdekoodista kootuissa versioissa tätä valikkokohtaa ei ole.
