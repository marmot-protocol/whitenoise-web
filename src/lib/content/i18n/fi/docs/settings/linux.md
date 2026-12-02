# Linuxin asetukset

Avaa **Asetukset** siirtymäpalkista. Aloitussivulla on tehtäviä ja luokkia; luokassa voi olla useita sivuja. Alla olevat polut käyttävät sovelluksen suomenkielisiä nimiä.

Teksti noudattaa [tarkistettua Linux-lähdettä](/docs/compatibility#linux). Kuvakaappaukset ovat versiosta `v2026.10.6-build.1`, ja niissä on synteettistä offline-dataa. Painikkeet ja valikot voivat poiketa kuvatuista. Viestien lähettämistä eri sovellusten välillä ja täyttä palautusta ei ole varmistettu.

<figure><a href="/docs/linux/settings-overview.svg"><img src="/docs/linux/settings-overview.svg" alt="Linuxin asetusluokat, mukaan lukien Ulkoasu, Yleiset, Ilmoitukset, Avaimet ja identiteetti, Tallennustila ja Lisäasetukset." loading="lazy" width="1036" height="580" /></a><figcaption class="type-small">Valitse asetusluokka ja sen jälkeen tehtävä tai sivu. Suurenna kuva valitsemalla se.</figcaption></figure>

## Yleiset ja ulkoasu

### Yleiset > Käynnistys

Valitse **Käynnistä kirjautuessa**, **Käynnistä pienennettynä ilmoitusalueelle**, **Sulje ilmoitusalueelle** ja **Palauta viimeksi valittu keskustelu käynnistettäessä**. Pienennettynä käynnistäminen tulee voimaan seuraavalla käynnistyskerralla. Ilmoitusalueelle sulkeminen piilottaa ikkunan sen sijaan, että sovellus sulkeutuisi.

### Yleiset > Kieli

Aseta **Käyttöliittymän kieli**, **Ajan muoto** ja **Päivämäärän muoto**. Saatavilla ovat englanti, italia, saksa ja japani.

### Yleiset > Viestintä

Määritä **Reaktiot yhdellä napautuksella** ja **Mukautettu emoji**, mukaan lukien Nostr-emojisarjojen tuonti. Sarjojen esikatselu ja tuonti ottavat yhteyden niiden kuvapalvelimiin.

### Ulkoasu > Teema

Selaa **Tumma**- ja **Vaalea**-teemoja. Osoittimen vieminen teeman päälle näyttää sen esikatselun; kun poistut sen päältä tai painat Escapea, tallennettu valintasi palautuu. Ota teema käyttöön napsauttamalla sitä.

### Ulkoasu > Käyttöliittymä

Säädä luku- ja keskusteluasetuksia:

- **Käyttöliittymän zoomaus** ja **Viestien tekstikoko**.
- **Emojityyli** ja **Vieritysnopeus**.
- **Vähennä liikettä** ja **Keskitä keskustelu**.
- **Viestin rivirajoitus**. Rivirajoitus 0 pitää viestit laajennettuina.

### Ulkoasu > Profiilikuvat

Muuta profiilikuvien ulkoasua.

**Kansiot** järjestää keskustelut ja niiden automaattiset lajittelusäännöt. Arkipäiväisistä keskustelun hallintalaitteista kerrotaan oppaassa [Viestit](/docs/using/messages/linux). Enter lähettää viestit ja Shift+Enter lisää uuden rivin; nämä oppaat eivät oleta, että mobiilin Enter-näppäimen asetus on olemassa Linuxissa.

## Ilmoitukset

Avaa **Asetukset > Ilmoitukset**:

- **Työpöytäilmoitukset** ilmoittavat uusista viesteistä muissa kuin sillä hetkellä avoinna olevassa keskustelussa.
- **Toista ääni** määrittää ilmoitusäänen.
- **Sovelluksen äänet** toistaa lyhyitä ääniä, kun viesti lähtee, saapuu tai sen lähetys epäonnistuu.
- **Näytä viestin esikatselu** määrittää ilmoituksen tekstin. Pois päältä korvaa sen tekstillä **Uusi viesti**; se ei poista ilmoituksen otsikkoa.
- **Lähetä testi** lähettää testin nykyisillä ääni- ja esikatseluvalinnoilla, vaikka Työpöytäilmoitukset olisi pois päältä.

Sovelluksen on pysyttävä käynnissä ja lukitsemattomana, jotta se vastaanottaa viestejä. **Sulje ilmoitusalueelle** pitää sen käynnissä; lukitseminen sulkee yhteydet, kunnes avaat lukituksen. Työpöytäilmoitusten näyttäminen riippuu myös Linuxin ilmoituspalvelusta. Katso [Ilmoitukset](/docs/using/notifications/linux).

## Puhe

**Puhe > Sanelu** sisältää puheesta tekstiksi -hallintalaitteet, ja **Puhe > Lue ääneen** sisältää lukemisen hallintalaitteet. Puheesta tekstiksi käsittelee äänen paikallisesti, kun olet ottanut sen käyttöön; tarvittavat puhemallit on ehkä ladattava. Katso [Kuvat, tiedostot ja ääniviestit](/docs/using/media/linux).

## Verkko ja identiteetti

**Verkko ja releet > Releet** näyttää yhteyden tilan ja julkaistut lähtevien ja saapuvien viestien releluettelosi. **Linkitetyt tapahtumat** määrittää tapahtumien noutoon käytettävät releet ja verkkoasiakkaan, jolla Nostr-tapahtumat avataan. Nämä ovat eri luetteloita: tapahtumien noutoon käytettävät releet eivät ole keskusteluidesi releasetuksia. Katso [Releet](/docs/settings/relays).

**SOCKS5-välityspalvelin**-asetukset vaativat **Tallenna**-toiminnon ja sovelluksen uudelleenkäynnistyksen. Käytä numeerista IP-osoitetta ja porttia, älä URL-osoitetta tai isäntänimeä. Tunnistetiedot tallennetaan holviin, kun ne on otettu käyttöön. Välityspalvelin selvittää releiden nimet, mutta median isäntien tarkistuksissa käytetään yhä paikallista DNS:ää, eivätkä ulkoiset selaimet ja muut sovellukset käytä tätä asetusta.

**Avaimet ja identiteetti** sisältää kolme sivua:

- **Identiteetti**: tarkastele ja kopioi **Julkinen avain (npub)**.
- **Avainpaketit**: **Julkaise**, **Päivitä** ja **Vaihda** kutsuavaimia. Vaihtaminen mitätöi nykyisen paketin; se ei ole tilin varmuuskopio.
- **Tietoturva**: **Vaihda holvin salasana** sekä **Vie salattu avain (ncryptsec)** ja **Näytä yksityinen avain (nsec)** paikallisen avaimen tileille. Etäallekirjoittajan yksityisiä avaimia ei voi paljastaa tai viedä tässä.

Lue [Varmuuskopioi ja palauta tilisi](/docs/using/recovery/linux) ennen salasanojen vaihtamista tai tilien poistamista. Tilin vaihto ja **Kirjaudu ulos** ovat tili- ja profiilinäkymissä, ei mobiilin Profiilin avaimet -sivulla.

## Tallennustila

**Asetukset > Tallennustila** näyttää **Välimuistissa olevat liitteet** ja **Tyhjennä välimuisti** -toiminnon sekä **Sijainti**, **Luo varmuuskopio...**, **Tuo...** ja **Viimeisin varmuuskopio**.

> **Ennen tyhjentämistä tai tuontia:** Välimuistin tyhjentäminen poistaa paikallisesti välimuistissa olevat liitteet. Varmuuskopion tuonti korvaa tallennetut asetukset ja muut mukana olevat tiedostot. Tallennustilan varmuuskopio ei sisällä tilin avaimia, ryhmien salaustilaa tai viestihistoriaa, vaikka rivin nimi on **Varmuuskopioi kaikki**. Säilytä erillinen varmuuskopio identiteetistäsi ja lue ensin [palautusopas](/docs/using/recovery/linux).

Käytä kohtaa **Sijainti > Kopioi** tai **Avaa kansio** löytääksesi sovelluksen datakansion. Asetuskansio on erillinen, joten tämä sijainti ei ole täydellinen luettelo sovelluksen tiedostoista.

## Lisäasetukset, tekoälyagentit ja Tietoja

**Lisäasetukset > Privacy** (yksityisyys) sisältää **Linkkien esikatselut**, **Sijaintikartat**, **Avaa sijainnit sovelluksella**, **Jaa käyttö- ja diagnostiikkatiedot** ja **Luotetut linkkisivustot**. **Lisäasetukset > Audit-lokit** hallitsee tallennettuja lokitiedostoja. Sekä diagnostiikan jakaminen että audit-lokitus ovat aluksi pois päältä. Katso [Yksityisyyden hallinta](/docs/using/privacy/linux) ja [Linuxin diagnostiikka ja paikalliset lokit](/docs/settings/linux/diagnostics).

**Lisäasetukset > Kehittäjä > Kehittäjätila** tuo näkyviin **Virheenjäljitys**-näkymän ja tekniset avainpakettityökalut. Sitä ei tarvita tavalliseen viestintään.

**Tekoälyagentit** tarjoaa liittimien käyttöönottokehotteita. Tarkista kehote ennen sen kopioimista agentille, jota ylläpidät ja johon luotat. Se sisältää aktiivisen tilin julkisen npubin, ei sen yksityistä avainta; White Noise ei asenna liitintä puolestasi.

**Tietoja** näyttää sovelluksen version ja istunnon tiedot. Älä oleta, että Windowsin automaattisen päivityksen hallintalaitteet ovat käytettävissä Linuxissa; käytä asennustapaasi vastaavia Linuxin julkaisu- ja pakettiohjeita.
