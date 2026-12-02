# Linuxin diagnostiikka ja paikalliset lokit

Linuxissa on diagnostiikan jakamiskytkin ja erillinen audit-lokien tallennin. Molemmat ovat pois päältä, kunnes otat ne käyttöön. Kumpikin on otettava käyttöön erikseen.

Teksti noudattaa [tarkistettua Linux-lähdettä](/docs/compatibility#linux). Englanninkielinen kuva on versiosta `v2026.10.6-build.1` ja suomenkielinen kuva versiosta v2026.11.28-build.1. Molemmissa on synteettistä offline-dataa. Käyttöliittymä voi vaihdella versiosta toiseen; viestien lähettämistä eri asiakasohjelmien välillä ja täyttä palautusta ei ole varmistettu. Linuxin asetukset ja tietojen säilytys poikkeavat Android- ja iOS-oppaista.

## Jaa käyttö- ja diagnostiikkatiedot

Avaa **Asetukset > Lisäasetukset > Yksityisyys** ja etsi **Jaa käyttö- ja diagnostiikkatiedot**.

Kun jako on käytössä, sovellus lähettää koostettuja suorituskykymittauksia ja relediagnostiikkaa. Ilmoituksessa luetellaan:

- Satunnainen asennustunniste, jota käytetään, kunnes poistat jakamisen käytöstä.
- Sovelluksen ja laitteen tiedot, mukaan lukien sovelluksen versio ja käyttöjärjestelmän tiedot.
- Releiden nimet.

Keruupalvelin saa myös IP-osoitteesi. Viestien sisältö sekä tili- tai ryhmätunnisteet on rajattu pois tästä diagnostiikkavirrasta. Käyttötapahtumien vientiä ei ole määritetty tarkistetussa lähteessä; kytkimen nimeä ei pidä tulkita lupaukseksi siitä, että kaikenlaista tuoteanalytiikkaa kerätään.

Oletusmittarien keruupalvelin on `https://otlp.ipf.dev/v1/metrics`. Mukautettu `observability.toml`-määritys voi muuttaa kohteen. Sen säilytyskäytäntöä ei ole varmistettu tarkistetussa Linux-lähteessä, joten mobiilioppaiden säilytysajat eivät takaa säilytysaikaa Linuxissa.

Poista kytkin käytöstä pysäyttääksesi tulevat diagnostiikkalähetykset. Jo lähetettyjen tietojen lähetystä ei voi perua. Jos asetuksen muuttaminen epäonnistuu, sovellus näyttää tekstin **Diagnostiikan jakamista ei voitu muuttaa. Yritä uudelleen.** Älä pidä epäonnistunutta muutosta vahvistuksena siitä, että jakaminen on käytössä.

## Tallenna ja tarkastele audit-lokeja

Avaa **Asetukset > Lisäasetukset > Audit-lokit**. Ota **Audit-lokit** käyttöön vain, jos tarvitset ryhmädiagnostiikan toiminnan tallennusta. Sivulla tunnisteet kuvataan tiivistetyiksi; pelkkä tiivistäminen ei tee lokista turvallista julkaistavaksi.

Valitse **Päivitä** ladataksesi **Audit-lokitiedostot** uudelleen. Jokaisella rivillä näkyy tiedostonimi, koko ja, kun saatavilla, muokkausaika. Tyhjässä luettelossa lukee **Ei audit-lokitiedostoja.**

Sivu tarjoaa tallennuskytkimen ja tiedostojen poiston, ei mobiilin **Export Latest Audit Log** -toimintoa tai **Jaa ryhmien diagnostiikkalokit** -hallintalaitteita. Mittarien jakamisen poistaminen käytöstä ei poista tätä tallenninta käytöstä.

Asiakasohjelma määrittää myös audit-seurantapalvelun osoitteessa `https://goggles.ipf.dev/api/v1/audit-logs/`, ellei sitä ohiteta. Tarkistettu käyttöliittymästä ei voi päätellä, miten lokeja lähetetään palveluun tai miten palvelu säilyttää ne. Älä oleta, että paikallisen lokiluettelon olemassaolo tarkoittaa, ettei lokeja voida koskaan lähettää, äläkä sovella mittarivirran tunnisteiden rajauksia audit-lokeihin.

<figure><a href="/docs/linux/audit-logs.svg"><img src="/docs/linux/audit-logs.svg" alt="Audit-lokit-välilehti, tallennus pois päältä, Päivitä ja tyhjä lokitiedostoluettelo." loading="lazy" width="1036" height="340" /></a><figcaption class="type-small">Audit-tallennus on erillinen diagnostiikan jakamisesta. Tällä eristetyllä tilillä ei ole tallennettuja audit-tiedostoja. Suurenna kuva valitsemalla se.</figcaption></figure>

## Poista loki

> **Ennen poistamista:** Poisto poistaa valitun paikallisen tiedoston pysyvästi. Säilytä se, jos tuki tarvitsee sitä. Paikallisen tiedoston poistaminen ei vaikuta muualla jo jaettuihin kopioihin.

1. Valitse kohdassa **Audit-lokitiedostot** **Poista** tiedoston vierestä.
2. Tarkista tiedostonimi vielä kerran ja valitse sitten **Vahvista poisto**.
3. Lue tuloksena oleva tila. Jos tiedostoon oltiin tallentamassa, White Noise aloittaa uuden tiedoston ja tallennus jatkuu.

Poista myös **Audit-lokit** käytöstä, jos haluat tallennuksen loppuvan. Tiedostoluettelon voi sen jälkeen päivittää ilman, että tallennus otetaan uudelleen käyttöön.

## Kerää hyödyllinen ongelmailmoitus

Aloita sovelluksen versiosta kohdasta **Asetukset > Tietoja**, pakettimuodostasi (AppImage, Flatpak tai tarball), Linux-jakelustasi ja lyhyestä kuvauksesta siitä, mitä teit. Liitä mukaan virheteksti ja tieto siitä, käyttääkö tili paikallista avainta vai etäallekirjoittajaa. Yhteysongelmissa kirjaa yhdistettyjen releiden määrä kohdasta **Verkko ja releet**.

**Lisäasetukset > Kehittäjä > Kehittäjätila** tuo näkyviin **Virheenjäljitys**-näkymän ja avainpakettien tarkastustyökalut. Tekniset näkymät voivat paljastaa tili- ja ryhmätietoja. Tarkista kuvakaappaukset ja lokit ennen lähettämistä; älä koskaan sisällytä nsec-avainta, holvin salasanaa, allekirjoittajan paritussalaisuutta tai varmuuskopion salasanaa.

Näissä oppaissa ei ole varmennettua päästä päähän -menettelyä Linuxin lokien viemiseksi. Kysy tuelta, mitä tiedostoa he tarvitsevat ja miten se lähetetään, ennen kuin kopioit tiedostoja sovelluksen kansioista. Katso [Ilmoita ongelmasta](/docs/troubleshooting/report-problem) ja [tietosuojakäytäntö](/privacy).
