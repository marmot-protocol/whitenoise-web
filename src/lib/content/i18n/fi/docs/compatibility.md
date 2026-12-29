# Yhteensopivuus

Tällä sivulla luetellaan julkaisut ja lähdeversiot, joiden perusteella oppaat on tarkistettu. Muut oppaat linkittävät tänne, jotta versiotiedot löytyvät samasta paikasta. Katso iPhone-, Android-, Mac-, Windows- ja Linux-paketit sivulta [Lataa](/download).

## Alustojen versiot

### iPhone

Vaatii iOS 18:n tai uudemman. Sovellus on saatavilla App Storesta; katso [Lataa](/download).

- App Store -julkaisu: 20. joulukuuta 2026 App Store tarjosi version 2026.11.16, joka julkaistiin 18. marraskuuta 2026. App Storen sivulla ei näy koontiversion numeroa.
- Tarkistettu lähde: versio 2026.12.18, koontiversio 61, commit `0d165f0a4243c55a2b9b3594cb31cea6380441cc` iOS-sovelluksen `master`-haarassa, tarkistettu 20. joulukuuta 2026. Tämä on koontiversio, jota testataan seuraavaa App Store -julkaisua varten. Siihen on lisätty yhdistetyt laitteet, kvanttiturvallisen salauksen tila, agentti-istunnot keskusteluissa ja muita hallintalaitteita, joita versiossa 2026.11.16 ei ole. Jos sovelluksesi näyttää version 2026.11.16, osa vaiheista kuvaa hallintalaitteita, joita sinulla ei vielä ole.
- Nykyisen koontiversion kuvat: Tervetuloa, Kirjaudu sisään, Keskustelut, Asetukset, Laitteet, Ulkoasu, Yksityisyys ja suojaus, Data & Storage, Hallitse tallennustilaa, Tekoälyagentit, Uusi kysely, Ryhmän tiedot, Ryhmän releet ja Ryhmän moderointi otettiin 21. joulukuuta 2026 muuttamattomasta paikallisesta Debug-Production-koontiversiosta, joka perustuu tarkistettuun lähteeseen, versio 2026.12.18 (61), commit `0d165f0a4243c55a2b9b3594cb31cea6380441cc`. Niissä näkyy synteettinen profiili ja kuvitteellinen yhden jäsenen ryhmä, ei henkilökohtaisia keskusteluja.
- Aiemmat kuvat: viestikenttä, mukautetut emojit, tarrat, sanelun säätimet ja diagnostiikka ovat versiosta 2026.11.16 (52), lähde `c2ee45e980f71f175abba1948022163a9bc11cf1`. Muut valitut näkymät ovat versiosta 2026.11.10 (48), lähde `9e8e60372b2cbedfd77062342b9bc6c3821b55a7`. Vanhempi **Download Storage** -kuva on merkitty historialliseksi: kyseinen näkymä poistettiin tarkistetusta lähteestä. Kunkin kuvan lähde ja koontiversio on tallennettu kuvaluetteloon.
- Kuvausympäristö: iPhone 17, iOS 27.2 -simulaattori (17. marraskuuta ja 21. joulukuuta 2026). Nämä eivät ole App Store -ohjelmatiedostoja eivätkä kuvakaappauksia fyysisestä iPhonesta. Sanelu pitkällä painalluksella ja ääniviestien **Litteroi**-toiminto vaativat iOS 26:n tai uudemman ja tuetun puhemallin; itse sovellus tukee edelleen iOS 18:aa.
- Puuttuvat tarkistukset: puheen reaaliaikainen litterointi, testaus fyysisellä laitteella ja App Store -koontiversiolla, laitteiden yhdistäminen, kvanttiturvalliset päivitykset, viestien toimitus laitteiden välillä, push-ilmoitukset, palautus ja moderointi. Ilmoitukset ja diagnostiikan jakaminen olivat pois päältä kuvauksen aikana. Synteettinen profiili ja yhden jäsenen ryhmä ovat yhä paikallisessa tuotantosovelluksessa; siivousta ei ole varmistettu. Aiemmin asennettua testiympäristön versiota ei muutettu. Jäljellä oleva kuvien kattavuus on seurannassa tiketissä [issue14](https://github.com/marmot-protocol/whitenoise-web/issues/14).

### Android

Vaatii Android 11:n tai uudemman. Sovelluksen saa Zapstoresta (suositus), Google Playsta tai GitHubista; katso [Lataa](/download).

- Uusin julkinen julkaisu: `android-v2026.11.17`.
- Tarkistettu lähde: versio 2026.12.18, koontiversio 31, commit `a9e483251263dc3d31e32530527958b93eb4e98f`. Tarkistetusta lähteestä dokumentoidut hallintalaitteet voivat olla uusinta julkista julkaisua uudempia, kunnes versio 2026.12.18 julkaistaan.
- Näyttö: lähdekoodin tarkistus. Englanninkieliset laitekuvakaappaukset ovat [pull requestin 3879](https://github.com/marmot-protocol/whitenoise-android/pull/3879) CI-esikatselukoontiversiosta, lähde `f2e491ccc2350fcc2e5fb0a0fda0d0c70e9a2221`, Android SDK 37. Kuvat otettiin selaamalla sovellusta laitteella synteettisellä testidatalla. Koontiversio on versiota 2026.11.17 vanhempi. Osa näkymistä on muuttunut sen jälkeen. Jos kuvakaappaus eroaa sovelluksesta, oppaan teksti noudattaa tarkistettua lähdekoodia.
- Puuttuvat tarkistukset: täysi toimitustestaus.

Muunkieliset Android-laitekuvat otettiin [PR 4289](https://github.com/marmot-protocol/whitenoise-android/pull/4289) CI-esikatselukoontiversiolla ja synteettisellä testidatalla.

<a id="linux"></a>

### Linux ja Windows

Työpöytäsovellus toimii Windows 10:ssä ja uudemmissa Windows-versioissa sekä Linuxissa. [GitHub Releases](https://github.com/marmot-protocol/whitenoise-linux/releases) tarjoaa x86-64:lle Windows-asennusohjelman, siirrettävän zip-paketin, AppImagen ja Flatpakin. Siirrettävä tar-paketti on saatavilla x86-64:lle ja ARM64:lle. Siirrettävät tar-paketit edellyttävät glibc:n versiota 2.39 tai uudempaa. Katso [White Noisen asennus ja käyttöönotto](/docs/get-started/install/linux).

- Uusin vakaa julkaisu: `v2026.11.27-build.2`, julkaistu 27.11.2026. (GitHub Releasesissä on julkaistu myös uudempi esijulkaisu, `v2026.11.28-build.1`, josta valikoidut lokalisoidut kuvakaappaukset ovat peräisin.)
- Tarkistettu lähde: julkaisun commit `084ac37092f613167f255546fb26e331540aeb98`.
- Kuvakaappausten lähde: aiempi julkaisu `v2026.10.6-build.1`, koontiversio `acbc3bb812c4676b550b0b42451c8ec2fcc64ec8`. Siirrettävän x86-64-tar-paketin tarkistussumma tarkistettiin. Sovellus käynnistettiin ja sen näkymissä siirryttiin SDL:n näennäisnäyttöajurilla, keinotekoisilla tileillä ja ilman verkkoyhteyttä. Kuvatekstit kertovat, missä kohdin nykyinen julkaisu näyttää erilaiselta.
- Windows-tietojen lähteet: julkaisun tiedostoluettelo ja `SHA256SUMS.txt`, asennusohjelman tiedosto-otsake, jossa ei ole koodiallekirjoitusta, sekä siirrettävän zip-paketin tiedostoluettelo. Asennus- ja tietokansio sekä päivitys- ja poistotoiminta tarkistettiin sovelluksen lähteestä ja sen Velopack 1.2.158 -päivitysohjelmasta.
- Tarkistamatta: kummankaan Windows-paketin suoritus, AppImagen ja Flatpakin asennus, etäallekirjoittajat, linkitetyt laitteet, täysi palautus, työpöytäilmoitusten integrointi sekä viestien toimitus eri asiakasohjelmien välillä.

### macOS

Tarvitset Macin, jossa on Applen siru ja macOS 15.6 tai uudempi. Hanki Developer ID -notarisoitu levytiedosto (`White-Noise-macOS-arm64.dmg`) sivulta [Lataa](/download) tai [GitHub Releases](https://github.com/marmot-protocol/whitenoise-mac/releases/latest) -sivulta tai koosta sovellus [lähdekoodista](https://github.com/marmot-protocol/whitenoise-mac). Katso [White Noisen asennus ja käyttöönotto](/docs/get-started/install/macos).

- Julkaisu: `v2026.12.21`, koonti 34, commit `8b8a10744f2c1e4993c4151e5f4efcf75f2d984c`, tarkistettu 21. joulukuuta 2026. Suorissa DMG-koontiversioissa on automaattiset päivitykset Sparkle 2:n kautta (**White Noise > Tarkista päivitykset…**).
- Kuvakaappaukset: kuusitoista englanninkielistä kuvaa muuttamattomasta paikallisesta Debug-koontiversiosta julkaisusta `v2026.12.21` (koonti 34) macOS 27.2.1:ssä, käyttäen synteettisiä profiileja ja kuvitteellista kahden jäsenen ryhmää diagnostiikan jakamisen ollessa pois päältä. Erilliset kehitystiedot poistettiin kuvauksen jälkeen.
- Tarkistamatta: päästä päähän -toimitus erillisten laitteiden välillä, työpöytäilmoitusten toiminnot, laitteiden linkitys ja palauttaminen.

### Agenttiliittimen tietokone

Verkkosivuston nykyisessä käyttöönotto-oppaassa mainitaan Mac ja Linux. Windows-tuesta ei ole tietoa.

## Mitä tämä tarkoittaa

- iOS- ja Android-ohjeet perustuvat yllä oleviin tarkistettuihin lähteisiin. Tarkistettu iOS-lähde on App Store -versiota uudempi. iOS-kuvakaappaukset kattavat kolme erikseen tunnistettua paikallista koontiversiota, mukaan lukien neljätoista kuvaa tarkistetusta 2026.12.18 (61) -koontiversiosta. Jos jokin hallintalaite poikkeaa, vertaa sovelluksesi versiota alustan versiotietoihin ja päivitä sovellus, jos uudempi julkaisu on saatavilla.
- macOS-ohjeet perustuvat yllä mainittuun tarkistettuun julkaisuun. Jos jokin hallintalaite poikkeaa, vertaa sovelluksesi versiota macOS-versiotietoihin ja valitse **White Noise > Tarkista päivitykset…** (tai asenna uusin DMG GitHub Releasesistä).
- Linux- ja Windows-ohjeet noudattavat uusinta vakaata julkaisua. Työpöytäsovellus käyttää salasanalla salattua holvia ja erillistä varmuuskopiointimenettelyä. Puhelimen palautusohjeet eivät koske tätä holvia.
- Laitteilta otetuissa kuvakaappauksissa on synteettistä testidataa, ja ne näyttävät, miten sovelluksessa liikutaan. Viestien toimitus oikeiden laitteiden välillä ei kuulunut niiden tarkoitukseen. Muut sovelluskuvitukset ovat Android-projektin versionhallintaan tallennettuja käyttöliittymän viitekuvia versiosta 2026.11.17. Ne havainnollistavat hallintalaitteita väittämättä, että kyseiset toiminnot olisi ajettu laitteella. Androidin ”Keskustelut”- ja ”Rekisteröidy”-näkymien kuvitukset ovat version 2026.12.21 renderöintejä, joissa näkyy keksittyjä keskusteluja ja satunnaisesti luotu nimi.
- Oppaat on tarkistettu näitä lähteitä vastaan, mutta niitä ei ole testattu kokonaisuudessaan päästä päähän jokaisella julkaisulla.
- Sekaversioita ja eri asiakasohjelmien yhdistelmiä ei ole testattu yhdessä kokonaisuutena.
- Androidissa, tarkistetussa iOS-lähteessä ja macOS:ssä voit linkittää laitteita käyttääksesi niillä samaa tiliä; yhteensopivat keskustelut voivat ottaa linkitetyt laitteet mukaan ja jakaa aiempia viestejä (katso [Linkitetyt laitteet](/docs/using/devices/android) Androidissa, [Laitteet](/docs/settings/ios#devices) iOS:ssä ja [Linkitä tämä Mac toiseen laitteeseen](/docs/using/recovery/macos#link-this-mac-to-another-device) macOS:ssä). Linkitetyt laitteet ovat myös Linux- ja Windows-sovelluksen uusi ominaisuus, jota ei testattu näitä oppaita varten; ilman linkitystä toinen asennus ei synkronoi historiaasi.
- Agenttiliittimet toimivat Macissa tai Linux-tietokoneessa erillään puhelinsovelluksesta.

Kiinnitetystä MDK-lähteestä, Rust-työkaluketjusta ja kohdennetusta testituloksesta kerrotaan oppaassa [Pikaopas koontiin](/docs/build/quickstart).

## Selvitä versiosi

iPhonessa avaa Asetukset, sitten Yleiset, sitten iPhonen tallennustila ja valitse White Noise, niin näet asennetun version. Androidissa avaa **Asetukset > Ohjeet ja tuki > Ohje > Tietoja ja lisenssit**. **Versio** ja **Koontiversio** näyttävät, mikä on asennettuna. Vertaa niitä GitHub Releasesin julkaisunimiin, kuten `android-v2026.11.17`. Myös Androidin järjestelmän sovellustiedot näyttävät White Noisen version.

Avaa Windowsissa tai Linuxissa **Settings > Help & about** ja vertaa versiota työpöytäsovelluksen GitHub-julkaisun tunnisteeseen.

Avaa macOS:ssä asetukset. Versio ja koonti näkyvät sivupalkin alareunassa kohdan **White Noise ·** jälkeen.

## Ilmoita ongelmasta

Kun ilmoitat ongelmasta, kerro alustasi ja käyttöjärjestelmäsi versio sekä sovelluksesi versio ja koontiversio. Poista muiden ihmisten tiedot kuvakaappauksista ensin. Noudata sen jälkeen ohjetta [Ilmoita ongelmasta](/docs/troubleshooting/report-problem).
