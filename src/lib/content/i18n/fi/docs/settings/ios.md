# iOS:n asetukset

## Asetusten asettelu

Asetusten yläosassa näkyvät profiilisi ja enintään kolme muuta sisäänkirjautunutta profiilia, ja merkintä +luku, kun niitä on enemmän. Myös **Vaihda profiilia** ja **Lisää profiili** ovat tässä. Näkymän alaosassa ovat **Poista profiili** ja **Kirjaudu ulos**, ja siellä näkyy myös sovelluksen versio (White Noise · versio).

<figure><a href="/docs/ios/settings.svg"><img src="/docs/ios/settings.svg" alt="iOS:n asetukset, joissa näkyvät synteettinen profiili ja tärkeimmät asetuskohteet." loading="lazy" width="1206" height="2240" /></a><figcaption class="type-small">Profiilisi ja Lisää profiili näkyvät pääasetusten yläpuolella. Tässä esimerkissä on yksi sisäänkirjautunut profiili. Suurenna kuva valitsemalla se.</figcaption></figure>

## Profiilit

- **Vaihda profiilia** antaa valita sisäänkirjautuneen profiilin tai lisätä uuden.
- **Profiili** näyttää Nimesi ja Tietoja-tekstisi sekä Vahvistetun Nostr-osoitteen (osoite, kuten name@example.com). Muuta niitä napauttamalla **Muokkaa** ja tallenna napauttamalla **Valmis**. Jos tallennus epäonnistuu, napauta **Yritä uudelleen**. Katso [Profiilit](/docs/using/profiles/ios).
- Napauta **profiilikorttiasi asetusten yläosassa**, niin **Jaa ja yhdistä** avautuu. **Jaa** näyttää QR-koodisi ja jakamistoiminnot; **Yhdistä** skannaa jonkun toisen profiilin QR-koodin. Tämä ei ole erillinen Asetusten rivi.
- **Profiilin avaimet** näyttää julkisen `npub`-avaimesi ja yksityisen avaimen varmuuskopioinnin hallintalaitteet: **Varmuuskopioi salasanalla** tai **Varmuuskopioi ilman salasanaa**. Yksityisen avaimen näyttäminen tai kopioiminen vaatii vahvistuksen. Katso [Henkilöllisyys ja avaimet](/docs/settings/identity).
- **Releet** sisältää Tilin releet ja Saapuvien viestien releet. Katso [Releet](/docs/settings/relays).

## Ulkoasu

| Hallintalaite | Vaikutus |
|---|---|
| Teema | Seuraa laitteesi ulkoasua tai käytä aina vaaleaa tai tummaa teemaa. |
| Tiheys | Valitse **Tiivis**, **Normaali** tai **Väljä** väli. |
| Kieli | **Järjestelmä** seuraa laitteesi kieltä. Muut valinnat päivittävät White Noisen heti. |
| Näytä linkkien esikatselut | Näyttää keskusteluissa olevien linkkien otsikon ja kuvan. Esikatselun lataaminen paljastaa IP-osoitteesi linkitetylle verkkosivustolle ja sivustolle, joka isännöi sen kuvaa. |
| Sanele pitämällä painettuna | iOS 26:ssa tai uudemmassa pidä viestikenttää painettuna näppäimistön ollessa piilossa ja vapauta lähettääksesi tunnistetun tekstin. Oletuksena päällä; **Sanelu**-osiossa näkyy myös **Puhemalli**-tila ja tarvittaessa **Lataa puhemalli**. |

Return lisää uuden rivin; tässä koontiversiossa ei ole **Return Key Sends** -kytkintä. Sanelu litteroi puheen tällä laitteella tallentamatta tai lähettämättä sen ääntä, mutta iOS voi ladata puhemallin Applelta. Peruuttamisesta, lukitsemisesta, tuetuista kielistä ja vapautuksella lähettämisestä kerrotaan kohdassa [Sanele pitämällä painettuna](/docs/using/messages/ios#hold-to-dictate).

<figure><a href="/docs/ios/appearance.svg"><img src="/docs/ios/appearance.svg" alt="Ulkoasun asetukset: Järjestelmä-teema, Normaali tiheys, Kieli ja Näytä linkkien esikatselut pois päältä." loading="lazy" width="1206" height="2280" /></a><figcaption class="type-small">Valitse tässä teema, tiheys ja kieli. Linkkien esikatselut ovat pois päältä; Sanelu-osio on alempana. Suurenna kuva valitsemalla se.</figcaption></figure>

<figure><a href="/docs/ios/dictation.svg"><img src="/docs/ios/dictation.svg" alt="Sanelun asetukset: Sanele pitämällä painettuna päällä, Puhemalli Valmis ja ohje: vapauta lähettääksesi, liu'uta ylös lukitaksesi tai vasemmalle peruuttaaksesi." loading="lazy" width="1206" height="780" /></a><figcaption class="type-small">Ulkoasu sisältää iOS 26:ssa tai uudemmassa Sanele pitämällä painettuna -asetuksen ja Puhemallin. Valmis on simulaattorin ilmoittama mallin tila, ei varmennettu puheen litterointi. Suurenna kuva valitsemalla se.</figcaption></figure>

## Ilmoitukset

| Hallintalaite | Vaikutus |
|---|---|
| Paikalliset ilmoitukset | Kohdassa **Nykyinen profiili** luo viesti-ilmoituksia tälle iPhonelle tätä profiilia varten. Ilman Push-ilmoituksia ne voivat saapua vain, kun White Noise on aktiivinen. |
| Push-ilmoitukset | Kohdassa **Nykyinen profiili** käyttää yleistä herätesignaalia uusien viestien tarkistamiseen taustalla. Viestin tiedot pysyvät tällä iPhonella. |
| Maininnat mykistetyissä keskusteluissa | Saat ilmoituksen, kun sinut mainitaan mykistetyssä keskustelussa, vaikka sen ilmoitusasetuksena olisi Ei mitään. Koskee kaikkia tämän laitteen profiileja. |
| Ilmoitusten esikatselu | Kohdassa **Kaikki tämän laitteen profiilit** määrittää, kuinka paljon viestin tietoja ilmoitus näyttää. Katso tilat alla. |

| Esikatselutila | Esimerkki ryhmäkeskustelun viestistä |
|---|---|
| Lähettäjä ja viesti | Captain Acorn: Bring emergency snacks. |
| Vain lähettäjä | Captain Acorn sent a message |
| Yleinen | Yleinen sanamuoto, josta lähettäjä ja viesti on jätetty pois |

Jos ilmoitukset ovat pois päältä, napauta **Salli ilmoitukset** tai **Avaa Asetukset**, sen mukaan kumpaa tarjotaan, ja salli ne iOS:n Asetuksissa. Esikatselun ja mainintojen asetukset toimivat vain, kun Paikalliset ilmoitukset on otettu käyttöön ja niille on annettu lupa iOS:n Asetuksissa. **Yritä uudelleen** Push-ilmoitusten kohdalla yrittää keskeneräistä push-käyttöönottoa uudelleen. Kehittäjä-osio tulee näkyviin, kun Kehittäjätyökalut on otettu käyttöön. Katso [Ilmoitukset](/docs/using/notifications/ios).

## Datan käyttö

- **Automaattinen lataus**: Aseta Kuvat, Ääni, Videot ja Tiedostot tilaan **Ei koskaan**, **Vain Wi-Fi** tai **Wi-Fi ja mobiilidata**. Vain Wi-Fi -valinta ei lataa liitteitä automaattisesti jaetun nettiyhteyden kautta eikä vähäisen datan tilassa. **Nollaa automaattisen latauksen asetukset** tulee näkyviin oletusten muuttamisen jälkeen.
- **Lataa etä-GIFit automaattisesti**: Kun päällä, keskustelun avaaminen voi kertoa GIPHYlle IP-osoitteesi ja sen, mitä GIFiä pyydettiin. Kun pois päältä, vastaanotetut GIFit latautuvat vain, kun napautat niitä.
- **Lähetetyn median laatu**: Valitse **Normaali** tai **Korkea** kohdalle **Kuvat ja ääniviestit**. Tunnistettavat kuvan metatiedot poistetaan kummallakin tasolla. Videot lähetetään muuttamattomina; tarkista niistä tunnistettavat tiedot itse.

Tarkistettu koontiversio ei enää tarjoa vanhempaa **Download Storage** -asetusnäkymää.

## Hallitse tallennustilaa

**Hallitse tallennustilaa** näyttää, mitä tämä profiili säilyttää tällä laitteella kohdassa **Käytetty tallennustila**. Muut profiilit lasketaan erikseen.

- **Säilytä media**: Säilytä liitteet **Ikuisesti** tai ajan, joka on **1 vuosi**, **6 kuukautta** tai **30 päivää**. Lyhyempi säilytysaika poistaa heti liitteet, joiden säilytysaika on jo päättynyt. Muut liitteet poistetaan, kun niiden säilytysaika päättyy.
- **Välimuisti**: **Tyhjennä välimuisti** poistaa ladatut profiili- ja ryhmäkuvat. Ne ladataan uudelleen, kun tarvitset niitä.
- **Vapauta tilaa**: **Suurimmat liitteet** luettelee liitteet koon mukaan, ja **Poista vanhemmat liitteet** poistaa valitsemaasi ikää vanhemmat liitteet. Avaa keskustelu kohdassa **Keskustelut** napauttaaksesi **Poista kaikki liitteet** tai poistaaksesi vanhemmat liitteet vain kyseisestä keskustelusta. Pyyhkäise liitettä vasemmalle poistaaksesi sen.

Liitteet näkyvät yhä viesteissä, vaikka ladatut tiedostot poistetaan laitteelta. Voit ladata ne uudelleen, kunhan ne ovat yhä saatavilla.

Katso [Media](/docs/using/media/ios).

## Yksityisyys ja suojaus

| Hallintalaite | Vaikutus |
|---|---|
| Piilota arkaluonteinen sisältö | Piilottaa sovelluksen sisällön sovelluksenvaihtajassa ja kun iOS havaitsee näytön tallennuksen tai jakamisen. Tavalliset kuvakaappaukset toimivat edelleen. |
| Vaadi Face ID / Touch ID / Optic ID / pääsykoodi | Lukitsee White Noisen, kun poistut. Kytkimen nimi kertoo käytettävissä olevan tavan, ja laitteesi pääsykoodi toimii, kun biometrinen tunnistus ei ole käytettävissä. Aseta ensin laitteen pääsykoodi. |
| Automaattinen lukitus | Näkyy, kun lukitus on päällä. Valitse heti, 1 minuutin, 5 minuutin tai 15 minuutin kuluttua. |
| Diagnostiikka ja parannukset | Näyttää yhteenvedon jakamisvalinnastasi ja avaa diagnostiikan hallintalaitteet. Katso [iOS:n diagnostiikka](/docs/settings/ios/diagnostics). |
| Estetyt käyttäjät | Luettelee estämäsi ihmiset. Katso alla. |
| Tyhjennä sovelluksen tiedot | Kirjaa ulos jokaisen profiilin ja poistaa kaikki White Noisen tiedot tältä iPhonelta. |
| Tietosuojakäytäntö | Avaa White Noisen tietosuojakäytännön. |

> **Varoitus:** Sovelluksen tietojen tyhjennys on pysyvä. Se poistaa jokaisen profiilin ja kaikki paikalliset keskustelut, median, luonnokset, avaimet ja asetukset tältä iPhonelta. Jatkaaksesi sinun on kirjoitettava kolme vahvistussanaa täsmälleen. Varmuuskopioi ensin jokaisen profiilin yksityinen avain. Ennen tyhjentämistä noudata ohjetta [Salatun varmuuskopion tuonti](/docs/settings/identity#encrypted-backup-import) ja varmista, että pystyt palauttamaan jokaisen avaimen. Jos tyhjennys pysähtyy kesken, kirjaa virhe ylös. Käytä uudelleenyritystä tai palautustoimintoa vain, jos sovellus tarjoaa sellaisen; muuten ota yhteyttä tukeen, ennen kuin poistat sovelluksen tai yrität uudelleen.

**Estetyt käyttäjät**: Estäminen piilottaa henkilön viestit ja estää sinua lähettämästä hänelle yksityiskeskusteluissa, ja nykyinen historia säilyy. Jos poistat eston, hänen viestinsä näkyvät uudelleen ja voit lähettää hänelle. Kun estät jonkun hänen profiilistaan, **Estä ja ilmianna** ilmoittaa asiasta myös White Noise -tiimille. Katso [Yksityisyys](/docs/using/privacy/ios).

## Tekoälyagentit

Agenttisi toimii omalla koneellasi tai palvelimellasi erillisenä Marmot-tilinä, ja keskustelet sen kanssa täällä kuten minkä tahansa yhteystiedon kanssa. Näkymässä on **Connectorit**-luettelo ja **Manuaalinen käyttöönotto**. Myös **Agentin connector-ohjeet** ovat täällä. Jokainen kehote sisältää npubisi, joka on julkinen avaimesi, ja yksityinen avaimesi pysyy kaikkien kehotteiden ulkopuolella. Agentin on selitettävä, mitä liitin tekee, ja pyydettävä hyväksyntäsi, ennen kuin se asentaa mitään. Käytä vain agenttia, jota itse ylläpidät ja johon luotat.

## Tuki ja lahjoitus

- **Keskustele tuen kanssa** avaa keskustelusi White Noise Supportin kanssa. Jos se epäonnistuu, napauta **Yritä uudelleen**.
- **Lahjoita** tukee Internet Privacy Foundationia (IPF). Voit antaa **Kerran** tai **Kuukausittain**. Näkymä voi näyttää viimeaikaista laskutustoimintaa, kaikki Maksut, laskut ja **Hallitse kuukausilahjoitusta**, ja se kertoo, kun Apple Pay ei ole käytettävissä. Jos lahjoitushistorian käyttö ei ole enää saatavilla tällä laitteella, uusi lahjoitus ei palauta aiempia maksuja.

## Kehittäjätyökalut

**Kehittäjätyökalut** on tarkoitettu vain kehitykseen ja testaukseen. **Kehittäjätyökalut**-kytkin ottaa tekniset työkalut käyttöön tälle profiilille.

- **App Review -demo** luo Johnny Appleseedin toiseksi profiiliksi ja julkaisee oikeita profiili-, KeyPackage-, ryhmä- ja viestitapahtumia releidesi kautta. **Tyhjennä tallennettu demon käyttöönotto** jättää profiilit ja jo julkaistut tapahtumat paikoilleen.
- **Virheenkorjaustila** lisää keskusteluihin teknisiä tietoja. **Virheenkorjaustapahtumat** ja **Käynnistyksen diagnostiikka** on myös lueteltu täällä.
- **Avainpaketit** ja **Karanteenissa olevat ryhmät** ovat myös täällä. Karanteenissa olevissa ryhmissä **Yritä palautusta uudelleen** säilyttää historiasi ja validoinnin ennallaan, ja ryhmäsi jäsenyys pysyy samana.
- **Diagnostiikkalokit** antaa viedä audit-lokit. Katso [iOS:n diagnostiikka](/docs/settings/ios/diagnostics).

## Kirjaudu ulos ja poista profiili

Molemmat toiminnot ovat pääasetusnäkymän alareunassa, ja ne koskevat aktiivista profiilia.

- **Kirjaudu ulos** avaa valintaikkunan. Kun **Tyhjennä paikalliset tiedot** on pois päältä, profiilisi ja keskustelusi pysyvät tällä laitteella; napauta **Kirjaudu ulos**. Kun se on päällä, tämän profiilin keskustelut, media ja salainen avain poistetaan tältä laitteelta ja poistut ryhmistäsi. Kirjoita profiilin nimi kenttään **Profiilin nimi** ja napauta sitten **Kirjaudu ulos ja poista tiedot**. Jos uloskirjautuminen epäonnistuu, valintaikkunassa lukee Uloskirjautuminen epäonnistui. Yritä uudelleen.
- **Poista profiili** kirjaa sinut ulos ja poistaa pysyvästi tämän profiilin keskustelut, median, luonnokset, salaisen avaimen ja paikalliset asetukset tältä laitteelta. Poistut ryhmistäsi, eikä se vaikuta muihin profiileihisi. Kirjoita profiilin nimi kenttään **Profiilin nimi** ottaaksesi painikkeen käyttöön. Jos se epäonnistuu, näkymässä lukee Profiilia ei voitu pyyhkiä.

Muiden ihmisten tai itsenäisten releiden hallussa olevat viestien ja profiilitietojen kopiot voivat säilyä. Siivous voi kestää jopa minuutin: pidä White Noise auki, kunnes se on valmis. Tarkista **Siivouksen tiedot**, jos jotakin siivousta ei voitu suorittaa loppuun. Jos muita profiileja on kirjautuneena, valitse yksi jatkaaksesi; muuten käytä **Kirjaudu sisään**. Tallennettu profiili kohdassa **Valmis kirjautumaan** tarvitsee yhä yksityisen avaimensa.

Lue [Henkilöllisyys ja avaimet](/docs/settings/identity) ennen kuin käytät kumpaakaan.

## Miten iOS eroaa Androidista

| Aihe | iOS | Android |
|---|---|---|
| Teema | Laite, vaalea tai tumma | Lisäksi AMOLED, toimintoväri ja keskustelukuplien värit |
| Enter-näppäin | Return lisää uuden rivin | Enter-näppäimen toiminnan valinta, ja Shift+Enter lisää aina uuden rivin |
| Sanelu | Pidä viestikenttää painettuna iOS 26+:ssa; kytkin ja mallin tila Ulkoasussa | Erilliset sanelun asetukset |
| Mukautetut emojit ja tarrat | Kirjoituskentän **+**-valikko, emojisarjoilla ja tarrapaketeilla | Erilliset hallintalaitteet ja asetukset |
| Kansiot, ääneen lukeminen ja kääntäminen | Ei vastaavia iOS-asetuksia | Erilliset asetusnäkymät |
| Näytön yksityisyys | Piilota arkaluonteinen sisältö, ja kuvakaappaukset toimivat edelleen | Näytön suojaus estää kuvakaappaukset |
| Sovelluslukitus | Face ID/Touch ID/pääsykoodi, ja Automaattinen lukitus -viive | Laitteen näytön lukitus ja Automaattinen lukitus |
| Tietojen poistaminen | Kirjaudu ulos (valinnaisella Tyhjennä paikalliset tiedot) ja Poista profiili Asetuksissa, Tyhjennä sovelluksen tiedot kohdassa Yksityisyys ja suojaus | Kirjaudu ulos sekä Kirjaudu ulos ja tyhjennä Profiilin avaimissa |
| Virheilmoitukset | Keskustele tuen kanssa | Ilmoita virheestä (julkinen GitHub) ja Keskustele tuen kanssa |
| Lahjoitukset | Sovelluksen sisäinen kertalahjoitus tai kuukausilahjoitus | Avaa lahjoitussivun |
