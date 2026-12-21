# Yhteensopivuus

Tällä sivulla luetellaan julkaisu- ja lähdeversiot, joiden perusteella nämä oppaat on tarkistettu. Muut oppaat viittaavat tänne, jotta versiotiedot pysyvät yhdessä paikassa. iPhone-, Android- ja Mac-lataukset löytyvät sivulta [Lataa](/download). Linux-paketeille ja Mac-sovellukselle on myös käyttöönotto-oppaat: [Linux](/docs/get-started/install/linux) ja [macOS](/docs/get-started/install/macos).

## Alustojen versiot

### iPhone

Vaatii iOS 18:n tai uudemman. Sovellus on saatavilla App Storesta; katso [Lataa](/download).

- App Store -julkaisu: versio 2026.11.16, julkaistu 18. marraskuuta 2026. App Storen sivulla ei näy koontiversion numeroa. Uusin 2026.11.16-tunniste on koontiversio 52, `v2026.11.16-build.52`.
- Tarkistettu lähde: versio 2026.11.16, koontiversio 52, commit `c2ee45e980f71f175abba1948022163a9bc11cf1`, tarkistettu 17. marraskuuta 2026. Koontiversion 52 tunnisteen jälkeen siihen on tullut yksi korjaus kiinnitettyjen keskustelujen vierittämiseen sekä testimuutoksia; mikään näistä ei muuta oppaita.
- Nykyisen koontiversion kuvat: viestikenttä, mukautetut emojit, tarrat, sanelun säätimet, Ulkoasu, Datan käyttö ja diagnostiikka otettiin muuttamattomasta paikallisesta Debug-Production-koontiversiosta tästä lähteestä. Niissä näkyy synteettinen profiili ja kuvitteellinen yhden jäsenen ryhmä, ei henkilökohtaisia keskusteluja.
- Aiemmat kuvat: muut valitut näkymät ovat versiosta 2026.11.10 (48), lähde `9e8e60372b2cbedfd77062342b9bc6c3821b55a7`. Vanhempi **Download Storage** -kuva on merkitty historialliseksi: kyseinen näkymä poistettiin tarkistetusta lähteestä. Kunkin kuvan lähde ja koontiversio on tallennettu kuvaluetteloon.
- Kuvausympäristö: iPhone 17, iOS 27.2 -simulaattori, 17. marraskuuta 2026. Nämä eivät ole App Store -ohjelmatiedostoja eivätkä kuvakaappauksia fyysisestä iPhonesta. Sanelu pitkällä painalluksella vaatii iOS 26:n tai uudemman ja tuetun puhemallin; itse sovellus tukee edelleen iOS 18:aa.
- Puuttuvat tarkistukset: puheen reaaliaikainen litterointi, testaus fyysisellä laitteella ja App Store -koontiversiolla, viestien toimitus laitteiden välillä, push-ilmoitukset, palautus ja moderointi. Ilmoitukset ja diagnostiikan jakaminen olivat pois päältä kuvauksen aikana. Synteettinen profiili ja yhden jäsenen ryhmä ovat yhä paikallisessa tuotantosovelluksessa; siivousta ei ole varmistettu. Aiemmin asennettua testiympäristön versiota ei muutettu. Jäljellä oleva kuvien kattavuus on seurannassa tiketissä [issue14](https://github.com/marmot-protocol/whitenoise-web/issues/14).

### Android

Vaatii Android 11:n tai uudemman. Sovelluksen saa Zapstoresta (suositus), Google Playsta tai GitHubista; katso [Lataa](/download).

- Julkaisu: `android-v2026.11.17`, koontiversio 27, lähde `045fd9be34aa05de3347a9337622c6a671a8a703`.
- Todisteet: julkaisun lähdekoodin tarkistus. Englanninkieliset laitekuvat ovat [pull requestin 3879](https://github.com/marmot-protocol/whitenoise-android/pull/3879) CI-esikatselukoontiversiosta, lähde `f2e491ccc2350fcc2e5fb0a0fda0d0c70e9a2221`, Android SDK 37, synteettinen testidata, käytetty laitteella. Tämä koontiversio on julkaisua vanhempi: siitä puuttuu neljä median ja kuvien latauksen muutosta, keskustelun otsikon pikakuvakkeet, PDF- ja HTML-lukija sekä Jäsenet-sivun korjaus. Mikään näistä ei muuta näytettyjä näkymiä.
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

### macOS

Tarvitset Macin, jossa on Applen siru ja macOS 15.6 tai uudempi. Hanki Developer ID -notarisoitu levytiedosto (`White-Noise-macOS-arm64.dmg`) sivulta [Lataa](/download) tai [GitHub Releases](https://github.com/marmot-protocol/whitenoise-mac/releases/latest) -sivulta tai koosta sovellus [lähdekoodista](https://github.com/marmot-protocol/whitenoise-mac). Katso [White Noisen asennus ja käyttöönotto](/docs/get-started/install/macos).

- Julkaisu: `v2026.12.21`, koonti 34, commit `8b8a10744f2c1e4993c4151e5f4efcf75f2d984c`, tarkistettu 21. joulukuuta 2026. Suorissa DMG-koontiversioissa on automaattiset päivitykset Sparkle 2:n kautta (**White Noise > Tarkista päivitykset…**).
- Kuvakaappaukset: kuusitoista englanninkielistä kuvaa muuttamattomasta paikallisesta Debug-koontiversiosta julkaisusta `v2026.12.21` (koonti 34) macOS 27.2.1:ssä, käyttäen synteettisiä profiileja ja kuvitteellista kahden jäsenen ryhmää diagnostiikan jakamisen ollessa pois päältä. Erilliset kehitystiedot poistettiin kuvauksen jälkeen.
- Tarkistamatta: päästä päähän -toimitus erillisten laitteiden välillä, työpöytäilmoitusten toiminnot, laitteiden linkitys ja palauttaminen.

### Agenttiliittimen tietokone

Verkkosivuston nykyisessä käyttöönotto-oppaassa mainitaan Mac ja Linux. Windows-tuesta ei ole tietoa.

## Mitä tämä tarkoittaa

- iOS- ja Android-ohjeet perustuvat yllä oleviin tarkistettuihin lähteisiin. iOS-kuvakaappaukset kattavat kaksi erikseen tunnistettua paikallista koontiversiota. Jos jokin hallintalaite poikkeaa, vertaa sovelluksesi versiota alustan versiotietoihin ja päivitä sovellus, jos uudempi julkaisu on saatavilla.
- macOS-ohjeet perustuvat yllä mainittuun tarkistettuun julkaisuun. Jos jokin hallintalaite poikkeaa, vertaa sovelluksesi versiota macOS-versiotietoihin ja valitse **White Noise > Tarkista päivitykset…** (tai asenna uusin DMG GitHub Releasesistä).
- Linux-ohjeet perustuvat yllä olevaan tarkistettuun lähteeseen, joka voi sisältää julkaistua versiota uudempia hallintalaitteita. Linux-sovellus käyttää salasanalla salattua holvia, ja sillä on oma varmuuskopiointitapansa; puhelimen palautusohjeet eivät koske tätä holvia.
- Laitteilta otetuissa kuvakaappauksissa on synteettistä testidataa, ja ne näyttävät, miten sovelluksessa liikutaan. Viestien toimitus oikeiden laitteiden välillä ei kuulunut niiden tarkoitukseen. Muut sovelluskuvitukset perustuvat Android-projektin versionhallinnassa oleviin käyttöliittymän viitekuviin tarkistetulla lähteellä. Ne havainnollistavat hallintalaitteita väittämättä, että kyseiset toiminnot olisi ajettu laitteella.
- Oppaat on tarkistettu näitä lähteitä vastaan, mutta niitä ei ole testattu kokonaisuudessaan päästä päähän jokaisella julkaisulla.
- Sekaversioita ja eri asiakasohjelmien yhdistelmiä ei ole testattu yhdessä kokonaisuutena.
- Laitteiden linkitys on vielä kehitteillä iPhonella, Androidilla ja Linuxilla. Toinen asennus ei synkronoi historiaasi. Macin tarkistetulla lähdeversiolla linkitys onnistuu, jos asetuksissa näkyy **Laitteet**. Katso [Linkitä tämä Mac toiseen laitteeseen](/docs/using/recovery/macos#link-this-mac-to-another-device).
- Agenttiliittimet toimivat Macissa tai Linux-tietokoneessa erillään puhelinsovelluksesta.

Kiinnitetystä MDK-lähteestä, Rust-työkaluketjusta ja kohdennetusta testituloksesta kerrotaan oppaassa [Pikaopas koontiin](/docs/build/quickstart).

## Selvitä versiosi

iPhonessa avaa Asetukset, sitten Yleiset, sitten iPhonen tallennustila ja valitse White Noise, niin näet asennetun version. Androidissa avaa **Asetukset > Ohjeet ja tuki > Ohje > Tietoja ja lisenssit**. **Versio** ja **Koontiversio** näyttävät, mikä on asennettuna. Vertaa niitä GitHub Releasesin julkaisunimiin, kuten `android-v2026.11.17`. Myös Androidin järjestelmän sovellustiedot näyttävät White Noisen version.

Linuxissa avaa **Asetukset > Tietoja** ja vertaa versiota Linuxin GitHub-julkaisun tunnisteeseen.

Avaa macOS:ssä asetukset. Versio ja koonti näkyvät sivupalkin alareunassa kohdan **White Noise ·** jälkeen.

## Ilmoita ongelmasta

Kun ilmoitat ongelmasta, kerro alustasi ja käyttöjärjestelmäsi versio sekä sovelluksesi versio ja koontiversio. Poista muiden ihmisten tiedot kuvakaappauksista ensin. Noudata sen jälkeen ohjetta [Ilmoita ongelmasta](/docs/troubleshooting/report-problem).
