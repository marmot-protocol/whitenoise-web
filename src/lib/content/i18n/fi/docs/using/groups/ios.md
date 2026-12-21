# Ryhmät

Ryhmissä voit keskustella usean ihmisen kanssa yhtä aikaa.

## Luo ryhmä

<figure><a href="/docs/ios/new-group.svg"><img src="/docs/ios/new-group.svg" alt="Uuden ryhmän jäsenvalitsin ilman valittuja henkilöitä, hakukenttä ja Jatka." loading="lazy" width="1206" height="2340" /></a><figcaption class="type-small">Valitse henkilöt ennen kohtaa Jatka. Tässä synteettisessä profiilissa ei ole yhteystietoja, joten valitsin on tyhjä. Suurenna kuva valitsemalla se.</figcaption></figure>

1. Napauta keskustelulistassa **Uusi viesti** ja sitten **Uusi ryhmä**.
2. Valitse haluamasi henkilöt ja napauta **Jatka**. Valintasi näkyvät kohdassa **Valittu**.
3. Kohdassa **Määritä ryhmä** voit lisätä ryhmän kuvan, nimen ja kuvauksen sekä määrittää **Katoavat viestit** -asetuksen. Kuva ja kuvaus ovat valinnaisia. Nimi vaaditaan, kun aloitat yksin. Jos jäseniä on valittu, nimetön ryhmä näyttää nimen sijaan jäsenensä.
4. Napauta **Luo**.

Jos White Noise ei voi kutsua jotakuta, esimerkiksi koska hän ei ole ottanut White Noisea käyttöön tai hänen sovelluksensa kaipaa päivitystä, ryhmä luodaan silti muille, ja **Ei voitu lisätä** -varoitus nimeää henkilöt, jotka jäivät pois. Jos yhtäkään valitsemaasi henkilöä ei voi lisätä, ryhmää ei luoda ja **Keskustelua ei voitu luoda** kertoo syyn.

Odotettu tulos: uusi ryhmä ilmestyy keskusteluihisi. Avaa se napauttamalla sitä. Jos olet ryhmässä yksin, näet tekstin **Vain sinä olet täällä**. Napauta **Lisää jäseniä** kutsuaksesi ihmisiä. Napauta **Yritä uudelleen**, jos keskustelun aloittaminen epäonnistuu. **Keskustelu ei saatavilla** voi tarkoittaa, että keskustelu vielä synkronoituu. Odota hetki ja napauta **Yritä uudelleen**.

<figure><a href="/docs/ios/group-setup.svg"><img src="/docs/ios/group-setup.svg" alt="Määritä ryhmä -näkymä, jossa nimi ja kuvaus ovat tyhjät, katoavat viestit pois päältä ja Luo ei käytettävissä." loading="lazy" width="1206" height="2340" /></a><figcaption class="type-small">Määritä ryhmä on tässä keskeneräinen lomake. Yksin aloitettu ryhmä tarvitsee nimen. Ryhmää ei luotu kuvakaappauksen aikana. Suurenna kuva valitsemalla se.</figcaption></figure>

## Avaa ryhmän tiedot

Avaa keskustelu ja napauta sen otsikkoa. **Ryhmän tiedot** -näkymässä näkyy **Ryhmä · N jäsentä** sekä pikatoiminnot **Mykistä**, **Katoavat** ja **Hae**. Niiden alla ovat keskustelun [salauksen tila](#quantum-safe-encryption) ja sen [yhdistettyjen laitteiden](#linked-devices-in-a-chat) tila. Muut kuin ylläpitäjät näkevät tekstin **Vain ylläpitäjät voivat lisätä ja hallita jäseniä.**

<figure><a href="/docs/ios/group-info.svg"><img src="/docs/ios/group-info.svg" alt="Kuvitteellisen Acorn Council -ryhmän Ryhmän tiedot, jossa näkyvät Mykistä, Katoavat, Hae, Kvanttiturvallinen-tila ja Asetukset." loading="lazy" width="1206" height="2380" /></a><figcaption class="type-small">Kuvitteellisen yhden jäsenen Acorn Council -ryhmän Ryhmän tiedot, jossa näkyvät pikatoiminnot, Kvanttiturvallinen-tila ja keskustelun asetukset. Suurenna kuva valitsemalla se.</figcaption></figure>

**Jaettu media** esikatselee viimeisimpiä kuvia ja videoita; napauttamalla **Näytä jaettu media** näet kaiken. Jos keskustelussa ei ole kuvia tai videoita, rivillä voi niiden sijaan näkyä määrä, kuten **3 tiedostoa**, **2 linkkiä** tai **4 ääniviestiä**. Osio on piilossa, jos mitään ei ole jaettu.

Kun **Kehittäjätyökalut** on päällä, Ryhmän tiedoissa on myös **Keskustelun kehittäjätyökalut**. Sen **Kopioi jäsenluettelo** kopioi jokaisen jäsenen npub-avaimen, nimet ja ylläpitäjän tilan leikepöydälle CSV-muodossa.

## Muokkaa ryhmän tietoja

Vain ylläpitäjät voivat muokata, ja kaikki ryhmässä näkevät nimen ja kuvauksen.

1. Napauta **Muokkaa** tai **Lisää kuvaus**.
2. Muuta **Muokkaa ryhmän tietoja** -näkymässä nimeä tai kuvausta. Jos jätät kuvauksen tyhjäksi, se poistetaan.
3. Napauta **Tallenna**.

Voit vaihtaa kuvan napauttamalla ryhmän kuvaa. Jos päivitys epäonnistuu, tarkista yhteytesi ja yritä uudelleen.

## Hallitse jäseniä ja ylläpitäjiä

> Poistetut jäsenet menettävät pääsyn uusiin viesteihin. Poistaminen ei voi pyyhkiä viestejä, jotka he ovat jo vastaanottaneet.

> Kutsutut ylläpitäjät voivat hallita jäseniä, muokata ryhmän tietoja ja muuttaa ryhmän asetuksia.

- **Lisää:** napauta **Lisää henkilöitä**, valitse henkilöt ja napauta sitten **Seuraava**. Aseta **Tarkista kutsu** -näkymässä kunkin henkilön **Rooli**: **Jäsen** tai **Ylläpitäjä**, ja napauta sitten **Kutsu**. Voit poistaa henkilön luettelosta pyyhkäisemällä häntä ja napauttamalla **Poista**.
- **Poista:** avaa jäsenen toiminnot ja valitse **Poista**.
- **Vaihda rooleja:** valitse samoissa toiminnoissa **Tee ylläpitäjäksi** tai **Poista ylläpitäjän oikeudet**.
- **Luovu roolista:** napauta **Luovu ylläpitäjän roolista**. Jos olet ainoa ylläpitäjä, tee ensin joku toinen ylläpitäjäksi.
- **Profiilista:** napauta kohdassa **Yhteiset ryhmät** painiketta **Lisää ryhmään**. Siinä luetellaan ryhmät, joita ylläpidät ja joihin henkilö ei ole vielä liittynyt. Valitse ryhmä, valitse **Rooli** ja napauta sitten **Kutsu**.

Ylläpitäjillä on merkintä **Ylläpitäjä**, ja heidät luetellaan ensin. Jos toiminto epäonnistuu, tarkista yhteytesi ja yritä uudelleen. Kun aloitat jonkun kanssa toisen keskustelun valinnalla **Aloita uusi keskustelu**, olette molemmat sen ylläpitäjiä.

Jos keskustelu vielä synkronoituu tai ryhmän viimeisin muutos ei ole saavuttanut kaikkia sen releitä, White Noise varoittaa sinua, ennen kuin muutat ryhmää tai kutsut ihmisiä. Ilmoituksessa lukee **Tämä keskustelu voi olla vanhentunut** tai **Ryhmän viimeisintä muutosta ei toimitettu**. Napauta **Odota** ja yritä myöhemmin uudelleen. Jos napautat **Jatka silti**, muutos voi jakaa ryhmän kahtia tai osa jäsenistä ei välttämättä pysty seuraamaan ryhmän muutoksia.

## Näytä ryhmän releet

Avaa keskustelun tiedoissa **Releet**, niin näet palvelimet, joita tämä keskustelu käyttää. Luetteloa ei voi muokata. Tilisi relelistan muuttaminen ei muuta olemassa olevan ryhmän reititystä.

<figure><a href="/docs/ios/group-relays.svg"><img src="/docs/ios/group-relays.svg" alt="Ryhmän releet -luettelo, jossa näkyvät kuvitteellisen Acorn Council -ryhmän vain luku -tilassa olevat releet." loading="lazy" width="1206" height="860" /></a><figcaption class="type-small">Kuvitteellisen Acorn Council -ryhmän vain luku -tilassa oleva Releet-näkymä. Suurenna kuva valitsemalla se.</figcaption></figure>

## Tarkista ryhmän ilmiannot

Aktiiviset ryhmän ylläpitäjät voivat avata **Moderointi**-näkymän ryhmän tiedoista. Jokaisessa kohdassa näkyvät ilmianto ja viesti, jos se on saatavilla. Napauta **Ohita** sulkeaksesi ilmiannon poistamatta viestiä tai **Poista** nähdäksesi **Poista viesti** -vahvistuksen.

> Poisto vaikuttaa jäseniin, jotka käyttävät yhteensopivia sovelluksia. Vanhemmat sovellukset voivat säilyttää viestin, ja tallennetut kopiot jäävät hallintasi ulkopuolelle.

Napauta **Yritä uudelleen**, jos luettelon lataus epäonnistuu, tai **Lataa lisää** nähdäksesi lisää ilmiantoja. **Tallennettu. Toimituksen vahvistusta odotetaan.** tarkoittaa, että toiminto odottaa yhä vahvistusta.

<figure><a href="/docs/ios/group-moderation.svg"><img src="/docs/ios/group-moderation.svg" alt="Ryhmän moderointi -näkymä, jossa näkyy Ei tarkistettavia ilmiantoja." loading="lazy" width="1206" height="660" /></a><figcaption class="type-small">Moderointi ryhmän ylläpitäjille, kun odottavia ilmiantoja ei ole. Suurenna kuva valitsemalla se.</figcaption></figure>

## Ilmoitukset ja katoavat viestit

Napauta **Ilmoitukset**. Valitse kohdassa **Ilmoita minulle** vaihtoehto **Kaikki viestit**, **Vain maininnat** tai **Ei mitään**. Napauta **Mykistä** hiljentääksesi keskustelun ja **Poista mykistys** palauttaaksesi sen. Napauta **Yritä uudelleen**, kun asetusten lataus epäonnistuu.

> Ylläpitäjät asettavat katoamisajastimen kaikille, ja vanhentuneet viestit poistetaan pysyvästi. Ajastin ei poista tallennettuja kopioita eikä kuvakaappauksia.

1. Napauta **Katoavat viestit**.
2. Valitse esiasetus tai **Mukautettu** ja napauta **Tallenna**.
3. Vahvista napauttamalla **Aseta ajastin**.

Muut kuin ylläpitäjät näkevät nykyisen ajastimen vain luku -tilassa lukon ja tekstin **Vain ylläpitäjät voivat muuttaa tätä.** kanssa.

## Poistu ryhmästä tai poista ryhmä

> Poistumisen jälkeen et saa enää uusia viestejä. Historia säilyy tällä laitteella, kunnes poistat sen.

- **Poistu:** napauta Ryhmän tiedoissa **Poistu ryhmästä** ja vahvista sitten **Poistu**-valinnalla kohdassa **Poistutaanko tästä ryhmästä?** Jos olet ainoa ylläpitäjä, poistuminen estetään, kunnes teet jonkin toisen jäsenen ylläpitäjäksi. Jos poistuminen on jo jumissa tästä syystä, napauta **Peru poistuminen**. Jos olet ainoa jäljellä oleva jäsen, Ryhmän tiedot ehdottaa ensin **Lopeta ryhmä** ja sitten **Poista paikallinen kopio**, tai **Arkistoi**, jos et voi lopettaa ryhmää. Keskustelulistassa voit myös valita **Poistu keskustelusta**. Rivillä näkyy silloin **Poistuit keskustelusta** tai **Poistettu keskustelusta**, jos joku poisti sinut. Löydät nämä keskustelut **Suodata**-toiminnolla.
- **Arkistoi:** napauta **Arkistoi**. Se piilottaa keskustelun pääluettelostasi, eikä siitä ilmoiteta kenellekään.

> Poistaminen poistaa keskustelun ja sen viestit pysyvästi tältä laitteelta. Uudelleen kirjautuminen ei palauta niitä.

- **Poista:** kun olet poistunut, sinut on poistettu tai ryhmä on päättynyt, Ryhmän tiedoissa on **Poista paikallinen kopio**. Se ei lähetä poistumispyyntöä. Valitse keskustelulistassa **Poista keskustelu**. Jos haluat poistaa useita, napauta **Valitse keskustelu** ja valitse **Poista keskustelut**.

> Ryhmän lopettaminen poistaa kaikki jäsenet ryhmästä pysyvästi. Kukaan ei voi sen jälkeen lähettää viestejä tai tehdä muutoksia.

- **Lopeta (ylläpitäjät):** napauta **Lopeta ryhmä** ja vahvista kohdassa **Lopetetaanko tämä ryhmä?** Käsittelyn aikana näkyy **Päätetään ryhmää…** ja sen jälkeen **Ryhmä päättyi**. Keskustelussa näkyy **Lopetit ryhmän**, ja muut jäsenet näkevät, että sinä lopetit sen.

**Lopeta ryhmä** ei ole käytettävissä, kun joillakin jäsenillä on vanhempi White Noise, jolloin näkyy esimerkiksi **2 jäsenen on päivitettävä White Noise ennen kuin voit lopettaa tämän ryhmän.** **Odotetaan:** nimeää heidät. Jos näkyviin tulee **Yhden laitteistasi täytyy päivittää White Noise.**, päivitä ensin White Noise toisella laitteellasi.

## Kvanttiturvallinen salaus

Ryhmän tiedot, ja kahdenkeskisessä keskustelussa Keskustelun tiedot, näyttävät keskustelun salauksen tilan:

- **Kvanttiturvallinen**: keskustelu käyttää kvanttiturvallista salausta tai se on päivitetty siihen.
- **Perussalaus**: keskustelua ei ole vielä päivitetty. Se päivittyy automaattisesti, kun kaikki päivittävät White Noisen.
- **Päivitetään kvanttiturvalliseksi…**: keskustelu odottaa päivitetyn keskustelun saapumista.
- **Päivitetty kvanttiturvalliseen salaukseen**: tämä keskustelu korvattiin päivitetyllä keskustelulla, tai päivitetty keskustelu ei saapunut.

Päivityksen jälkeen aikajanalla näkyy **Tämä keskustelu päivitettiin kvanttiturvalliseen salaukseen**. Vanhempi keskustelu muuttuu vain luku -tilaan: **Tämä keskustelu päivitettiin kvanttiturvalliseen salaukseen. Uudet viestit eivät ole käytössä täällä.** Jos päivitetty keskustelu ei saavu, keskustelussa näkyy **Upgraded chat didn’t arrive** (päivitetty keskustelu ei saapunut), ja tallennettu historiasi pysyy vain luku -tilassa. Piilota ilmoitus napauttamalla **Ohita**.

### Suojausavaimen varoitukset

Kun yhteyshenkilön kvanttiturvallinen avain puuttuu tai on muuttunut, keskustelussa ja yhteyshenkilön profiilissa näkyy **Käyttäjän Nimi kvanttiturvallinen avain puuttuu** tai **Name’s security key changed** (henkilön suojausavain on muuttunut). Muuttunut avain voi tarkoittaa, että jollakulla muulla on hänen avaimensa tai että hän on nollannut laitteensa. Kutsut häneltä tai hänelle on keskeytetty, kunnes vahvistat.

> Vahvista vasta, kun olet varmistanut asian yhteyshenkilöltä jotakin toista luotettavaa kanavaa pitkin.

1. Kysy yhteyshenkilöltä, onko hän nollannut laitteensa tai kadottanut avaimensa.
2. Napauta **Confirm Without Key** (vahvista ilman avainta) tai **Confirm New Key** (vahvista uusi avain) ja vahvista sitten.

Voit sen sijaan sulkea varoituksen napauttamalla **Ohita**. Jos näkyviin tulee **Couldn’t update key alert** (avainvaroitusta ei voitu päivittää), yritä uudelleen.

## Yhdistetyt laitteet keskustelussa

Kun yhdistät toisen laitteen kohdassa [Asetukset > Laitteet](/docs/settings/ios#devices), se voi liittyä vain keskusteluihin, joissa yhdistetyt laitteet on otettu käyttöön. Ryhmän tiedot näyttää kunkin keskustelun tilan kohdassa **Yhdistetyt laitteet**:

- **Päällä**: jäsenet voivat lisätä muita laitteitaan tähän keskusteluun.
- **Otetaan käyttöön automaattisesti**: kaikkien sovellukset ovat valmiita, ja yhdistetyt laitteet otetaan pian käyttöön.
- **Odotetaan sovelluspäivityksiä**: joidenkin jäsenten täytyy päivittää White Noise.
- **Laitteen on liityttävä uudelleen**: jonkin laitteen on poistuttava keskustelusta ja tultava lisätyksi uudelleen.
- **Laiteraja saavutettu**: jollakin jäsenellä on liian monta laitetta tässä keskustelussa. Ylimääräisen laitteen poistaminen sallii yhdistettyjen laitteiden käyttöönoton.
- **Yhdistetyt laitteet eivät ole käytettävissä**: tämä vanhempi keskustelu ei voi käyttää yhdistettyjä laitteita. Aloita uusi keskustelu päivitettyä sovellusta käyttävien yhteyshenkilöiden kanssa, jotta voit käyttää yhdistettyjä laitteitasi siinä.

Jos ongelma on sinun päässäsi, osio kertoo sen, esimerkiksi **Yhden laitteistasi täytyy päivittää White Noise.** Ylläpitäjät näkevät myös, ketkä jäsenet viivästyttävät käyttöönottoa, ja kunkin kohdalla syyn; jos heitä on enemmän kuin kolme, napauta **Odotetaan**.

> Yhdistettyjen laitteiden käyttöönottoa ei voi perua.

Kun tila on **Otetaan käyttöön automaattisesti**, ylläpitäjä voi napauttaa **Ota käyttöön nyt** ja sitten uudelleen **Ota käyttöön nyt** kohdassa **Otetaanko yhdistetyt laitteet käyttöön nyt?** **Linkitetyt laitteet odottavat** tarkoittaa, että muutos on tallennettu mutta sitä ei ole vielä vahvistettu.

Jos haluat nähdä kaikki keskustelut, joihin yhdistetyt laitteesi eivät vielä voi liittyä, avaa **Asetukset > Laitteet > Keskustelut eivät vielä valmiina yhdistetyille laitteille**. **Synkronoimattomat keskustelut** -näkymä ryhmittelee ne syyn mukaan, kuten **Vanhempi keskustelumuoto** tai **20 laitteen raja saavutettu**. Avaa keskustelu napauttamalla sitä. Napauttamalla tietopainiketta näet **Näin monilaitekeskustelut toimivat**.

Kun aiempia viestejä tulee toiselta laitteeltasi, keskustelussa näkyy **Tuodaan aiempia viestejä toiselta laitteeltasi…** ja sen jälkeen erotin, kuten **Yllä olevat viestit tulivat toiselta laitteelta**.

## Edistyneille: palauta ryhmä

Käytä näitä vaiheita vain, kun ryhmä lakkaa synkronoimasta. Muista diagnostiikkatyökaluista kerrotaan sivulla [Asetukset](/docs/settings/ios).

**Liity uudelleen.** Kun näkyviin on tullut **Ryhmän synkronointia ei voitu palauttaa.**, jotkin kutsut yritetään lähettää automaattisesti uudelleen. Kutsu Ryhmän tiedoista uudelleen kaikki, jotka vielä puuttuvat. Napauta sitten **Tarkista uudelleenliittymiskutsu**. **Kutsuja** kertoo, kuka kutsun lähetti.

> Uudelleen liittyminen korvaa tämän laitteen ryhmän tilan kutsussa olevalla kopiolla. Tallennettu historia säilyy. Liity uudelleen vain, jos luotat kutsujaan. Pelkkä uudempi ryhmäversio ei ole todiste luotettavuudesta.

Napauta **Liity ryhmään uudelleen** tai **Hylkää kutsu**, tai **Peruuta** päättääksesi myöhemmin. Jos tarkistus epäonnistuu, napauta **Yritä uudelleen**.

**Poista paikallinen ryhmä.**

> Tämä poistaa ryhmän paikallisen historian, tilan, luonnoksen ja ladatun median tältä laitteelta. Tämä ei vaikuta muihin jäseniin. Uudelleen liittyminen vaatii uuden kutsun joltakulta, joka on yhä ryhmässä.

Avaa Ryhmän tiedoissa **Keskustelun kehittäjätyökalut**, napauta **Poista paikallinen ryhmä** ja vahvista.

**Karanteenissa olevat ryhmät.** White Noise asettaa tallennetun ryhmän karanteeniin, kun se ei voi ladata salaustilaa turvallisesti. Avaa **Asetukset > Kehittäjätyökalut**, ota **Kehittäjätyökalut** käyttöön ja avaa sitten **Karanteenissa olevat ryhmät**. Useimmissa tapauksissa napauta **Yritä palautusta uudelleen**. Napauta **Yritä ladata uudelleen**, kun näkyviin tulee **Lataus epäonnistui**. Uudelleenyritys säilyttää historiasi, ja vahvistus ja jäsenyys pysyvät ennallaan. Jos näkyviin tulee **Palautuksen uudelleenyritys epäonnistui**, yritä myöhemmin. Jos näkyviin tulee **Nykytilan palautus epäonnistui**, uudelleenyritystä ei ole. Palauta ryhmä käynnistämällä sovellus uudelleen. Näkymä ilmoittaa, kun kaikki tallennetut ryhmät latautuvat.

## Aiheeseen liittyvää

- [Viestit](/docs/using/messages/ios)
- [Asetukset](/docs/settings/ios)
- [Ryhmät Androidilla](/docs/using/groups/android)
