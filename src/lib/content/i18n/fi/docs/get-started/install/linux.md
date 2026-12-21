# Asenna White Noise ja ota se käyttöön

White Noise toimii Windowsissa ja Linuxissa samana työpöytäsovelluksena. Windowsille on asennusohjelma ja siirrettävä zip-paketti. Linuxille on AppImage- ja Flatpak-paketit x86-64:lle sekä siirrettävät tar-paketit x86-64:lle ja ARM64:lle. Valitse järjestelmääsi sopiva paketti, luo sitten salasanalla suojattu laiteholvi ja lisää Nostr-tili.

Ohje vastaa julkaisua `v2026.11.27-build.2` (katso [yhteensopivuus](/docs/compatibility#linux-and-windows)). Kuvakaappauksissa näkyy Linux-versio `v2026.10.6-build.1` ja keinotekoista testidataa ilman verkkoyhteyttä, joten osa näkymistä näyttää nyt erilaiselta. Windows-paketteja ei ole suoritettu tätä opasta varten. Viestien toimitusta eri asiakasohjelmien välillä ja täyttä palautusta ei ole tarkistettu.

## Hanki sovellus

Avaa projektin [uusin GitHub-julkaisu](https://github.com/marmot-protocol/whitenoise-linux/releases/latest). Lataa vain järjestelmääsi sopiva paketti.

Julkaisussa on myös `SHA256SUMS.txt`. Voit tarkistaa latauksen vertaamalla sen SHA-256-tarkistussummaa kyseisen tiedoston vastaavaan riviin.

### Windows

White Noise edellyttää 64-bittistä x86-64-tietokonetta, jossa on Windows 10 tai uudempi. ARM-suorittimille ei ole Windows-pakettia.

> **Ennen asennuksen poistamista tai asennusohjelman suorittamista uudelleen.** White Noisen asennuksen poistaminen poistaa tämän tietokoneen laiteholvin, paikalliset tiliavaimet, keskustelut ja asetukset. Jos asennusohjelma pyytää korvaamaan asennuksen, vahvistaminen poistaa samat tiedot, vaikka olisit aiemmin käyttänyt siirrettävää zip-pakettia. Windows käsittelee asennuskansiota `%LOCALAPPDATA%\WhiteNoise` ja tietokansiota `%LOCALAPPDATA%\whitenoise` samana kansiona. [Vie ensin kunkin paikallisen tilin salattu identiteetti](/docs/using/recovery/linux#export-a-local-identity) ja tee halutessasi [asetusten varmuuskopio](/docs/using/recovery/linux#create-a-settings-backup). Säilytä ne muualla. Käytä päivittämiseen White Noisen omaa päivitystoimintoa.

Valitse yksi paketti.

- [`WhiteNoise-win-Setup.exe`](https://github.com/marmot-protocol/whitenoise-linux/releases/latest/download/WhiteNoise-win-Setup.exe) asentaa White Noisen Windows-käyttäjätilillesi. Järjestelmänvalvojan oikeuksia ei tarvita. Asennus lisää pikakuvakkeet työpöydälle ja Käynnistä-valikkoon sekä merkinnän Windowsin asennettujen sovellusten luetteloon ja avaa sitten White Noisen.
- [`WhiteNoise-win-Portable.zip`](https://github.com/marmot-protocol/whitenoise-linux/releases/latest/download/WhiteNoise-win-Portable.zip) toimii ilman asennusta. Pura koko paketti kansioon, johon sinulla on kirjoitusoikeus, ja pidä tiedostot yhdessä. Suorita sitten puretun kansion ylimmällä tasolla oleva `White Noise.exe`.

Windows-paketeissa ei ole koodiallekirjoitusta. Kun avaat paketin, Microsoft Defender SmartScreen saattaa näyttää ilmoituksen **Windows protected your PC** (Windows suojasi tietokonettasi) ja tuntemattoman julkaisijan. Lataa tiedosto vain projektin GitHub-julkaisusta. Tarkista tiedosto suorittamalla PowerShellissä `Get-FileHash .\WhiteNoise-win-Setup.exe` (tai käyttämällä zip-paketin nimeä) ja vertaamalla tarkistussummaa `SHA256SUMS.txt`-tiedostoon. Valitse sitten **More info** (Lisätietoja) ja **Run anyway** (Suorita silti).

Molemmat paketit säilyttävät tietosi kansiossa `%LOCALAPPDATA%\whitenoise`. Siellä ovat laiteholvi, paikalliset tiliavaimet, viestit, media ja asetukset. Siirrettävä zip-paketti ei säilytä tietoja sovelluksen vieressä. **Settings > Privacy & storage > Data folder** näyttää käytössä olevan kansion.

Jos haluat poistaa White Noisen varmuuskopioiden tekemisen jälkeen, poista sen asennus Windowsin asennettujen sovellusten luettelosta. Jos käytät siirrettävää zip-pakettia, poista purettu kansio. Tietosi säilyvät kansiossa `%LOCALAPPDATA%\whitenoise`, kunnes poistat sen.

### AppImage

AppImage on saatavilla vain x86-64:lle. Se sisältää tarvitsemansa kirjastot, fontit ja emojit. Japanin- ja koreankielinen teksti edellyttää järjestelmään asennettua Noto Sans CJK -fonttia. Asenna Archissa `noto-fonts-cjk` tai Debianissa ja Ubuntussa `fonts-noto-cjk`.

Tee AppImagesta suoritettava ja käynnistä se kansiossa, jossa lataus on. Alla olevat jokerimerkkikomennot olettavat, että kansiossa on vain yksi vastaava lataus:

```sh
chmod +x WhiteNoise-*-x86_64.AppImage
./WhiteNoise-*-x86_64.AppImage
```

Pidä AppImage kansiossa, johon vain käyttäjätilisi voi kirjoittaa, jotta sovellus voi päivittää itsensä.

### Flatpak

Flatpak on saatavilla vain x86-64:lle ja käyttää GNOME 50 -ajoympäristöä. Voit asentaa sen kahdella tavalla.

- [Orchardilla](https://github.com/Letdown2491/orchard) (versio 0.3 tai uudempi). Orchard asentaa White Noisen luettelostaan ja pitää sen ajan tasalla. Orchard tarkistaa allekirjoitetun julkaisun ennen asennusta. Vertailuun käytettävä julkaisijan avain on White Noise -repositoriossa tiedostossa `orchard.txt`.
- Julkaisun erillisestä paketista. Paketti ei päivity itsestään. Asenna se käyttäjätilillesi ja käynnistä sitten sovellus.

```sh
flatpak install --user WhiteNoise-*-x86_64.flatpak
flatpak run dev.ipf.whitenoise
```

Flatpak säilyttää sovelluksen tiedot hakemistossa `~/.var/app/dev.ipf.whitenoise/`. Asetus **Launch at login** toimii hiekkalaatikon ulkopuolella.

### Siirrettävä tar-paketti

Siirrettävä tar-paketti edellyttää glibc:n versiota 2.39 tai uudempaa. Lataa x86-64:lle tiedosto, jonka nimi päättyy `-linux-amd64.tar.gz`, tai ARM64:lle tiedosto, jonka nimi päättyy `-linux-arm64.tar.gz`. Käytä ARM64:llä ARM64-tar-pakettia. AppImage ja Flatpak on tarkoitettu x86-64:lle. Julkaisu ei sisällä 32-bittistä Linux-pakettia eikä takaa musl-/Alpine-yhteensopivuutta.

Pura koko arkisto arkistonhallinnalla ja pidä sen tiedostot yhdessä. Avaa purettu kansio ja suorita sen ylätason `whitenoise`-skripti. Älä käynnistä sisäistä binääritiedostoa, jos olet erottanut sen paketin mukana tulevista resursseista.

Siirrettävyys koskee pakettia. Tilitiedot voivat sijaita muualla kuin suoritettavan tiedoston vieressä. **Settings > Privacy & storage > Data folder** näyttää sovelluksen tietokansion.

## White Noisen päivittäminen

Päivitystapa riippuu paketista.

- **Windows-asennusohjelma ja siirrettävä zip-paketti.** White Noise tarkistaa projektin GitHub-julkaisut käynnistyessä ja kuuden tunnin välein ja lataa uudemman vakaan julkaisun taustalla. Sitten näytössä näkyy palkki **White Noise *version* is ready to install.** Valitse **Restart now** tai valitse **Later**, jolloin päivitys otetaan käyttöön, kun White Noise seuraavan kerran käynnistyy. **Settings > Help & about > Updates** näyttää päivityksen tilan ja sisältää **Check now** -painikkeen. Päivitystarkistukset muodostavat yhteyden suoraan GitHubiin ilman sovelluksen SOCKS5-välityspalvelinta.
- **AppImage.** Avaa **Settings > Help & about > Updates** ja valitse **Check now**. Ota **Automatically download updates** käyttöön, jos haluat tarkistaa päivitykset käynnistyessä ja kuuden tunnin välein. Asetus on oletuksena pois päältä. Päivitykset on allekirjoitettava samalla avaimella kuin käytössä oleva AppImage. Kun päivitys on valmis, valitse **Restart now**. Päivitystarkistukset ovat pois käytöstä, kun SOCKS5-välityspalvelin on määritetty. Lataa silloin uusi julkaisu itse.
- **Flatpak.** Orchard asentaa päivitykset. Erillinen paketti ei päivity, joten asenna seuraavan julkaisun paketti itse.
- **Siirrettävä tar-paketti.** Lataa ja pura jokainen uusi julkaisu itse.

Windowsissa tietosi poistuvat, jos päivität suorittamalla asennusohjelman uudelleen. Katso varoitus kohdasta [Windows](#windows).

## Luo laitteen holvi

> **Ennen kuin jatkat.** White Noise ei voi nollata salasanaa olemassa olevan holvin avaamiseksi. Säilytä salasana turvallisessa paikassa. Jos unohdat sen, ainoa tapa jatkaa tällä laitteella on poistaa holvi. Samalla poistuvat sen avaimet, keskustelut ja lähettämistä odottavat viestit. Asetusten varmuuskopio ei auta.

1. Avaa White Noise. Uudessa asennuksessa näkyy **First, protect your saved keys.** Valitse **Continue**.
2. Kirjoita kohdassa **Choose a vault password** yksilöllinen salasana ja valitse **Continue**.
3. Kirjoita salasana uudelleen kohdassa **Confirm your password** ja valitse **Create vault**.

Salasanan vahvuus tarkistetaan ilman verkkoyhteyttä. Tarkistus ei edellytä eri merkkityyppien yhdistelmää. Jos salasana arvioidaan heikoksi, valitse pidempi salasana, esimerkiksi joukko toisiinsa liittymättömiä sanoja tai salasanojen hallintasovelluksen luoma salasana. **Use this password anyway** säilyttää heikon salasanan.

Jokaisella myöhemmällä käynnistyskerralla sovellus pyytää salasanaa ennen holvin avaamista. Holvin salasana on eri asia kuin salainen Nostr-avaimesi tai vietyä varmuuskopiota varten valitsemasi salasana.

<figure><a href="/docs/linux/vault-setup.svg"><img src="/docs/linux/vault-setup.svg" alt="Holvin salasanan määritys aiemmassa julkaisussa. Molemmat salasanakentät ovat tyhjiä." loading="lazy" width="990" height="625" /></a><figcaption class="type-small">Holvin määritys aiemmassa julkaisussa, jossa molemmat salasanakentät näkyivät yhdessä. Nykyinen julkaisu pyytää ensin salasanaa ja sitten sen vahvistusta. Kaikkia asetustiedostoja ei salata. Katso <a href="/docs/using/privacy/linux#understand-what-is-stored-locally">tietosuojaopas</a>. Suurenna valitsemalla kuva.</figcaption></figure>

## Lisää tili

Kun holvi on valmis, White Noise pyytää valitsemaan tilin.

- **Create an account** luo uuden Nostr-identiteetin, joka on erillään ennestään käyttämistäsi tileistä. White Noise näyttää sitten näkymän **Review your public profile**, jossa on alustava nimi ja kuva. Muuta halutessasi kenttää **DISPLAY NAME** ja valitse **Create and publish**. Nimesi ja kuvan linkki julkaistaan julkisille Nostr-releille, ja kuva ladataan näkymässä mainitulle julkiselle kuvapalvelimelle. Keskustelujasi ei julkaista. Voit muokata profiilia myöhemmin [omassa profiilissasi](/docs/using/profiles/linux).
- **Use an existing account** avaa kirjautumistavat.
  - **Import a secret key (nsec)** tallentaa olemassa olevan salaisen avaimen laitteen holviin. Liitä `nsec1...`-arvo ja valitse **Continue**. Julkista `npub`-avainta ei voi käyttää kirjautumiseen.
  - **Connect with a bunker link** hyväksyy NIP-46-etäallekirjoittajasi `bunker://`-linkin. Valitse **Continue**, pidä allekirjoittaja auki ja hyväksy pyynnöt siellä.
  - **Pair with a remote signer** pyytää allekirjoittajan relettä, esimerkiksi `wss://...`. Valitse **Create pairing link** ja skannaa näkyviin tuleva koodi allekirjoittajassasi tai kopioi `nostrconnect://`-linkki valitsemalla **Copy pairing link**. Hyväksy yhteys ja pyydetyt allekirjoitukset allekirjoittajassa.

Paikallisen tilin salainen avain pysyy laitteen salatussa holvissa. Etäallekirjoittajaa käyttävän tilin salainen identiteettiavain pysyy allekirjoittajassa. White Noise tallentaa asiakasistunnon avaimet ja laitekohtaiset avaimet holviin. Tämä laite ei voi näyttää eikä viedä etäallekirjoittajan avainta. Pidä allekirjoittajassa erillinen varmuuskopio.

Tilinvalintanäkymän **Import settings backup** palauttaa vain asetukset. Se ei palauta tilejä, salaisia avaimia eikä keskusteluja. Ohjeet salatun `ncryptsec`-identiteettivarmuuskopion käyttöön löydät oppaasta [Tilin varmuuskopiointi ja palautus](/docs/using/recovery/linux). Lue opas ennen vanhan asennuksen poistamista.

Jos kirjautuminen epäonnistuu, lue virheilmoitus. Valitse **Copy error**, jos tarvitset apua. Etäyhteydessä voi näkyä **Review signer approval link** tai **Cancel connection**. Älä luo toista tiliä käytössä olevan identiteetin palauttamiseksi.

<figure><a href="/docs/linux/sign-in.svg"><img src="/docs/linux/sign-in.svg" alt="Kirjautumistavat paikallisilla avaimilla ja etäallekirjoittajilla aiemmassa julkaisussa." loading="lazy" width="990" height="548" /></a><figcaption class="type-small">Aiemman julkaisun kirjautumisnäkymässä kaikki tavat näkyivät samalla sivulla. Nykyisessä julkaisussa valitset ensin Create an account tai Use an existing account. Suurenna valitsemalla kuva.</figcaption></figure>

## Viimeistele yhteyden muodostus

Ennen ensimmäisen keskustelun aloittamista Chats-sivulla näkyy kolme tarkistettavaa asiaa. Ne ovat yhteys releisiin, avainpakettisi ja ensimmäinen keskustelu. Jos yhteyttä releisiin ei ole, valitse **Check now**. Etsi olemassa olevaa avainpakettia valitsemalla **Check for a key package**. Jos pakettia ei ole julkaistu, valitse **Publish**. Avainpakettien avulla muut voivat kutsua sinut salattuihin keskusteluihin.

Ennen laitteen vaihtamista tai tilin poistamista [varmuuskopioi sen identiteetti](/docs/using/recovery/linux). Noudata sitten ohjetta [Lähetä viesti](/docs/get-started/first-message/linux).
