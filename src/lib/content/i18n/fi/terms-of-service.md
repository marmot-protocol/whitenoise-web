# Käyttöehdot

**Päivitetty viimeksi: 13. lokakuuta 2026**

**Voimaantulopäivä: 13. lokakuuta 2026**

---

## 1. Yleiskatsaus

Nämä käyttöehdot (”Ehdot”) koskevat pääsyäsi White Noiseen (”Palvelu”) ja sen käyttöä. Palvelua ylläpitää Internet Privacy Foundation, Wyomingin osavaltion lain mukainen voittoa tavoittelematon yhtiö (”IPF”, ”me”, ”meidät” tai ”meidän”). Lataamalla, asentamalla, avaamalla tai käyttämällä Palvelua hyväksyt nämä Ehdot.

White Noise on ei-säilyttävä yksityisviestisovellus, joka on rakennettu Nostrin ja Marmot-protokollan varaan. Se on suunniteltu päästä päähän salattuun ryhmäviestintään. White Noise on ohjelmisto, ei säilyttävä viestintäalusta. IPF ei luo sinulle perinteistä tiliä, ei säilytä yksityisiä avaimiasi eikä voi lukea päästä päähän salattujen viestien sisältöä.

Nämä Ehdot koskevat vain White Noise -sovelluksia, verkkosivustoja, rajapintoja, Nostr-releitä ja niihin liittyviä palveluja, jotka IPF todellisuudessa omistaa tai joita se hallitsee. Ne eivät koske kolmansien osapuolten Nostr-releitä, Blossom-palvelimia, sovelluskauppoja, verkkosivustoja tai muuta infrastruktuuria, jota IPF ei omista tai hallitse.

Jos et hyväksy näitä Ehtoja, älä käytä IPF:n ylläpitämiä palveluja näiden Ehtojen mukaisesti. Avoimen lähdekoodin lisenssien mukaiset oikeutesi säilyvät ennallaan.

---

## 2. Määritelmät

**”Blossom-palvelin”** tarkoittaa palvelinta, jota käytetään Nostr-tapahtumissa viitattujen mediatiedostojen tallentamiseen tai noutamiseen.

**”Päästä päähän -salaus”** tarkoittaa kryptografista prosessia, jossa viestit salataan lähettäjän laitteella ja vain aiotut vastaanottajat voivat purkaa ne.

**”IPF:n hallitsema infrastruktuuri”** tarkoittaa White Noise -sovelluksia, verkkosivustoja, rajapintoja, Nostr-releitä, ilmoituspalveluja, analytiikka- ja telemetriapalveluja, diagnostiikkalokipalveluja ja muita järjestelmiä, jotka IPF omistaa tai joita se hallitsee.

**”Marmot-protokolla”** tarkoittaa MLS-pohjaista salattua ryhmäviestintäprotokollaa, joka on rakennettu Nostrin päälle ja jota White Noise käyttää yksityiseen viestintään.

**”MLS”** tarkoittaa Messaging Layer Security -protokollaa (RFC 9420), IETF-standardia päästä päähän salattuun ryhmäviestintään.

**”Nostr”** tarkoittaa hajautettua protokollaa, joka tunnetaan nimellä ”Notes and Other Stuff Transmitted by Relays” ja jonka avulla käyttäjät voivat julkaista, hakea ja varmentaa sisältöä kryptografisten avainparien ja allekirjoitettujen tapahtumien avulla.

**”Nostr-tapahtuma”** tarkoittaa kryptografisesti allekirjoitettua dataobjektia, joka julkaistaan Nostr-protokollaa käyttäen.

**”Nostr-avainpari”** tarkoittaa kryptografista julkisen ja yksityisen avaimen paria, jota käytetään Nostr-tapahtumien luomiseen, allekirjoittamiseen ja todentamiseen.

**”Rele”** tarkoittaa palvelinta, joka toteuttaa Nostr-protokollan Nostr-tapahtumien vastaanottamiseen, tallentamiseen, indeksointiin tai edelleenjakeluun.

**”Transponder”** tarkoittaa valinnaista IPF:n White Noiselle ylläpitämää push-ilmoitusten välityspalvelua.

**”Käyttäjäsisältö”** tarkoittaa mitä tahansa viestiä, mediaa, Nostr-tapahtumaa, profiilitietoa, metadataa, tukipyyntöä, raporttia tai muuta aineistoa, jonka lähetät, julkaiset, välität tai asetat saataville Palvelun kautta.

---

## 3. Kelpoisuus ja hyväksyminen

Voit käyttää Palvelua vain, jos voit tehdä sitovan sopimuksen sovellettavan lain mukaan tai jos vanhempi tai laillinen huoltaja hyväksyy nämä Ehdot puolestasi silloin, kun se vaaditaan.

Sinun on oltava vähintään 13-vuotias käyttääksesi White Noisea. Jos olet 13–15-vuotias, tarvitset vanhemman tai laillisen huoltajan osallistumisen ja suostumuksen. Sinun on myös täytettävä kaikki sovellettavan lain mukaiset lisävaatimukset.

Jos käytät Palvelua organisaation puolesta, vakuutat, että sinulla on valtuudet sitoa kyseinen organisaatio näihin Ehtoihin.

White Noise pyytää sinua vahvistamaan, että hyväksyt nämä Ehdot, mukaan lukien kohdan 7 hyväksyttävän käytön säännöt, ennen kuin kirjaudut sisään tai luot profiilin.

---

## 4. Palvelun laajuus

White Noise on ohjelmisto, joka auttaa sinua luomaan, lähettämään, vastaanottamaan ja hallitsemaan salattua viestintää hajautetun infrastruktuurin kautta.

IPF tarjoaa White Noise -ohjelmiston ja ylläpitää Nostr-releitä sekä tiettyjä valinnaisia tukipalveluja. IPF:n ylläpitämät releet hyväksyvät vain ne tapahtumatyypit, joita White Noise tarvitsee toimiakseen. IPF ei ylläpidä Nostr-verkkoa kokonaisuutena eikä mitään Blossom-palvelimia. Kun White Noise on vuorovaikutuksessa kolmansien osapuolten releiden, mediapalvelimien, sovelluskauppojen tai muiden ulkoisten palvelujen kanssa, niihin sovelletaan niiden omia ehtoja ja tietosuojakäytäntöjä.

White Noisen käyttö on ilmaista, ja se pysyy ilmaisena. Lahjoitukset ovat vapaaehtoisia, eivätkä ne osta tai synnytä oikeutta maksullisiin ominaisuuksiin, tallennustilaan, tukeen, ensisijaiseen pääsyyn tai mihinkään tiettyyn palvelun tasoon tai saatavuuteen.

Laajemman Nostr-verkon, kolmansien osapuolten releiden ja kolmansien osapuolten Blossom-palvelimien käyttö jää näiden Ehtojen soveltamisalan ulkopuolelle, paitsi siltä osin kuin käyttösi koskee myös IPF:n hallitsemaa infrastruktuuria.

---

## 5. Avainten säilytys ja käyttäjän vastuu

White Noise on suunniteltu ei-säilyttäväksi. Nostr-yksityinen avaimesi luodaan ja tallennetaan paikallisesti laitteellesi, ellet itse valitse viedä tai varmuuskopioida sitä muualle.

Olet vastuussa seuraavista:

- laitteesi suojaamisesta;
- yksityisen avaimesi, palautusmateriaalin ja varmuuskopioiden suojaamisesta;
- siitä, mitä releitä ja Blossom-palvelimia käytät; sekä
- sen varmistamisesta, kenen kanssa viestit.

IPF ei tallenna yksityistä avaintasi eikä voi palauttaa sitä sinulle. Nostr-identiteettiavaimesi palauttaminen tai tuonti ei yksinään palauta viestihistoriaa tai MLS-ryhmän tilaa. Paikallisten sovellustietojen poistaminen voi pysyvästi poistaa nämä tiedot, vaikka säilyttäisit identiteettiavaimesi.

---

## 6. Valinnainen ja kolmansien osapuolten infrastruktuuri

White Noise voi olla vuorovaikutuksessa sekä IPF:n ylläpitämien valinnaisten palvelujen että kolmansien osapuolten infrastruktuurin kanssa.

**IPF:n ylläpitämät releet.** Näihin releisiin julkaistut julkiset tapahtumat ovat julkisesti saatavilla. Yksityinen viestintä tallennetaan ja välitetään salattuina tapahtumina, joiden salausta IPF ei voi purkaa. IPF voi havaita verkkoyhteyden tietoja ja tapahtumien metatietoja [tietosuojakäytännössä](/privacy) kuvatulla tavalla. Releen ylläpito ei anna IPF:lle pääsyä salattuihin ryhmäkeskusteluihin.

**Transponder.** Jos otat push-ilmoitukset käyttöön, White Noise voi käyttää Transponderia, IPF:n ylläpitämää valinnaista ilmoitusreleetä. Transponder auttaa reitittämään salattuja ilmoitustapahtumia laitteellesi. Sitä ei tarvita itse White Noise -viestinnän käyttämiseen.

**Valinnainen käyttö-, telemetria- ja diagnostiikkatietojen jakaminen.** White Noise tarjoaa valinnaisen käyttö- ja telemetriatietojen jakamisen sekä erillisen ryhmän diagnostiikkalokien jakamisen IPF:n ylläpitämille palveluille, mukaan lukien Goggles. Nämä valinnat ovat oletuksena pois päältä, ja niitä ohjaavat erilliset sovelluksen sisäiset asetukset ja tiedotteet. Näiden Ehtojen hyväksyminen ei ota niitä käyttöön. Yksityiskohdat, mukaan lukien automaattiset lähetykset silloin kun ne on otettu käyttöön, peruuttaminen ja säilytys, ovat [tietosuojakäytännössä](/privacy).

**Muut kolmansien osapuolten ominaisuudet.** Ominaisuudet, kuten GIF-haku, verkkokuvahaku ja puheentunnistus, voivat käyttäessäsi ottaa yhteyttä kolmansien osapuolten palveluntarjoajiin. Saatavuus vaihtelee asiakasohjelmittain. Tietosuojakäytäntö kuvaa nämä vuorovaikutukset; palveluntarjoajilla on omat ehtonsa ja tietosuojakäytäntönsä.

**Liittämäsi tekoälyagentit.** White Noise ei sisällä eikä ylläpidä mitään tekoälymallia, tekoälyagenttia tai tekoälyominaisuutta. Tekoälyagentit-näkymä näyttää asennusohjeita, jotka voit kopioida jo käyttämällesi agentille, esimerkiksi omalla tietokoneellasi toimivalle. Ainoa kopioidussa tekstissä oleva henkilötieto on julkinen avaimesi (npub), eikä White Noise lähetä agentille itselleen mitään. Liitetty agentti liittyy keskusteluihin erillisenä jäsenenä, ja näiden keskustelujen viestit välitetään sille ja voidaan lähettää sen käyttämälle tekoälypalveluntarjoajalle kyseisen palveluntarjoajan ehtojen mukaisesti. IPF ei ylläpidä näitä agentteja tai palveluntarjoajia eikä vastaa niistä. Olet vastuussa liittämistäsi agenteista, ja niiden viestit ovat käyttäjäsisältöäsi kohdan 7 mukaisesti.

**Kolmansien osapuolten releet ja Blossom-palvelimet.** White Noise on rakennettu toimimaan itsenäisesti ylläpidettyjen releiden ja mediapalvelimien kanssa. Näiden ylläpitäjät voivat asettaa omat sääntönsä, säilytysaikansa, tekniset rajoituksensa ja käyttöehtonsa. IPF ei vastaa niiden saatavuudesta, tietoturvakäytännöistä, moderointipäätöksistä tai tietojen säilytyksestä.

IPF ei vastaa kolmansien osapuolten infrastruktuurin aiheuttamista käyttökatkoista, sisällön menetyksestä, viestien viivästymisestä, päällekkäisestä tallennuksesta tai poistamisesta.

---

## 7. Hyväksyttävä käyttö

White Noise ei suvaitse lainkaan sopimatonta sisältöä tai väärinkäyttöä. Et saa käyttää Palvelua muiden häirintään, kiusaamiseen, uhkailuun, hyväksikäyttöön tai seksuaaliseen hyväksikäyttöön, lasten seksuaalista hyväksikäyttöä sisältävän materiaalin levittämiseen, väkivaltaan yllyttämiseen tai muun lainvastaisen tai väärinkäyttävän sisällön levittämiseen. Nämä säännöt koskevat yhtä lailla automatisoituja tilejä ja tekoälyagentteja. IPF toimii ilmoitettujen rikkomusten osalta kohdassa 8 kuvatulla tavalla.

Sitoudut käyttämään Palvelua laillisesti ja tavalla, joka ei häiritse IPF:n hallitsemaa infrastruktuuria tai muita käyttäjiä.

Et saa:

- käyttää IPF:n hallitsemaa infrastruktuuria sovellettavan lain vastaisesti;
- yrittää saada luvatonta pääsyä Palveluun tai siihen liittyviin järjestelmiin;
- häiritä, estää, heikentää, ylikuormittaa tai hyökätä IPF:n hallitsemaa infrastruktuuria vastaan;
- levittää haittaohjelmia, haitallista koodia tai muuta vahingollista aineistoa IPF:n hallitseman infrastruktuurin kautta;
- käyttää IPF:n hallitsemaa infrastruktuuria roskapostiin, palvelunestohyökkäyksiin, väärinkäyttävään automaatioon tai petokseen;
- loukata muiden immateriaalioikeuksia, yksityisyyttä, julkisuusoikeuksia tai muita oikeuksia aineistolla, jonka tarkoituksella lähetät IPF:n hallitsemille julkisille alustoille, tukikanaville tai muille IPF:n ylläpitämille palveluille; tai
- kiertää IPF:n hallitseman infrastruktuurin teknisiä rajoituksia tai tietoturvakontrolleja.

Koska White Noise on päästä päähän salattu ja hajautettu, IPF ei vaadi yleistä valvontavaltaa yksityisviesteihisi. Näitä Ehtoja valvotaan vain siinä määrin kuin se on kohtuudella mahdollista infrastruktuurissa, jota IPF todellisuudessa hallitsee.

---

## 8. Estäminen, ilmiantaminen ja ryhmän moderointi

**Estäminen.** Voit estää toisen käyttäjän viestistä, hänen profiilistaan tai keskustelusta. Estäminen tulee voimaan heti: White Noise piilottaa kyseisen käyttäjän viestit ja kutsut sinulta, eikä estetylle käyttäjälle ilmoiteta asiasta. Yhteisissä ryhmissä hänen viestinsä piilotetaan vain sinulta. White Noise tallentaa estosi salattuina merkintöinä Nostr-mykistyslistallesi, joten releet ja muut käyttäjät näkevät, että sinulla on mykistyslista, mutta eivät sitä, ketkä siinä ovat. Muiden Nostr-sovellusten julkisesti lisäämät merkinnät pysyvät julkisina. Estäminen on henkilökohtainen suodatustoiminto, ei verkonlaajuinen porttikielto: se ei estä estettyä käyttäjää julkaisemasta Nostr-verkkoon, käyttämästä muita sovelluksia tai ottamasta sinuun yhteyttä toisen identiteetin kautta. Pelkkä estäminen ei ilmoita asiasta IPF:lle. Valitse Estä ja ilmianna lähettääksesi myös ilmiannon IPF:lle.

**Ryhmänsisäinen ilmiantaminen.** Voit ilmiantaa viestin sen salatussa ryhmässä määritellyllä syyllä. Ryhmänsisäinen ilmianto, mukaan lukien sen syy ja viestin tunniste, pysyy kyseisessä salatussa ryhmässä ja on kaikkien ryhmän jäsenten nähtävissä. IPF ei voi lukea ryhmänsisäisiä ilmiantoja eikä ryhmäkeskustelua. Kun ilmiannat ryhmässä, voit lähettää myös erillisen ilmiannon IPF:lle jäljempänä kuvatulla tavalla. Tämä vaihtoehto on oletuksena päällä, ja sen voi poistaa käytöstä kunkin ilmiannon kohdalla.

**Ilmiantaminen White Noiselle.** Voit ilmiantaa toisen käyttäjän IPF:lle suorasta keskustelusta, ryhmästä tai valitsemalla Estä ja ilmianna. Ilmianto lähetetään vain, kun valitset sen lähettämisen. Se on salattu päästä päähän IPF:lle, ja se sisältää ilmiannetun käyttäjän julkisen avaimen, valitsemasi syyn, lisäämäsi selityksen sekä tiedon siitä, estitkö käyttäjän samalla. IPF näkee julkisen avaimesi ilmiantajana. Ilmianto ei sisällä viestin sisältöä, viestin tai keskustelun tunnisteita eikä tietoja muista ryhmän jäsenistä. Jos laitteesi ei voi lähettää ilmiantoa heti, White Noise säilyttää sen laitteellasi ja yrittää uudelleen enintään seitsemän päivän ajan.

**Miten IPF toimii ilmiantojen perusteella.** IPF tarkastaa ilmiannot 24 tunnin kuluessa niiden vastaanottamisesta ja käyttää kutakin ilmiantoa todisteena tutkinnassaan. Jos IPF päättelee, että käyttäjä on rikkonut kohtaa 7, IPF poistaa kyseisen käyttäjän julkisen avaimen alla julkaistut tapahtumat IPF:n ylläpitämiltä releiltä ja estää kyseisen avaimen IPF:n hallitsemasta infrastruktuurista ilman etukäteisilmoitusta. IPF voi myös jakaa ilmiannon lainvalvontaviranomaisten tai National Center for Missing & Exploited Childrenin (NCMEC) kanssa, jos laki sitä vaatii. Koska viestit ovat päästä päähän salattuja, IPF ei voi lukea ilmiannettuja viestejä, eikä se voi poistaa sisältöä releiltä, joita se ei ylläpidä, tai muiden käyttäjien laitteilta. Ryhmän ylläpitäjät voivat poistaa käyttäjän omista ryhmistään.

**Ylläpitäjän moderointi.** Vain ryhmän ylläpitäjät voivat toimia ilmiantojen perusteella ryhmän moderointitoimintojen kautta ja päättää, mihin toimiin ryhdytään ilmiannetun viestin tai käyttäjän ryhmään osallistumisen suhteen. Ylläpitäjän tekemä poisto piilottaa viestin yhteistyössä toimivissa asiakasohjelmissa. Se ei poista salattua tapahtumaa releiltä, poista vastaanottajien säilyttämiä kopioita eikä takaa, että muut asiakasohjelmat noudattavat poistoa. Ryhmänsisäinen ilmianto ei yksilöi vastaavaa releen tapahtumaa IPF:lle poistoa varten.

**IPF:n rooli.** IPF ei tarkasta tai moderoi salattujen keskustelujen sisältöä, eivätkä ilmiannot anna IPF:lle pääsyä viestien salauksesta purettuun sisältöön. IPF valvoo näitä Ehtoja ylläpitämässään infrastruktuurissa edellä kuvatulla tavalla. Tämä ei anna IPF:lle määräysvaltaa muihin releisiin tai vastaanottajien laitteisiin.

---

## 9. Käyttäjäsisältö ja oikeutesi

Säilytät käyttäjäsisältösi omistusoikeuden.

Nämä Ehdot eivät siirrä viestiesi, mediasi, profiilitietojesi tai muun sisältösi omistusoikeutta IPF:lle.

Jos valitset käyttäjäsisällön välittämisen, lataamisen tai lähettämisen IPF:n hallitseman infrastruktuurin kautta, myönnät IPF:lle rajoitetun, ei-yksinomaisen, maailmanlaajuisen, rojaltivapaan lisenssin tallentaa, välimuistittaa, välittää ja käsitellä kyseistä sisältöä vain siinä määrin kuin on kohtuudella tarpeen käyttämäsi IPF:n hallitseman palvelun ylläpitämiseksi, tietoturvan ylläpitämiseksi, lain noudattamiseksi ja näiden Ehtojen täytäntöönpanemiseksi.

Tämä lisenssi rajoittuu Palvelun toimintaan. Se ei anna IPF:lle oikeutta myydä sisältöäsi, käyttää sitä mainontaan tai väittää omistavansa sitä.

Tämä lisenssi ei laajenna IPF:n mahdollisuuksia päästä käsiksi päästä päähän salattujen viestien sisältöön.

IPF voi käyttää ideoita ja ehdotuksia, jotka annat vapaaehtoisesti, Palvelun parantamiseen ilman velvollisuutta korvata niitä sinulle. Henkilötiedot, tukipyynnöt ja diagnostiikkalokit pysyvät tietosuojakäytännön alaisina; tämä lupa ei oikeuta näiden tietojen rajoittamattomaan käyttöön tai luovuttamiseen.

Olet vastuussa sisällöstä, jonka luot, lähetät, julkaiset tai välität Palvelun avulla, sekä siitä, että sinulla on siihen tarvittavat oikeudet.

---

## 10. Ohjelmistolisenssi ja avoimen lähdekoodin komponentit

Siltä osin kuin White Noise tai sen komponentit toimitetaan sovellettavan avoimen lähdekoodin lisenssin alaisina, kyseinen lisenssi määrää oikeutesi kyseiseen koodiin.

Nämä Ehdot eivät rajoita sovellettavien avoimen lähdekoodin lisenssien myöntämiä oikeuksia. Näiden Ehtojen hyväksyminen, hylkääminen tai päättäminen ei peruuta kyseisiä oikeuksia.

Näiden Ehtojen mukaisesti voit käyttää IPF:n ylläpitämiä palveluja niiden aiottuun tarkoitukseen. Tämä lupa ei anna omistusoikeutta IPF:n tavaramerkkeihin tai muuhun kuin avoimen lähdekoodin aineistoon eikä oikeutta käyttää kyseistä aineistoa IPF:n tai sovellettavan lain nimenomaisesti myöntämiä lupia laajemmin.

---

## 11. Tietosuoja

Lue [White Noisen tietosuojakäytäntö](/privacy) ymmärtääksesi, miten IPF käsittelee IPF:n hallitseman infrastruktuurin kautta käsiteltyjä tietoja.

Tietosuojakäytäntö selittää, miten IPF käsittelee tietoja; se ei korvaa sovellettavan lain edellyttämää suostumusta. Näiden Ehtojen hyväksyminen ei ole suostumus valinnaiseen käyttö- ja telemetriatietojen tai ryhmän diagnostiikkalokien jakamiseen eikä ota niitä käyttöön. Nämä ominaisuudet edellyttävät omat nimenomaiset valintansa tietosuojakäytännössä kuvatulla tavalla.

---

## 12. Palvelun saatavuus, muutokset ja tuki

White Noise ja siihen liittyvät IPF:n hallitsemat palvelut voivat muuttua ajan myötä. IPF voi lisätä, muuttaa, keskeyttää tai lopettaa ominaisuuksia, kun se on kohtuudella tarpeen huollon, tietoturvan, lainmukaisuuden tai teknisten syiden vuoksi.

Silloin kun se on käytännöllistä, IPF antaa kohtuullisen ennakkoilmoituksen IPF:n hallitsemien palvelujen olennaisista muutoksista. Kaikista muutoksista ei ilmoiteta etukäteen.

IPF ei takaa, että Palvelu tai mikään sen osa on aina saatavilla, keskeytyksetön tai yhteensopiva kaikkien laitteiden, käyttöjärjestelmien, releiden tai kolmansien osapuolten palvelujen kanssa.

IPF:n antama tuki annetaan kohtuullisin pyrkimyksin, ellei IPF nimenomaisesti toisin ilmoita.

---

## 13. Ei hätäpalveluja

White Noise ei korvaa hätäpalveluja, eikä se tarjoa pääsyä pelastusviranomaisiin, hätäkeskuksiin, sairaaloihin, poliisiin tai palokuntaan.

Älä luota White Noiseen hätäpalvelujen tavoittamisessa tai aikakriittisten hätäviestien lähettämisessä.

---

## 14. Vastuuvapauslausekkeet

Palvelu tarjotaan ”sellaisenaan” ja ”saatavuuden mukaan” sovellettavan lain sallimassa enimmäislaajuudessa.

IPF sulkee pois kaikki nimenomaiset, hiljaiset ja lakisääteiset takuut. Tämä koskee hiljaisia takuita kaupallisesta kelpoisuudesta, soveltuvuudesta tiettyyn tarkoitukseen, omistusoikeudesta ja oikeuksien loukkaamattomuudesta sekä kaikkia takuita Palvelun keskeytyksettömyydestä, virheettömyydestä tai siitä, ettei Palvelun käytössä synny menetyksiä.

IPF ei takaa, että:

- viestit tai media toimitetaan, tallennetaan tai ovat haettavissa aina;
- kolmansien osapuolten releet tai Blossom-palvelimet pysyvät saatavilla;
- salattu viestintä pysyy käytettävissä, jos menetät pääsyn laitteeseesi, menetät avaimet, paljastat palautusmateriaalin tai turvaudut haitalliseen tai vaarantuneeseen infrastruktuuriin; tai
- Palvelu vastaa erityisiä vaatimuksiasi.

Kryptografia voi vähentää riskiä. Se ei voi poistaa laitteen vaarantumista, haitallisia vastaanottajia, käyttäjävirhettä, releen vikaa tai kolmannen osapuolen palvelun vikaa.

---

## 15. Vastuunrajoitus

Sovellettavan lain sallimassa enimmäislaajuudessa IPF ja sen johtajat, toimihenkilöt, työntekijät, urakoitsijat ja edustajat eivät vastaa välillisistä, liitännäisistä, erityisistä tai seurannaisvahingoista eikä esimerkin vuoksi määrättävistä tai rangaistusluonteisista vahingonkorvauksista eivätkä voittojen, tulojen, hyvän maineen, käytön, viestien, sisällön tai tietojen menetyksestä, joka johtuu Palvelusta tai näistä Ehdoista tai liittyy niihin.

Sovellettavan lain sallimassa enimmäislaajuudessa IPF:n kokonaisvastuu kaikista Palveluun tai näihin Ehtoihin perustuvista tai liittyvistä vaatimuksista ei ylitä seuraavista suurempaa:

- 100 Yhdysvaltain dollaria; tai
- määrä, jonka olet mahdollisesti maksanut suoraan IPF:lle White Noiseen liittyvistä palveluista vaatimuksen perusteena olevaa tapahtumaa edeltäneiden 12 kuukauden aikana.

Mikään näissä Ehdoissa ei rajoita vastuuta, jota ei voida sovellettavan lain mukaan rajoittaa, mukaan lukien vastuu petoksesta, tahallisesta väärinkäytöksestä, törkeästä huolimattomuudesta tai huolimattomuudesta johtuvasta kuolemasta tai henkilövahingosta silloin, kun tällaiset rajoitukset on kielletty.

Joillakin lainkäyttöalueilla tiettyjä vastuuvapauslausekkeita tai vastuunrajoituksia ei sallita. Näillä lainkäyttöalueilla nämä rajoitukset pätevät vain lain sallimassa määrin.

---

## 16. Keskeyttäminen ja päättäminen

Voit lopettaa Palvelun käytön milloin tahansa. Käytön lopettaminen, valinnaisen jakamisen poistaminen käytöstä, paikallisten profiilien tai tietojen poistaminen ja IPF:n hallussa olevien tietueiden poistamisen pyytäminen ovat erillisiä toimia. Katso poisto-ohjeet ja poistamisen rajoitukset hajautetussa infrastruktuurissa [tietosuojakäytännöstä](/privacy#section-14).

IPF voi keskeyttää tai rajoittaa pääsyä IPF:n hallitsemaan infrastruktuuriin, jos se on kohtuudella tarpeen:

- näiden Ehtojen rikkomusten käsittelemiseksi;
- Palvelun tietoturvan, eheyden tai saatavuuden suojaamiseksi;
- lain tai lainmukaisen pyynnön noudattamiseksi; tai
- IPF:lle, käyttäjille tai kolmansille osapuolille aiheutuvan olennaisen haitan estämiseksi.

Kun se on kohtuullista, IPF antaa ilmoituksen ja mahdollisuuden korjata asia ennen keskeyttämistä tai rajoittamista. IPF voi toimia ilman etukäteisilmoitusta, jos välitön toiminta on kohtuudella tarpeen, ja toimii aina ilman etukäteisilmoitusta, kun se ilmoituksen tarkastettuaan päättelee, että käyttäjä on rikkonut kohtaa 7.

IPF voi myös lopettaa osan tai kaikki IPF:n hallitsemat palvelut milloin tahansa. Jos näin tapahtuu, IPF pyrkii antamaan kohtuullisen ennakkoilmoituksen silloin kun se on käytännöllistä.

IPF:n hallitseman infrastruktuurin keskeyttäminen, rajoittaminen tai lopettaminen ei yksinään estä sinua käyttämästä jo laitteellesi asennettua ohjelmistoa tai olemasta vuorovaikutuksessa kolmansien osapuolten releiden tai Blossom-palvelimien kanssa, silloin kun se on teknisesti mahdollista.

IPF:n näiden Ehtojen nojalla tekemä keskeyttäminen tai päättäminen koskee vain IPF:n hallitsemaa infrastruktuuria. Se ei anna IPF:lle määräysvaltaa kolmansien osapuolten releisiin, Blossom-palvelimiin tai Nostr-verkkoon.

Kohdat, joiden luonteen mukaan niiden tulisi säilyä voimassa päättämisen jälkeen, säilyvät voimassa, mukaan lukien vastuuvapauslausekkeet, vastuunrajoitus, sovellettava laki, riidat ja yleiset ehdot. Käyttäjäsisällön toiminnallinen lisenssi säilyy voimassa vain siinä määrin ja niin kauan kuin se on tarpeen jäljellä olevien palvelutoimintojen, tietoturvan tai lakisääteisten velvoitteiden vuoksi, tietosuojakäytännön ja sovellettavien säilytysrajoitusten mukaisesti.

---

## 17. Sovellettava laki ja riidat

Näihin Ehtoihin sovelletaan Wyomingin osavaltion lakia lukuun ottamatta sen lainvalintasääntöjä, paitsi siltä osin kuin asuinpaikkasi pakottavia kuluttajansuojalakeja sovelletaan.

Ennen oikeudellisen vaatimuksen esittämistä sinä ja IPF sitoudutte yrittämään vilpittömässä mielessä ratkaista riidan epävirallisesti kirjallisella ilmoituksella. Vastaanottavalla osapuolella on 30 päivää aikaa vastata.

Jos riitaa ei voida ratkaista epävirallisesti, kumpi tahansa osapuoli voi nostaa kanteen missä tahansa toimivaltaisessa tuomioistuimessa. Kumpi tahansa osapuoli voi hakea oikeussuojaa myös pienten vaateiden tuomioistuimessa jos tällainen menettely on käytettävissä ja soveltuu asian käsittelyyn.

Mikään näissä Ehdoissa ei edellytä välimiesmenettelyä tai merkitse automaattista luopumista oikeudesta ryhmäkanteeseen. Ehdot eivät myöskään rajoita oikeuksia, joista ei voida sovellettavan lain mukaan luopua.

---

## 18. Muutokset näihin Ehtoihin

IPF voi päivittää näitä Ehtoja aika ajoin.

Julkaisemme näiden Ehtojen päivitykset tällä verkkosivustolla päivitetyn ”Päivitetty viimeksi” -päivämäärän ja voimaantulopäivän kera. Olemassa oleville käyttäjille olennaiset muutokset tulevat voimaan aikaisintaan 14 päivää julkaisun jälkeen. Voimme antaa ilmoituksen myös White Noisen sisällä, jos se on mahdollista. Koska White Noise ei edellytä sähköpostiosoitetta tai perinteistä tiliä, emme yleensä voi ilmoittaa käyttäjille yksitellen.

Jos sovellettava laki edellyttää lisäilmoitusta, pidempää ilmoitusaikaa tai nimenomaista hyväksyntää, noudatamme näitä vaatimuksia. Muutokset, jotka ovat kohtuudella tarpeen lain noudattamiseksi tai kiireellisen tietoturvariskin käsittelemiseksi, voivat tulla voimaan aiemmin selityksen kera. Muutoksia ei sovelleta takautuvasti.

Jos jatkat Palvelun käyttöä päivitettyjen Ehtojen tultua voimaan, hyväksyt päivitetyt Ehdot. Jos et hyväksy niitä, sinun on lopetettava IPF:n ylläpitämien palvelujen käyttö näiden Ehtojen mukaisesti. Avoimen lähdekoodin lisenssien mukaiset oikeutesi säilyvät ennallaan. Näihin Ehtoihin tehdyt muutokset eivät korvaa erillistä suostumusta, jota valinnainen tietojen jakaminen edellyttää.

---

## 19. Yleistä

Jos jokin näiden Ehtojen määräys todetaan täytäntöönpanokelvottomaksi, muut määräykset pysyvät voimassa.

Se, ettei IPF valvo jotakin näiden Ehtojen määräystä, ei ole luopumista sen oikeudesta tehdä niin myöhemmin.

Nämä Ehdot sekä mahdolliset lisäehdot, jotka nimenomaisesti koskevat tiettyä IPF:n ylläpitämää ominaisuutta, muodostavat koko sopimuksen sinun ja IPF:n välillä Palvelua koskien.

Et saa siirtää näitä Ehtoja ilman IPF:n suostumusta. IPF voi siirtää nämä Ehdot uudelleenjärjestelyn, sulautumisen, omaisuuden siirron tai Palvelun ylläpitäjän vaihtumisen yhteydessä.

---

## 20. Yhteystiedot

Jos sinulla on kysyttävää näistä Ehdoista, ota yhteyttä:

Internet Privacy Foundation\
30 N Gould St #57037\
Sheridan, WY 82801\
privacy@ipf.dev\
https://ipf.dev
