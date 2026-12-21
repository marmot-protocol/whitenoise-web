# Tilin varmuuskopiointi ja palautus

Varmuuskopioi jokainen identiteetti ennen tilin tyhjentämistä, holvin poistamista, White Noisen asennuksen poistamista tai toiselle tietokoneelle siirtymistä. Holvin salasana, viety identiteetti ja asetusten varmuuskopio suojaavat eri asioita.

Ohje vastaa julkaisua `v2026.11.27-build.2` (katso [yhteensopivuus](/docs/compatibility#linux-and-windows)) ja koskee Windowsia ja Linuxia. Kuvakaappauksissa näkyy Linux-versio `v2026.10.6-build.1` ja keinotekoista testidataa ilman verkkoyhteyttä. Viestien toimitusta eri asiakasohjelmien välillä ja täyttä palautusta ei ole tarkistettu.

## Tiedä, mitä kukin varmuuskopio kattaa

### Paikallisen identiteetin vienti

Paikallisen tilin salainen avain, joko nsec-avaimena tai salattuna `ncryptsec`-vientinä, mahdollistaa kirjautumisen samalla Nostr-identiteetillä. Se ei palauta tämän laitteen viestihistoriaa, MLS-ryhmätilaa, jonossa olevia lähetyksiä eikä mediavälimuistia.

### Etäallekirjoittajan varmuuskopio

Etäallekirjoittajan oma varmuuskopio suojaa kyseisen allekirjoittajan hallinnoimaa identiteettiä sen palautusmenettelyn mukaisesti. Se ei palauta White Noisen laitekohtaista keskustelun tilaa.

<a id="storage-settings-backup"></a>

### Asetusten varmuuskopio

`.wnbk`-asetusvarmuuskopio sisältää seuraavat tiedot.

- Asetukset ja luonnokset.
- Yksityiset lempinimet ja estotila.
- Piilotettujen viestien tunnukset.
- Omat emojit ja käyttäjän teemat.

Se ei palauta tilien salaisia avaimia, MLS-tilaa, viestihistoriaa, offline-lähetysjonoa, yhteystietojen yksityisiä muistiinpanoja tai kuvia eikä holviin sidottua mediaa, tarroja tai GIF-tiedostoja. Älä poista alkuperäistä asennusta, jos olet tallentanut vain `.wnbk`-tiedoston.

### Holvin salasana

Holvin salasanasi avaa tämän laitteen salatun holvin lukituksen. Se ei tarjoa palautusta ilman holvia ja siihen liittyviä sovellustietoja.

Voit palauttaa identiteettisi avaimella, vaikka keskustelut eivät palautuisi. Säilytä vanha laite ja sen sovellustiedot, kunnes tiedät, mitä on palautettu. Nämä oppaat eivät kuvaa varmennettua koko tilan siirtoa tai keskustelujen palautusta eri alustojen välillä. Jos paikallinen ryhmätila katoaa, pyydä ryhmän ylläpitäjältä uusi kutsu. Älä odota vanhan historian palautuvan.

## Ennen asennuksen poistamista tai uudelleenasennusta Windowsissa

> **Ennen asennuksen poistamista tai asennusohjelman suorittamista uudelleen Windowsissa.** Kumpikin toiminto poistaa tältä tietokoneelta laiteholvin, paikalliset tiliavaimet, keskustelut ja asetukset. Windows käsittelee asennusohjelman kansiota `%LOCALAPPDATA%\WhiteNoise` ja tietokansiota `%LOCALAPPDATA%\whitenoise` yhtenä kansiona, jonka kumpikin toiminto tyhjentää. Tämä koskee myös siirrettävän zip-paketin käyttäjiä. Vie ensin jokaisen paikallisen tilin identiteetti ja halutessasi asetusten varmuuskopio ja tallenna ne kansion ulkopuolelle.

Päivitä Windowsin White Noise sen omalla päivitystoiminnolla, joka on kuvattu kohdassa [White Noisen päivittäminen](/docs/get-started/install/linux#keep-white-noise-up-to-date). Asennusohjelman suorittaminen uudelleen ei päivitä sovellusta.

## Vie paikallinen identiteetti

> **Ennen vientiä.** Jokainen, jolla on nsec-avaimesi, voi toimia nimissäsi. Sama pätee jokaiseen, jolla on salattu avainvienti ja sen salasana. Käytä luotettua tallennustilaa ja säilytä salasana erillään viennistä.

1. Vaihda tiliin, jonka haluat varmuuskopioida.
2. Avaa **Settings > Account & devices**.
3. Etsi kohdasta **Device vault** rivi **Export encrypted key (ncryptsec)** ja valitse **Export**.
4. Valitse näkymässä **Back up your key** tälle viennille yksilöllinen salasana ja kirjoita se kenttiin **PASSWORD** ja **CONFIRM PASSWORD**. Sen ei tarvitse olla laiteholvin salasana.
5. Valitse **Export key**.
6. Tallenna salattu avain valitsemalla **Save file** tai **Copy** ja sulje valintaikkuna valitsemalla **Done**.

Tarkista, että valitsemasi kohde tallensi koko arvon. Toista jokaiselle paikalliselle tilille; aktiivisen tilin vienti ei varmuuskopioi muita.

Kohdassa **Security actions** voit valita **Reveal secret key (nsec)**, sitten **Reveal** ja **Confirm reveal**. Näkyviin tulevat **Show/Hide** ja **Copy**. Käytä tätä vain, jos tarvitset salaisen avaimen sellaisenaan, ja tallenna se suoraan luotettuun salasanojen hallintasovellukseen. Vältä kuvakaappauksia, keskusteluviestejä ja verkossa toimivia avainmuuntimia.

<figure><a href="/docs/linux/security.svg"><img src="/docs/linux/security.svg" alt="Aiemman julkaisun toiminnot holvin salasanan vaihtoon, salatun avaimen vientiin ja yksityisen avaimen näyttämiseen. Avainta ei näytetä." loading="lazy" width="1036" height="457" /></a><figcaption class="type-small">Aiemman julkaisun avaintoiminnot. Nykyisessä versiossa ne löytyvät kohdasta Settings > Account &amp; devices (nimetty uudelleen: Reveal secret key (nsec)). Salaista avainta ei näytetä. Suurenna valitsemalla kuva.</figcaption></figure>

### Salatun identiteetin varmuuskopion tuonti

Kirjautumislomakkeessa **Import a secret key (nsec)** ei ole salasanakenttää NIP-49-muotoisen `ncryptsec`-viennin salauksen purkamiseen. **Import settings backup** on tarkoitettu `.wnbk`-asetusvarmuuskopioille. Sillä ei voi tuoda salattua identiteettiavainta.

Hanki luotettava paikallinen tapa purkaa NIP-49-viennin salaus ja varmista, että saat palautettua oikean nsec-avaimen, ennen kuin poistat alkuperäisen tilin tai sen sovellustiedot. Säilytä alkuperäinen asennus, kunnes palautus on varmistettu. Älä lataa avainta ja salasanaa verkkosivustolle.

Kun haluat kirjautua palautetulla nsec-avaimella, noudata ohjetta [Asenna White Noise ja ota se käyttöön](/docs/get-started/install/linux). Tämä kirjaa sinut sisään identiteettiin, ei vanhan viestitietokannan palautettuun kopioon.

### Etäallekirjoittajan tilit

White Noise ei voi näyttää eikä viedä etäallekirjoittajan salaista identiteettiavainta. Varmuuskopioi se itse allekirjoittajassa. Pidä palautusohjeet saatavilla ja yhdistä tarvittaessa uudelleen valitsemalla **Connect with a bunker link** tai **Pair with a remote signer**. Asetusten varmuuskopio ei varmuuskopioi allekirjoittajaa. Allekirjoittajan yhdistäminen uudelleen ei palauta viestihistoriaa.

## Linkitä toinen laite

Säilytä alkuperäinen tietokone ja identiteetin varmuuskopio, kunnes tarvitsemasi keskustelut näkyvät uudessa tietokoneessa. Linkitystä ei ole testattu näitä oppaita varten. Joissakin keskusteluissa ylläpitäjän on otettava linkitetyt laitteet käyttöön. Vanhojen viestien saapuminen voi kestää.

1. Kirjaudu samalla tilillä kumpaankin tietokoneeseen. Avaa uudella tietokoneella **Settings > Account & devices > Linked devices**, valitse **Link to another device** ja sitten **Start linking**.
2. Avaa linkityspyyntö kohdan **Your devices** yläpuolelta tietokoneessa, jossa keskustelusi ovat. Jos pyyntöä ei näy, valitse **Add a new device** ja sitten **Check now**.
3. Vertaa molempien tietokoneiden seitsemää numeroitua emojia. Valitse **They match** vain, jos kaikki emojit täsmäävät samassa järjestyksessä.
4. Tietokoneessa, jossa keskustelusi ovat, **Add to all chats** ja **Bring chat history** ovat oletuksena käytössä. Tarkista molemmat asetukset ennen linkityksen hyväksymistä. Valitse sitten uudessa tietokoneessa **Open chats**, niin näet, mitkä keskustelut ovat käytettävissä.

## Luo asetusten varmuuskopio

1. Avaa **Settings > Privacy & storage**.
2. Etsi kohdasta **Encrypted backups** rivi **Back up local data** ja valitse **Create backup...**.
3. Valitse varmuuskopiolle salasana, kirjoita se uudelleen ja valitse **Create backup**.
4. Viimeistele tallennusikkuna. Oletustiedostonimi on `whitenoise-backup.wnbk`.

Sovellus ilmoittaa **Backup created.**, kun tiedosto on kirjoitettu, ja päivittää tiedon **Last backup**. Jos perut tallennuksen, varmuuskopiota ei tallenneta. Säilytä salasana. Holvin tai identiteettiavaimen salasana ei avaa tiedostoa, ellet tarkoituksella valinnut samaa salasanaa.

## Tuo asetusten varmuuskopio

> **Ennen tuontia.** Varmuuskopio korvaa tämän laitteen asetukset, luonnokset, mukautetut emojit ja teemat. Tallenna ensin kaikki tarvitsemasi tiedot kohdeasennuksesta. Tuonti ei yhdistä tilejä eikä palauta avaimia tai keskusteluja.

1. Avaa **Settings > Privacy & storage**.
2. Valitse kohdassa **Import a backup** ensin **Import...** ja sitten **Confirm import**.
3. Valitse `.wnbk`-tiedosto.
4. Anna tiedoston luonnin yhteydessä valittu salasana ja valitse **Import backup**.
5. Lue **Backup imported: … files restored.** ja tarkista tarvitsemasi asetukset.

Tilinvalintanäkymässä on samalle tiedostomuodolle **Import settings backup**. Jos tiedosto ei avaudu, tarkista, että valitsit oikean tiedoston ja salasanan. Onnistuneesta tuonnista ilmoitetaan tiedostojen määrä. Tarkista erikseen, palautuivatko kaikki tarvitsemasi asetukset.

## Salasanan menetys, uloskirjautuminen ja tilin poistaminen

Voit vaihtaa tiedossasi olevan holvin salasanan kohdassa **Settings > Account & devices > Device vault**. Valitse **Change...** kohdan **Change vault password** vierestä. Kirjoita nykyinen salasana, uusi salasana ja sen vahvistus. Valitse sitten **Change password**. Tämä ei muuta aiemmin vietyjen avainten eikä `.wnbk`-tiedostojen salasanoja.

> **Ennen uloskirjautumista.** Uloskirjautuminen poistaa tämän tilin yhteystietojen yksityiset muistiinpanot ja kuvat tältä laitteelta.

Profiilin toiminto **Sign out** säilyttää tämän tilin avaimet ja keskustelut laiteholvissa, joten voit kirjautua uudelleen ilman salaista avaintasi. Jos käytät etäallekirjoittajaa, yhdistä se uudelleen kirjautuessasi.

> **Ennen tilin tyhjentämistä.** Profiilin toiminto **Sign out and wipe** poistaa tilin avaimet ja keskustelut tältä laitteelta. Toimintoa ei voi perua. Jos linkitettyjä laitteita ei ole, laite yrittää ensin poistua keskusteluistaan. Linkitetyt laitteet säilyttävät omat keskustelunsa. Varmuuskopioi identiteetti ensin. Avainvarmuuskopio ei palauta tämän laitteen keskusteluja.

Ennen tyhjentämistä sovellus kysyy **Sign out and wipe your profile?**. Vahvista valitsemalla **Sign out and wipe**. Jos haluat säilyttää tilin keskustelut tällä laitteella, valitse **Sign out**.

> **Ennen holvin poistamista.** Holvin poistaminen salasananäkymässä tyhjentää tiedot. Se ei palauta salasanaa. Toiminto poistaa tämän tietokoneen holvista jokaisen tilin käyttöoikeuksineen, lähettämistä odottavat viestit, välimuistiin tallennetun median sekä tallennetut tarrat ja GIF-tiedostot. `.wnbk`-varmuuskopio ei korvaa niitä. Muut laitteet, julkiset profiilit ja ryhmäjäsenyydet säilyvät ennallaan.

Jos unohdat salasanan, **Forgot password?** selittää vaihtoehdot. **Review local data deletion** luettelee holvin mukana poistuvat tiedot. **Keep vault** säilyttää holvin ja **Delete vault** poistaa sen. Älä poista holvia yrittäessäsi ratkaista väärän salasanan ongelmaa. Säilytä nykyiset sovellustiedot ja tarkista identiteetin tai allekirjoittajan erilliset varmuuskopiot ennen nollausta. Katso [Kirjautumisongelmat](/docs/troubleshooting/access), jos tarvitset apua ongelman kuvaamiseen.
