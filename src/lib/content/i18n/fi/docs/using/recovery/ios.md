# Tilin varmuuskopiointi ja palautus

Tarvitset yksityisen avaimesi (nsec), kun kirjaudut takaisin tähän profiiliin. Varmuuskopioi se, ennen kuin kirjaudut ulos, poistat profiilin tai siirryt toiseen iPhoneen.

## Mitä avaimen varmuuskopio palauttaa

Yksityisen avaimen varmuuskopio palauttaa identiteettisi: profiilisi ja kyvyn kirjautua sisään omana itsenäsi. Viestihistoria ja ryhmän salauksen (MLS) tila sijaitsevat laitteella, jolla ne luotiin, eivätkä ne kuulu varmuuskopioon. Jos siirryt uuteen iPhoneen pelkän avaimen kanssa, identiteettisi siirtyy mukanasi, mutta keskustelusi jäävät vanhalle laitteelle. Jos haluat liittyä ryhmiin uudelta laitteelta, pyydä jäseniä kutsumaan sinut uudelleen.

## Salatun varmuuskopion tuonti

White Noise vie identiteettivarmuuskopiot NIP-49-`ncryptsec1`-merkkijonoina, jotka suojataan salalauseellasi. Nykyiset kirjautumisnäkymät vaativat puretun yksityisen avaimen, joka näkyy näissä oppaissa muodossa `nsec`. Ennen kuin poistat identiteetin tai sen sovellustiedot, pidä nykyinen profiili kirjautuneena laitteellaan ja pidä `ncryptsec1`-varmuuskopio ja sen salalause saatavilla. Pyydä ajoympäristön tai sovelluksen ylläpitäjiltä luotettavaa tapaa purkaa NIP-49 paikallisesti ja varmista, että se tuottaa `nsec`-avaimesi, ennen kuin poistat mitään. Säilytä avain ja salalause luotettavilla laitteilla; vältä verkkomuuntimia ja verkkoon lataamista.

## Varmuuskopioi yksityinen avaimesi

Avaa **Asetukset > Profiilin avaimet**. Valitse kohdassa **Varmuuskopioi yksityinen avaimesi**, miten varmuuskopioit.

**Salasanalla (suositeltu)**

1. Napauta **Varmuuskopioi salasanalla**.
2. Anna **Salattu yksityinen avain** -ikkunassa salasana kenttään **Salasana** ja toista se kentässä **Vahvista salasana** ja napauta sitten **Vie**.
3. Jakovalikko aukeaa, ja salattu varmuuskopiosi on ncryptsec1-tekstinä. Valitse turvallinen kohde, kuten salasananhallinta, ja viimeistele tallennus siellä.

Odotettu tulos: ncryptsec1-teksti on tallennettu valitsemaasi paikkaan. **Vie** avaa jakovalikon, jossa voit valita tallennuskohteen. Avaa sen jälkeen valitsemasi kohde ja tarkista, että varmuuskopio tallentui. White Noise ei koskaan tallenna salasanaa. Käytä pitkää, ainutlaatuista salasanaa ja säilytä se turvassa erillään varmuuskopiosta, koska tarvitset molempia palauttamiseen.

**Ilman salasanaa**

> **Varoitus:** **Varmuuskopioi ilman salasanaa** paljastaa yksityisen avaimesi selväkielisenä ja merkitsee pysyvästi, että avainta on käsitelty tietoturvattomasti. Jokainen, jolla on viety avain, voi käyttää profiiliasi. Käytä salasanalla suojattua varmuuskopiota, ellet tarvitse salaamatonta nsec-avainta.

Napauta **Varmuuskopioi ilman salasanaa** ja vahvista **Viedäänkö ilman salasanaa?** valinnalla **Vie avain**. Jakovalikko aukeaa, ja siinä on nsec-avaimesi.

Profiilin avaimet näyttää **Julkinen avain** -kohdassa npub-avaimesi. Jaa se, jotta muut voivat löytää sinut ja muodostaa yhteyden. **Yksityinen avain** -rivillä on **Näytä yksityinen avain** ja **Kopioi yksityinen avain**. Kumpikin pyytää ensin vahvistusta, ja kumpikin paljastaa selväkielisen avaimen ja merkitsee, että avainta on käsitelty tietoturvattomasti, joten käytä niitä vain tarvittaessa. Jos profiili ei voi viedä yksityistä avaintaan, näkymässä lukee **Tältä tililtä ei voi viedä yksityistä avainta.**

## Kirjaudu sisään avaimellasi

1. Liitä **Kirjaudu sisään** -näkymässä avaimesi kenttään **Yksityinen avain**. Se alkaa merkeillä nsec.
2. Napauta **Kirjaudu sisään**.

Jos sovellus ilmoittaa avaimen virheelliseksi, tarkista, että kopioit koko avaimen, ja yritä uudelleen.

### Jos käyttöönotto keskeytyi

Täällä voi näkyä kaksi palautustoimintoa, ja ne toimivat eri tavoin:

- **Palauta identiteetti** kattaa vanhan tapauksen: aiemman kirjautumisen, joka pysähtyi ennen käyttöönoton valmistumista. Se poistaa kyseisen keskeneräisen paikallisen käyttöönoton ja yrittää uudelleen. Epäonnistuneesta yrityksestä peräisin oleva avainpaketti voi jäädä julkaistuna releille.
- **Palauta käyttöönotto** näkyy **Kirjautumisen palautus** -näkymässä, kun White Noise ei voi palauttaa profiilin tallennettua kirjautumisen käyttöönottoa. Se kirjaa profiilin ulos ja nollaa sen käyttöönoton. Releillä olevat tiedot pysyvät ennallaan. Napauta sen jälkeen kyseisen profiilin kohdalla **Kirjaudu sisään** ja anna sen yksityinen avain aloittaaksesi uuden käyttöönoton.

**Kirjautumisen palautus** -näkymässä on myös **Poista profiili tästä laitteesta**. Se poistaa kyseisen profiilin tallennetun avaimen ja paikalliset keskustelut. Julkaistut tiedot jäävät releille, joten säilytä yksityinen avaimesi, jotta voit kirjautua myöhemmin uudelleen.

## Kirjaudu ulos

Napauta Asetuksissa **Kirjaudu ulos**. Jätä **Tyhjennä paikalliset tiedot** pois päältä ja napauta **Kirjaudu ulos**, jos haluat säilyttää tämän profiilin ja sen keskustelut tällä laitteella. Sen jälkeen profiili näkyy kohdassa **Valmis kirjautumaan**, ja sen **Kirjaudu sisään** -painike pyytää edelleen yksityistä avainta. Jos haluat käyttää toista avainta, napauta **Kirjaudu sisään toisella tilillä**. Kun **Tyhjennä paikalliset tiedot** on päällä, tämän profiilin keskustelut ja media sekä sen salainen avain poistetaan tältä laitteelta, joten varmuuskopioi avaimesi ensin. Tyhjennys voi kestää jopa minuutin; pidä White Noise auki. Jos **Siivouksen tiedot** tulee näkyviin, osa siivouksesta epäonnistui, ja se näyttää, mitä voi olla jäljellä.

## Poista profiili

> **Varoitus:** **Poista profiili** kirjaa sinut ulos ja poistaa pysyvästi tämän profiilin tiedot tältä laitteelta. Kun kirjaudut uudelleen tallennetulla salaisella avaimella, vain Nostr-identiteettisi pysyy samana: poistettuja keskusteluja ja mediaa ei palauteta, ja tarvitset uudet kutsut liittyäksesi ryhmiin uudelleen. Muiden ihmisten tai riippumattomien releiden hallussa olevat viestit ja profiilitiedot voivat säilyä.

1. Varmuuskopioi yksityinen avaimesi ja varmista, että varmuuskopio on tallessa.
2. Napauta Asetuksissa **Poista profiili**.
3. Tarkista yhteenveto siitä, mitä poistetaan.
4. Kirjoita kohtaan **Profiilin nimi** profiilin nimi täsmälleen ja napauta sitten **Poista profiili**. Tämä voi kestää jopa minuutin, joten pidä White Noise auki.

Odotettu tulos: profiili on kirjattu ulos ja sen paikalliset tiedot on poistettu tältä iPhonelta. Jos **Siivouksen tiedot** tulee näkyviin, osa siivouksesta epäonnistui, ja se näyttää, mitä voi olla jäljellä.

Jos haluat poistaa kaikki profiilit ja kaikki White Noisen tiedot kerralla, käytä **Tyhjennä sovelluksen tiedot** -toimintoa, joka on kuvattu kohdassa Yksityisyys- ja suojausasetukset.

## Aiheeseen liittyvää

- [Yksityisyys- ja suojausasetukset](/docs/using/privacy/ios)
