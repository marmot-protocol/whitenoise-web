# Yhteensopivuus

Tällä sivulla luetellaan julkaisu- ja lähdeversiot, joiden perusteella nämä oppaat on tarkistettu. Muut oppaat viittaavat tänne, jotta versiotiedot pysyvät yhdessä paikassa. Mobiilisovellukset löytyvät sivulta [Lataa](/download). Linux-paketit löytyvät oppaasta [White Noisen asennus ja käyttöönotto](/docs/get-started/install/linux).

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

### Linux

Paketteja on saatavilla x86-64-arkkitehtuurille, ja ARM64:lle on siirrettävä tarball. [GitHub Releases](https://github.com/marmot-protocol/whitenoise-linux/releases) tarjoaa AppImage-, Flatpak- ja siirrettävät tarball-paketit. Siirrettävät tarball-paketit vaativat glibc 2.39:n tai uudemman.

- Oppaiden lähtökohtana oleva julkaisu: `v2026.10.6-build.1`.
- Tarkistettu lähde: `7d961e3526b534bd7283e5d409677806c5c64f2c`.
- Kuvakaappausten lähde: julkaistu koontiversio `acbc3bb812c4676b550b0b42451c8ec2fcc64ec8`.
- Todisteet: x86-64-siirrettävän tarballin tarkistussumma tarkistettiin, ja paketti käynnistettiin ja sitä käytettiin SDL:n dummy-videoajurilla, synteettisillä tileillä ja verkko poistettuna käytöstä. Kuvakaappaukset säilyttävät sovelluksen piirtämät pikselit; kuvatekstit erottavat luonnokset lähetetyistä viesteistä.
- Puuttuvat tarkistukset: AppImage- ja Flatpak-asennus, etäallekirjoittajat, täysi palautus, työpöytäilmoitusten integrointi ja toimitus eri sovellusten välillä. Kuvakaappaukset eivät kerro, mitkä uudemmat lähteen hallintalaitteet kuuluvat julkaisuun.

Suomenkieliset kuvat yhteystiedoista, ilmoituksista, audit-lokeista, profiilista ja tilin holvista ovat julkaisusta v2026.11.28-build.1. Kuvat otettiin tarkistetusta x86-64-paketista synteettisellä tilillä ilman verkkoyhteyttä. Muut Linux-kuvat ovat edellä mainitusta julkaisusta ja englanniksi.

Uuden keskustelun hallintalaitteet poikkeavat näissä versioissa toisistaan. Julkaistu koontiversio avaa lomakkeen, jossa annetaan osoite ja ryhmän nimi, ja sallii ryhmän ilman toista jäsentä. Tarkistettu lähde käyttää yhteystietojen valitsinta, jonka jälkeen valitaan **Uusi ryhmä**, ja vaatii ensimmäisen jäsenen. Oppaat kuvaavat tarkistettua lähdettä; kuvakaappaukset on sijoitettu sellaisten hallintalaitteiden viereen, jotka ovat kuvatussa julkaisussa.

### Agenttiliittimen tietokone

Verkkosivuston nykyisessä käyttöönotto-oppaassa mainitaan Mac ja Linux. Windows-tuesta ei ole tietoa.

## Mitä tämä tarkoittaa

- iOS- ja Android-ohjeet perustuvat yllä oleviin tarkistettuihin lähteisiin. Tarkistettu iOS-lähde on App Store -versiota uudempi. iOS-kuvakaappaukset kattavat kolme erikseen tunnistettua paikallista koontiversiota, mukaan lukien neljätoista kuvaa tarkistetusta 2026.12.18 (61) -koontiversiosta. Jos jokin hallintalaite poikkeaa, vertaa sovelluksesi versiota alustan versiotietoihin ja päivitä sovellus, jos uudempi julkaisu on saatavilla.
- Linux-ohjeet perustuvat yllä olevaan tarkistettuun lähteeseen, joka voi sisältää julkaistua versiota uudempia hallintalaitteita. Linux-sovellus käyttää salasanalla salattua holvia, ja sillä on oma varmuuskopiointitapansa; puhelimen palautusohjeet eivät koske tätä holvia.
- Laitteilta otetuissa kuvakaappauksissa on synteettistä testidataa, ja ne näyttävät, miten sovelluksessa liikutaan. Viestien toimitus oikeiden laitteiden välillä ei kuulunut niiden tarkoitukseen. Muut sovelluskuvitukset ovat Android-projektin versionhallintaan tallennettuja käyttöliittymän viitekuvia versiosta 2026.11.17. Ne havainnollistavat hallintalaitteita väittämättä, että kyseiset toiminnot olisi ajettu laitteella.
- Oppaat on tarkistettu näitä lähteitä vastaan, mutta niitä ei ole testattu kokonaisuudessaan päästä päähän jokaisella julkaisulla.
- Sekaversioita ja eri asiakasohjelmien yhdistelmiä ei ole testattu yhdessä kokonaisuutena.
- Androidissa ja tarkistetussa iOS-lähteessä voit linkittää laitteita käyttääksesi niillä samaa tiliä; yhteensopivat keskustelut voivat ottaa linkitetyt laitteet mukaan ja jakaa aiempia viestejä (katso [Linkitetyt laitteet](/docs/using/devices/android) Androidissa ja [Laitteet](/docs/settings/ios#devices) iOS:ssä). Monilaitesynkronointi muilla alustoilla riippuu kunkin alustan julkaisuversiosta.
- Agenttiliittimet toimivat Macissa tai Linux-tietokoneessa erillään puhelinsovelluksesta.

Kiinnitetystä MDK-lähteestä, Rust-työkaluketjusta ja kohdennetusta testituloksesta kerrotaan oppaassa [Pikaopas koontiin](/docs/build/quickstart).

## Selvitä versiosi

iPhonessa avaa Asetukset, sitten Yleiset, sitten iPhonen tallennustila ja valitse White Noise, niin näet asennetun version. Androidissa avaa **Asetukset > Ohjeet ja tuki > Ohje > Tietoja ja lisenssit**. **Versio** ja **Koontiversio** näyttävät, mikä on asennettuna. Vertaa niitä GitHub Releasesin julkaisunimiin, kuten `android-v2026.11.17`. Myös Androidin järjestelmän sovellustiedot näyttävät White Noisen version.

Linuxissa avaa **Asetukset > Tietoja** ja vertaa versiota Linuxin GitHub-julkaisun tunnisteeseen.

## Ilmoita ongelmasta

Kun ilmoitat ongelmasta, kerro alustasi ja käyttöjärjestelmäsi versio sekä sovelluksesi versio ja koontiversio. Poista muiden ihmisten tiedot kuvakaappauksista ensin. Noudata sen jälkeen ohjetta [Ilmoita ongelmasta](/docs/troubleshooting/report-problem).
