# Tietosuojakäytäntö

**Päivitetty viimeksi: 13. lokakuuta 2026**

---

## 1. Yleistä

Tässä tietosuojakäytännössä kerrotaan, miten Internet Privacy Foundation (”IPF”, ”me”, ”meitä” tai ”meidän”) kerää, käyttää ja luovuttaa tietoja White Noisen (”palvelu”) yhteydessä.

White Noise toimii käyttöliittymänä Marmot-protokollaan, joka on Nostrin päälle rakennettu päästä päähän salattu yksityisviestiprotokolla. Toisin kuin yleiskäyttöiset Nostr-asiakasohjelmat, White Noise on suunniteltu nimenomaan yksityiseen, salattuun ryhmäviestintään. Palvelun kautta lähetetyt viestit salataan Messaging Layer Security (MLS) -protokollalla, eikä IPF tai releiden ylläpitäjät voi lukea niitä.

Tämä tietosuojakäytäntö koskee vain IPF:n hallinnoiman infrastruktuurin kautta käsiteltäviä tietoja. Sovellettavan tietosuojalainsäädännön mukaan Internet Privacy Foundation toimii rekisterinpitäjänä IPF:n hallinnoiman infrastruktuurin kautta käsiteltävien tietojen osalta, jollei toisin mainita. IPF on Wyomingin osavaltion lain mukaan perustettu voittoa tavoittelematon yhteisö (nonprofit corporation).

---

## 2. Määritelmät

**”Päästä päähän -salaus”** tarkoittaa kryptografista menetelmää, jossa viestit salataan lähettäjän laitteella ja vain aiotut vastaanottajat voivat purkaa ne. IPF ei voi lukea palvelun kautta lähetettyjen salattujen viestien sisältöä.

**”Ulkopuolisesti ylläpidetty sisältö”** tarkoittaa mitä tahansa Nostr-tapahtumassa viitattua mediaa, joka on tallennettu kolmannen osapuolen infrastruktuuriin.

**”IPF:n hallinnoima infrastruktuuri”** tarkoittaa White Noise -sovelluksia, verkkosivustoja, rajapintoja, releitä, mediatallennusta ja muita järjestelmiä, jotka IPF omistaa tai joita se hallinnoi.

**”Marmot-protokolla”** tarkoittaa Nostrin päälle rakennettua MLS-pohjaista salattua ryhmäviestiprotokollaa, jota palvelu käyttää yksityiseen viestintään.

**”MLS”** tarkoittaa Messaging Layer Security -protokollaa (RFC 9420), joka on IETF:n standardi päästä päähän salattuun ryhmäviestintään. MLS tarjoaa eteenpäin suuntautuvan salassapidon (forward secrecy) ja vaarantumisen jälkeisen turvallisuuden (post-compromise security): nykyisten avainten vaarantuminen ei paljasta aiempia viestejä ja rajoittaa tulevien viestien altistumista.

**”Nostr”** tarkoittaa hajautettua protokollaa, joka tunnetaan nimellä ”Notes and Other Stuff Transmitted by Relays” ja jonka avulla käyttäjät voivat julkaista, hakea ja varmentaa sisältöä kryptografisten avainparien ja allekirjoitettujen viestien avulla.

**”Nostr-tapahtuma”** tarkoittaa Nostr-protokollalla julkaistua kryptografisesti allekirjoitettua tietoobjektia. Nostr-tapahtuma voi sisältää julkisen avaimen, aikaleiman, tapahtumatyypin, sisällön, tunnisteita, metatietoja ja digitaalisen allekirjoituksen. Lähetyksen jälkeen Nostr-tapahtumia voidaan tallentaa tai replikoida useisiin riippumattomiin releisiin, myös releisiin, joita IPF ei omista tai hallinnoi.

**”Nostr-avainpari”** tarkoittaa kryptografista julkisen ja yksityisen avaimen paria, jolla Nostr-tapahtumat luodaan, allekirjoitetaan ja todennetaan. Julkinen avain toimii käyttäjän tunnisteena koko Nostr-protokollassa, ja yksityistä avainta tarvitaan tapahtumien allekirjoittamiseen ja tekijyyden osoittamiseen.

**”Rele”** tarkoittaa Nostr-protokollan toteuttavaa palvelinta, joka vastaanottaa, tallentaa, indeksoi tai jakelee edelleen Nostr-tapahtumia. Joitakin releitä ylläpitää IPF, toisia riippumattomat kolmannet osapuolet.

**”Käyttäjän sisältö”** tarkoittaa mitä tahansa Nostr-tapahtumaa, salattua viestiä, mediaa, metatietoa, profiilitietoa tai muuta aineistoa, jonka käyttäjä lähettää, julkaisee tai muuten asettaa saataville palvelun kautta.

**”Käyttö- ja telemetriatiedot”** tarkoittavat osiossa 6 kuvattua valinnaista tuoteanalytiikan ja telemetrian jakamista. Se on oletuksena pois päältä, ja sitä ohjataan yhdellä valinnalla sovelluksessa.

**”Ryhmien diagnostiikkaloki”** tarkoittaa valinnaista paikallista diagnostiikkatiedostoa, johon tallennetaan protokollatason ryhmä- ja viestitoimintoja ja jota käytetään toimitus- tai ryhmätilaongelmien selvittämiseen. Ryhmien diagnostiikkalokin tallennus on oletuksena pois päältä, sillä on oma erillinen suostumuksensa, ja se on kuvattu osiossa 7.

---

## 3. Ei-säilyttävä rakenne

White Noise on suunniteltu ei-säilyttäväksi (non-custodial) sovellukseksi. IPF ei säilytä Nostr-yksityisavaintasi eikä ylläpidä puolestasi perinteistä käyttäjätiliä. Vuorovaikutuksesi palvelun kanssa yhdistetään julkiseen avaimeesi ja julkaisemiisi tai hakemiisi Nostr-tapahtumiin.

Nostr-yksityisavaimesi luodaan ja tallennetaan paikallisesti laitteellesi. Olet itse vastuussa yksityisavaimesi varmuuskopioinnista ja turvassa pitämisestä. Jos menetät pääsyn yksityisavaimeesi, IPF ei voi palauttaa sitä.

Kaikki ryhmäviestit salataan päästä päähän Marmot-protokollalla. IPF ei voi lukea viestiesi sisältöä.

---

## 4. Miten sovellus toimii

White Noise toimii paikallisesti laitteellasi. Yksityisavaimesi eivät koskaan poistu laitteeltasi, ja kaikki viestien salaus ja salauksen purku tapahtuu laitteella. Sovellus on yhteydessä seuraaviin ulkoisiin järjestelmiin:

**Nostr-releet.** Sovelluksen mukana tulee joukko oletusreleitä, mutta voit lisätä, poistaa tai korvata niitä milloin tahansa. Releet tallentavat ja välittävät Nostr-tapahtumia. IPF ylläpitää releitä, jotka hyväksyvät vain White Noisen toimintaan tarvittavat tapahtumatyypit. Muita releitä ylläpitävät riippumattomat kolmannet osapuolet. IPF:n ylläpitämiin releisiin julkaistut julkiset tapahtumat ovat julkisesti saatavilla; yksityinen viestintä tallennetaan ja siirretään salattuina tapahtumina. Kun muodostat yhteyden releeseen, sen ylläpitäjä, IPF mukaan lukien sen ylläpitämien releiden osalta, voi nähdä IP-osoitteesi, verkkoyhteytesi tiedot, tapahtumien metatiedot sekä julkaisemasi tai hakemasi julkiset tai salatut tapahtumat. Viestien sisältö on salattu päästä päähän, eivätkä releiden ylläpitäjät voi lukea sitä. Lisäksi ryhmäviestitapahtumat julkaistaan tilapäisillä Nostr-avainpareilla identiteettiavainparisi sijaan, mikä vähentää suoraa yhteyttä identiteettisi julkiseen avaimeen mutta ei poista verkkoyhteyden metatiedoista saatavaa tietoa.

**Blossom-palvelimet.** Sovellus käyttää Blossom-palvelimia mediatiedostojen (kuten kuvien ja liitteiden) tallentamiseen. Voit määrittää oman Blossom-palvelimesi tai käyttää mitä tahansa julkisesti saatavilla olevaa. IPF ei ylläpidä yhtään Blossom-palvelinta. Kun lähetät tai haet mediaa, Blossom-palvelimen ylläpitäjä voi nähdä IP-osoitteesi.

Mediatiedostot jakautuvat yksityisyyden kannalta kahteen luokkaan. Profiilikuvat ja muu julkinen profiilimedia lähetetään salaamattomina, koska ne on tarkoitettu julkisesti nähtäviksi Nostr-verkossa. Salatuissa ryhmäkeskusteluissa jaettu media salataan päästä päähän ennen lähetystä – tällaisia tiedostoja tallentavat Blossom-palvelinten ylläpitäjät näkevät vain salatun aineiston eivätkä voi tarkastella sisältöä.

**Transponder (push-ilmoitukset).** Jos otat push-ilmoitukset käyttöön, sovellus muodostaa yhteyden Transponderiin, IPF:n ylläpitämään ilmoitusrelepalveluun. Transponder reitittää salatut ilmoitustapahtumat laitteellesi. Ilmoituspyynnöt lähetetään tilapäisillä Nostr-avainpareilla, joten IPF ei voi yhdistää ilmoituspyyntöä identiteettisi julkiseen avaimeen. IPF voi purkaa ilmoitustunnisteet saadakseen selville toimitukseen tarvittavan Applen tai Googlen push-tunnisteen, mutta se ei voi yhdistää kyseistä tunnistetta Nostr-identiteettiisi. Ilmoitusten sisältö on salattu, eikä IPF voi lukea sitä.

**Käyttö- ja telemetriatiedot (vain suostumuksella).** Käyttö- ja telemetriatietojen jakaminen on oletuksena pois päältä ja edellyttää nimenomaista, myönteistä valintaa sovelluksessa. Jos otat sen käyttöön, sovellus lähettää kaksi erillistä tietovirtaa IPF:n ylläpitämille palvelimille: tuoteanalytiikan IPF:n ylläpitämälle Aptabase-instanssille (`aptabase.ipf.dev`) ja telemetrian IPF:n ylläpitämälle OpenTelemetry-keräimelle (`otlp.ipf.dev`). IPF ei käytä tähän tarkoitukseen kolmansien osapuolten analytiikka-, attribuutio- tai mainospalveluja, eikä sovellus sisällä mainostunnisteita eikä kaatumisraportointi-SDK:ta. Tuoteanalytiikka käyttää ennalta määritettyjä tapahtumia ja ryhmiteltyjä arvoja. Telemetria raportoi yhteenvetomuotoisia suorituskykymittauksia ja sisältää nollattavissa olevan asennustunnisteen, sovellus- ja laitetietoja sekä releosoitteita. Kumpikaan tietovirta ei sisällä viestien sisältöä, yhteystietoja, tili- tai ryhmätunnisteita, julkisia avaimia, tiedostonimiä eikä hakusanoja. Voit lopettaa jakamisen milloin tahansa sovelluksen asetuksissa. Osiossa 6 kuvataan tarkasti, mitä kerätään, mitä palvelimemme havaitsevat ja kuinka kauan tietoja säilytetään.

**Ryhmien diagnostiikkalokit (vain suostumuksella).** Ryhmien diagnostiikkalokien tallennus on oletuksena pois päältä, ja se on käyttö- ja telemetriatiedoista erillinen valinta. iOS:ssä **Jaa ryhmien diagnostiikkalokit** tallentaa ja lähettää automaattisesti lokit laitteen jokaisesta profiilista, mukaan lukien jo paikallisesti tallennetut kelvolliset lokit. Androidissa **Jaa ryhmien diagnostiikkalokit** tallentaa diagnostiikkatiedostoja paikallisesti ja lähettää kelvolliset tiedostot automaattisesti, ja jakamisen käyttöönotto vaatii lisävahvistuksen. Molemmat lähettävät lokit IPF:n Goggles-palveluun; automaattinen jakaminen ei edellytä hyväksyntää jokaiselle tiedostolle. Muut asiakasohjelmat voivat tarjota paikallisen tallennuksen ja erillisen manuaalisen viennin; noudata asiakasohjelmasi näyttämiä asetuksia ja ilmoituksia. Ryhmien diagnostiikkalokit ovat arkaluonteisempia kuin käyttö- ja telemetriatiedot: ne tallentavat ryhmä- ja viestitunnisteet sekä mukana olleet releosoitteet, mutta eivät koskaan viestien sisältöä tai avainmateriaalia. Osiossa 7 tämä kuvataan yksityiskohtaisesti.

**Estäminen.** White Noise piilottaa estämiesi käyttäjien viestit ja kutsut, eikä estetylle käyttäjälle ilmoiteta asiasta. Estosi tallennetaan salattuina merkintöinä Nostr-mykistyslistaasi ja julkaistaan releisiisi, joten releet ja muut käyttäjät näkevät, että sinulla on mykistyslista, mutta eivät sitä, ketä siinä on. Muiden Nostr-sovellusten julkisesti lisäämät merkinnät pysyvät julkisina. Estäminen ei estä näitä käyttäjiä julkaisemasta tapahtumia releisiin tai ottamasta sinuun yhteyttä toisen identiteetin tai sovelluksen kautta. Pelkkä estäminen ei lähetä IPF:lle mitään.

**Ryhmän moderointi.** Ryhmän sisäiset viesti-ilmiannot syineen ja tunnisteineen pysyvät salatun ryhmän sisällä ja ovat kaikkien ryhmän jäsenten nähtävissä. Vain ryhmän ylläpitäjät voivat toimia näiden ilmiantojen perusteella ryhmän moderointityökaluilla. IPF ei voi lukea ryhmän sisäisiä ilmiantoja eikä ilmiannettujen viestien sisältöä. Ylläpitäjän tekemä poisto piilottaa viestin yhteistyössä toimivissa asiakasohjelmissa; se ei poista salattua tapahtumaa releistä eikä takaa vastaanottajien säilyttämien kopioiden poistumista.

**Ilmiannot White Noiselle.** Kun valitset **Ilmianna** kahdenkeskisessä keskustelussa, pidät asetuksen ”Lähetä White Noiselle” päällä ilmiantaessasi ryhmässä tai valitset ”Estä ja ilmianna”, White Noise lähettää IPF:lle moderointi-ilmiannon. Se salataan päästä päähän IPF:lle ja julkaistaan IPF:n ylläpitämille releille yhteydellä, jossa ei käytetä tiliäsi kirjautumiseen. Osiossa 5 luetellaan, mitä ilmianto sisältää. IPF käyttää ilmiantoja vain väärinkäytösten tarkasteluun ja käyttöehtojen täytäntöönpanoon.

**Androidin sanelu ja ääneen luku.** Sanelu on valinnaista. Valitsemasi Androidin puheentunnistuspalvelu vastaanottaa mikrofonin äänen ja voi lähettää sen palveluntarjoajalleen litteroitavaksi kyseisen palveluntarjoajan käytännön mukaisesti. White Noise näyttää ilmoituksen ennen ulkoisen tunnistuksen käyttöönottoa ja lisää palautetun tekstin luonnokseesi; automaattinen lähetys on erillinen nimenomainen valinta. Androidin ääneen luku käyttää asennettuja offline-ääniä eikä valitse ääniä, jotka on merkitty verkkoyhteyttä vaativiksi. Nämä valinnaiset ominaisuudet ovat erillisiä käyttöanalytiikasta ja diagnostiikkalokien jakamisesta.

**Yhdistämäsi tekoälyagentit (valinnainen).** White Noise ei sisällä, ylläpidä eikä tarjoa tekoälymalleja, tekoälyagentteja tai tekoälyominaisuuksia, eikä IPF lähetä viestejäsi tai muuta sisältöäsi mihinkään tekoälypalveluun. White Noise voi tarjota asennusohjeita tai kopioitavan kehotteen, jonka avulla voit yhdistää käyttämäsi agentin tai agenttiympäristön, esimerkiksi oman tietokoneesi päällä toimivan. Ainoa kopioidun kehotteen sisältämä henkilötieto on julkinen avaimesi (npub), eikä White Noise itse lähetä agentille tai tekoälypalveluntarjoajalle mitään. Yhdistetty agentti osallistuu keskusteluun kuten mikä tahansa muu jäsen: keskusteluissa, joihin agentti kuuluu, viestit puretaan asentamasi liittimen avulla ja välitetään kyseiselle agentille tai agenttiympäristölle, joka voi puolestaan lähettää ne käyttämälleen tekoälypalveluntarjoajalle. IPF ei ylläpidä näitä agentteja, agenttiympäristöjä tai tekoälypalveluntarjoajia, ja ne käsittelevät tietojasi omien ehtojensa ja tietosuojakäytäntöjensä mukaisesti. IPF ei vastaanota, tarkista eikä tallenna mitään, mitä vaihdat niiden kanssa. Jos toinen jäsen lisää agentin ryhmään, johon kuulut, ryhmän viestit jaetaan kyseiselle agentille samalla tavalla.

**Giphy (GIF-haku, jos saatavilla).** Jos käytät GIF-valitsinta, sovellus tekee kyselyn Giphylle, kolmannen osapuolen palvelulle, jota IPF ei ylläpidä. Hakusanasi ja IP-osoitteesi näkyvät Giphylle, ja niitä käsitellään Giphyn oman tietosuojakäytännön mukaisesti. Lähettämäsi GIF toimitetaan salatun keskustelusi sisällä kuten mikä tahansa muu media.

**Verkkokuvahaku iOS:ssä.** Kun käytät verkkokuvahakua profiili- tai ryhmäkuvaa varten, hakusanasi lähetetään DuckDuckGolle. Profiilikuvan valitsimessa haut suoritetaan kirjoittaessasi lyhyen tauon jälkeen; ryhmäkuvan valitsin hakee, kun lähetät kyselyn. Tulosten pikkukuvien, esikatselujen tai valitun kuvan lataaminen ottaa yhteyden myös kuvia ylläpitäviin palveluntarjoajiin. DuckDuckGo ja muut yhteyttä otetut kuvapalveluntarjoajat näkevät IP-osoitteesi ja käsittelevät pyyntöjä omien tietosuojakäytäntöjensä mukaisesti. Suoran kuvan URL-osoitteen lataaminen ottaa yhteyden myös sen isäntäpalvelimeen. Nämä pyynnöt ovat erillisiä käyttö- ja telemetriasuostumuksesta sekä diagnostiikkalokien jakamisesta.

**Apple Pay -lahjoitukset iOS:ssä.** Jos päätät lahjoittaa iOS-sovelluksessa, Apple Pay esittää maksun valtuutettavaksesi ja Stripe käsittelee sen IPF:lle. Tämä lahjoitusvirta on valinnainen ja erillinen White Noisen käytöstä viestintään. Osiossa 5 kuvataan mukana olevat lahjoittajatiedot.

IPF ei voi lukea viestejäsi. Jos jaat ryhmien diagnostiikkalokeja, IPF voi nähdä osiossa 7 kuvatut rajalliset ryhmä- ja viestimetatiedot, mutta ei viestiesi sisältöä eikä ryhmän jäseniä nimen tai julkisen avaimen perusteella. Huomaa, että Nostr-yhteystietolistasi on julkinen tapahtuma Nostr-verkossa ja voi olla kenen tahansa nähtävissä, releiden ylläpitäjät mukaan lukien – tämä on Nostr-protokollan ominaisuus, ei White Noisen erityispiirre. IPF ei myöskään näe toimintaasi releissä tai Blossom-palvelimilla, joita se ei ylläpidä, lukuun ottamatta tietoja, jotka päätät jakaa: osiossa 6 kuvattu releosoitteen mukaan nimetty yhteyden laadun yhteenveto ja osiossa 7 kuvatut yksityiskohtaisemmat ryhmädiagnostiikan metatiedot.

---

## 5. Keräämämme tiedot

IPF voi kerätä ja käsitellä rajattuja tietoluokkia palvelun yhteydessä.

**Itse antamasi tiedot:** Julkiset tapahtumat, jotka julkaiset IPF:n ylläpitämille releille, mukaan lukien Nostr-profiilin metatiedot (kuten näyttönimi, profiilikuva ja esittely), sekä viestit tai tukipyynnöt, jotka lähetät suoraan IPF:lle. Moderointi-ilmiannot, jotka lähetät IPF:lle, kuvataan jäljempänä. Ryhmän sisäiset viesti-ilmiannot ovat eri asia: niiden syyt ja tunnisteet pysyvät salatun ryhmän sisällä, eikä niitä lähetetä IPF:lle.

**Moderointi-ilmiannot:** Jos ilmiannat käyttäjän IPF:lle, IPF saa ilmiannetun käyttäjän julkisen avaimen, valitsemasi syyn, mahdollisen lisäselityksesi (enintään 1 000 merkkiä), tiedon siitä, estitkö käyttäjän samalla, sinun julkisen avaimesi ilmiantajana ja ilmiannon saapumisajan. Sen vastaanottava rele voi nähdä IP-osoitteesi, kuten missä tahansa releyhteydessä. Ilmianto ei koskaan sisällä viestin sisältöä, viesti- tai keskustelutunnisteita eikä tietoja muista ryhmän jäsenistä. Ilmianto, jota ei voida lähettää heti, pysyy laitteellasi ja sen lähetystä yritetään uudelleen enintään seitsemän päivän ajan.

**Automaattisesti kerätyt tiedot:** IPF kerää vain vähimmäistiedot, jotka palvelun toiminta edellyttää. Kun muodostat yhteyden IPF:n hallinnoimaan infrastruktuuriin (kuten releisiin tai rajapintoihin), keräämme IP-osoitteen ja yhteyslokit, joita näiden järjestelmien käyttö edellyttää. Välittömästi jäljempänä kuvattua verkkosivuston analytiikkaa lukuun ottamatta näitä tietoja ei käytetä seurantaan tai analytiikkaan palvelun luotettavuuden ja turvallisuuden ylläpitoon tarvittavaa enempää.

**Verkkosivuston analytiikka:** White Noisen verkkosivusto käyttää IPF:n ylläpitämää, itse isännöityä ja evästeetöntä analytiikkapalvelua (`analytics.ipf.dev`) sivunäyttöjen laskemiseen. Se tallentaa vierailtavan sivun, viittaavan sivun, selaimen ja käyttöjärjestelmän, näytön koon sekä IP-osoitteesta johdetun likimääräisen maan. Se ei aseta evästeitä eikä sivustojen välisiä seurantatunnisteita, ja se ryhmittelee toistuvat käynnit IP-osoitteesta ja selaimesta johdetun kiertävän arvon avulla pysyvän tunnisteen sijaan. Verkkosivuston analytiikka on erillistä osiossa 6 kuvatuista sovelluksen käyttö- ja telemetriatiedoista, eikä sitä yhdistetä sovelluksen käyttöösi.

Jos otat käyttö- ja telemetriatiedot käyttöön, keräämme lisäksi osiossa 6 kuvatut ryhmitellyt toimintojen käyttö- ja luotettavuusmittaukset sekä siellä kuvatut sovellus- ja laitetiedot, tilapäiset istuntotunnisteet ja satunnaisen asennustunnisteen. Analytiikkapalvelimemme johtaa lisäksi pyynnön IP-osoitteesta päivittäisen laiteryhmittelyarvon sekä likimääräisen maan tai alueen. Nämä tiedot eivät sisällä viestien sisältöä, yksityisavaimia eivätkä tunnistetta, joka yhdistäisi ne Nostr-identiteettiisi, tiliisi tai ryhmiisi.

**Push-ilmoitustunnisteet:** Jos otat push-ilmoitukset käyttöön, palvelu voi lähettää ilmoitustunnisteen IPF:n hallinnoimaan infrastruktuuriin (Transponder-palveluun) ilmoitusten toimittamista varten. Transponder käyttää alustan push-tunnistetta ilmoitusten reitittämiseen laitteellesi. Ilmoituspyynnöissä käytetään tilapäisiä protokolla-avaimia identiteetin julkisen avaimen sijaan, kuten osiossa 4 kuvataan. Ilmoitusten sisältö on salattu, eikä IPF voi lukea sitä.

**Käyttö- ja telemetriatiedot (suostumuksella):** Jos otat käyttö- ja telemetriatiedot käyttöön, palvelu kerää osiossa 6 kuvatut ryhmitellyt käyttö- ja luotettavuustiedot. Palvelu ei kerää kaatumisraportteja eikä sisällä kaatumisraportointi-SDK:ta.

**Ryhmien diagnostiikkalokitiedot (suostumuksella):** Jos otat iOS:ssä käyttöön ryhmien diagnostiikkalokien automaattisen jakamisen tai Androidissa teknisten lokien jakamisen tai lähetät lokin manuaalisesti IPF:lle vientiä tukevasta asiakasohjelmasta, palvelu lähettää osiossa 7 kuvatut protokollatason diagnostiikkatiedot. Teknisten lokien automaattinen jakaminen on erillinen valinta käyttö- ja telemetriatiedoista.

**Apple Pay -lahjoitustiedot (vain iOS):** Jos valtuutat lahjoituksen iOS-sovelluksessa, IPF kerää lahjoitusta varten antamasi nimen ja sähköpostiosoitteen. IPF saa myös lahjoituksen tiedot, mukaan lukien summan, valuutan, päivämäärän, tilan ja tapahtumaviitteen. Maksupalveluntarjoajamme Stripe vastaanottaa maksun ja tapahtuman käsittelyyn tarvittavat tiedot. Näihin voivat kuulua nimesi ja sähköpostiosoitteesi lahjoitusvirrassa annettujen maksutietojen mukaan. Stripe käsittelee maksutietoja [tietosuojakäytäntönsä](https://stripe.com/privacy) mukaisesti.

Käytämme lahjoittajatietoja lahjoitusten käsittelyyn ja kuittaamiseen, kuittien antamiseen, lahjoitus- tai maksukysymyksiin vastaamiseen, hyvitysten tai riitojen käsittelyyn sekä kirjanpito- ja lakisääteisten velvoitteiden täyttämiseen. Nimeä ja sähköpostiosoitetta ei vaadita White Noisen käyttöön viestintään, eikä lahjoittaminen luo viestintätiliä tai anna pääsyä maksullisiin ominaisuuksiin. Tämä lahjoitusvirta ei riipu erillisistä valinnoista jakaa käyttö-, telemetria- tai ryhmien diagnostiikkalokitietoja.

Joidenkin tietojen antaminen voi olla tarpeen tiettyjen palvelun ominaisuuksien käyttämiseksi. Jos et anna tällaisia tietoja, jotkin ominaisuudet eivät välttämättä toimi tarkoitetulla tavalla.

---

## 6. Käyttö- ja telemetriatiedot (vain suostumuksella)

White Noise voi valinnaisesti jakaa tietoja siitä, miten sovellusta käytetään ja kuinka luotettavasti se toimii. Tässä osiossa kuvataan tämä jakaminen kokonaisuudessaan.

**Se on oletuksena pois päältä.** Mitään tässä osiossa kuvattua ei kerätä eikä lähetetä, ellet tee nimenomaista, myönteistä valintaa ottaa käyttö- ja telemetriatiedot käyttöön sovelluksessa. Kieltäytyminen ei vähennä toiminnallisuutta. Jos jaettavan tiedon laajuus muuttuu olennaisesti, sovellus kysyy uudelleen sen sijaan, että aiempi valinta siirrettäisiin sellaisenaan.

**Yksi valinta, kaksi tietovirtaa.** Yksi sovelluksen asetus ohjaa kahta erillistä tietovirtaa, jotka molemmat lähetetään IPF:n ylläpitämille palvelimille. iOS:ssä tämä on **Jaa käyttötiedot ja telemetria**, ja se koskee laitteen jokaista profiilia:

- **Tuoteanalytiikka,** joka lähetetään IPF:n ylläpitämälle Aptabase-instanssille (`aptabase.ipf.dev`) ja tallentaa, mitä ominaisuuksia käytetään ja onnistuvatko ne.
- **Telemetria,** joka lähetetään IPF:n ylläpitämälle OpenTelemetry-keräimelle (`otlp.ipf.dev`) ja tallentaa yhteenvetomuotoisia suorituskyky- ja luotettavuusmittauksia.

IPF ei käytä tähän tarkoitukseen kolmansien osapuolten analytiikka-, attribuutio- tai mainospalveluja. Sovellus ei sisällä mainostunnisteita eikä kaatumisraportointi-SDK:ta, eikä se lähetä kaatumisraportteja.

**Mitä tuoteanalytiikka sisältää.** Tuoteanalytiikka rajoittuu kiinteään tapahtumanimien ja ominaisuusarvojen luetteloon. Tapahtumat eivät voi sisältää vapaata tekstiä: jokainen ominaisuus on ennalta määritetystä luettelosta valittu arvo, tosi/epätosi-lippu, lukumääräryhmä (esimerkiksi `1`, `2`, `3–5`, `11–20`, `1001+`) tai kestoryhmä (esimerkiksi ”enintään 250 ms” tai ”enintään 5 sekuntia”). Tarkkoja lukumääriä, tarkkoja ajoituksia tai raakoja virhetekstejä ei lähetetä. Lähetettävä tapahtuma sisältää:

- Tapahtuman nimen ja sen ennalta määritetyt ominaisuusarvot – esimerkiksi tiedon siitä, että keskustelunäkymä avattiin, että käyttöönoton vaihe päättyi onnistuneesti, että median lähetys epäonnistui tai että viestin lähettäminen kesti alle sekunnin
- Sovelluksen version, käyttöjärjestelmän nimen ja pääversion, laiteluokan (”puhelin” tai ”tabletti”), käytetyn sovelluksen osan ja tiedon siitä, onko kyseessä kehitysversio
- Taustalla olevan Marmot-kehityspaketin version
- Satunnaisen tilapäisen istuntotunnisteen, joka vanhenee 30 minuutin käyttämättömyyden jälkeen ja viimeistään tunnin kuluttua
- Yhteenvetomittauksissa uuden satunnaisen tunnisteen jokaiselle 15 minuutin jaksolle

**Tuoteanalytiikka ei koskaan sisällä** viestien sisältöä tai mitään sen osaa; Nostr-julkista avaintasi tai yksityisavaintasi; tili-, ryhmä-, viesti- tai tapahtumatunnisteita; yhteystietolistoja tai ryhmien jäsenyyksiä; rele-, palvelin- tai mediaosoitteita; mediatiedostojen nimiä tai tarkkoja tiedostokokoja; hakusanoja; emoji- tai reaktiovalintoja; push-ilmoitustunnisteita tai raakoja virhetekstejä.

**Mitä telemetria sisältää.** Telemetria koostuu yhteenvetolaskureista ja kiinteisiin luokkiin jaetuista histogrammeista, jotka kertyvät laitteellasi raportointijakson aikana – esimerkiksi kuinka monta viestin julkaisua onnistui tai miten viiveet jakautuvat, kun yksi rele toimittaa viestin ja toinen rele toimittaa saman viestin myöhemmin. Se ei sisällä viestikohtaisia tai tapahtumakohtaisia tietueita. Se lähetetään seuraavien tietojen kanssa:

- Satunnainen asennustunniste, joka luodaan, kun otat jakamisen käyttöön. Sitä ei johdeta Nostr-identiteetistäsi, tilistäsi tai laitteestasi, ja se hylätään ja korvataan, jos lopetat jakamisen ja otat sen myöhemmin uudelleen käyttöön.
- Käyttöjärjestelmän tyyppi ja versio sekä laitemallin tunniste (esimerkiksi puhelimesi laitteistomalli)
- Sovelluksen versio ja käyttöympäristö

Telemetria sisältää myös **releosoitteet**, jolloin IPF voi saada yhteenvetotietoa käyttämiesi releiden suorituskyvystä, kolmansien osapuolten releet mukaan lukien. Tämä on erillistä niistä verkkoyhteyden tiedoista ja tapahtumista, jotka IPF havaitsee, kun käytät sen omia releitä. Hyvien oletusreleiden valitsemiseksi ja vikaantuvien havaitsemiseksi releiden suorituskykymittaukset nimetään kuvaamansa releen mukaan. Kun jakaminen on päällä, tämä tarkoittaa, että IPF näkee yhteenvedon niiden releiden yhteyden laadusta, joita kyseinen asennus käyttää – mutta ei sitä, mitä tilejä, ryhmiä tai viestejä niissä oli mukana, eikä niiden kautta lähetetyn minkään sisältöä. Telemetria ei sisällä tili-, jäsen-, ryhmä-, tilaus- tai viestitunnistetta, julkista avainta eikä IP-osoitteesta johdettua kenttää.

**Mitä palvelimemme havaitsevat.** Koska nämä tietovirrat ovat tavallisia verkkopyyntöjä, palvelimemme vastaanottavat IP-osoitteesi siirron aikana, kuten mikä tahansa palvelin, johon muodostat yhteyden.

Analytiikkapalvelimemme ajaa Aptabasea vakiomäärityksellä, mikä tarkoittaa kahta asiaa edellä kuvattujen tapahtumien sisältöjen lisäksi. Se johtaa pyynnön IP-osoitteesta ja user agentista päivittäisen ryhmittelyarvon, jotta saman laitteen erilliset istunnot samana päivänä voidaan laskea yhdeksi aktiiviseksi laitteeksi. Se lisää myös IP-osoitteesta johdetun likimääräisen maan ja alueen. IP-osoitetta itseään ei tallenneta tapahtumien kenttänä; kuten minkä tahansa palvelimen kohdalla, vastaanottoinfrastruktuuri voi tallentaa yhteyslokeja, joita IPF minimoi ja säilyttää rajoitetun ajan.

Käytännössä analytiikkapalvelimemme voi ryhmitellä yhden laitteen päivän toiminnan ja kertoa, mistä maasta tai alueelta se tuli. Se ei voi yhdistää tätä toimintaa Nostr-julkiseen avaimeesi, tiliisi, ryhmiisi, yhteystietoihisi tai mihinkään viestiin, koska tällaista tunnistetta ei koskaan lähetetä. Nämä ryhmittelyt ovat likimääräisiä toiminnan mittareita, eivät varmennettuja henkilöitä. IPF ei yritä rekonstruoida identiteettejä istuntojen yli eikä yhdistä näitä tietoja mihinkään muuhun tietoaineistoon.

Olemme myös tarkoituksella selkeitä anonymisoinnin rajoista: tilapäiset tunnisteet vähentävät mutta eivät poista mahdollisuutta, että harvinainen tapahtuma, epätavallinen ajoituskuvio tai infrastruktuuritason lokit voisivat erottaa yhden laitteen toisesta.

**Peruuttaminen ja säilytys.** Voit lopettaa käyttö- ja telemetriatietojen jakamisen milloin tahansa sovelluksen asetuksissa. Tällöin molemmat tietovirrat lakkaavat, laitteellasi jonossa olevat, vielä lähettämättömät tiedot hylätään ja telemetrian asennustunniste vaihdetaan. Jakamisen lopettaminen ei poista palvelimillemme jo saapuneita tietoja.

Käyttöanalytiikan tietueet on ajastettu poistumaan automaattisesti 180 päivän kuluttua keräämisestä. Telemetriaa säilytetään 90 päivää.

IPF käsittelee näitä tietoja suostumuksesi perusteella. Koska nämä tietueet eivät sisällä tunnistetta, jonka IPF voisi yhdistää sinuun, IPF ei yleensä pysty paikantamaan yksittäisiä tietueitasi pääsy-, oikaisu- tai poistopyynnön perusteella; jakamisen lopettaminen on tehokas tapa hallita sitä. Kysymykset voi osoittaa osoitteeseen privacy@ipf.dev.

---

## 7. Ryhmien diagnostiikkalokit (vain suostumuksella)

Käyttö- ja telemetriatiedoista erillään White Noise voi tallentaa yksityiskohtaisen ryhmien diagnostiikkalokin hankalien protokollaongelmien selvittämiseksi – viestien, jotka eivät saavu perille, tai ryhmän, jonka kryptografinen tila on eriytynyt laitteiden välillä.

**Ryhmien diagnostiikkalokien tallennus on oletuksena pois päältä, ja sillä on oma erillinen suostumuksensa.** Käyttö- ja telemetriatietojen käyttöönotto ei ota käyttöön ryhmien diagnostiikkalokien tallennusta, eikä ryhmien diagnostiikkalokien tallennuksen käyttöönotto ota käyttöön käyttö- ja telemetriatietoja.

**iOS:n ryhmien diagnostiikkalokien automaattinen jakaminen.** **Jaa ryhmien diagnostiikkalokit** -asetuksen käyttöönotto ottaa käyttöön paikallisen tallennuksen ja automaattiset lähetykset IPF:n Goggles-palveluun laitteen jokaisesta profiilista. Se voi lähettää jo paikallisesti tallennettuja kelvollisia lokeja. Et hyväksy jokaista tiedostoa erikseen. Jakamisen lopettaminen pysäyttää uuden tallennuksen ja estää uudet automaattiset lähetyserät; jo käynnissä oleva erä voi valmistua. Se ei poista olemassa olevia paikallisia tai lähetettyjä lokeja.

**Androidin teknisten lokien automaattinen jakaminen.** Androidin **Jaa ryhmien diagnostiikkalokit** -asetus tallentaa vain lisäyksiä sallivan tiedoston paikallisesti ja lähettää kelvolliset ryhmien diagnostiikkalokitiedostot automaattisesti IPF:n ylläpitämään Goggles-palveluun. Tämä koskee kyseisen asennuksen jokaista profiilia ja voi sisältää tiedostoja, jotka on tallennettu ennen viimeisintä käyttöönottoa. Vahvistus ilmoittaa vastaanottajan ja arkaluonteiset tiedot ennen jakamisen käyttöönottoa. Päivitetyt Android-versiot edellyttävät uutta kuittausta sen sijaan, että aiempaa paikallisen tallennuksen valintaa pidettäisiin lupana automaattisiin lähetyksiin. Peruutus jättää jakamisen pois päältä. Jakamisen lopettaminen pysäyttää uuden tallennuksen ja estää uudet lähetyserät. Jo käynnissä oleva erä voi lähettää tiedostonsa loppuun. Jakamisen lopettaminen ei poista paikallisesti tallennettuja tai jo lähetettyjä tiedostoja.

**Manuaalinen vienti ja muut asiakasohjelmat.** Asiakasohjelma voi myös antaa sinun luoda kopion paikallisista ryhmien diagnostiikkalokeista ja valita sen vastaanottajan käyttöjärjestelmän jakotoimintojen kautta. Tällainen vienti on erillinen toimenpide. Asiakasohjelmissa, jotka tarjoavat vain paikallisen tallennuksen, tiedostot pysyvät laitteella, kunnes viet ne nimenomaisesti.

**Ryhmien diagnostiikkalokit ovat arkaluonteisempia kuin osiossa 6 kuvatut tiedot, eikä niitä ole anonymisoitu.** Jokaisesta protokollatoiminnosta loki voi tallentaa toiminnon ja sen tuloksen, aikaleimat, ryhmätunnisteet, viesti- ja tapahtumatunnisteet, ryhmän epookkien numerot, mukana olleet releosoitteet ja tilaukset, sovellusasennuksen tunnisteen sekä tilitunnisteestasi johdetun tiivisteviitteen itse tilitunnisteen sijaan. Lokit voivat kuvata myös jäsenyysmuutoksia tiivisteviitteillä. iOS-lähetykset sisältävät laitteistomallin, alustan ja sovelluksen version.

**Ryhmien diagnostiikkalokit eivät sisällä** minkään viestin purettua sisältöä, ryhmätilan selkokielisiä arvoja, yksityisavaintasi tai muuta avainmateriaalia eivätkä täydellistä tilitunnistettasi.

Kun ryhmien diagnostiikkaloki saapuu IPF:lle automaattisen jakamisen tai manuaalisen viennin kautta, IPF voi nähdä ryhmiäsi koskevia metatietoja: että tietyt ryhmät ja viestit ovat olemassa, milloin niihin liittyviä toimintoja tapahtui ja mitkä releet olivat mukana. IPF ei edelleenkään näe, mitä kukaan sanoi, eikä loki tunnista ryhmän jäseniä nimen tai julkisen avaimen perusteella. Lähetettyjä ryhmien diagnostiikkalokeja käsitellään arkaluonteisina, pääsy niihin on rajattu ilmoitettua ongelmaa selvittävälle henkilöstölle, ja ne poistetaan palvelimiltamme 30 päivän kuluttua.

**Lokien tyhjentäminen ja poistopyynnöt.** iOS:ssä **Tyhjennä diagnostiikkalokit** poistaa paikalliset diagnostiikkatiedostot kaikilta laitteen profiileilta. Se ei poista lähetettyjä kopioita eikä lopeta tallennusta ja automaattisia lähetyksiä. Jos haluat pyytää IPF:n hallussa olevien lähetettyjen lokien poistoa, lähetä sähköpostia osoitteeseen [privacy@ipf.dev](mailto:privacy@ipf.dev) otsikolla ”White Noise data deletion” kuten kuvataan [osiossa 14](#section-14). Paikallinen tyhjennys, jakamisen poistaminen käytöstä ja palvelinpuolen poistopyyntö ovat erillisiä toimenpiteitä.

---

## 8. Julkiset, IPF:n hallinnoimat ja kolmansien osapuolten tiedot

Koska palvelu toimii Nostrissa, on tärkeää ymmärtää, miten eri tietoluokkia käsitellään.

**Julkiset Nostr-tiedot:** Nostr-profiilin metatiedot ja tietyt protokollatason tapahtumat (kuten MLS-ryhmän perustamiseen käytettävät avainpaketit) julkaistaan Nostr-releisiin ja ovat yleensä julkisia. Julkaisun jälkeen tällaisia tietoja voidaan tallentaa tai replikoida riippumattomiin releisiin IPF:n valvonnan ulkopuolella.

**Salatut viestitiedot:** Palvelun kautta lähetetty viestien sisältö on salattu päästä päähän. Salattuja salatekstejä voidaan tallentaa Nostr-releisiin, mutta releiden ylläpitäjät tai IPF eivät voi lukea sisältöä.

**IPF:n hallinnoimat tiedot:** IPF:n hallinnoimassa infrastruktuurissa käsiteltyihin tai tallennettuihin tietoihin, kuten lokeihin, ilmoitustunnisteisiin ja reletietoihin, sovelletaan tätä käytäntöä.

**Kolmansien osapuolten tiedot:** Palvelu voi näyttää kolmansien osapuolten palvelimilla, releissä tai tallennuspalveluissa tallennettua ulkopuolista sisältöä tai linkittää siihen. IPF ei omista eikä hallinnoi näitä järjestelmiä eikä vastaa niiden tietojenkäsittelykäytännöistä. Esimerkiksi GIF-hakutulokset tarjoaa Giphy, joka vastaanottaa hakusanasi ja IP-osoitteesi, kun käytät kyseistä ominaisuutta. Vastaavasti jos yhdistät tekoälyagentin tai agenttiympäristön, sen vastaanottamia viestejä käsittelee kyseinen agentti ja sen käyttämä tekoälypalveluntarjoaja, ei IPF, kuten osiossa 4 kuvataan.

---

## 9. Miten käytämme tietoja

IPF käsittelee tietoja siinä määrin kuin on kohtuudella tarpeen palvelun tarjoamiseksi, suojaamiseksi, ylläpitämiseksi ja parantamiseksi. Tähän kuuluu:

- Nostr-tapahtumien välittäminen ja reitittäminen
- Push-ilmoitusten toimittaminen laitteellesi
- IPF:n hallinnoiman infrastruktuurin luotettavuuden, suorituskyvyn ja turvallisuuden ylläpito
- Väärinkäytösten, petosten tai laittoman toiminnan havaitseminen ja estäminen
- Moderointi-ilmiantojen tarkastelu ja käyttöehtojemme täytäntöönpano, mukaan lukien sisällön poistaminen IPF:n hallinnoimasta infrastruktuurista ja pääsyn rajoittaminen siihen
- Tukikyselyihin vastaaminen
- Sen ymmärtäminen, mitä ominaisuuksia käytetään ja missä sovelluksessa ilmenee häiriöitä tai se toimii huonosti, jos olet ottanut käyttö- ja telemetriatiedot käyttöön
- Toimitus- tai ryhmätilaongelmien selvittäminen ryhmien diagnostiikkalokeista, jotka olet nimenomaisesti suostunut jakamaan
- Valinnaisten lahjoitusten käsittely sekä kuittien ja lahjoittajatuen tarjoaminen
- Sovellettavan lainsäädännön noudattaminen

Käyttö- ja telemetriatietoja käytetään vain sen ymmärtämiseen ja parantamiseen, miten palvelu toimii. Niitä ei koskaan käytetä mainontaan, niitä ei koskaan myydä eikä jaeta kontekstien väliseen käyttäytymiseen perustuvaan mainontaan, eikä niiden avulla koskaan muodosteta profiilia yksittäisestä käyttäjästä.

IPF:llä ei ole koskaan pääsyä viestien sisältöön. Koska kaikki viestit salataan päästä päähän laitteellasi ennen lähetystä, IPF ei voi lukea, käyttää tai käsitellä viestien sisältöä mihinkään tarkoitukseen.

---

## 10. Käsittelyn oikeusperusteet

Tietosuojalainsäädännön soveltuessa IPF käsittelee henkilötietoja seuraavilla oikeusperusteilla:

- **Palvelun ylläpitämiseksi ja tarjoamiseksi,** mukaan lukien Nostr-tapahtumien välittäminen ja ilmoitusten toimittaminen: oikeutetut edut
- **Turvallisuuden ylläpitämiseksi ja väärinkäytösten estämiseksi:** oikeutetut edut ja lakisääteiset velvoitteet
- **Moderointi-ilmiantojen tarkastelemiseksi ja käyttöehtojemme täytäntöönpanemiseksi:** oikeutetut edut (käyttäjien turvallisuuden varmistaminen ja IPF:n hallinnoiman infrastruktuurin pitäminen vapaana väärinkäytöksistä) ja tarvittaessa lakisääteiset velvoitteet
- **Pyytämäsi valinnaisen lahjoituksen käsittelemiseksi ja kuitin antamiseksi:** lahjoitustapahtuman suorittaminen
- **Sovellettavan lainsäädännön noudattamiseksi,** mukaan lukien lainmukaisiin pyyntöihin vastaaminen: lakisääteiset velvoitteet
- **Käyttäjän suostumukseen perustuen silloin, kun se vaaditaan** (esim. käyttö- ja telemetriatietojen käyttöönotto, teknisten lokien automaattisen jakamisen käyttöönotto tai ryhmien diagnostiikkalokin manuaalinen lähettäminen IPF:lle): suostumus

Kun IPF nojaa oikeutettuihin etuihin, se tekee niin harkittuaan mahdollista vaikutusta käyttäjiin ja heidän oikeuksiinsa. Koska viestien sisältö on salattu päästä päähän MLS:llä, IPF ei teknisesti pysty purkamaan tai toimittamaan viestien selkokielistä sisältöä missään olosuhteissa, ei myöskään vastauksena lainmukaisiin pyyntöihin.

---

## 11. Tietojen luovuttaminen

IPF voi luovuttaa tietoja palveluntarjoajille, jotka käsittelevät tietoja puolestamme ja ohjeidemme mukaisesti tukeakseen IPF:n hallinnoiman infrastruktuurin toimintaa, noudattaakseen lakisääteisiä velvoitteita tai lainmukaisia pyyntöjä tai suojatakseen palvelun ja sen käyttäjien oikeuksia, turvallisuutta ja eheyttä.

IPF voi jakaa moderointi-ilmiannon ja siinä olevat julkiset avaimet lainvalvontaviranomaisten tai National Center for Missing & Exploited Children (NCMEC) -järjestön kanssa, jos laki sitä edellyttää. IPF ei muutoin jaa moderointi-ilmiantoja eikä kerro ilmiannetuille käyttäjille, kuka heidät ilmiantoi.

Apple Pay -lahjoituksissa iOS-sovelluksessa Stripe käsittelee maksut IPF:lle. Stripe vastaanottaa maksu- ja tapahtumatiedot osiossa 5 kuvatulla tavalla. Stripe voi käyttää näitä tietoja myös omiin turvallisuus-, petostentorjunta-, vaatimustenmukaisuus- ja riidanratkaisutarkoituksiinsa, kuten kuvataan [Stripen tietosuojakäytännössä](https://stripe.com/privacy).

Koska viestien sisältö on salattu päästä päähän MLS:llä, IPF ei teknisesti pysty purkamaan tai toimittamaan viestien selkokielistä sisältöä millekään kolmannelle osapuolelle missään olosuhteissa, ei myöskään vastauksena oikeudelliseen prosessiin.

Koska palvelu on vuorovaikutuksessa hajautettujen järjestelmien kanssa, Nostr-tapahtumissa olevat tiedot – mukaan lukien salattujen viestien salatekstit ja julkiset avainpakettitapahtumat – voivat olla riippumattomien releiden ja IPF:n valvonnan ulkopuolisten kolmansien osapuolten järjestelmien saatavilla.

IPF ei myy henkilötietoja.

---

## 12. Kansainväliset tietojen siirrot

IPF toimii maailmanlaajuisesti, ja tietoja voidaan käsitellä asuinmaasi ulkopuolisilla lainkäyttöalueilla, Yhdysvallat mukaan lukien. Siltä osin kuin se on vaadittua, IPF nojaa asianmukaisiin suojatoimiin kansainvälisissä tietojen siirroissa, kuten vakiosopimuslausekkeisiin tai muihin lainmukaisiin mekanismeihin.

---

## 13. Tietojen säilytys

IPF säilyttää tietoja niin kauan kuin on kohtuudella tarpeen palvelun ylläpitämiseksi, lakisääteisten velvoitteiden noudattamiseksi ja väärinkäytösten estämiseksi.

Ilmoitustunnisteita säilytetään vain niin kauan kuin toimitus edellyttää. Ilmoitusten poistaminen käytöstä tai asennuksen poistaminen käynnistää poiston siellä, missä se on tuettu; pelkkä sovelluksen asennuksen poistaminen ei takaa palvelinpuolen tietueiden välitöntä poistumista. Tunnisteet voivat myös vanhentua tai alustan tarjoaja voi mitätöidä ne. Palvelinlokeja ja muita toiminnallisia diagnostiikkatietoja säilytetään rajoitetun ajan turvallisuus- ja toimintatarkoituksia varten.

Käyttöanalytiikan tietueet on ajastettu poistumaan automaattisesti 180 päivän kuluttua keräämisestä. Telemetriaa säilytetään 90 päivää. Lähetetyt ryhmien diagnostiikkalokit poistetaan palvelimiltamme 30 päivän kuluttua. Paikallisten lokien tyhjentäminen tai profiilin poistaminen laitteeltasi ei poista näitä palvelinpuolen tietueita; voit pyytää poistoa [osiossa 14](#section-14) kuvatulla tavalla.

Moderointi-ilmiannot poistetaan 60 päivän kuluttua siitä, kun IPF vastaanottaa ne, ellei laki edellytä IPF:ää säilyttämään ilmiantoa pidempään. Jos IPF rajoittaa käyttäjää ilmiannon jälkeen, IPF säilyttää kyseisen käyttäjän julkisen avaimen ja tiedon toimenpiteestä niin kauan kuin rajoitus on voimassa, ilman ilmiantajan julkista avainta tai selitystä.

Lahjoitustietueita, lahjoittajan yhteystiedot mukaan lukien, säilytetään niin kauan kuin on tarpeen kuittien antamiseksi, hyvitysten ja riitojen käsittelemiseksi, kirjanpidon ylläpitämiseksi sekä sovellettavien kirjanpito- ja lakisääteisten velvoitteiden täyttämiseksi. Sovelluksen tai paikallisen profiilin poistaminen ei poista lahjoitustietueita. Voit pyytää poistoa [osiossa 14](#section-14) kuvatulla tavalla, mutta meidän on ehkä säilytettävä lain edellyttämät tai maksuriidan ratkaisemiseksi tarvittavat tietueet. Stripen säilytys- ja poistokäytännöt on kuvattu sen [tietosuojakäytännössä](https://stripe.com/privacy).

IPF:llä ei ole velvollisuutta säilyttää käyttäjän sisältöä, ja se voi poistaa sisältöä tai lopettaa sen tallentamisen harkintansa mukaan sovellettavan lain rajoissa.

---

## 14. Oikeutesi ja tietojen poistaminen

### Pyydä tietojen poistoa tai poista profiili

Jos haluat pyytää Internet Privacy Foundationin hallussa olevien White Noise -tietojen poistoa, lähetä sähköpostia osoitteeseen [privacy@ipf.dev](mailto:privacy@ipf.dev) otsikolla ”White Noise data deletion”. Kuvaa tiedot, lahjoitus tai tukiyhteydenotto, jonka haluat poistettavan. Jos pyyntösi koskee lahjoitusta, liitä mukaan sen yhteydessä käyttämäsi sähköpostiosoite, jotta voimme paikantaa tietueen; älä lähetä maksukorttitietoja. Voit tehdä tämän pyynnön asentamatta sovellusta uudelleen. Älä koskaan lähetä yksityisavaintasi, palautussalaisuutta tai viestien sisältöä. Kerromme, mitä tietoja tarvitaan tietueiden paikantamiseen ja mitkä tietueet on säilytettävä turvallisuus- tai lakisyistä.

Jos haluat poistaa identiteetin Android-sovelluksesta, avaa sen tilin asetukset ja valitse **Kirjaudu ulos ja tyhjennä**, ja noudata sitten vahvistusta. Tämä poistaa kyseisen identiteetin paikallisen viestitietokannan, kryptografisen ryhmätilan ja tallennetun avaimen tästä asennuksesta ja yrittää poistaa sen julkaistut avainpaketit. Tallenna varmuuskopio, jonka aiot säilyttää, ennen tyhjennystä. Uudelleen kirjautuminen ei palauta poistettua paikallista historiaa.

Jos haluat poistaa identiteetin iOS-sovelluksesta, avaa **Asetukset → Kirjaudu ulos**, jätä **Tyhjennä tiedot tästä laitteesta** käyttöön, syötä näytetty profiilin nimi täsmälleen ja vahvista **Kirjaudu ulos**. Tämä poistaa pysyvästi kyseisen profiilin ja sen paikalliset tiedot laitteelta; aiemmat keskustelut eivät palaa, kun kirjaudut uudelleen sisään. Tallenna varmuuskopio, jonka aiot säilyttää, ensin. Uloskirjautuminen tyhjennysasetus pois päältä jättää profiilin ja sen paikalliset tiedot laitteelle. Paikallinen poisto ei pyydä IPF:lle jo lähetettyjen tietojen poistoa; käytä siihen yllä kuvattua sähköpostimenettelyä.

Nostr-identiteetti on kryptografinen avainpari, jota voidaan käyttää myös muissa sovelluksissa. Sen poistaminen White Noisesta ei tuhoa avaimen kopioita muilla laitteilla eikä poista riippumattomien releiden, palvelinten tai vastaanottajien hallussa olevia tapahtumia ja salattua mediaa. IPF ei voi taata poistoa näistä riippumattomista järjestelmistä. Voimme käsitellä pyyntöjä, jotka koskevat tunnistettavia tietueita hallinnoimassamme infrastruktuurissa, mukaan lukien tukikirjeenvaihto, lähetetyt ryhmien diagnostiikkalokit ja moderointi-ilmiannot. Voit pyytää IPF:ää poistamaan lähettämäsi moderointi-ilmiannon. IPF voi säilyttää sen 60 päivän säilytysajan loppuun, jos sitä tarvitaan edelleen ilmiannon tarkasteluun tai käyttöehtojemme täytäntöönpanoon. Käyttöanalytiikka vanhenee 180 päivän kuluttua; koska sen tietueita ei ole yhdistetty Nostr-identiteettiisi, emme yleensä pysty tunnistamaan yksittäisiä tietueita poistettaviksi. Käyttötietojen jakamisen lopettaminen pysäyttää tulevan keräämisen. Muut säilytysrajat kuvataan osioissa 6, 7 ja 13.

Lainkäyttöalueestasi riippuen sinulla voi olla oikeus:

- Saada pääsy sinua koskeviin henkilötietoihin
- Pyytää virheellisten tai puutteellisten tietojen oikaisua
- Pyytää henkilötietojen poistamista
- Pyytää käsittelyn rajoittamista
- Vastustaa oikeutettuihin etuihin perustuvaa käsittelyä
- Pyytää tietojen siirrettävyyttä
- Peruuttaa suostumus, kun käsittely perustuu suostumukseen

Nämä oikeudet voivat olla rajoitettuja tapauksissa, joihin liittyy lakisääteisiä velvoitteita tai palvelun hajautettu luonne. Koska viestien sisältö on salattu päästä päähän, IPF ei voi käyttää, oikaista tai poistaa viestien sisältöä puolestasi.

Käyttö- ja telemetriatietueisiin sovelletaan samanlaista rajoitusta. Ne eivät sisällä tunnistetta, jonka IPF voisi yhdistää sinuun, joten IPF ei yleensä pysty paikantamaan ”sinun” tietueitasi antaakseen pääsyn niihin, oikaistakseen niitä tai poistaakseen niitä yksitellen. Ominaisuus, joka suojaa yksityisyyttäsi, estää myös meitä tunnistamasta tietojasi. Voit peruuttaa suostumuksen milloin tahansa sovelluksen asetuksissa, mikä pysäyttää tulevan käyttö- ja telemetriatietojen keräämisen. Ryhmien diagnostiikkalokien jakamisella on oma ohjauksensa ja peruuttamiskäyttäytymisensä, jotka kuvataan osiossa 7.

Sinulla on myös oikeus tehdä valitus lainkäyttöalueesi valvontaviranomaiselle, jos katsot, että tietojasi on käsitelty sovellettavan lain vastaisesti.

Pyynnöt voi lähettää osoitteeseen: privacy@ipf.dev

---

## 15. Automaattinen päätöksenteko

IPF ei harjoita automaattista päätöksentekoa tai profilointia, jolla on oikeudellisia tai vastaavia merkittäviä vaikutuksia käyttäjiin sovellettavan tietosuojalainsäädännön tarkoittamassa merkityksessä.

---

## 16. Tietoturva

IPF toteuttaa kohtuulliset tekniset ja organisatoriset toimenpiteet IPF:n hallinnoimassa infrastruktuurissa käsiteltävien tietojen suojaamiseksi. Kaikki viestien sisältö on suojattu MLS-protokollan mukaisella päästä päähän -salauksella (RFC 9420), joka tarjoaa eteenpäin suuntautuvan salassapidon ja vaarantumisen jälkeisen turvallisuuden. IPF ei pysty lukemaan viestien sisältöä.

Mikään järjestelmä ei kuitenkaan ole täysin turvallinen, eikä IPF takaa, että infrastruktuuritason tiedot (kuten lokit tai ilmoitustunnisteet) säilyvät vapaina luvattomalta pääsyltä, katoamiselta tai muuttamiselta.

---

## 17. Lapset

Sinun on oltava vähintään 13-vuotias käyttääksesi White Noisea. 13–15-vuotiaat käyttäjät voivat käyttää palvelua vain, jos vanhempi tai laillinen huoltaja osallistuu käyttöön ja antaa siihen suostumuksensa. Kaikkien käyttäjien on myös täytettävä sovellettavan lain mukaiset lisävaatimukset.

IPF:n mahdollisuudet panna nämä rajoitukset täytäntöön ovat rajalliset palvelun hajautetun, ei-säilyttävän rakenteen vuoksi. IPF ei myönnä perinteisiä tilejä eikä varmenna käyttäjien ikää. IPF voi rajoittaa pääsyä ylläpitämäänsä infrastruktuuriin, myös releisiinsä, siltä osin kuin se on teknisesti mahdollista, mutta se ei voi määrätä koko verkkoa koskevaa kieltoa eikä poistaa tietoja, joita säilytetään infrastruktuurissa, jota se ei ylläpidä.

Jos IPF saa tiedon alle 13-vuotiaan käytöstä tai 13–15-vuotiaan käytöstä ilman vanhemman osallistumista ja suostumusta, IPF voi ryhtyä toimiin hallinnoimansa infrastruktuurin puitteissa, mukaan lukien pääsyn rajoittaminen IPF:n ylläpitämiin palveluihin siltä osin kuin se on teknisesti mahdollista.

Käyttäjien ja vanhempien tulee tietää, että palvelun hajautetun luonteen vuoksi sovelluksen kautta julkaistut Nostr-tapahtumat voivat säilyä riippumattomissa releissä IPF:n valvonnan ulkopuolella, eikä IPF voi poistaa niitä. Tämä arkkitehtuurinen ominaisuus koskee kaikkia käyttäjiä yhtäläisesti ja on tarkoituksellinen yksityisyydensuoja, ei alaikäisiä koskeva erityinen rajoitus.

---

## 18. Hajautettua järjestelmää koskeva huomautus

Koska palvelu on vuorovaikutuksessa hajautettujen verkkojen kanssa, tietyt tiedot – mukaan lukien Nostr-profiilin metatiedot ja protokollatason avainpakettitapahtumat – voivat säilyä riippumattomissa releissä, arkistoissa tai kolmansien osapuolten järjestelmissä vielä sen jälkeenkin, kun ne on poistettu IPF:n hallinnoimasta infrastruktuurista. IPF ei voi taata tällaisen sisällön poistoa tai hallintaa.

Nostr-releisiin tallennetut salatut viestien salatekstit pysyvät salattuina riippumatta siitä, missä ne on tallennettu, eikä niitä voi lukea ilman ryhmän jäsenten hallussa olevia asianmukaisia MLS-ryhmäavaimia.

---

## 19. Tämän käytännön muutokset

IPF voi päivittää tätä tietosuojakäytäntöä ajoittain. Päivitetyt versiot julkaistaan tarkistetulla ”Päivitetty viimeksi” -päivämäärällä. Olennaisista muutoksista IPF ilmoittaa palvelun kautta tai muulla asianmukaisella tavalla. Tämän käytännön päivitykset eivät korvaa erillistä suostumusta, jota valinnaiset käyttö- ja telemetriatiedot tai ryhmien diagnostiikkalokien jakaminen edellyttävät.

---

## 20. Kalifornian yksityisyysoikeudet

Jos asut Kaliforniassa, sinulla voi olla tiettyjä oikeuksia California Consumer Privacy Actin (CCPA) nojalla, sellaisena kuin sitä on muutettu California Privacy Rights Actilla (CPRA), sovellettavien kynnysarvojen ja rajoitusten mukaisesti.

Nämä oikeudet voivat sisältää mahdollisuuden pyytää pääsyä sinusta keräämiimme henkilötietojen luokkiin ja yksittäisiin tietoihin, pyytää henkilötietojen poistamista tiettyjen poikkeusten mukaisesti, pyytää virheellisten henkilötietojen oikaisua sekä kieltäytyä henkilötietojen myynnistä tai jakamisesta, jos se on sovellettavissa.

IPF ei myy henkilötietoja eikä jaa henkilötietoja kontekstien väliseen käyttäytymiseen perustuvaan mainontaan.

Voit lähettää henkilötietojasi koskevat pyynnöt ottamalla yhteyttä osoitteeseen privacy@ipf.dev. IPF vastaa sovellettavan lain mukaisesti.

Koska palvelu on vuorovaikutuksessa hajautettujen järjestelmien kanssa, jotkin tiedot eivät välttämättä ole IPF:n hallinnassa, eikä IPF välttämättä pysty poistamaan tai muokkaamaan niitä.

---

## 21. Yhteystiedot

Jos sinulla on kysyttävää tästä tietosuojakäytännöstä, ota yhteyttä:

Internet Privacy Foundation\
30 N Gould St #57037\
Sheridan, WY 82801\
privacy@ipf.dev\
https://ipf.dev
