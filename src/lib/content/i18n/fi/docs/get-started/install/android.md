# Asenna White Noise ja ota se käyttöön

White Noise for Android toimii Android 11:ssä tai uudemmassa. Asennuksen jälkeen voit luoda uuden profiilin tai kirjautua sisään Nostr-identiteetillä, joka sinulla jo on.

## Hanki sovellus

1. Hanki White Noise [Zapstoresta](https://zapstore.dev/apps/dev.ipf.whitenoise.android), jota suosittelemme, tai vaihtoehtoisesti [Google Playsta](https://play.google.com/store/apps/details?id=dev.ipf.whitenoise.android) tai [GitHubista](https://github.com/marmot-protocol/whitenoise-android/releases/latest).
2. Zapstore ja Google Play: asenna sovellus White Noisen sivulta. Jos kaupassa ei ole puhelimellesi sopivaa versiota, käytä jotakin muuta vaihtoehtoa.
3. GitHub: lataa `.apk`-päätteinen tiedosto ja avaa se. Android saattaa pyytää sinua sallimaan asennukset selaimestasi.
4. Avaa White Noise.

**Odotettu tulos:** ensimmäisellä kerralla sovellus avautuu kutsuvaan näkymään, jossa sinulle on jo valmiina satunnainen nimi, kuten ”Scarlet Penguin”. Katso [White Noisen avaaminen ensimmäistä kertaa](#first-time-opening-white-noise). Jos olet edelleen kirjautuneena sisään, keskustelusi avautuvat heti. Jos olet käyttänyt sovellusta aiemmin tai puhelimessasi on jo sen tietoja, mutta olet kirjautunut ulos, näet tervetulonäkymän, jossa näkyvät **Rekisteröidy** ja **Kirjaudu sisään**. Jos sovellus ilmoittaa yhteysongelmasta, muodosta yhteys Wi-Fi- tai mobiiliverkkoon ja napauta **Yritä uudelleen**.

<figure><a href="/docs/android/welcome.svg"><img src="/docs/android/welcome.svg" alt="Tervetulonäkymä, jossa on vaihtoehdot Kirjaudu sisään ja Rekisteröidy." loading="lazy" width="360" height="160" /></a><figcaption class="type-small">Valitse Rekisteröidy uutta profiilia varten tai Kirjaudu sisään, jos sinulla on jo identiteetti. Suurenna kuva valitsemalla se.</figcaption></figure>

## White Noisen avaaminen ensimmäistä kertaa

Kun avaat White Noisen ensimmäistä kertaa, sinulle on jo valmiina satunnainen nimi, kuten ”Scarlet Penguin”. Näytöllä lukee **Voit alkaa jutella. Kyllä, näin nopeasti.** Mitään ei vielä luoda eikä julkaista.

**Nimi tulee osaksi julkista profiiliasi heti, kun White Noise luo tilisi.** Jos haluat vaihtaa nimen ennen tilin luomista, avaa **Vaihda nimi** napauttamalla tervehdystä. Muokkaa kenttää **Nimi** tai pyydä uutta ehdotusta ja napauta **Tallenna**. Nimi tallennetaan vain tälle laitteelle siihen asti, kunnes tili luodaan.

Seuraavat valinnat luovat tilin, julkaisevat nimen ja jatkavat sitten valitsemaasi toimintoon:

- **Jaa yhteystietosi**
- **Uusi ryhmä**
- **Juttele tiimin kanssa**
- **Hae nimellä** sivulla **Etsi ihmisiä**
- Liittämäsi tai skannaamasi yhteystiedon avaaminen sivulla **Etsi ihmisiä**

**Etsi ihmisiä**, **Tutustu sovellukseen**, asetuspainike ja **Käytä nykyistä tiliä** eivät luo tiliä. Syötä sivulla **Etsi ihmisiä** npub tai yhteystietolinkki kenttään **Yhteystietolinkki tai julkinen avain**, tai napauta **Skannaa QR-koodi**. Kenttä ei hyväksy yksityistä avainta ja näyttää viestin **Pidä kirjautumistietosi salassa. Käytä julkista avainta tai yhteystietolinkkiä.**

Tilin luonnin aikana White Noise näyttää viestin **Tiliäsi luodaan…**. Jos tilin luominen epäonnistuu, näet viestin **Tilin luominen epäonnistui. Yritä uudelleen tai kirjaudu tilille, joka sinulla jo on.** Jatka valitsemaasi toimintoa napauttamalla **Yritä uudelleen** tai kirjaudu sisään.

Jos sinulla on jo tili, napauta **Käytä nykyistä tiliä**. Katso [Kirjaudu sisään olemassa olevalla identiteetillä](#sign-in-with-an-existing-identity).

## Luo uusi profiili

**Ennen kuin rekisteröidyt, huomaa, että profiilisi on julkinen.** Kaikki verkossa näkevät julkaisemasi tiedot, myös kuvasi, joten harkitse lempinimen käyttöä oikean nimesi sijaan.

1. Napauta tervetulonäkymässä **Rekisteröidy**, niin **Rekisteröidy**-lomake aukeaa.
2. Tarkista ehdotettu **Nimi**, jonka muut näkevät. Muokkaa nimeä tai napauta **Ehdota nimeä**, jos haluat toisen. Jos tyhjennät kentän, White Noise julkaisee luomansa nimen.
3. Voit halutessasi kirjoittaa kuvauksen kenttään **Tietoja** tai napauttaa **Lisää kuva** ja valita **Valitse kuvista** tai **Valitse tiedostoista**. **Etsi kuva verkosta** lähettää hakusi ja IP-osoitteesi DuckDuckGolle ja kuvia tarjoaville palvelimille. Voit välttää tämän valitsemalla kuvan laitteeltasi. Voit muuttaa kuvaa valinnoilla **Vaihda kuva** tai **Poista kuva**.
4. Napauta **Rekisteröidy** ja odota, kun White Noise näyttää tekstit **Luodaan identiteettiä**, **Lähetetään…** ja **Julkaistaan profiilia…**.

<figure><a href="/docs/android/sign-up.svg"><img src="/docs/android/sign-up.svg" alt="Rekisteröidy-lomakkeessa näkyy Lisää kuva, nimellä ”Scarlet Penguin” täytetty Nimi-kenttä ja Ehdota nimeä -painike." loading="lazy" width="1080" height="1400" /></a><figcaption class="type-small">White Noise ehdottaa satunnaista nimeä. Voit pitää sen tai kirjoittaa minkä tahansa haluamasi nimen. Kumman tahansa valitsetkin, se on nimi, jonka muut näkevät. Suurenna kuva valitsemalla se.</figcaption></figure>

Jos identiteetin luominen keskeytyy, tarkista yhteytesi ja napauta **Rekisteröidy** uudelleen. Jos identiteettisi luotiin mutta kuvan lähetys tai profiilin julkaisu keskeytyi kesken, napauta **Yritä uudelleen**, jolloin sama identiteetti säilyy. Voit myös valita **Jatka ilman näitä muutoksia**, jolloin identiteetti säilyy; muokkaa profiiliasi myöhemmin sivun [Profiilit](/docs/using/profiles/android) ohjeilla.

## Kirjaudu sisään olemassa olevalla identiteetillä

Jos sinulla on salattu varmuuskopio, noudata ensin ohjetta [Salatun varmuuskopion tuonti](/docs/settings/identity#encrypted-backup-import).

Nostr-identiteetissä on kaksi avainta: julkinen avaimesi (npub) on osoite, jonka jaat muille, ja yksityinen avaimesi (nsec) kirjaa sinut sisään. Pidä nsec salassa, sillä jokainen, jolla se on, voi toimia nimissäsi.

1. Avaa yksityisen avaimen lomake napauttamalla tervetulonäkymässä **Kirjaudu sisään** tai uudella asennuksella **Käytä nykyistä tiliä**.
2. Liitä tai kirjoita nsec kenttään **Anna yksityinen avain**. Jos haluat skannata sen, napauta **Skannaa QR-koodi** ja salli kameran käyttö.
3. Napauta **Kirjaudu sisään** ja odota, kun näkyvissä on **Kirjaudutaan sisään…**. Sen jälkeen White Noise viimeistelee tilisi käyttöönoton. Kun kirjautuminen onnistuu, avainkenttä ja leikepöytä tyhjennetään.

<figure><a href="/docs/android/sign-in.svg"><img src="/docs/android/sign-in.svg" alt="Kirjaudu sisään -lomake, jossa on tyhjä yksityisen avaimen kenttä ja QR-skannauspainike." loading="lazy" width="360" height="235" /></a><figcaption class="type-small">Yksityisen avaimen kenttään syötetään nsec. QR-painike avaa skannerin. Suurenna kuva valitsemalla se.</figcaption></figure>

**Kirjaudu sisään Amberilla** näkyy vain, kun Amber-allekirjoitussovellus on asennettu. Napauta sitä, hyväksy identiteettipyyntö allekirjoittajassasi (vaihe 1/2) ja allekirjoita sitten identiteettitodiste (vaihe 2/2). Jos Amber ilmoittaa, että kirjautuminen peruttiin, aloita alusta tervetulonäkymästä.

Jos tälle laitteelle on tallennettu profiili, tervetulonäkymässä on **Jatka käyttäjänä** tai **Valitse profiili**.

Jos toinen laitteesi on poistanut tallennetun profiilin linkityksen tähän laitteeseen, tervetulonäkymä tarjoaa profiilin poistamista tältä laitteelta. Poistaminen tyhjentää profiilin keskustelut ja tiedot tältä laitteelta. Muut laitteesi säilyttävät tietonsa. Jos syötät kyseisen profiilin yksityisen avaimen kirjautuaksesi sisään, White Noise pyytää ensin vahvistusta ja tarjoaa vaihtoehdon **Poista ja kirjaudu sisään**. Katso [Linkitetyt laitteet](/docs/using/devices/android#when-this-device-is-unlinked).

### Kirjaudu sisään etäallekirjoittajalla

Etäallekirjoittaja säilyttää yksityisen avaimesi allekirjoitussovelluksessa tai toisella laitteella. White Noise pyytää sitä hyväksymään jokaisen toiminnon. Pidä `bunker://`-linkki salassa, sillä se toimii kuten salasana. White Noise ei näytä eikä tallenna linkkiä.

1. Napauta yksityisen avaimen lomakkeella **Käytä etäallekirjoittajaa**. Jos syötät avainkenttään `bunker://`-linkin ja napautat **Kirjaudu sisään**, White Noise avaa näkymän **Etäallekirjoittaja** ja käyttää antamaasi linkkiä.
2. Valitse **Käytä bunker-linkkiä**, liitä tai skannaa allekirjoittajasi linkki ja napauta **Jatka**. Voit myös valita **Näytä yhteyskoodi**, jolloin allekirjoittajasi voi skannata koodin tältä näytöltä. Yhteyskoodi tavoittaa allekirjoittajasi releiden `relay.nsec.app` ja `nos.lol` kautta.
3. Tarkista näkymässä **Salli tämä allekirjoittaja**, mitä käyttöoikeuksia White Noise pyytää allekirjoittajalta. Näet kaikki oikeudet napauttamalla **Näytä kaikki käyttöoikeudet**. Kaikki oikeudet tarvitaan, ja allekirjoittajan on hyväksyttävä ne. Napauta **Hyväksy ja yhdistä**.
4. Hyväksy pyyntö allekirjoittajassa. Kun käytät bunker-linkkiä, White Noise näyttää viestin **Yhdistetään allekirjoittajaasi…**. Yhteyden muodostaminen voi kestää enintään 90 sekuntia. Jos käytät yhteyskoodia, skannaa kohdassa **Skannaa allekirjoittajallasi** näkyvä koodi tai napauta **Kopioi yhteyskoodi** ja liitä koodi allekirjoittajaan. White Noise poistaa kopioidun koodin leikepöydältä minuutin kuluttua.
5. Jos White Noise näyttää viestin **Allekirjoittajasi tarvitsee lisätarkistuksen**, napauta **Avaa hyväksyntäsivu**, viimeistele tarkistus selaimessa ja napauta sitten **Olen valmis**.

**Odotettu tulos:** White Noise näyttää viestin **Kirjaudutaan sisään…** ja jatkaa sitten tilin käyttöönottoon.

Jos allekirjoittaja hylkää pyynnön, ei vastaa ajoissa tai ei ole tavoitettavissa, napauta **Yritä uudelleen**. Jos allekirjoittaja vastasi toisen tilin puolesta, ei tue White Noisen tarvitsemaa toimintoa tai katkaisi yhteyden, mitään ei tallenneta. Napauta **Aloita alusta** ja yhdistä allekirjoittaja uudelleen.

Kirjautumisviestit ja toimintaohjeet:

- **Tämä on julkinen avain. Kirjaudu sisään syöttämällä salainen avaimesi (nsec).** Korvaa npub nsec-avaimellasi.
- **Tämä ei näytä kelvolliselta nsec- tai npub-avaimelta.** Tarkista kirjoitusvirheet tai puuttuvat merkit.
- **Kirjautuminen tällä avaimella ei onnistunut. Tarkista se ja yritä uudelleen.** Tämä näkyy myös salatulla avaimella, joka alkaa merkeillä `ncryptsec1` ja jota tämä näkymä ei voi tuoda.
- **Tilin käyttöönotto jäi kesken. Jatka sitä napauttamalla Kirjaudu sisään uudelleen.** tai **Tilin käyttöönotto on vielä kesken. Viimeistele se napauttamalla Kirjaudu sisään uudelleen.** Napauta **Kirjaudu sisään** uudelleen.
- **Tilin tila oli odottamaton, joten kirjautuminen keskeytettiin. Mitään ei muutettu.** Katso [Käyttöongelmat](/docs/troubleshooting/access).

Jos yhteyttä ei ole, White Noise ilmoittaa **Ei internetyhteyttä** ja pyytää muodostamaan yhteyden ja yrittämään uudelleen.

## Viimeistele tilin käyttöönotto

Jos **Tilin käyttöönotto** avautuu kirjautumisen jälkeen, White Noise tarkistaa tiliäsi vaiheittain. Edistymispalkki näyttää nykyisen vaiheen, ja näkymä pyytää yhtä päätöstä kerrallaan. Tarkistukset kattavat profiilisi, seurattavien luettelon, luku- ja kirjoitusreleet, saapuvien viestien releet, laitteen käytön ja viestiavaimet. Näet viestin **Yhdistetään tiliäsi…**, nykyisen vaiheen (**Vaihe X/Y**) ja valmiiden vaiheiden määrän. Jotkin tarkistukset kestävät pidempään. Napauta **Tiedot**, niin näet kunkin tarkistuksen tilan kohdassa **Käyttöönoton tarkistukset**. Tila voi olla esimerkiksi **Odottaa**, **Tarkistetaan**, **Valmis**, **Vaatii huomiota**, **Yritä uudelleen**, **Odotetaan allekirjoittajaa** tai **Ohitettu**. Lisää toimintoja on kohdassa **Muut vaihtoehdot**.

Jos sovellus pyytää päättämään releistä, napauta **Tarkista ehdotetut muutokset** tai **Muokkaa releitä** ja tarkista ehdotetut luku- ja kirjoituslistat. Suositukset säilyttävät nykyiset releet. Jos luot oman listan, siitä pois jätetyt releet poistetaan. Muutokset voivat vaikuttaa muihin Nostr-sovelluksiisi, joten tarkista listat ennen kuin valitset **Tallenna**. Jos et halua julkaista muutoksia, valitse **Hylkää muutokset**. Jos joitakin releitä ei voi käyttää, poista ne listalta valitsemalla **Poista releet, joita ei voi käyttää**. Mitään ei julkaista ennen tallennusta.

<figure><a href="/docs/android/setup-relays.svg"><img src="/docs/android/setup-relays.svg" alt="Tilin käyttöönoton vaihe 3/6, luku- ja kirjoitusreleet, esimerkkireleluetteloineen sekä Tallenna ja Hylkää muutokset." loading="lazy" width="360" height="665" /></a><figcaption class="type-small">Tarkista ehdotetut luku- ja kirjoitusreleet ja tallenna ne tai hylkää muutokset. Suurenna kuva valitsemalla se.</figcaption></figure>

Profiilipäätös (**Lisätäänkö profiili?**) tarjoaa vaihtoehdot **Lisää profiili** ja **Jatka ilman profiilia**. Profiilin lisääminen päivittää profiilisi myös muissa Nostr-sovelluksissa.

<figure><a href="/docs/android/setup-checklist.svg"><img src="/docs/android/setup-checklist.svg" alt="Tilin käyttöönotto vaiheessa 1/6, Profiili, vaihtoehtoina Jatka ilman profiilia ja Lisää profiili." loading="lazy" width="360" height="380" /></a><figcaption class="type-small">Tilin käyttöönotossa kysytään, lisätäänkö profiili. Voit jatkaa ilman sitä ja lisätä sen myöhemmin. Suurenna kuva valitsemalla se.</figcaption></figure>

Seuraavaksi avautuu **Keskustelut tällä laitteella**. Siitä näet, löysikö White Noise merkkejä siitä, että olet aiemmin kirjautunut tilille toisella laitteella tai toisessa sovelluksessa. Jos merkkejä löytyi, voit linkittää tämän laitteen kirjautumisen jälkeen ja saada keskusteluja muilta laitteiltasi. Katso [Linkitetyt laitteet](/docs/using/devices/android). Jos tarkistus jäi kesken, White Noise varoittaa, etteivät toisen sovelluksen keskustelut tule automaattisesti näkyviin tässä sovelluksessa. Vahvista, että ymmärrät ilmoituksen, niin voit jatkaa.

<figure><a href="/docs/android/setup-device.svg"><img src="/docs/android/setup-device.svg" alt="Tilin käyttöönoton vaihe 5/6, Keskustelut tällä laitteella, jossa kerrotaan, että toisen sovelluksen keskustelut jäävät sinne, sekä painikkeet vahvistamiseen ja jatkamiseen tai Tietojen katsomiseen." loading="lazy" width="360" height="500" /></a><figcaption class="type-small">Kuva versiosta 2026.11.17: käyttöönotto kertoo, etteivät toisen sovelluksen keskustelut tule näkyviin automaattisesti; versiossa 2026.12.18 voit linkittää tämän laitteen jälkikäteen. Suurenna kuva valitsemalla se.</figcaption></figure>

Jos releeseen ei saada yhteyttä tai allekirjoittaja tarvitaan, valitse **Kokeile toista hakurelettä** tai **Yhdistä allekirjoittaja uudelleen**. Jos käyttöönotto pysähtyy, napauta **Jatka tarkistuksia**. Voit lopettaa valitsemalla **Peruuta käyttöönotto**.

Kun kaikki tarkistukset ovat valmiita, White Noise näyttää tekstin **Avataan keskustelujasi…**; napauta **Avaa keskustelut**, jos se jää odottamaan. Jos haluat poistua aikaisin, valitse **Viimeistele myöhemmin**: edistymisesi tallentuu, ja voit viimeistellä käyttöönoton valitsemalla tämän tilin uudelleen. Kaikki jo julkaistu pysyy releillä.

<figure><a href="/docs/android/setup-ready.svg"><img src="/docs/android/setup-ready.svg" alt="Avataan keskustelujasi -viesti ja Avaa keskustelut -painike." loading="lazy" width="360" height="135" /></a><figcaption class="type-small">Kaikkien kuuden vaiheen jälkeen käyttöönotto avaa keskustelusi. Suurenna kuva valitsemalla se.</figcaption></figure>

Jos White Noise löysi tilin toiselta laitteelta, käyttöönoton jälkeen näkyy kysymys **Linkitetäänkö tämä laite?** Katso [Linkitä uusi laite](/docs/using/devices/android#link-a-new-device).

## Valitse, jaetaanko diagnostiikkaa

Kun olet alkanut käyttää White Noisea, keskusteluluetteloon tulee ilmoitus **Auta meitä korjaamaan virheet nopeammin**. Napauta **Tarkista ja jaa** avataksesi näkymän **Auta parantamaan White Noisea**. Molemmat jakamiskytkimet ovat aluksi pois käytöstä.

- **Jaa käyttötiedot** kertoo, mitä ominaisuuksia käytetään ja kuinka nopeasti ne toimivat.
- **Jaa diagnostiikkalokit** jakaa tietoja viestien lähetyksestä, vastaanotosta ja synkronoinnista. Ne auttavat korjaamaan toimitusvirheitä.

Vahvistuspainiketta ei ole. Valinta tallentuu, kun suljet näkymän, ja jos suljet sen valitsematta mitään, molemmat tallentuvat pois päältä. Uudessa asennuksessa White Noise säilyttää paikallisia diagnostiikkalokeja enintään 24 tuntia lähettämättä niitä, kunnes vastaat, ja valinnan **Jaa diagnostiikkalokit** ottaminen käyttöön voi lähettää laitteella jo olevia kelvollisia lokeja (katso [Milloin White Noise kysyy ensimmäisen kerran](/docs/settings/android/diagnostics#when-white-noise-first-asks)). Voit muuttaa tätä myöhemmin kohdassa **Asetukset** > **Yksityisyys ja suojaus** > **Diagnostiikka ja parannukset**; katso [Yksityisyys](/docs/using/privacy/android#diagnostics).

## Palauta keskeneräinen käyttöönotto

White Noise tarjoaa kaksi palautusvaihtoehtoa, eikä kumpikaan palauta aiempaa keskusteluhistoriaa.

- **Palauta** näkyy **Palautetaanko tämä tili?** -kehotteessa, kun aiempi kirjautuminen keskeytyi. Palautus tyhjentää keskeneräisen käyttöönoton ja yrittää kirjautua uudelleen. Jo julkaistut kutsuavaimet voivat jäädä releille. **Peruuta** sulkee kehotteen eikä muuta mitään.
- **Palauta käyttöönotto** näkyy kohdassa **Palautetaanko kirjautumisen käyttöönotto?** tallennetulla profiililla, jonka käyttöönotto vaatii korjausta. Se kirjaa kyseisen profiilin ulos ja tyhjentää keskeneräiseksi jääneen käyttöönoton, joten sinun on kirjauduttava itse uudelleen profiilin yksityisellä avaimella. Kaikki jo releille julkaistu jää sinne, eikä mitään uutta julkaista. Sen jälkeen White Noise ilmoittaa **Käyttöönotto tyhjennetty. Kirjaudu uudelleen tämän profiilin yksityisellä avaimella.**

Jos kirjautuminen keskeytyy, koska tilin tila on odottamaton, White Noise ilmoittaa, ettei mitään muutettu. Lisäapua saat sivulta [Käyttöongelmat](/docs/troubleshooting/access).
