# Tilin varmuuskopiointi ja palautus

Tarvitset yksityisen avaimesi, kun kirjaudut tähän profiiliin uudelleen. Avain on vain sinulla. White Noise ei voi palauttaa sitä puolestasi, joten varmuuskopioi se, ennen kuin kirjaudut ulos, tyhjennät tilin tai vaihdat puhelinta.

## Mitä avaimen varmuuskopio palauttaa

Yksityisen avaimen varmuuskopio palauttaa identiteettisi: profiilisi ja kyvyn kirjautua sisään omana itsenäsi. Viestihistoria ja ryhmän salauksen (MLS) tila sijaitsevat laitteella, jolla ne luotiin, eivätkä ne kuulu varmuuskopioon. Jos siirryt uuteen puhelimeen pelkän avaimen kanssa, identiteettisi siirtyy mukanasi, mutta keskustelusi jäävät vanhalle laitteelle. Jos haluat liittyä ryhmiin uudelta laitteelta, pyydä jäseniä kutsumaan sinut uudelleen.

Jos vanha puhelimesi on edelleen kirjautuneena, linkitä uusi puhelin. Kirjaudu uudella puhelimella, valitse **Linkitä tämä laite** ja vahvista emojit vanhalla puhelimella. Laitteesi lisäävät sitten uuden puhelimen keskusteluihin, joihin tili jo kuuluu. Katso [Linkitetyt laitteet](/docs/using/devices/android). Kun [Historian varmuuskopiot](/docs/settings/android#history-backups) ovat käytössä, voit lisäksi palauttaa aiemmat viestit keskusteluissa, joihin uusi puhelin on liittynyt. Siihen tarvitaan erilliset palautussanat.

## Salatun varmuuskopion tuonti

White Noise vie identiteettivarmuuskopiot NIP-49-`ncryptsec1`-merkkijonoina, jotka suojataan salalauseellasi. Nykyiset kirjautumisnäkymät vaativat puretun yksityisen avaimen, joka näkyy näissä oppaissa muodossa `nsec`. Ennen kuin poistat identiteetin tai sen sovellustiedot, pidä nykyinen profiili kirjautuneena laitteellaan ja pidä `ncryptsec1`-varmuuskopio ja sen salalause saatavilla. Pyydä ajoympäristön tai sovelluksen ylläpitäjiltä luotettavaa tapaa purkaa NIP-49 paikallisesti ja varmista, että se tuottaa `nsec`-avaimesi, ennen kuin poistat mitään. Säilytä avain ja salalause luotettavilla laitteilla; vältä verkkomuuntimia ja verkkoon lataamista.

## Varmuuskopioi yksityinen avaimesi

<figure><a href="/docs/android/backup-dialog.svg"><img src="/docs/android/backup-dialog.svg" alt="Salattu yksityinen avain -ikkuna, jossa salasana- ja vahvistuskentät ovat tyhjiä." loading="lazy" width="360" height="416" /></a><figcaption class="type-small">Käytä pitkää, ainutlaatuista salasanaa ja vahvista se ennen salatun yksityisen avaimen vientiä. Suurenna kuva valitsemalla se.</figcaption></figure>

Kaikki yksityiseen avaimeen liittyvät toiminnot kohdassa **Profiilin avaimet**, myös näyttäminen, kopiointi ja molemmat vientitavat, pyytävät ensin avaamaan näytön lukituksen tai tunnistautumaan biometrisesti näkymässä **Tunnistaudu, jotta pääset yksityiseen avaimeesi**. Jos puhelimessa ei ole näytön lukitusta, sovellus näyttää viestin **Aseta ensin näytön lukitus Androidin asetuksissa.**

Jos loit profiilin tällä puhelimella valinnalla **Rekisteröidy**, keskusteluluettelossa näkyy **Tallenna yksityinen avaimesi**, kun sinulla on keskustelu. **Tallenna avain** avaa kohdan **Profiilin avaimet**. **Ei nyt** piilottaa muistutuksen pysyvästi. Muistutus poistuu myös, kun kopioit tai viet avaimen.

1. Siirry kohtaan **Asetukset** > **Tili** > **Profiilin avaimet**.
2. Napauta kohdassa **Vie** vaihtoehtoa **Vie salattu yksityinen avain**.
3. Anna **Salasana** ja toista se kohdassa **Vahvista salasana**. Valitse pitkä, ainutlaatuinen salasana; **Vahvuus**-mittari arvioi sen asteikolla **Liian lyhyt** – **Vahva salalause**. Tarvitset tätä salasanaa tiedoston avaamiseen.
4. Napauta **Vie** tallentaaksesi varmuuskopion valitsemaasi tiedostoon tai napauta **Näytä varmuuskopio** nähdäksesi sen ensin.
5. Viimeistele tallennus valitsemassasi paikassa.

Odotettu tulos: salattu varmuuskopiotiedosto valitsemassasi sijainnissa. Varmuuskopio on olemassa vasta tallennuksen valmistuttua, joten tarkista, että tiedosto on valitsemassasi paikassa. Säilytä salasana erillään varmuuskopiosta, koska tarvitset molempia palauttamiseen.

**Näytä varmuuskopio** avaa **Salattu varmuuskopiosi** -näkymän, jossa on **Kopioi** ja **Vie**. Esikatselu piilotetaan 30 sekunnin kuluttua tai kun poistut näkymästä. Kopioitu varmuuskopio tyhjennetään leikepöydältä noin minuutin kuluttua.

### Kopioi tai vie salaamaton yksityinen avain

Jokainen, jolla on yksityinen avaimesi, hallitsee profiiliasi, eikä avainta voi palauttaa tai nollata. Käytä salattua varmuuskopiota tai säilytä salaamatonta avainta vain luotetussa salasananhallinnassa.

- **Näytä yksityinen avain** näyttää avaimen näytöllä kopioimatta tai jakamatta sitä. Avain piilotetaan 30 sekunnin kuluttua tai kun poistut näkymästä.
- **Kopioi yksityinen avain** kopioi sen leikepöydälle arkaluonteiseksi merkittynä. White Noise tyhjentää sen noin 60 sekunnin kuluttua, vaikka poistuisit näkymästä. Tyhjennys ohitetaan, jos kopioit väliaikana jotain muuta. Android voi suorittaa sen hieman myöhässä, joten liitä avain heti äläkä luota ajastimeen.
- **Vie yksityinen avain** avaa **Pidä yksityinen avaimesi turvassa** -näkymän. Valitse **Jaa** lähettääksesi selväkielisen avaimen valitsemallesi sovellukselle tai **Vie yksityinen avain** tallentaaksesi sen selväkieliseksi tekstitiedostoksi ilman salasanaa. Jakaminen paljastaa avaimen valitsemallesi sovellukselle.

Voit käyttää samaa yksityistä avainta kirjautuaksesi muihin Nostr-sovelluksiin samana identiteettinä samalla julkisella avaimella. Anna se vain sovelluksille, joihin luotat sen säilyttämisessä, tai säilytä se allekirjoitussovelluksessa kuten Amber, joka allekirjoittaa muille sovelluksille ilman että ne saavat avaimen.

Jos kohdassa **Profiilin avaimet** lukee **Kirjauduttu Amberilla**, Amber säilyttää tämän profiilin yksityistä avainta. Hallitse varmuuskopioita Amberissa. Jos kohdassa lukee **Kirjauduttu etäallekirjoittajalla**, allekirjoittaja säilyttää avainta ja hyväksyy kunkin toiminnon. Varmuuskopioi avain allekirjoittajassa.

### Jos vienti pysähtyy

- **Vienti vanheni**: palaa kohtaan **Profiilin avaimet** ja aloita alusta. Avaimen tietoja ei kirjoitettu.
- **Tiedostoa ei voitu tallentaa**: valitse toinen sijainti ja yritä uudelleen.
- **Jakamista ei voitu avata**: valitse toinen sovellus tai tallenna avain tiedostoon.

## Kirjaudu ulos

Varmuuskopioi ensin yksityinen avaimesi, jos et ole jo tehnyt niin. Napauta **Kirjaudu ulos** kohdasta **Asetukset** tai kohdasta **Profiilin avaimet** > **Tilin istunto**. Uloskirjautuminen säilyttää paikalliset tiliin liittyvät tiedot, kuten ryhmät, viestihistorian ja tekstiluonnokset, sekä tallennetun kirjautumisen. Tilin ilmoitukset lakkaavat ja väliaikaiset tiedot tyhjennetään, kun olet kirjautunut ulos. Lähettämättömät ääniviestit poistetaan. Voit palata kirjautumalla uudelleen tilinvalitsimesta.

Uloskirjautumisikkunassa on kytkin **Poista kutsuavaimet releistä**, joka on aluksi päällä. Kun se on päällä, uloskirjautuminen poistaa julkaistut kutsuavaimesi releiltä, joten kukaan ei voi kutsua sinua uusiin ryhmiin, ennen kuin kirjaudut uudelleen sisään. Kytke se pois päältä, jos haluat jättää ne julkaistuiksi.

Ilmoitus siitä, että jotkin kutsuavaimet voivat yhä olla releillä, tarkoittaa, että uloskirjautuminen valmistui mutta releiden siivous on kesken.

## Kirjaudu ulos ja tyhjennä

> **Varoitus:** **Kirjaudu ulos ja tyhjennä** poistaa pysyvästi tämän tilin viestit ja ryhmän salaustiedot, poistaa sen kirjautumisavaimen tältä laitteelta ja poistaa sen julkaistut kutsuavaimet releiltä. Voit kirjautua myöhemmin uudelleen samalla avaimella. Aiemmat ryhmät, viestit ja media poistuvat tältä laitteelta lopullisesti, ja ryhmiin liittyminen uudelleen edellyttää uusia kutsuja.

1. Varmuuskopioi yksityinen avaimesi ensin ja varmista, että varmuuskopio on tallennettu.
2. Napauta kohdassa **Tilin istunto** **Kirjaudu ulos ja tyhjennä** ja tarkista **Mitä tuhotaan**.
3. Jatka napauttamalla **Kirjaudu ulos ja tyhjennä**.
4. Kirjoita WIPE kenttään **Vahvistus** ja napauta sitten **Tyhjennä**.

Odotettu tulos: sovellus poistuu ryhmistä, poistaa kutsuavaimet ja tyhjentää sitten paikalliset tiedot. Lopuksi näet tekstin **Tili tyhjennetty tältä laitteelta**. Tämä voi kestää minuutin, joten pidä White Noise auki, kunnes se valmistuu.

Jos jokin vaihe jää kesken, sovellus näyttää tekstin **Tyhjennys valmis,** ja ongelmien määrän. Luettelossa saatetaan kertoa, että muiden laitteiden pitää viimeistellä joistakin keskusteluista poistuminen tai ettei niitä voitu pyytää viimeistelemään tämän laitteen uloskirjausta. Tällöin tämä laite voi näkyä muilla laitteilla, kunnes poistat sen jollakin niistä.

Jos lopputuloksessa lukee **Paikallisten tietojen tyhjennys jäi kesken** tai **Tiliä ei voitu tyhjentää**, lue tulokset ja kirjaa ne muistiin, ennen kuin napautat **Sulje**. Käytä palautustoimintoa vain, jos sovellus nimenomaisesti tarjoaa sellaisen. Ota sitten yhteyttä tukeen näiden tietojen kanssa. Jätä uudelleenasennus, sovelluksen tallennustilan tyhjennys tai tyhjennyksen aloittaminen uudelleen siihen asti, kunnes tuki neuvoo, sillä tuhoavien vaiheiden toistaminen voi vaikeuttaa jäljellä olevan tilan selvittämistä.

## Aiheeseen liittyvää

- [Yksityisyys- ja suojausasetukset](/docs/using/privacy/android)
