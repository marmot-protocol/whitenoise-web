# Henkilöllisyys, avaimet ja uloskirjautuminen

Profiilisi tunnistetaan avainparista. Jaa **julkinen avaimesi**, jotta ihmiset löytävät sinut ja voivat ottaa sinuun yhteyttä. Jokainen, jolla on **yksityinen avaimesi**, voi käyttää profiiliasi, eikä White Noise voi palauttaa sitä sinulle.

Alla olevat ohjeet koskevat Androidia ja iOS:ää. Windowsissa ja Linuxissa käytä oppaita [Varmuuskopioi ja palauta tilisi](/docs/using/recovery/linux) holvin salasanoja, identiteetin avaimia ja varmuuskopioiden rajoituksia varten sekä [Profiilisi](/docs/using/profiles/linux) uloskirjautumista tai tilin tyhjentämistä varten. Älä käytä puhelimen varmuuskopiointiohjetta Windows- tai Linux-holvin palauttamiseen. Katso macOS:lle [Varmuuskopioi ja palauta tilisi](/docs/using/recovery/macos) ja [Profiilisi](/docs/using/profiles/macos#sign-out).

> **Tärkeää:** Yksityinen avaimesi palauttaa vain identiteettisi. Tyhjennyksen jälkeen aiemmat ryhmät, viestit ja media ovat poissa kyseiseltä laitteelta, vaikka kirjautuisit uudelleen samalla avaimella, ja tarvitset uudet kutsut ryhmiin liittymiseen. Katso Palautus: [Android](/docs/using/recovery/android) tai [iOS](/docs/using/recovery/ios).

## Salatun varmuuskopion tuonti

White Noise vie identiteetin varmuuskopiot NIP-49-`ncryptsec1`-merkkijonoina, jotka on suojattu salalauseellasi. Nykyiset sisäänkirjautumisnäkymät vaativat salaamattoman yksityisen avaimen, joka näkyy näissä oppaissa muodossa `nsec`. Ennen kuin poistat identiteetin tai sen sovellustiedot, pidä nykyinen profiili kirjautuneena laitteellaan ja pidä `ncryptsec1`-varmuuskopio ja sen salalause saatavilla. Kysy ajoympäristön tai sovellusten ylläpitäjiltä luotettavaa tapaa purkaa NIP-49 paikallisesti ja varmista, että se tuottaa `nsec`-avaimesi, ennen kuin poistat mitään. Pidä avain ja salalause laitteilla, joihin luotat; vältä verkkomuuntimia ja verkkoon lataamista.

## Kutsuavaimet

Kutsuavaimet, joita kutsutaan myös avainpaketeiksi, julkaistaan releissäsi, jotta muut voivat lisätä sinut ryhmiin. Uusien ryhmäkutsujen vastaanottaminen vaatii vähintään yhden julkaistun avaimen. Ota iOS:ssä ensin käyttöön **Kehittäjätyökalut**, avaa sitten **Kehittäjätyökalut > Avainpaketit** ja napauta **Julkaise uusi avainpaketti**. Androidissa avaa **Asetukset** > **Ohjeet ja tuki** > **Kehittäjätyökalut** > **Avainpaketit** ja käytä valintaa **Julkaise uusi avainpaketti**. **Julkaise uudelleen** julkaisee nykyisen avainpaketin uudelleen korvaamatta sitä. **Poista avainpaketti** julkaisee poistotapahtuman ja poistaa paketin paikallisesta välimuistista. Android luettelee avainpaketit kohdissa **Tämä laite** ja **Muut avainpaketit**. Kunkin kohdalla näkyy **Julkaistu** tai **Ei julkaistu** sekä **Kvanttiturvallinen** tai **Perinteinen**. Kun laitteella on julkaistu kvanttiturvallinen avainpaketti, Androidin **Asetukset**-näkymän yläosan profiilirivillä lukee **Valmis kvanttiturvallisuuteen**. macOS:ssä **Kehittäjätyökalut > Avainpaketit** näyttää aktiiviset paikat ja releiden tapahtumahistorian ja antaa sinun valita **Päivitä** hakeaksesi tiedot releiltä. Katso Ryhmät: [Android](/docs/using/groups/android), [iOS](/docs/using/groups/ios) tai [macOS](/docs/using/groups/macos).

## Android: profiilin avaimet

Avaa **Asetukset** > **Tili** > **Profiilin avaimet**. Yläosassa näkyy, käyttääkö profiili paikallista allekirjoitusta (**Paikallinen allekirjoitus**) vai ulkoista allekirjoittajaa (**Ulkoinen allekirjoittaja**). Siinä näkyy myös, onko tilin istunto käynnissä, sekä yhteyden tila.

- **Julkinen avain**: **Kopioi julkinen avain** kopioi julkisen avaimesi.
- **Yksityinen avain** (vain paikallinen allekirjoitus): **Näytä yksityinen avain** paljastaa avaimen kopioimatta sitä, ja **Kopioi yksityinen avain** kopioi sen. Yksityisen avaimen käyttäminen tai vieminen pyytää laitteen näytön lukitusta tai biometristä vahvistusta, kun sellainen on asetettu. White Noise tyhjentää kyseisen kopion leikepöydältä noin 60 sekunnin kuluttua, ellet kopioi ensin jotain muuta, ja Android voi suorittaa tyhjennyksen myöhässä.
- Jos kirjauduit sisään Amberilla tai etäallekirjoittajalla, yksityinen avain on kyseisessä allekirjoittajassa, joten hallitse varmuuskopioita siellä.

### Vie yksityinen avain

1. Napauta **Profiilin avaimet** -näkymässä kohdan **Vie** alla **Vie salattu yksityinen avain**.
2. Anna pitkä, yksilöllinen salasana kahdesti. Sovellus näyttää sen vahvuuden, ja tarvitset tätä salasanaa salatun tiedoston avaamiseen.
3. Napauta **Vie** tallentaaksesi tiedoston tai **Näytä varmuuskopio** kopioidaksesi tai viedäksesi sen. Esikatselu piilotetaan 30 sekunnin kuluttua tai kun poistut näkymästä.

**Vie yksityinen avain** avaa kohdan **Pidä yksityinen avaimesi turvassa**, jossa jaat tai tallennat raa'an avaimen suojaamattomana selkotekstitiedostona. Se altistaa avaimen sille sovellukselle, jonka valitset. Salattu varmuuskopio tai luotettava salasanahallinta on turvallisempi. Jos vienti vanhenee, palaa Profiilin avaimiin ja aloita alusta; avaintietoja ei kirjoitettu. Katso [Varmuuskopioi ja palauta tilisi](/docs/using/recovery/android).

### Kirjaudu ulos

**Kirjaudu ulos** on **Asetukset**-näkymän alareunassa ja Profiilin avainten kohdassa **Tilin istunto**.


- **Pysyy tällä laitteella:** Ryhmäsi, viestihistoriasi ja tekstiluonnoksesi säilyvät. Lähettämättömät ääniviestit poistetaan. Profiili pysyy käytettävissä tällä laitteella, joten voit kirjautua takaisin sisään tilinvalitsimesta.
- **Mikä muuttuu:** Tämän tilin ilmoitukset loppuvat ja väliaikainen sovellusdata tyhjennetään.
- **Poista kutsuavaimet releistä**: Oletuksena päällä. Yrittää poistaa ne, jotta et saa uusia ryhmäkutsuja uloskirjautuneena ollessasi. Poista käytöstä, jos haluat jättää ne julkaistuiksi.

Jos sovellus kertoo, että joitakin kutsuavaimia saattaa yhä olla releissä, olet kirjautunut ulos, mutta nämä avaimet voivat yhä olla julkaistuina.

### Kirjaudu ulos ja tyhjennä

> **Varoitus:** Tämä poistaa pysyvästi tämän tilin viestit ja ryhmien salaustiedot ja poistaa sen sisäänkirjautumisavaimen tältä laitteelta. Sen julkaistut kutsuavaimet poistetaan myös releistä. Voit kirjautua uudelleen sisään samalla avaimella, mutta aiemmat ryhmät, viestit ja media ovat poissa tältä laitteelta. Varmuuskopioi ensin yksityinen avaimesi.

1. Kun olet varmuuskopioinut yksityisen avaimesi, avaa **Profiilin avaimet**. Valitse kohdassa **Tilin istunto** **Kirjaudu ulos ja tyhjennä**.
2. Kirjoita vahvistuskenttään WIPE ja napauta sitten **Tyhjennä**.
3. Sovellus poistuu ryhmistäsi ja poistaa kutsuavaimesi. Sen jälkeen se tyhjentää paikalliset tiedot ja ilmoittaa, kuinka monesta ryhmästä poistuttiin ja kuinka monta avainta poistettiin.

Jos tuloksena on **Paikallisten tietojen tyhjennys jäi kesken**, osa tiedoista voi olla yhä laitteella.

Jos haluat poistaa Android-laitteelta kerralla kaikki profiilit ja kaikki White Noisen tiedot, katso [Tyhjennä kaikki sovelluksen tiedot](/docs/settings/android#erase-all-app-data).

## iOS: profiilin avaimet

Avaa **Asetukset > Profiilin avaimet**. **Julkinen avain** näyttää vain npubisi, ja vieressä on kopiointipainike. Kohdassa **Yksityinen avain** **Näytä yksityinen avain** ja **Kopioi yksityinen avain** pyytävät kumpikin vahvistuksen ja paljastavat tai kopioivat sitten selkotekstisen avaimen. Tämä merkitsee avaimen pysyvästi niin, että sitä on käsitelty suojaamattomana.

Kohdassa **Varmuuskopioi yksityinen avaimesi**:

- **Varmuuskopioi salasanalla** avaa **Salattu yksityinen avain** -taulun. Anna vähintään 12 merkin **Salasana** ja toista se kenttään **Vahvista salasana**, ja napauta sitten **Vie** jakaaksesi ncryptsec1-varmuuskopion. Tarvitset tämän salasanan varmuuskopion avaamiseen, eikä White Noise koskaan tallenna sitä. Mittari arvioi salasanan karkeasti tasolle **Heikko**, **Kohtalainen** tai **Vahva**. **Vie** ei ole käytettävissä, ennen kuin salasana on riittävän pitkä ja molemmat kentät täsmäävät.
- **Varmuuskopioi ilman salasanaa** kysyy **Viedäänkö ilman salasanaa?**. Napauta **Vie avain** jakaaksesi selkotekstisen avaimen ja merkitäksesi sen pysyvästi niin, että sitä on käsitelty suojaamattomana.

## iOS: kirjaudu ulos ja poista profiili

Molemmat toiminnot ovat pääasetusnäkymän alareunassa, ja ne koskevat aktiivista profiilia.

- **Kirjaudu ulos** avaa ikkunan. Kun **Tyhjennä paikalliset tiedot** on pois päältä, tämä profiili ja sen paikalliset tiedot pysyvät tällä laitteella, ja sen **Kirjaudu sisään** -painike tervetulonäkymän **Valmis kirjautumaan** -luettelossa vaatii edelleen sen yksityisen avaimen. **Kirjaudu sisään toisella tilillä** käyttää eri avainta. Kun **Tyhjennä paikalliset tiedot** on päällä, tämän profiilin keskustelut, media ja salainen avain poistetaan tältä laitteelta. Jos sinulla on [yhdistettyjä laitteita](/docs/settings/ios#devices), ne pysyvät niissä keskusteluissa, joissa ne ovat, ja viimeistelevät tämän laitteen poistamisen niistä, ja sinä poistut muista keskusteluista. Ilman yhdistettyjä laitteita poistut ryhmistäsi. Kirjoita profiilin nimi ja napauta sitten **Kirjaudu ulos ja poista tiedot**.
- **Poista profiili** on Androidin Kirjaudu ulos ja tyhjennä -toiminnon vastine iOS:ssä. Se kirjaa sinut ulos ja poistaa pysyvästi tämän profiilin keskustelut, median, luonnokset, salaisen avaimen ja paikalliset asetukset tältä laitteelta. Jos sinulla on [yhdistettyjä laitteita](/docs/settings/ios#devices), ne pysyvät niissä keskusteluissa, joissa ne ovat, ja viimeistelevät tämän laitteen poistamisen niistä, ja sinä poistut muista keskusteluista. Ilman yhdistettyjä laitteita poistut ryhmistäsi. Muihin profiileihisi tämä ei vaikuta. Vahvista kirjoittamalla profiilin nimi täsmälleen. Jos se epäonnistuu, näkymässä lukee Profiilia ei voitu pyyhkiä.

Keskusteluista poistuminen voi kestää jopa minuutin, joten pidä White Noise auki, kunnes se on valmis. Jos sinulla on yhdistettyjä laitteita, muut laitteesi viimeistelevät tämän laitteen poistamisen noin 30 sekunnissa. Jos **Siivouksen tiedot** tulee näkyviin, osa siivouksesta ei valmistunut, ja näkymä luettelee, mitä poistettiin ja mitä saattaa olla jäljellä. Jos muihin laitteisiisi ei saatu yhteyttä, niiden luettelossa saattaa yhä näkyä tämä laite, kunnes poistat sen jollakin niistä.

Toinen laitteistasi voi irrottaa tämän laitteen, jolloin tämä laite lakkaa saamasta profiilin viestejä; katso [Laitteet](/docs/settings/ios#devices). Kun kirjaudut tällä laitteella uudelleen kyseiseen profiiliin, näkyviin tulee **Poistetaanko irrotettu profiili?**. **Poista ja kirjaudu sisään** poistaa profiilin keskustelut tältä laitteelta ja kirjaa sinut uudelleen sisään, minkä jälkeen voit yhdistää tämän laitteen uudelleen.

> **Varoitus:** Kun profiili on poistettu tai sen paikalliset tiedot tyhjennetty, uudelleen sisäänkirjautuminen samalla avaimella säilyttää identiteettisi, mutta ei palauta aiempia ryhmiä, viestejä tai mediaa tälle laitteelle. Ilman toista yhdistettyä laitetta, jolla kyseiset keskustelut vielä ovat, tarvitset uudet ryhmäkutsut. Muille jäsenille jo toimitetut salatut viestit ja itsenäisten releiden pitämät kopiot pysyvät siellä, missä ne ovat.

> **Varoitus:** Varmuuskopioi jokaisen profiilin yksityinen avain ja varmista toimiva paikallinen palautustapa jokaiselle salatulle varmuuskopiolle, ennen kuin tyhjennät kaikki sovelluksen tiedot.

**Tyhjennä sovelluksen tiedot** kohdassa Yksityisyys ja suojaus poistaa kaikki profiilit ja kaikki paikalliset tiedot iPhonesta. Katso [iOS:n asetukset](/docs/settings/ios).
