# Asenna White Noise ja ota se käyttöön

White Noise toimii Applen sirulla varustetussa Macissa, jossa on macOS 15.6 tai uudempi. Luo uusi profiili tai kirjaudu sisään nykyisellä Nostr-identiteetilläsi.

Ohjeet perustuvat [tarkistettuun macOS-lähdekoodiin](/docs/compatibility#macos). Kuvakaappaukset ovat julkaisun `v2026.12.21` (koonti 34) paikallisesta koontiversiosta synteettisillä profiileilla.

## Hanki sovellus

1. Lataa notarisoitu levytiedosto (`White-Noise-macOS-arm64.dmg`) sivulta [Lataa](/download) tai [GitHub Releases](https://github.com/marmot-protocol/whitenoise-mac/releases/latest) -sivulta.
2. Avaa `.dmg`-tiedosto ja vedä **White Noise** **Ohjelmat**-kansioon.
3. Avaa **White Noise** **Ohjelmat**-kansiosta. Suorat DMG-koontiversiot tarkistavat päivitykset automaattisesti, ja voit tarkistaa ne manuaalisesti kohdasta **White Noise > Tarkista päivitykset…**.

Jos haluat koostaa sovelluksen itse, noudata [GitHubin koontiohjeita](https://github.com/marmot-protocol/whitenoise-mac/blob/master/README.md#building-and-running). Tarvitset Xcoden, Swift 6 -työkaluketjun ja verkkoyhteyden ensimmäistä koontia varten.

> **Ennen lähdekoodista koontia.** Kun suoritat projektin Xcodesta, syntyy kehitysversio nimeltä **White Noise Dev**. Sen tiedot ovat erillään tavallisen White Noise -sovelluksen tiedoista. Toisessa sovelluksessa luodut profiilit ja keskustelut eivät näy toisessa. Jos testaat kirjautumista oikealla identiteetillä, varmuuskopioi sen yksityinen avain ensin.

**Tervetulonäkymä.** White Noise avautuu näkymään, jossa ovat **Kirjaudu sisään** ja **Rekisteröidy**.

<figure><a href="/docs/macos/welcome.svg"><img src="/docs/macos/welcome.svg" alt="Macin White Noisen tervetulonäkymä, jossa ovat Kirjaudu sisään- ja Rekisteröidy-painikkeet." loading="lazy" width="480" height="680" /></a><figcaption class="type-small">macOS:n tervetulonäkymä, jossa ovat Kirjaudu sisään ja Rekisteröidy. Suurenna kuva valitsemalla se.</figcaption></figure>

## Uuden profiilin luominen

**Profiilisi on julkinen.** Kuka tahansa voi nähdä nimesi, kuvasi ja esittelysi, myös samaa verkkoa muilla sovelluksilla käyttävät ihmiset. Voit käyttää nimenä lempinimeä. Kuvat voivat jäädä verkkoon, vaikka poistaisit ne profiilistasi.

1. Valitse tervetulonäkymässä **Rekisteröidy**.
2. Anna kohdassa **Luo profiilisi** **Nimi**. **Tietoja** ja kuva ovat valinnaisia.
3. Lisää kuva valitsemalla **Lisää kuva** ja sitten **Valitse tiedosto…** tai **Etsi kuva verkosta…**. Verkkohaku lähettää hakusanasi Openverseen. Valitsemasi kuva kopioidaan julkiselle mediapalvelimelle ennen käyttöä.
4. Valitse **Luo profiili**.

Jos poistut ennen kuin olet valmis, White Noise kysyy **Hylätäänkö tämä profiili?**. Valitse **Hylkää**, jos haluat poistaa antamasi tiedot, tai **Peruuta**, jos haluat jatkaa muokkaamista.

<figure><a href="/docs/macos/sign-up.svg"><img src="/docs/macos/sign-up.svg" alt="Macin White Noisen Luo profiilisi -näkymä, jossa näkyvät Nimi, Tietoja, Lisää kuva, huomautus julkisuudesta ja Luo profiili." loading="lazy" width="480" height="680" /></a><figcaption class="type-small">Luo profiilisi -näkymä synteettisellä nimellä ja Tietoja-tekstillä. Suurenna kuva valitsemalla se.</figcaption></figure>

## Kirjautuminen yksityisellä avaimella

Julkinen avaimesi (`npub`) on osoite, jonka jaat muille. Yksityisellä avaimellasi (`nsec`) kirjaudut sisään. Kuka tahansa, jolla on `nsec`-avaimesi, voi käyttää profiiliasi. White Noise ei voi palauttaa kadonnutta avainta.

1. Valitse tervetulonäkymässä **Kirjaudu sisään**.
2. Liitä avaimesi kenttään **Yksityinen avain**. Se alkaa merkeillä `nsec`.
3. Valitse **Kirjaudu sisään**.

Jos White Noise ilmoittaa **Yksityinen avain ei kelpaa. Tarkista se ja yritä uudelleen.**, varmista, että kopioit avaimen kokonaan. Kirjautumisnäkymä hyväksyy `nsec`-avaimen, ei salattua `ncryptsec1`-varmuuskopiota. Katso [Salatun varmuuskopion tuonti](/docs/settings/identity#encrypted-backup-import).

<figure><a href="/docs/macos/sign-in.svg"><img src="/docs/macos/sign-in.svg" alt="Macin White Noisen Kirjaudu sisään -näkymä, jossa on tyhjä Yksityinen avain -kenttä ja Käytä etäallekirjoittajaa -painike." loading="lazy" width="480" height="680" /></a><figcaption class="type-small">Kirjaudu sisään hyväksyy nsec-yksityisavaimen tai vaihtaa Käytä etäallekirjoittajaa -toimintoon. Suurenna kuva valitsemalla se.</figcaption></figure>

## Kirjautuminen etäallekirjoittajalla

Kun käytät etäallekirjoittajaa, yksityinen avaimesi pysyy allekirjoitussovelluksessa, ja White Noise pyytää siltä allekirjoituksia. Tarvitset allekirjoittajalta NIP-46-bunker-linkin.

1. Valitse **Kirjaudu sisään** -näkymässä **Käytä etäallekirjoittajaa**.
2. Liitä linkki kenttään **Bunker-linkki**. Se alkaa merkeillä `bunker://`. Valitse **Jatka**.
3. Tarkista White Noisen pyytämät käyttöoikeudet kohdassa **Salli tämä allekirjoittaja**. Yhteys muodostetaan vasta, kun hyväksyt ne. Valitse **Hyväksy ja yhdistä**.
4. Hyväksy yhdistämispyyntö allekirjoitussovelluksessa. Jos näet ilmoituksen **Allekirjoittajan hyväksyntä vaaditaan**, valitse **Avaa hyväksymissivu**, viimeistele hyväksyntä selaimessa ja valitse **Olen valmis**.

## Käyttöönoton viimeistely

Kirjautumisen jälkeen White Noise käy läpi tarkistuslistan **Profiilisi**, **Seuraamasi henkilöt**, **Releesi**, **Saapuvat viestit**, **Keskustelut tällä Macilla** ja **Suojattu viestintä**. Jokaisen kohdan tila on **Odottaa**, **Tarkistetaan…**, **Valmis** tai **Ohitettu**. Kohdat **Tarkista tai ohita** ja **Korjaa jatkaaksesi** vaativat toimia. Näet ne valitsemalla **Tarkista ja jatka**.

**Ennen releluettelon tallentamista.** Tallennus julkaisee luettelon julkisena releluettelonasi ja korvaa aiemman luettelon. Pois jätetyt releet poistetaan. Tarkista jokainen osoite ennen hyväksymistä.

- **Profiilisi**. Jos White Noise ei löydä profiilia, se pyytää luomaan sen. Valitse **Tallenna**, jos haluat julkaista profiilin, tai **Ei nyt**, jos haluat ohittaa vaiheen.
- **Releesi** ja **Saapuvat viestit**. Saapuvien viestien releet vastaanottavat kutsuja uusiin keskusteluihin ja ryhmiin. Jos käyttökelpoista releluetteloa ei löydy, valitse **Käytä oletusreleitä** tai **Etsi releeni**, jos haluat hakea releeltä, jota olet käyttänyt aiemmin tällä profiililla. Haku ei julkaise mitään. Luku- ja kirjoitusroolit määritetään erikseen kullekin releelle. Säilytä vähintään yksi kirjoitusrele. Tarkista luettelo ennen julkaisua valitsemalla **Tarkista muutokset**.
- **Keskustelut tällä Macilla**. Pelkkä kirjautuminen ei palauta aiempia keskusteluja tai viestejä. Jos käytät toista laitetta, säilytä sen sovellus ja tiedot, kunnes olet tarkistanut keskustelut tällä Macilla. Jos haluat tuoda keskustelut toisesta laitteesta, katso [Linkitä tämä Mac toiseen laitteeseen](/docs/using/recovery/macos#link-this-mac-to-another-device).
- **Suojattu viestintä** täytyy saada valmiiksi ennen Keskustelut-näkymän avaamista.

Kun tarkistuslistalla lukee **Olet valmis keskustelemaan**, valitse **Avaa keskustelut**. Jos jokin vaihe epäonnistuu, valitse **Yritä uudelleen**. Jos käyttöönotto ei pysty palauttamaan tallennettua kirjautumisistuntoa, käytä toimintoa **Palauta kirjautumisen käyttöönotto** ohjeen [Kirjautuminen omalla avaimella](/docs/using/recovery/macos#sign-in-with-your-key) mukaisesti. Keskeytä valitsemalla **Peruuta kirjautuminen**. Profiilia ei kirjata sisään tällä Macilla. Profiiliin jo tehdyt muutokset säilyvät.

## Jaettavien tietojen valinta

Kun avaat Keskustelut-näkymän ensimmäisen kerran, **Auta parantamaan White Noisea** tarjoaa kaksi jakamisvaihtoehtoa. Molemmat ovat aluksi pois päältä. Jos suljet näkymän ottamatta kumpaakaan käyttöön, valintasi tallentuu kieltäytymisenä. Katso [macOS:n diagnostiikka ja paikalliset lokit](/docs/settings/macos/diagnostics).

[Varmuuskopioi yksityinen avaimesi](/docs/using/recovery/macos) ennen sovelluksen poistamista tai siirtymistä toiselle Macille. Jatka sitten oppaaseen [Lähetä viesti](/docs/get-started/first-message/macos).
