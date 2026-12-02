# Asenna White Noise ja ota se käyttöön

White Noise for Android toimii Android 11:ssä tai uudemmassa. Asennuksen jälkeen voit luoda uuden profiilin tai kirjautua sisään Nostr-identiteetillä, joka sinulla jo on.

## Hanki sovellus

1. Androidilla suosittelemme asentamaan White Noisen [Zapstoresta](https://zapstore.dev/apps/dev.ipf.whitenoise.android).
2. Valitse White Noisen sivulla **Lataa** ja noudata Zapstoren asennusohjeita. Jos Zapstoressa ei ole puhelimellesi sopivaa versiota, käytä jotakin muuta latausvaihtoehtoa.
3. Jos haluat käyttää Google Playta tai ladata sovelluksen GitHubista, katso nämä vaihtoehdot sivulta [Lataa](/download).
4. Avaa White Noise, niin pääset tervetulonäkymään.

**Odotettu tulos:** tervetulonäkymässä on **Rekisteröidy** ja **Kirjaudu sisään**. Jos sovellus ilmoittaa yhteysongelmasta, muodosta yhteys Wi-Fiin tai mobiilidataan ja napauta **Yritä uudelleen**.

<figure><a href="/docs/android/welcome.svg"><img src="/docs/android/welcome.svg" alt="Tervetulonäkymä, jossa on vaihtoehdot Kirjaudu sisään ja Rekisteröidy." loading="lazy" width="360" height="160" /></a><figcaption class="type-small">Valitse Rekisteröidy uutta profiilia varten tai Kirjaudu sisään, jos sinulla on jo identiteetti. Suurenna kuva valitsemalla se.</figcaption></figure>

## Luo uusi profiili

**Ennen kuin rekisteröidyt, huomaa, että profiilisi on julkinen.** Kaikki verkossa näkevät julkaisemasi tiedot, myös kuvasi, joten harkitse lempinimen käyttöä oikean nimesi sijaan.

1. Napauta tervetulonäkymässä **Rekisteröidy**, niin **Rekisteröidy**-lomake aukeaa.
2. Tarkista **Nimi**, jonka muut näkevät. White Noise täyttää kenttään luodun nimen. Muokkaa sitä tai napauta **Ehdota nimeä**, jos haluat toisen. Jos tyhjennät kentän, White Noise julkaisee luodun nimen.
3. Halutessasi lisää **Tietoja**-teksti tai napauta **Lisää kuva** ja valitse **Valitse kuvia** tai **Valitse tiedostoja**. **Etsi kuva verkosta** lähettää hakusi ja IP-osoitteesi DuckDuckGolle ja kuvia isännöiville palvelimille, joten voit välttää tämän valitsemalla kuvan laitteeltasi. Voit säätää kuvaa valinnoilla **Vaihda kuva** ja **Poista kuva**.
4. Napauta **Rekisteröidy** ja odota, kun White Noise näyttää tekstit **Luodaan identiteettiä**, **Lähetetään…** ja **Julkaistaan profiilia…**.

<figure><a href="/docs/android/sign-up.svg"><img src="/docs/android/sign-up.svg" alt="Rekisteröidy-lomake, jossa on Lisää kuva ja tyhjä Nimi-kenttä." loading="lazy" width="360" height="365" /></a><figcaption class="type-small">Lisää profiilikuva, jos haluat, ja kirjoita sitten nimi, jonka muut näkevät. Suurenna kuva valitsemalla se.</figcaption></figure>

Jos identiteetin luominen keskeytyy, tarkista yhteytesi ja napauta **Rekisteröidy** uudelleen. Jos identiteettisi luotiin mutta kuvan lähetys tai profiilin julkaisu keskeytyi kesken, napauta **Yritä uudelleen**, jolloin sama identiteetti säilyy. Voit myös valita **Jatka ilman näitä muutoksia**, jolloin identiteetti säilyy; muokkaa profiiliasi myöhemmin sivun [Profiilit](/docs/using/profiles/android) ohjeilla.

## Kirjaudu sisään olemassa olevalla identiteetillä

Jos sinulla on salattu varmuuskopio, noudata ensin ohjetta [Salatun varmuuskopion tuonti](/docs/settings/identity#encrypted-backup-import).

Nostr-identiteetissä on kaksi avainta: julkinen avaimesi (npub) on osoite, jonka jaat muille, ja yksityinen avaimesi (nsec) kirjaa sinut sisään. Pidä nsec salassa, sillä jokainen, jolla se on, voi toimia nimissäsi.

1. Napauta tervetulonäkymässä **Kirjaudu sisään**, niin yksityisen avaimen lomake aukeaa.
2. Liitä tai kirjoita nsec kenttään **Anna yksityinen avain**. Jos haluat skannata sen, napauta **Skannaa QR-koodi** ja salli kameran käyttö.
3. Napauta **Kirjaudu sisään** ja odota, kun näkyvissä on **Kirjaudutaan sisään…**. Sen jälkeen White Noise viimeistelee tilisi käyttöönoton. Kun kirjautuminen onnistuu, avainkenttä ja leikepöytä tyhjennetään.

<figure><a href="/docs/android/sign-in.svg"><img src="/docs/android/sign-in.svg" alt="Kirjaudu sisään -lomake, jossa on tyhjä yksityisen avaimen kenttä ja QR-skannauspainike." loading="lazy" width="360" height="235" /></a><figcaption class="type-small">Yksityisen avaimen kenttään syötetään nsec. QR-painike avaa skannerin. Suurenna kuva valitsemalla se.</figcaption></figure>

**Kirjaudu sisään Amberilla** näkyy vain, kun Amber-allekirjoitussovellus on asennettu. Napauta sitä, hyväksy identiteettipyyntö allekirjoittajassasi (vaihe 1/2) ja allekirjoita sitten identiteettitodiste (vaihe 2/2). Jos Amber ilmoittaa, että kirjautuminen peruttiin, aloita alusta tervetulonäkymästä.

Jos tällä laitteella on tallennettuja profiileja, tervetulonäkymässä on **Jatka käyttäjänä** ja profiilin nimi tai **Valitse profiili**.

Kirjautumisviestit ja toimintaohjeet:

- **Tämä on julkinen avain. Kirjaudu sisään syöttämällä salainen avaimesi (nsec).** Korvaa npub nsec-avaimellasi.
- **Tämä ei näytä kelvolliselta nsec- tai npub-avaimelta.** Tarkista kirjoitusvirheet tai puuttuvat merkit.
- **Kirjautuminen tällä avaimella ei onnistunut. Tarkista se ja yritä uudelleen.** Tämä näkyy myös salatulla avaimella, joka alkaa merkeillä `ncryptsec1` ja jota tämä näkymä ei voi tuoda.
- **Tilin käyttöönotto jäi kesken. Jatka sitä napauttamalla Kirjaudu sisään uudelleen.** tai **Tilin käyttöönotto on vielä kesken. Viimeistele se napauttamalla Kirjaudu sisään uudelleen.** Napauta **Kirjaudu sisään** uudelleen.
- **Tilin tila oli odottamaton, joten kirjautuminen keskeytettiin. Mitään ei muutettu.** Katso [Käyttöongelmat](/docs/troubleshooting/access).

Jos yhteyttä ei ole, White Noise ilmoittaa **Ei internetyhteyttä** ja pyytää muodostamaan yhteyden ja yrittämään uudelleen.

## Viimeistele tilin käyttöönotto

Jos **Kirjaudu sisään** pysyy auki kirjautumisen jälkeen, White Noise tarkistaa tiliäsi vaiheittain. Edistymispalkki näyttää nykyisen vaiheen, ja sivulla näkyy yksi päätös kerrallaan. Tarkistukset kattavat profiilisi, seurattavien listan, luku- ja kirjoitusreleet, saapuvien viestien releet, laitteen käytön ja viestiavaimet. Näet tekstin **Yhdistetään tiliäsi…**, nykyisen vaiheen (**Vaihe X/Y**) ja kuinka monta vaihetta on valmiina. Jotkin tarkistukset kestävät pidempään. Napauta **Tiedot**, niin näet jokaisen tarkistuksen kohdassa **Käyttöönoton tarkistukset** tilalla, kuten **Odottaa**, **Tarkistetaan**, **Valmis**, **Vaatii huomiota**, **Yritä uudelleen**, **Odotetaan allekirjoittajaa** tai **Ohitettu**. **Muut vaihtoehdot** -kohdassa on lisää toimintoja.

Jos näkyviin tulee relepäätös, napauta **Tarkista ehdotetut muutokset** tai **Muokkaa releitä** ja tutki ehdotettuja luku- ja kirjoituslistoja. Suositukset säilyttävät nykyiset releet, mutta oma lista poistaa merkinnät, jotka jätät pois. Muutokset voivat vaikuttaa muihin Nostr-sovelluksiisi, joten tarkista listat ennen kuin valitset **Tallenna**. Valitse **Hylkää muutokset**, jos et halua julkaista niitä.

<figure><a href="/docs/android/setup-relays.svg"><img src="/docs/android/setup-relays.svg" alt="Tilin käyttöönoton vaihe 3/6, luku- ja kirjoitusreleet, esimerkkireleluetteloineen sekä Tallenna ja Hylkää muutokset." loading="lazy" width="360" height="665" /></a><figcaption class="type-small">Tarkista ehdotetut luku- ja kirjoitusreleet ja tallenna ne tai hylkää muutokset. Suurenna kuva valitsemalla se.</figcaption></figure>

Profiilipäätös (**Lisätäänkö profiili?**) tarjoaa vaihtoehdot **Lisää profiili** ja **Jatka ilman profiilia**. Profiilin lisääminen päivittää profiilisi myös muissa Nostr-sovelluksissa.

<figure><a href="/docs/android/setup-checklist.svg"><img src="/docs/android/setup-checklist.svg" alt="Tilin käyttöönotto vaiheessa 1/6, Profiili, vaihtoehtoina Jatka ilman profiilia ja Lisää profiili." loading="lazy" width="360" height="380" /></a><figcaption class="type-small">Tilin käyttöönotossa kysytään, lisätäänkö profiili. Voit jatkaa ilman sitä ja lisätä sen myöhemmin. Suurenna kuva valitsemalla se.</figcaption></figure>

Seuraavaksi tulee **Keskustelut tällä laitteella** (näkyy myös nimellä **Yksi puhelin tiliä kohden**). Keskustelut eivät synkronoidu puhelinten välillä, joten käytä tiliä kerrallaan vain yhdellä puhelimella. Jos White Noise löytää viestiavaimia toisesta sovelluksesta tai laitteesta, tämä laite saa omat erilliset keskustelunsa, toisessa sovelluksessa olevat keskustelut jäävät sinne, ja uusi keskustelu kanssasi voi saapua kumpaan tahansa sovellukseen. Jos tarkistus ei onnistu, siitä kerrotaan ja annetaan sama varoitus. Lue varoitus ja jatka sitten napauttamalla painiketta, jolla vahvistat ymmärtäväsi sen.

<figure><a href="/docs/android/setup-device.svg"><img src="/docs/android/setup-device.svg" alt="Tilin käyttöönoton vaihe 5/6, Keskustelut tällä laitteella, jossa kerrotaan, että toisen sovelluksen keskustelut jäävät sinne, sekä painikkeet vahvistamiseen ja jatkamiseen tai Tietojen katsomiseen." loading="lazy" width="360" height="500" /></a><figcaption class="type-small">Käyttöönotossa kerrotaan, että tämä laite pitää omat keskustelunsa, kun tilillä on jo viestiavaimia toisesta sovelluksesta tai laitteesta. Suurenna kuva valitsemalla se.</figcaption></figure>

Jos releeseen ei saada yhteyttä tai allekirjoittaja tarvitaan, valitse **Kokeile toista hakurelettä** tai **Yhdistä allekirjoittaja uudelleen**. Jos käyttöönotto pysähtyy, napauta **Jatka tarkistuksia**. Voit lopettaa valitsemalla **Peruuta käyttöönotto**.

Kun kaikki tarkistukset ovat valmiita, White Noise näyttää tekstin **Avataan keskustelujasi…**; napauta **Avaa keskustelut**, jos se jää odottamaan. Jos haluat poistua aikaisin, valitse **Viimeistele myöhemmin**: edistymisesi tallentuu, ja voit viimeistellä käyttöönoton valitsemalla tämän tilin uudelleen. Kaikki jo julkaistu pysyy releillä.

<figure><a href="/docs/android/setup-ready.svg"><img src="/docs/android/setup-ready.svg" alt="Avataan keskustelujasi -viesti ja Avaa keskustelut -painike." loading="lazy" width="360" height="135" /></a><figcaption class="type-small">Kaikkien kuuden vaiheen jälkeen käyttöönotto avaa keskustelusi. Suurenna kuva valitsemalla se.</figcaption></figure>

## Valitse, jaetaanko diagnostiikkaa

Kun käyttöönotto on valmis, keskustelujesi päälle avautuu **Auta parantamaan White Noisea**. Siinä on kaksi kytkintä, jotka ovat pois päältä, kunnes kytket ne päälle:

- **Jaa käyttötiedot**: toimintojen käyttö ja sovelluksen suorituskyky.
- **Jaa diagnostiikkalokit**: viestinnän tekniset tiedot.

Vahvistuspainiketta ei ole. Valinta tallentuu, kun suljet näkymän, ja jos suljet sen valitsematta mitään, molemmat tallentuvat pois päältä. Voit muuttaa tätä myöhemmin kohdassa **Asetukset** > **Yksityisyys ja suojaus** > **Diagnostiikka ja parannukset**; katso [Yksityisyys](/docs/using/privacy/android#diagnostics).

## Palauta keskeneräinen käyttöönotto

White Noise tarjoaa kaksi palautusvaihtoehtoa, eikä kumpikaan palauta aiempaa keskusteluhistoriaa.

- **Palauta** näkyy **Palautetaanko tämä tili?** -kehotteessa, kun aiempi kirjautuminen keskeytyi. Palautus tyhjentää keskeneräisen käyttöönoton ja yrittää kirjautua uudelleen. Jo julkaistut kutsuavaimet voivat jäädä releille. **Peruuta** sulkee kehotteen eikä muuta mitään.
- **Palauta käyttöönotto** näkyy kohdassa **Palautetaanko kirjautumisen käyttöönotto?** tallennetulla profiililla, jonka käyttöönotto vaatii korjausta. Se kirjaa kyseisen profiilin ulos ja tyhjentää keskeneräiseksi jääneen käyttöönoton, joten sinun on kirjauduttava itse uudelleen profiilin yksityisellä avaimella. Kaikki jo releille julkaistu jää sinne, eikä mitään uutta julkaista. Sen jälkeen White Noise ilmoittaa **Käyttöönotto tyhjennetty. Kirjaudu uudelleen tämän profiilin yksityisellä avaimella.**

Jos kirjautuminen keskeytyy, koska tilin tila on odottamaton, White Noise ilmoittaa, ettei mitään muutettu. Lisäapua saat sivulta [Käyttöongelmat](/docs/troubleshooting/access).
