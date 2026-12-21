# Tilin varmuuskopiointi ja palautus

Pääset takaisin tähän profiiliin yksityisellä avaimellasi (nsec). Varmuuskopioi se ennen uloskirjautumista, profiilin poistamista, sovellustietojen tyhjentämistä tai siirtymistä toiselle Macille.

Ohjeet perustuvat [tarkistettuun macOS-lähdekoodiin](/docs/compatibility#macos).

## Mitä avaimen varmuuskopio palauttaa

Yksityisen avaimen varmuuskopio palauttaa identiteettisi eli profiilisi ja mahdollisuuden kirjautua omana itsenäsi. Se ei sisällä keskustelujasi. Viestihistoria ja ryhmäsalauksen tila (MLS) ovat laitekohtaisia. Jos kirjaudut uuteen Maciin pelkällä avaimellasi, aiemmat keskustelut eivät näy. Voit tuoda ne [linkittämällä Macin toiseen laitteeseen](#link-this-mac-to-another-device), jossa ne ovat vielä tallella. Muussa tapauksessa pyydä jäseniä kutsumaan sinut ryhmiinsä uudelleen.

## Yksityisen avaimen varmuuskopiointi

Avaa asetukset ja **Profiilin avaimet**. Valitse kohdassa **Varmuuskopioi yksityinen avaimesi** **Varmuuskopioi yksityinen avain…**.

**Salasanalla (suositus)**

1. Valitse **Vie salasanalla…**.
2. Kirjoita **Salasana** ja **Vahvista salasana**. Käytä pitkää, yksilöllistä salasanaa. Tarvitset sitä varmuuskopion avaamiseen, eikä White Noise tallenna sitä.
3. Valitse **Vie**, valitse tiedoston tallennuspaikka ja valitse uudelleen **Vie**.

Valitsemaasi paikkaan tallentuu tekstitiedosto, jossa on salattu, merkeillä `ncryptsec1` alkava avaimesi. Säilytä salasana erillään tiedostosta. Nykyinen kirjautumisnäkymä tarvitsee salauksesta puretun nsec-avaimen. Katso [Salatun varmuuskopion tuonti](/docs/settings/identity#encrypted-backup-import).

**Ilman salasanaa**

> **Varoitus.** **Vie ilman salasanaa…** tallentaa yksityisen avaimesi salaamattomana tekstinä. Kuka tahansa tiedoston saanut voi käyttää profiiliasi. Käytä salasanalla suojattua varmuuskopiota, ellet tarvitse nsec-avainta sellaisenaan.

Valitse **Vie ilman salasanaa…** ja valitse sitten tiedoston tallennuspaikka.

Rivillä **Yksityinen avain** on myös **Näytä yksityinen avain** ja **Kopioi yksityinen avain**. Kopiointi pyytää ensin vahvistuksen. Käytä näitä toimintoja vain tarvittaessa.

Jos kirjauduit etäallekirjoittajalla, kohdassa **Yksityinen avain** lukee **Ei tallennettu tälle Macille**. Varmuuskopioi avain allekirjoitussovelluksessasi.

## Kirjautuminen omalla avaimella

1. Valitse tervetulonäkymässä **Kirjaudu sisään**.
2. Liitä avaimesi kenttään **Yksityinen avain**. Se alkaa merkeillä nsec.
3. Valitse **Kirjaudu sisään** ja käy läpi käyttöönoton tarkistuslista.

Jos White Noise ei voi jatkaa tallennetusta käyttöönottovaiheesta, se tarjoaa toimintoa **Palauta kirjautumisen käyttöönotto**. Se kirjaa profiilin ulos ja korvaa käyttöönoton tiedot, joita ei saatu luettua. Se ei peru releille jo julkaistuja tietoja. Sen jälkeen tarvitset yksityisen avaimen tai etäallekirjoittajan, jotta voit kirjautua uudelleen.

## Linkitä tämä Mac toiseen laitteeseen

Linkittäminen lisää laitteen profiiliisi. Kun hyväksyt pyynnön, voit antaa uudelle laitteelle pääsyn aiempiin keskusteluihin ja niiden historiaan. Molemmissa laitteissa pitää olla White Noise ja laitteiden linkitys käytössä (**Laitteet** näkyy asetuksissa vain, kun laitteiden linkitys on saatavilla koontiversiossasi), ja molempien on oltava verkossa. Avaa asetukset ja **Laitteet**. Valitse **Lisää laite…**, jos haluat hyväksyä toiselta laitteelta tulevan pyynnön, tai **Linkitä tämä Mac…**, jos tämä Mac on uusi laite.

**Kun tämä Mac on uusi laite**

1. Kirjaudu tällä Macilla profiilin yksityisellä avaimella.
2. Avaa asetukset, valitse **Laitteet** ja sitten **Linkitä tämä Mac…**.
3. Avaa White Noise laitteessa, jossa olet jo kirjautunut tähän profiiliin. Pyyntö tulee näkyviin sinne ja vanhenee 10 minuutissa.
4. Tarkista kohdassa **Vertaa emojeja**, että toisessa laitteessa näkyvät samat emojit samassa järjestyksessä. Valitse **Ne täsmäävät** vain, jos ne täsmäävät.
5. Viimeistele valitsemalla toisessa laitteessa **Linkitä laite**. Pidä White Noise auki tällä Macilla, kunnes näet ilmoituksen **Tämä Mac on linkitetty**.

**Kun linkität muun laitteen**

1. Kirjaudu uudella laitteella tähän profiiliin sen yksityisellä avaimella.
2. Avaa laitteella asetukset ja **Laitteet** ja pyydä linkitystä.
3. Valitse tällä Macilla **Lisää laite…**. Pyyntö tulee näkyviin tänne.
4. Vertaa molemmilla näytöillä näkyviä emojeja. Valitse **Ne täsmäävät** vain, jos emojit ovat samat ja samassa järjestyksessä. Muussa tapauksessa valitse **Ne eivät täsmää**.
5. Anna laitteelle nimi ja valitse sen asetukset. **Lisää kaikkiin keskusteluihini** lisää laitteen keskusteluihisi muiden laitteidesi avulla. **Tuo keskusteluhistoria** lähettää uudelle laitteelle historian, kun muut laitteet lisäävät sen keskusteluun.
6. Valitse **Linkitä laite**.

Voit linkittää enintään 20 laitetta. Kohdan **Laitteesi** toiminto **Poista laite…** poistaa laitteen keskusteluistasi, minkä jälkeen se ei enää saa niiden viestejä. Jos haluat poistaa tämän Macin, kirjaudu ulos.

**Kirjautumisten tarkistaminen.** White Noise näyttää kohdassa **Kirjautumiset** profiilisi kirjautumiset, joita mikään laitteistasi ei tunnista. Jos et kirjautunut itse, valitse **Se en ollut minä…**. Jollakulla toisella saattaa olla yksityinen avaimesi. Poista tunnistamattomat laitteet ja harkitse siirtymistä uudelle tilille.

<figure><a href="/docs/macos/devices.svg"><img src="/docs/macos/devices.svg" alt="Macin White Noisen Laitteet-asetukset, joissa näkyvät Lisää laite, Linkitä tämä Mac ja tunnistamattomat kirjautumiset kohdassa Kirjautumiset." loading="lazy" width="760" height="672" /></a><figcaption class="type-small">Laitteet-asetukset, joissa ovat Lisää laite, Linkitä tämä Mac ja tunnistamattomat kirjautumiset kohdassa Kirjautumiset. Suurenna kuva valitsemalla se.</figcaption></figure>

## Salatun varmuuskopion tuonti

White Noise vie salasanalla suojatut identiteetin varmuuskopiot NIP-49-`ncryptsec1`-merkkijonoina. Nykyiset kirjautumisnäkymät vaativat salauksesta puretun yksityisen avaimen (`nsec`). Ennen kuin poistat profiilin tai tyhjennät sovelluksen tiedot, pidä olemassa oleva asennus kirjautuneena sisään ja varmista luotettava paikallinen tapa purkaa `ncryptsec1`-varmuuskopiosi salaus. Katso [Salatun varmuuskopion tuonti](/docs/settings/identity#encrypted-backup-import).

## Uloskirjautuminen tai poistaminen

Katso oppaasta [Profiilisi](/docs/using/profiles/macos#sign-out), miten kirjaudut ulos, tyhjennät profiilin tiedot tältä Macilta tai poistat profiilin. Jos haluat poistaa kaikki profiilit ja kaikki White Noisen tiedot, katso [Sovelluksen tietojen tyhjentäminen](/docs/using/privacy/macos#erase-app-data).

## Aiheeseen liittyvät oppaat

- [Identiteettiasetukset](/docs/settings/identity)
- [Yksityisyys- ja suojausasetukset](/docs/using/privacy/macos)
