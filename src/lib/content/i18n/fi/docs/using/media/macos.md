# Media ja lataukset

Lähetä tiedostoja, kuvia, ääniviestejä, GIF-kuvia ja tarroja ja valitse, minne lataukset tallennetaan Macillasi.

Ohjeet perustuvat [tarkistettuun macOS-lähdekoodiin](/docs/compatibility#macos).

## Tiedostojen ja kuvien lähettäminen

Voit liittää tiedostoja avoimessa keskustelussa seuraavilla tavoilla.

- Valitse **Lisää liite** ja **Tiedostot…**, ja valitse sitten tiedostot.
- Vedä tiedostot keskusteluun.
- Liitä kuva **Viesti**-kenttään.

Voit liittää yhteen viestiin enintään 10 tiedostoa. Jos tiedosto on liian suuri, White Noise ilmoittaa siitä ja näyttää kokorajan. Lähetä painamalla rivinvaihtonäppäintä.

## Saapuneen median avaaminen ja tallentaminen

White Noise voi ladata saapuneen median automaattisesti Datan käyttö -sivun **Automaattisten latausten kokoraja** -asetuksen rajoissa. Lataamattomassa mediassa näkyy **Lataa**. Hae tiedosto valitsemalla se. Jos lataus epäonnistuu, valitse **Yritä latausta uudelleen**.

**Ennen tiedoston avaamista.** Sovellukset, komentosarjat ja asennusohjelmat voivat suorittaa ohjelmia tai muuttaa Macisi asetuksia. White Noise kysyy tällaisten tiedostojen avaamisesta ja tarjoaa toiminnon **Avaa silti**. Avaa tiedosto vain, jos luotat lähettäjään ja odotit tiedostoa.

- Katso kuvaa napsauttamalla sitä. Selaa keskustelun kuvia toiminnoilla **Edellinen kuva** ja **Seuraava kuva**. Tallenna kopio valitsemalla **Tallenna nimellä…**.
- Avaa tiedosto napsauttamalla sitä. Kun lataus valmistuu, ilmoitus tarjoaa toimintoa **Näytä Finderissa**.

Jos haluat nähdä kaiken keskustelussa jaetun sisällön, avaa keskustelun tiedot painamalla ctrl-komento-I ja valitse **Näytä jaettu media**. Näkymässä on välilehdet **Media** ja **Tiedostot**.

## Ääniviestit

Aloita tallennus napsauttamalla **Ääniviesti**-painiketta **Viesti**-kentän vieressä. Valitse **Lopeta tallennus**, kuuntele tallenne halutessasi ja valitse **Lähetä**. **Poista tallenne** hylkää tallenteen.

Nopeuta saapuneen ääniviestin kuuntelua toiminnolla **Toistonopeus**. Kun ääniviesti päättyy, White Noise toistaa automaattisesti keskustelun seuraavan peräkkäisen ääniviestin. Valitse **Litteroi**, niin puhe muunnetaan tekstiksi tällä Macilla. Ensimmäisellä kerralla sinun on ehkä valittava **Lataa puhemalli**. **Näytä litterointi** ja **Piilota litterointi** näyttävät tai piilottavat tekstin.

## GIF-kuvat

Suorissa DMG-julkaisuissa GIF-haku on mukana. Jos koostit sovelluksen lähdekoodista, GIF-haku edellyttää GIPHY-rajapinta-avainta [Mac-sovelluksen koontiohjeiden](https://github.com/marmot-protocol/whitenoise-mac/blob/master/README.md#building-and-running) valinnaisesta määritysvaiheesta.

**Ennen hakua.** Hakusi ja IP-osoitteesi lähetetään GIPHYlle. Myös saapuneen GIF-kuvan avaaminen ottaa yhteyden GIPHYyn.

Valitse **Lisää liite > GIFit** ja **Hae GIPHYstä**. Lähetä GIF-kuva napsauttamalla sitä. Saapuneissa GIF-kuvissa näkyy **Lataa GIF**, kunnes napsautat niitä, ellet ota automaattista latausta käyttöön kohdassa [Yksityisyys- ja suojausasetukset](/docs/using/privacy/macos#remote-content).

## Tarrat

**Ennen tarrapaketin lisäämistä.** Tarrapaketit ovat julkisia. White Noise ei tarkista niitä, ja asentamasi paketit luetellaan julkisesti releilläsi. Tarrat ladataan paketin tekijän valitsemilta palvelimilta, jotka voivat nähdä IP-osoitteesi.

1. Valitse **Lisää liite > Tarrat**. Jos yhtään pakettia ei ole asennettu, valitse **Selaa tarrapaketteja**.
2. Valitse kohdassa **Tarrapaketit** paketti kohdasta **Löydä** ja valitse **Lisää**. Voit myös liittää Sonar-tarrapaketin linkin tai naddr-osoitteen kenttään **Lisää linkillä** ja valita **Avaa linkki**.
3. Lähetä tarra napsauttamalla sitä.

Asennetut paketit näkyvät kohdassa **Asennetut**. **Poista** poistaa paketin asennuksen ja **Kopioi linkki** kopioi linkin, jolla muut voivat lisätä paketin. Jos saamasi tarra kuuluu asentamattomaan pakettiin, siinä lukee **Lataa tarra napsauttamalla**, ellei automaattinen lataus ole päällä.

## Mukautetut emojit

Käytä emojisarjoja valitsemalla **Lisää liite > Mukautetut emojit**. Asenna kohdassa **Emojisarjat** sarja kohdasta **Löydä** tai **Emojiluettelostasi** tai liitä sen osoite kenttään **Lisää linkillä**. **Poista** poistaa sarjan emojit valitsimestasi. Jo lähetetyissä viesteissä ne säilyvät.

## Latauskansio ja tallennustila

Nämä asetukset koskevat nykyistä profiilia. Avaa asetukset ja **Datan käyttö**.

- **Tallenna lataukset kansioon** näyttää kansion. Valitse **Vaihda kansio…**, jos haluat valita toisen kansion, tai ota käyttöön **Kysy aina tallennuspaikka**.
- **Latausten tallennusraja**, **Pidä levytilaa vapaana** ja **Automaattisten latausten kokoraja** määrittävät, kuinka paljon White Noise tallentaa. Kun tila täyttyy, lataukset keskeytyvät ja olemassa olevat tiedostot säilyvät.
- **Hallitse tallennustilaa** luettelee **Suurimmat liitteet** ja tarjoaa toiminnon **Poista vanhemmat liitteet** sekä keskustelukohtaisen toiminnon **Poista kaikki liitteet…**. Poistetut liitteet pysyvät viesteissään, ja voit ladata ne uudelleen, kunhan ne ovat vielä saatavilla.
- **Mediavälimuisti** sisältää liitteiden salattuja kopioita tällä Macilla. **Tyhjennä välimuisti…** poistaa kopiot poistamatta tilejä, viestejä, luonnoksia tai asetuksia. Jaetun median ja salattujen linkkiesikatselujen välimuistit tyhjennetään myös, kun kirjaudut ulos, purat linkityksen tai poistat tilin.

<figure><a href="/docs/macos/data-usage.svg"><img src="/docs/macos/data-usage.svg" alt="Macin White Noisen Datan käyttö -asetukset, joissa näkyvät latauskansio, tallennusrajat, Hallitse tallennustilaa ja Mediavälimuisti." loading="lazy" width="760" height="672" /></a><figcaption class="type-small">Datan käyttö hallitsee latauskansioita, tallennusrajoja, kohtaa Hallitse tallennustilaa ja salattua Mediavälimuistia. Suurenna kuva valitsemalla se.</figcaption></figure>

## Aiheeseen liittyvät oppaat

- [Viestit](/docs/using/messages/macos)
- [Yksityisyys- ja suojausasetukset](/docs/using/privacy/macos)
- [macOS-asetukset](/docs/settings/macos)
