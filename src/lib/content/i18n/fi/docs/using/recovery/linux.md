# Tilin varmuuskopiointi ja palautus

Varmuuskopioi jokainen identiteetti, ennen kuin poistat tilin, poistat holvin tai siirryt toiselle tietokoneelle. Holvin salasana, identiteetin vienti ja Linuxin asetusten varmuuskopio suojaavat eri asioita.

Teksti noudattaa [tarkistettua Linux-lähdettä](/docs/compatibility#linux). Englanninkielinen kuva on versiosta `v2026.10.6-build.1` ja suomenkielinen kuva versiosta v2026.11.28-build.1. Molemmissa on synteettistä offline-dataa. Painikkeet ja valikot voivat poiketa kuvatuista. Sovellusten välistä viestintää ja täyttä palautusta ei ole varmistettu.

## Tiedä, mitä kukin varmuuskopio kattaa

### Paikallisen identiteetin vienti

Paikallisen tilin yksityinen avain, nsec-avaimena tai salattuna `ncryptsec`-vientinä, antaa sinun kirjautua sisään samana Nostr-identiteettinä. Se ei palauta tämän laitteen viestihistoriaa, MLS-ryhmän tilaa, jonossa olevia lähetyksiä tai mediavälimuistia.

### Etäallekirjoittajan varmuuskopio

Etäallekirjoittajan oma varmuuskopio suojaa kyseisen allekirjoittajan hallinnoimaa identiteettiä sen palautusmenettelyn mukaisesti. Se ei palauta White Noisen laitekohtaista keskustelun tilaa.

### Tallennustilan asetusten varmuuskopio

Tallennustilan `.wnbk`-varmuuskopio sisältää:

- Asetukset ja luonnokset.
- Yksityiset lempinimet ja estotilan.
- Piilotettujen viestien tunnukset.
- Omat emojit ja käyttäjän teemat.

Se ei palauta tilien yksityisiä avaimia, MLS-tilaa, viestihistoriaa, offline-lähetysjonoa tai holviin sidottuja media-, tarra- ja GIF-tallennuksia.

Tallennustilan rivi on nimeltään **Back up everything** (varmuuskopioi kaikki), mutta sen toteutus on asetusten varmuuskopio, ei koko holvin tai tilin varmuuskopio. Älä poista alkuperäistä asennusta, jos olet tallentanut vain `.wnbk`-tiedoston.

### Holvin salasana

Holvin salasanasi avaa tämän laitteen salatun holvin lukituksen. Se ei tarjoa palautusta ilman holvia ja siihen liittyviä sovellustietoja.

Avain voi palauttaa identiteettisi palauttamatta keskustelujasi. Säilytä vanha laite ja sen sovellustiedot, kunnes tiedät, mitä on palautettu. Nämä oppaat eivät tarjoa varmennettua koko tilan siirtoa tai keskustelujen palautusta alustojen välillä. Jos paikallinen ryhmän tila menetetään, kysy ryhmän ylläpitäjältä uutta kutsua sen sijaan, että olettaisit vanhan historian palaavan.

## Vie paikallinen identiteetti

> **Ennen vientiä:** Jokainen, jolla on nsec-avaimesi, voi toimia nimissäsi. Sama pätee jokaiseen, jolla on salattu avainvienti ja sen salasana. Käytä luotettua tallennustilaa ja säilytä salasana erillään viennistä.

1. Vaihda tiliin, jonka haluat varmuuskopioida.
2. Avaa **Asetukset > Avaimet ja identiteetti > Tietoturva**.
3. Valitse kohdassa **Vie salattu avain (ncryptsec)** **Vie** ja sitten **Confirm** (vahvista).
4. Anna ainutlaatuinen salasana tälle viennille. Sen ei tarvitse olla laitteen holvin salasana.
5. Valitse **Vie avain**.
6. Tallenna syntynyt salattu avain painikkeella **Tallenna tiedosto** tai **Kopioi** ja sulje sitten ikkuna painikkeella **Valmis**.

Tarkista, että valitsemasi kohde tallensi koko arvon. Toista jokaiselle paikalliselle tilille; aktiivisen tilin vienti ei varmuuskopioi muita.

**Näytä yksityinen avain (nsec)** tarjoaa **Näytä** ja sitten **Vahvista näyttäminen**. Sen jälkeen voit näyttää tai piilottaa avaimen (**Näytä** tai **Piilota**) tai kopioida sen (**Kopioi**). Käytä tätä vain, kun tarvitset salaamatonta yksityistä avainta, ja vie se suoraan luotettuun salasananhallintaan. Vältä kuvakaappauksia, keskusteluviestejä ja verkossa toimivia avainmuuntimia.

<figure><a href="/docs/linux/security.svg"><img src="/docs/linux/security.svg" alt="Vaihda holvin salasana, Vie salattu avain ja Näytä yksityinen avain -toiminnot, joissa yhtään avainta ei ole paljastettu." loading="lazy" width="1036" height="457" /></a><figcaption class="type-small">Vie salattu identiteetti erillään asetusten varmuuskopiosta. Yksityistä avainta ei näytetä. Julkaisussa v2026.11.28-build.1 kuvan toiminnot löytyvät kohdasta Profiilisi &gt; Avaimet ja identiteetti, Tili ja laitteet -sivun kohdista Laitteen holvi ja Tietoturvatoiminnot. Suurenna kuva valitsemalla se.</figcaption></figure>

### Salatun identiteetin varmuuskopion tuonti

Linuxin **I have an nsec** (minulla on nsec) -kirjautumislomakkeessa ei ole salasanakenttää NIP-49-`ncryptsec`-viennin purkamiseen. **Tuo varmuuskopio** on tarkoitettu `.wnbk`-asetusvarmuuskopioille, ei salatuille identiteettiavaimille.

Ennen kuin poistat alkuperäisen tilin tai sen sovellustiedot, hanki luotettava paikallinen tapa purkaa NIP-49-vienti ja varmista, että voit palauttaa oikean nsec-avaimen. Pyydä ajoympäristön tai sovelluksen ylläpitäjiltä apua tavan valintaan. Säilytä alkuperäinen asennus, kunnes palautus on varmistettu; älä lataa avainta ja salasanaa verkkosivustolle.

Kun haluat kirjautua palautetulla nsec-avaimella, noudata ohjetta [Asenna White Noise ja ota se käyttöön](/docs/get-started/install/linux). Tämä kirjaa sinut sisään identiteettiin, ei vanhan viestitietokannan palautettuun kopioon.

### Etäallekirjoittajan tilit

Linux ei voi näyttää tai viedä etäallekirjoittajan identiteetin yksityistä avainta. Varmuuskopioi se itse allekirjoittajassa. Pidä sen palautusohjeet saatavilla ja yhdistä sitten tarvittaessa uudelleen valinnalla **Yhdistä bunker-linkillä** tai **Muodosta pari etäallekirjoittajan kanssa**. Asetusten varmuuskopio ei ole allekirjoittajan varmuuskopio, eikä allekirjoittajan uudelleenyhdistäminen palauta viestihistoriaa.

## Luo asetusten varmuuskopio

1. Avaa **Asetukset > Storage** (tallennustila).
2. Valitse kohdassa **Back up everything** (varmuuskopioi kaikki) **Luo varmuuskopio...**.
3. Valitse varmuuskopiolle salasana ja valitse sitten **Luo varmuuskopio**.
4. Viimeistele tallennusikkuna. Oletustiedostonimi on `whitenoise-backup.wnbk`.

Sovellus ilmoittaa **Varmuuskopio luotu.**, kun tiedosto on kirjoitettu, ja päivittää **Viimeisin varmuuskopio** -tiedon. Peruttu tallennus ei ole tallennettu varmuuskopio. Säilytä tämä salasana: holvin salasana tai identiteettiavaimen salasana ei avaa tiedostoa, ellet tarkoituksella käyttänyt samaa arvoa.

## Tuo asetusten varmuuskopio

> **Ennen tuontia:** Varmuuskopio korvaa mukana olevat asetukset ja tiedostot, mukaan lukien luonnokset ja paikalliset asetukset. Tallenna ensin kaikki tarvitsemasi kohdeasennuksesta. Se ei yhdistä tilejä eikä palauta avaimia tai keskusteluja.

1. Avaa **Asetukset > Storage** (tallennustila).
2. Valitse **Tuo...** ja sitten **Vahvista tuonti**.
3. Valitse `.wnbk`-tiedosto.
4. Anna salasana, joka valittiin tiedostoa luotaessa, ja valitse **Tuo varmuuskopio**.
5. Lue **Varmuuskopio tuotu: … tiedostoa palautettu.** ja tarkista tarvitsemasi asetukset.

Myös kirjautumisnäkymässä on **Tuo varmuuskopio** samaa asetusmuotoa varten. Jos tiedostoa ei voi avata, tarkista, että valitsit oikean tiedoston ja salasanan. Onnistuneen tuonnin jälkeen näet palautettujen tiedostojen määrän. Luku ei kerro, palautuivatko kaikki tarvitsemasi asetukset.

## Salasanan menetys, uloskirjautuminen ja tilin poistaminen

Voit vaihtaa tunnetun holvin salasanan kohdassa **Avaimet ja identiteetti > Tietoturva > Vaihda holvin salasana**. Anna nykyinen salasana, uusi salasana ja sen vahvistus ja valitse sitten **Vaihda salasana**. Tämä ei muuta aiemmin viedyjen avainten tai `.wnbk`-tiedostojen salasanoja.

**Kirjaudu ulos** profiilissasi säilyttää tämän tilin avaimet laitteen holvissa, joten voit kirjautua uudelleen tilinäkymästä. Etäallekirjoittajan kohdalla se poistaa tallennetun allekirjoittajaistunnon ja yrittää etäuloskirjautumista; pidä allekirjoittaja saatavilla myöhempää yhteyttä varten.

> **Ennen tilin poistamista:** Tilirivin roskakoritoiminto poistaa pysyvästi sen avaimet ja paikalliset keskustelut tältä laitteelta. Se ei kerro ryhmille, että tili on poistunut. Varmuuskopioi identiteetti ensin; avaimen varmuuskopio ei kumoa paikallisen keskustelun tilan menetystä.

Tilin roskakoritoiminto avaa **Remove this account?** (poistetaanko tämä tili?) -ikkunan; **Poista** vahvistaa sen. Käytä sen sijaan **Kirjaudu ulos** -toimintoa, jos haluat säilyttää tilin paikalliset tiedot.

> **Ennen holvin poistamista:** **Delete this vault** (poista tämä holvi) salasananäytössä tyhjentää holvin pysyvästi. Se ei palauta salasanaa. Se poistaa holvin ja siihen sidotun lähetysjonon, mediavälimuistin, tarrat ja tallennetut GIF-tiedot. `.wnbk`-varmuuskopio ei korvaa näitä salaisuuksia. Salasanan palautusta, joka säilyttäisi ne, ei ole.

Älä käytä **Confirm: delete this vault** (vahvista holvin poistaminen) -toimintoa väärän salasanan vianmääritykseen. Jos olet kadottanut salasanan, säilytä nykyiset sovellustiedot ja tarkista erilliset identiteetti- tai allekirjoittajavarmuuskopiosi, ennen kuin nollaat mitään. Apua ongelman kuvaamiseen saat sivulta [Käyttöongelmat](/docs/troubleshooting/access).
