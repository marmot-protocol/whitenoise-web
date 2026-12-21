# iOS:n asetukset

## Asetusten asettelu

Profiilikorttisi on Asetusten yläosassa. Napauta korttia tai sen vieressä olevaa QR-koodikuvaketta avataksesi **Jaa ja yhdistä**. Kortin viereen tulee lukkomerkki, kun tämä laite on valmis kvanttiturvallisesti salattuihin keskusteluihin. Napauttamalla merkkiä näet lyhyen huomautuksen, joka kertoo tämän. Katso [Kvanttiturvallinen salaus](/docs/using/groups/ios#quantum-safe-encryption).

Kortin alla näkyy **Lisää profiili**, kun vain yksi profiili on kirjautuneena. Kun profiileja on useampia, **Vaihda profiilia** näyttää enintään kolme muuta profiiliasi ja merkinnän +luku, kun niitä on enemmän.

Muut rivit on jaettu neljään ryhmään:

1. **Profiili**, **Profiilin avaimet** ja **Laitteet**
2. **Ilmoitukset** ja **Ulkoasu**
3. **Yksityisyys ja suojaus**, **Data & Storage**, **Releet** ja **Tekoälyagentit**
4. **Keskustele tuen kanssa**, **Lahjoita** ja **Kehittäjätyökalut**

**Poista profiili** ja **Kirjaudu ulos** ovat alareunassa, ja niiden jälkeen näkyy sovelluksen versio (White Noise · versio). iPadilla Asetukset avautuvat sivupalkkiin, ja **Jaa ja yhdistä** sekä **Laitteet** avautuvat pääalueelle.

<figure><a href="/docs/ios/settings.svg"><img src="/docs/ios/settings.svg" alt="iOS:n asetukset, joissa näkyvät synteettinen profiili ja Kvanttiturvallinen-merkki sekä ryhmitellyt asetukset, mukaan lukien Laitteet, Data &amp; Storage ja Tekoälyagentit." loading="lazy" width="1206" height="2420" /></a><figcaption class="type-small">Tilin ja sovelluksen hallintalaitteiden mukaan ryhmitellyt asetukset, ja Kvanttiturvallinen-merkki synteettisen profiilin vieressä. Suurenna kuva valitsemalla se.</figcaption></figure>

## Profiilit

- **Vaihda profiilia** antaa valita sisäänkirjautuneen profiilin tai lisätä uuden.
- **Profiili** näyttää Nimesi ja Tietoja-tekstisi sekä Vahvistetun Nostr-osoitteen (osoite, kuten name@example.com). Muuta niitä napauttamalla **Muokkaa** ja tallenna napauttamalla **Valmis**. Jos tallennus epäonnistuu, napauta **Yritä uudelleen**. Katso [Profiilit](/docs/using/profiles/ios).
- Napauta **profiilikorttiasi asetusten yläosassa** tai sen vieressä olevaa QR-koodikuvaketta, niin **Jaa ja yhdistä** avautuu. **Jaa** näyttää QR-koodisi ja jakamistoiminnot; **Yhdistä** skannaa jonkun toisen profiilin QR-koodin. Tämä ei ole erillinen Asetusten rivi.
- **Profiilin avaimet** näyttää julkisen `npub`-avaimesi ja yksityisen avaimen varmuuskopioinnin hallintalaitteet: **Varmuuskopioi salasanalla** tai **Varmuuskopioi ilman salasanaa**. Yksityisen avaimen näyttäminen tai kopioiminen vaatii vahvistuksen. Katso [Henkilöllisyys ja avaimet](/docs/settings/identity).
- **Laitteet** luettelee tähän profiiliin yhdistetyt laitteet ja yhdistää uusia. Katso [Laitteet](#devices).
- **Releet** sisältää Tilin releet ja Saapuvien viestien releet. Katso [Releet](/docs/settings/relays).

## Laitteet

Yhdistetty laite saa keskustelusi ja voi lukea ja lähettää viestejä nimissäsi. Yhdistä vain laite, jonka otat itse käyttöön ja joka on edessäsi. White Noise ei koskaan ota sinuun yhteyttä pyytääkseen yhdistämään laitteen tai vertaamaan emojeja, joten jos joku pyytää sinua tekemään jommankumman, kyse on huijauksesta.

Avaa **Asetukset > Laitteet**. Ensimmäisenä on **Tämä laite**, sitten **Muut laitteesi**. Jokaisella rivillä näkyvät laitteen nimi, sovellus, milloin laite oli viimeksi aktiivinen ja mahdollinen tila, kuten **Passiivinen** tai **Ei nähty 30 päivään**. Jos tätä laitetta ei ole vielä yhdistetty, näkymässä lukee **Tätä laitetta ei ole yhdistetty muihin laitteisiin.**

<figure><a href="/docs/ios/devices.svg"><img src="/docs/ios/devices.svg" alt="Laitteet-asetukset, joissa näkyvät Lisää uusi laite, Yhdistä toiseen laitteeseen, Tarkistettavat kirjautumiset ja Device Group Repair." loading="lazy" width="1206" height="2200" /></a><figcaption class="type-small">Laitteet-näkymässä näkyvät yhdistämistoiminnot, Tarkistettavat kirjautumiset ja Device Group Repair. Kuvauksen aikana ei yhdistetty yhtään laitetta. Suurenna kuva valitsemalla se.</figcaption></figure>

### Yhdistä uusi laite

Molemmissa laitteissa on oltava White Noisen ajantasainen versio, ja niiden on oltava verkossa. Laitteessa, jossa keskustelusi jo ovat, on oltava pääsykoodi, tai se ei voi näyttää emojeja. Profiililla voi olla enintään 20 laitetta.

1. Asenna uuteen laitteeseen White Noise ja kirjaudu sisään tämän profiilin yksityisellä avaimella. Jos uuden laitteen ensimmäinen käyttöönotto on vielä kesken, se tarjoutuu yhdistämään heti; katso [Yhdistä tämä iPhone](/docs/get-started/install/ios#link-this-iphone) ja jatka vaiheesta 3.
2. Avaa uudessa laitteessa **Asetukset > Laitteet**, napauta **Yhdistä toiseen laitteeseen** ja napauta sitten **Aloita yhdistäminen**. Pyyntö vanhenee 10 minuutin kuluttua.
3. Napauta laitteessa, jossa keskustelusi ovat, keskusteluluettelon **Laite haluaa yhdistää** -banneria tai pyyntöä kohdassa **Yhdistämispyynnöt** näkymässä **Asetukset > Laitteet**.
4. **Aloititko tämän itse?** pyytää vahvistamaan, että aloitit yhdistämisen itse ja että uusi laite on edessäsi. Jos molemmat pitävät paikkansa, napauta **Uusi laite on luonani**. Painike tulee käyttöön muutaman sekunnin kuluttua tai pidemmän odotuksen jälkeen, jos olet puhelussa.
5. Napauta painiketta, joka näyttää emojit, ja tunnistaudu Face ID:llä, Touch ID:llä tai pääsykoodillasi.
6. Tarkista, että molemmissa laitteissa näkyvät samat emojit samassa järjestyksessä. Napauta uudessa laitteessa **Ne täsmäävät**.
7. Laitteessa, jossa keskustelusi ovat, voit muuttaa uuden laitteen nimeä sekä kytkimiä **Lisää kaikkiin keskusteluihini** ja **Tuo keskusteluhistoria**. Molemmat ovat oletuksena päällä. Vahvista sitten, että emojit täsmäävät, niin laite yhdistetään.

Uudessa laitteessa näkyy sitten **Laite yhdistetty**, ja voit nimetä laitteen siellä painikkeella **Tallenna nimi**. Keskustelut ilmestyvät siihen sitä mukaa, kun toinen laitteesi lisää sen. Päivitystä tarvitsevat keskustelut tulevat käyttöön, kun kaikki niissä olevat päivittävät White Noisen. Katso [Yhdistetyt laitteet keskustelussa](/docs/using/groups/ios#linked-devices-in-a-chat).

**Lisää uusi laite** näkymässä **Asetukset > Laitteet** näyttää nämä vaiheet laitteessa, jossa keskustelusi ovat, ja odottaa pyyntöä. Jos tämä laite on jo yhdistetty muihin, sen yhdistäminen toiseen laitteeseen siirtää sen kyseisen laitteen luetteloon.

Jos emojit eroavat, napauta **Ne eivät täsmää**. Laitteita ei yhdistetä. Jos et odottanut erilaisia emojeja, jollakulla muulla saattaa olla yksityinen avaimesi.

Jos et aloittanut pyyntöä tai joku pyysi sinua hyväksymään sen, napauta **En aloittanut tätä** tai **Joku pyysi minua tekemään tämän**. White Noise keskeyttää yhdistämisen ja merkitsee kyseisen kirjautumisen vieraaksi.

Jos useampi laite pyytää yhdistämistä samanaikaisesti, yhtäkään niistä ei voi yhdistää. Peruuta uudessa laitteessa ja yritä uudelleen.

### Muuta yhdistettyä laitetta

Avaa laitteen tiedot napauttamalla sitä näkymässä **Asetukset > Laitteet**.

- **Nimi**: Laitteesi näkevät tämän nimen. Muokkaa sitä ja napauta sitten **Tallenna**.
- **Lisää kaikkiin keskusteluihini**: Antaa laitteidesi lisätä tämän laitteen keskusteluihin, joissa se ei vielä ole. Kytkimen poistaminen käytöstä ei poista laitetta mistään keskustelusta.
- **Tuo keskusteluhistoria**: Lähettää laitteelle aiemmat viestit, kun se lisätään keskusteluun.
- **Säilytä myös passiivisena**: Estää laitteitasi poistamasta laitetta, kun se on ollut pitkään poissa. Tätä kytkintä ei näytetä laitteelle, jota käytät.

Laitteesi merkitsevät laitteen tilaan **Passiivinen**, kun ne eivät ole kuulleet siitä noin kuukauteen. Ellet napauta **Säilytä tämä laite**, se poistetaan noin kolmen kuukauden kuluttua.

### Poista laite

Laitteen poistaminen poistaa sen laiteluettelostasi ja kaikista keskusteluista, joista sen voi poistaa, eikä se enää saa viestejä niissä keskusteluissa. Keskustelun ylläpitäjä voi poistaa sen mistä tahansa keskustelusta, jossa se vielä on. Jos haluat käyttää laitetta uudelleen, sinun on kirjauduttava siinä sisään ja yhdistettävä se uudelleen.

Avaa **Asetukset > Laitteet**, napauta laitetta, napauta **Poista laite** ja vahvista napauttamalla **Poista**.

Jos haluat poistaa laitteen, jota käytät, kirjaudu ulos niin, että **Tyhjennä paikalliset tiedot** on päällä. Katso [Kirjaudu ulos ja poista profiili](#sign-out-and-delete-profile).

Jos toinen laitteistasi poistaa tämän laitteen, näkyviin tulee **Laite irrotettu**, eikä tämä laite enää saa kyseisen profiilin viestejä. Napauta **Poista tästä laitteesta** poistaaksesi tämän profiilin tiedot täältä, tai **Myöhemmin**.

### Tarkista kirjautumiset

**Tarkistettavat kirjautumiset** luettelee tähän profiiliin tehdyt kirjautumiset, joita tämä laite ei tunnista. Tarkista uudelleen napauttamalla **Tarkista nyt**.

- Jos kirjautuminen on sinun, napauta sitä tai valitse sen toimintovalikosta vaihtoehto, jolla vahvistat ja yhdistät laitteen. Noudata sitten kyseisen laitteen ohjeita.
- **Ei nyt** jättää sen myöhemmäksi.
- **Se en ollut minä** kysyy **Merkitäänkö kirjautuminen vieraaksi?**. Laitteesi kieltäytyvät sen jälkeen yhdistämästä kyseistä kirjautumista ja varoittavat sinua siitä. Tätä on vaikea perua, joten käytä sitä vain, jos et kirjautunut siellä.
- **Ei, aloita alusta** lopettaa kysymästä aiemmista kirjautumisista. Sen jälkeen tälle laitteelle tulevat vain keskustelut, joihin sinut kutsutaan siitä eteenpäin. Voit silti yhdistää laitteen myöhemmin johonkin muista laitteistasi.

Jos näkyviin tulee **Jollakulla muulla voi olla yksityinen avaimesi**, White Noise havaitsi profiilisi toimintaa, jota se ei pystynyt jäljittämään laitteisiisi. Yksityisen avaimesi haltija voi käyttää profiiliasi. Katso [Henkilöllisyys ja avaimet](/docs/settings/identity).

### Korjaa yhdistämisen ongelmia

- **Tämä laite ei ole synkronoitu** tarkoittaa, että tämä laite ei enää pysy muiden laitteidesi tahdissa. Napauta **Nollaa ja yhdistä uudelleen** ja yhdistä laite sitten uudelleen toiseen laitteeseen.
- Kohdassa **Device Group Repair** (laiteryhmän korjaus) **Reset Device Group** (nollaa laiteryhmä) hylkää vain tämän laitteen kopion piilotetusta laiteryhmästä, joka yhdistää laitteesi. Se ei kirjaa sinua ulos, poista keskusteluja eikä poista avaimiasi. Yhdistä laitteesi sen jälkeen uudelleen.

## Ulkoasu

| Hallintalaite | Vaikutus |
|---|---|
| Teema | Seuraa laitteesi ulkoasua tai käytä aina vaaleaa tai tummaa teemaa. |
| Tiheys | Valitse **Tiivis**, **Normaali** tai **Väljä** väli. |
| Kieli | **Järjestelmä** seuraa laitteesi kieltä. Muut valinnat päivittävät White Noisen heti. |
| Kaksoisnapautusreaktio | Valitse emoji, joka lähetetään, kun kaksoisnapautat viestiä. Oletus on 👍. |
| Sanele pitämällä painettuna | iOS 26:ssa tai uudemmassa pidä viestikenttää painettuna näppäimistön ollessa piilossa ja vapauta lähettääksesi tunnistetun tekstin. Oletuksena päällä; **Sanelu**-osiossa näkyy myös **Puhemalli**-tila ja tarvittaessa **Lataa puhemalli**. |

Return lisää uuden rivin; tässä koontiversiossa ei ole **Return Key Sends** -kytkintä. Linkkien esikatselut siirtyivät kohtaan **Yksityisyys ja suojaus**; katso [Yksityisyys ja suojaus](#privacy--security). Sanelu litteroi puheen tällä laitteella tallentamatta tai lähettämättä sen ääntä, mutta iOS voi ladata puhemallin Applelta. Peruuttamisesta, lukitsemisesta, tuetuista kielistä ja sormen nostamalla lähettämisestä kerrotaan kohdassa [Sanele pitämällä painettuna](/docs/using/messages/ios#hold-to-dictate).

<figure><a href="/docs/ios/appearance.svg"><img src="/docs/ios/appearance.svg" alt="Ulkoasun asetukset: Teema, Tiheys, Kieli, Kaksoisnapautusreaktio ja Sanelu." loading="lazy" width="1206" height="2280" /></a><figcaption class="type-small">Ulkoasu hallitsee asetuksia Teema, Tiheys, Kieli, Kaksoisnapautusreaktio ja Sanelu. Suurenna kuva valitsemalla se.</figcaption></figure>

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

Avaa **Asetukset > Data & Storage** (data ja tallennustila). Se korvaa erilliset Datan käyttö- ja Hallitse tallennustilaa -rivit.

- **Chat Attachments** (keskustelujen liitteet): Valitse, kenen lähettämät kuvat, äänet, videot ja tiedostot ladataan automaattisesti: **Pois**, **Contacts** (yhteystiedot: seuraamasi ihmiset ja hyväksytyt kahdenkeskiset keskustelut) tai **Accepted Chats** (hyväksytyt keskustelut: yhteystiedot sekä kaikki hyväksytyt keskustelut ja ryhmät). Oletus on **Accepted Chats**, ja kun iOS:n lukitustila on päällä, **Pois**. Voit aina ladata median napauttamalla sitä. Sama asetus näkyy myös kohdassa **Yksityisyys ja suojaus**.
- **Automaattinen lataus**: Aseta Kuvat, Ääni, Videot ja Tiedostot tilaan **Ei koskaan**, **Vain Wi-Fi** tai **Wi-Fi ja mobiilidata**. Vain Wi-Fi -valinta ei lataa liitteitä automaattisesti jaetun nettiyhteyden kautta eikä vähäisen datan tilassa. Nämä rivit näyttävät tilan Pois, eikä niitä voi muuttaa, kun **Chat Attachments** on tilassa **Pois**. **Nollaa automaattisen latauksen asetukset** tulee näkyviin oletusten muuttamisen jälkeen.
- **Lähetetyn median laatu**: Valitse kohdassa **Lähetetty media** asetukselle **Kuvat ja ääniviestit** taso **Normaali** tai **Korkea**. Tunnistettavat kuvan metatiedot, myös sijainti, poistetaan kummallakin tasolla. Videot säilyttävät alkuperäisen laatunsa, mutta niistä poistetaan sijainti-, laite- ja päivämäärämetatiedot ennen lähettämistä, vaikka tässä näkymässä lukee, että videot lähetetään muuttamattomina.
- **Hallitse tallennustilaa**: Kohdassa **Storage** (tallennustila). Katso [Hallitse tallennustilaa](#manage-storage).

Etä-GIFien automaattinen lataus asetetaan nyt kohdassa **Yksityisyys ja suojaus**; katso [Yksityisyys ja suojaus](#privacy--security). Tarkistettu koontiversio ei enää tarjoa vanhempaa **Download Storage** -asetusnäkymää.

## Hallitse tallennustilaa

Avaa **Asetukset > Data & Storage** ja napauta kohdassa **Storage** (tallennustila) **Hallitse tallennustilaa**. Se näyttää, mitä tämä profiili säilyttää tällä laitteella kohdassa **Käytetty tallennustila**. Muut profiilit lasketaan erikseen.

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
| Chat Avatars | Kohdassa **Media & External Content** valitsee, kenen profiilikuvat ladataan automaattisesti ja milloin profiili- ja ryhmäkuvat näkyvät ilman napautusta. Estetyt profiilit ja hyväksymättömät kutsut pysyvät piilossa. |
| Chat Attachments | Valitsee, kenen lähettämät kuvat, äänet, videot ja tiedostot noudattavat **Data & Storage** -kohdan Automaattinen lataus -asetuksia. |
| Link Previews | Valitsee, kenen lähettämien linkkien esikatselut latautuvat keskusteluissa automaattisesti. Esikatselun lataaminen jakaa IP-osoitteesi linkitetylle verkkosivustolle ja kuvan isännälle. |
| Remote GIFs | Valitsee, kenen lähettämät GIFit latautuvat automaattisesti. GIFin lataaminen jakaa IP-osoitteesi ja pyydetyn GIFin GIPHYlle. Kun asetus on pois päältä, lataa GIF napauttamalla sitä. |
| Estetyt käyttäjät | Luettelee estämäsi ihmiset. Katso alla. |
| Tietosuojakäytäntö | Avaa White Noisen tietosuojakäytännön. |
| Diagnostiikka ja parannukset | Näyttää yhteenvedon jakamisvalinnastasi ja avaa diagnostiikan hallintalaitteet. Katso [iOS:n diagnostiikka](/docs/settings/ios/diagnostics). |
| Tyhjennä sovelluksen tiedot | Kohdassa **Laitteen tiedot** kirjaa ulos jokaisen profiilin ja poistaa kaikki White Noisen tiedot tältä iPhonelta. |

Jokaisessa **Media & External Content** -rivissä on vaihtoehdot **Pois**, **Contacts** ja **Accepted Chats**. Yhteystiedot (Contacts) ovat seuraamiasi ihmisiä ja hyväksyttyjä kahdenkeskisiä keskusteluja. Odottavissa kutsuissa sisältö latautuu aina vasta napautuksesta. Kaikkien neljän rivin oletus on **Accepted Chats**, ja kun iOS:n lukitustila on päällä, **Pois**. Tekemäsi valinta pysyy voimassa riippumatta siitä, onko lukitustila päällä vai ei. **Reset to Defaults** (palauta oletukset) tulee näkyviin, kun muutat jotakin riviä. Katso [Lukitustila](/docs/using/privacy/ios#lockdown-mode).

> **Varoitus:** Sovelluksen tietojen tyhjennys on pysyvä. Se poistaa jokaisen profiilin ja kaikki paikalliset keskustelut, median, luonnokset, avaimet ja asetukset tältä iPhonelta. Jatkaaksesi sinun on kirjoitettava kolme vahvistussanaa täsmälleen. Varmuuskopioi ensin jokaisen profiilin yksityinen avain. Ennen tyhjentämistä noudata ohjetta [Salatun varmuuskopion tuonti](/docs/settings/identity#encrypted-backup-import) ja varmista, että pystyt palauttamaan jokaisen avaimen. Jos tyhjennys pysähtyy kesken, kirjaa virhe ylös. Käytä uudelleenyritystä tai palautustoimintoa vain, jos sovellus tarjoaa sellaisen; muuten ota yhteyttä tukeen, ennen kuin poistat sovelluksen tai yrität uudelleen.

**Estetyt käyttäjät**: Estäminen piilottaa henkilön viestit ja estää sinua lähettämästä hänelle yksityiskeskusteluissa, ja nykyinen historia säilyy. Luettelossa näkyvät vain nimikirjaimet, eikä se lataa profiilikuvia. Jos poistat eston, hänen viestinsä näkyvät uudelleen ja voit lähettää hänelle. Kun estät jonkun hänen profiilistaan, **Estä ja ilmianna** ilmoittaa asiasta myös White Noise -tiimille. Katso [Yksityisyys](/docs/using/privacy/ios).

## Tekoälyagentit

Agenttisi toimii omalla koneellasi tai palvelimellasi erillisenä Marmot-tilinä, ja keskustelet sen kanssa täällä kuten minkä tahansa yhteystiedon kanssa. Käytä vain agenttia, jota itse ylläpidät ja johon luotat.

1. Näytä kehote napauttamalla **Agentin asennuskehote** kohdassa **Asennuskehote** tai kopioi se napauttamalla kopiointipainiketta.
2. Liitä kehote agentillesi. Se sisältää npubisi, joka on julkinen avaimesi. Yksityinen avaimesi ei ole kehotteessa.
3. Agentti selittää, miten se toimii, ja pyytää hyväksyntäsi ennen kuin se muuttaa mitään.
4. Kun agentti jakaa npubinsa, lisää se yhteystiedoksi kohdasta **Uusi keskustelu** ja aloita keskustelu.

**Tuetut agentit** luettelee agentit, joiden kanssa kehote toimii. **Manuaalinen käyttöönotto** näyttää npubisi kopiointipainikkeen kanssa ja linkittää kohteeseen **Agentin connector-ohjeet**.

<figure><a href="/docs/ios/ai-agents.svg"><img src="/docs/ios/ai-agents.svg" alt="Tekoälyagentit-asetukset, joissa näkyvät Tietoja tekoälyagenteista, Agentin asennuskehote ja Tuetut agentit." loading="lazy" width="1206" height="2380" /></a><figcaption class="type-small">Tekoälyagentit-näkymässä ovat Agentin asennuskehote ja Tuetut agentit -luettelo. Suurenna kuva valitsemalla se.</figcaption></figure>

## Tuki ja lahjoitus

- **Keskustele tuen kanssa** avaa keskustelusi White Noise Supportin kanssa. Jos se epäonnistuu, napauta **Yritä uudelleen**.
- **Lahjoita** tukee Internet Privacy Foundationia (IPF). Voit antaa **Kerran** tai **Kuukausittain**. Näkymä voi näyttää viimeaikaista laskutustoimintaa, kaikki Maksut, laskut ja **Hallitse kuukausilahjoitusta**, ja se kertoo, kun Apple Pay ei ole käytettävissä. Jos lahjoitushistorian käyttö ei ole enää saatavilla tällä laitteella, uusi lahjoitus ei palauta aiempia maksuja.

## Kehittäjätyökalut

**Kehittäjätyökalut** on tarkoitettu vain kehitykseen ja testaukseen. **Kehittäjätyökalut**-kytkin ottaa tekniset työkalut käyttöön tälle profiilille.

- **App Review -demo** luo Johnny Appleseedin toiseksi profiiliksi ja julkaisee oikeita profiili-, KeyPackage-, ryhmä- ja viestitapahtumia releidesi kautta. **Tyhjennä tallennettu demon käyttöönotto** jättää profiilit ja jo julkaistut tapahtumat paikoilleen.
- **Keskustelujen vianetsintätila** lisää keskusteluihin teknisiä tietoja. **Simulate Lockdown Mode** (simuloi lukitustilaa) ottaa tällä laitteella testausta varten käyttöön lukitustilan median, profiilikuvien, linkkien esikatselujen ja GIF-kuvien oletusasetukset.
- **Avainpaketit** näyttää jokaisen julkaistun avaimen kohdalla **Kvanttiturvallinen** tai **Perinteinen**. **Käynnistyksen diagnostiikka** ja **Karanteenissa olevat ryhmät** ovat myös täällä. Karanteenissa olevissa ryhmissä **Yritä palautusta uudelleen** säilyttää historiasi ja validoinnin ennallaan, ja ryhmäsi jäsenyys pysyy samana.
- **Diagnostiikkalokit** antaa viedä audit-lokit. Katso [iOS:n diagnostiikka](/docs/settings/ios/diagnostics).

## Kirjaudu ulos ja poista profiili

Molemmat toiminnot ovat pääasetusnäkymän alareunassa, ja ne koskevat aktiivista profiilia.

- **Kirjaudu ulos** avaa valintaikkunan. Kun **Tyhjennä paikalliset tiedot** on pois päältä, profiilisi ja keskustelusi pysyvät tällä laitteella; napauta **Kirjaudu ulos**. Kun se on päällä, tämän profiilin keskustelut, media ja salainen avain poistetaan tältä laitteelta. Jos sinulla on yhdistettyjä laitteita, ne pysyvät niissä keskusteluissa, joissa ne ovat, ja viimeistelevät tämän laitteen poistamisen niistä, ja sinä poistut muista keskusteluista. Ilman yhdistettyjä laitteita poistut ryhmistäsi. Kirjoita profiilin nimi kenttään **Profiilin nimi** ja napauta sitten **Kirjaudu ulos ja poista tiedot**. Jos uloskirjautuminen epäonnistuu, valintaikkunassa lukee Uloskirjautuminen epäonnistui. Yritä uudelleen.
- **Poista profiili** kirjaa sinut ulos ja poistaa pysyvästi tämän profiilin keskustelut, median, luonnokset, salaisen avaimen ja paikalliset asetukset tältä laitteelta. Jos sinulla on yhdistettyjä laitteita, ne pysyvät niissä keskusteluissa, joissa ne ovat, ja viimeistelevät tämän laitteen poistamisen niistä, ja sinä poistut muista keskusteluista. Ilman yhdistettyjä laitteita poistut ryhmistäsi. Muihin profiileihisi tämä ei vaikuta. Kirjoita profiilin nimi kenttään **Profiilin nimi** ottaaksesi painikkeen käyttöön. Jos se epäonnistuu, näkymässä lukee Profiilia ei voitu pyyhkiä.

Muiden ihmisten tai itsenäisten releiden hallussa olevat viestien ja profiilitietojen kopiot voivat säilyä. Pidä White Noise auki, kunnes siivous on valmis. Keskusteluista poistuminen voi kestää jopa minuutin; jos sinulla on yhdistettyjä laitteita, muut laitteesi viimeistelevät tämän laitteen poistamisen noin 30 sekunnissa. Tarkista **Siivouksen tiedot**, jos jotakin siivousta ei voitu suorittaa loppuun. Siinä voidaan myös kertoa, ettei muihin laitteisiisi saatu yhteyttä, jolloin niiden luettelossa saattaa yhä näkyä tämä laite, kunnes poistat sen jollakin niistä. Jos muita profiileja on kirjautuneena, valitse yksi jatkaaksesi; muuten käytä **Kirjaudu sisään**. Tallennettu profiili kohdassa **Valmis kirjautumaan** tarvitsee yhä yksityisen avaimensa.

Lue [Henkilöllisyys ja avaimet](/docs/settings/identity) ennen kuin käytät kumpaakaan.

## Miten iOS eroaa Androidista

| Aihe | iOS | Android |
|---|---|---|
| Teema | Laite, vaalea tai tumma | Lisäksi AMOLED, toimintoväri ja keskustelukuplien värit |
| Enter-näppäin | Return lisää uuden rivin | Enter-näppäimen toiminnan valinta, ja Shift+Enter lisää aina uuden rivin |
| Sanelu | Pidä viestikenttää painettuna iOS 26+:ssa; kytkin ja mallin tila Ulkoasussa | Erilliset sanelun asetukset |
| Mukautetut emojit ja tarrat | Kirjoituskentän **+**-valikko, emojisarjoilla ja tarrapaketeilla | Erilliset hallintalaitteet ja asetukset |
| Kansiot, ääneen lukeminen ja kääntäminen | **Lue ääneen** on viestin toiminnoissa (ei erillistä asetusnäkymää); ei kansio- tai käännösasetuksia | Erilliset asetusnäkymät |
| Näytön yksityisyys | Piilota arkaluonteinen sisältö, ja kuvakaappaukset toimivat edelleen | Näytön suojaus estää kuvakaappaukset |
| Sovelluslukitus | Face ID/Touch ID/pääsykoodi, ja Automaattinen lukitus -viive | Laitteen näytön lukitus ja Automaattinen lukitus |
| Tietojen poistaminen | Kirjaudu ulos (valinnaisella Tyhjennä paikalliset tiedot) ja Poista profiili Asetuksissa, Tyhjennä sovelluksen tiedot kohdassa Yksityisyys ja suojaus | Kirjaudu ulos sekä Kirjaudu ulos ja tyhjennä Profiilin avaimissa |
| Virheilmoitukset | Keskustele tuen kanssa | Ilmoita virheestä (julkinen GitHub) ja Keskustele tuen kanssa |
| Lahjoitukset | Sovelluksen sisäinen kertalahjoitus tai kuukausilahjoitus | Avaa lahjoitussivun |
