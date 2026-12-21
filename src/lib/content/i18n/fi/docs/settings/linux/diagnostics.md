# Linuxin ja Windowsin diagnostiikka ja paikalliset lokit

<a id="linux-diagnostics-and-local-logs"></a>

White Noisessa on Linuxissa ja Windowsissa erilliset kytkimet diagnostiikan jakamiseen ja tarkastuslokien tallennukseen. Molemmat ovat oletuksena pois päältä, ja ne otetaan käyttöön toisistaan riippumatta.

Ohje vastaa julkaisua `v2026.11.27-build.2` (katso [yhteensopivuus](/docs/compatibility#linux-and-windows)) ja koskee Windowsia ja Linuxia. Kuvakaappauksissa näkyy Linux-versio `v2026.10.6-build.1` ja keinotekoista testidataa ilman verkkoyhteyttä. Viestien toimitusta eri asiakasohjelmien välillä ja täyttä palautusta ei ole tarkistettu. Nämä toiminnot ja säilytystiedot eroavat Android- ja iOS-oppaissa kuvatuista.

## Jaa käyttö- ja diagnostiikkatiedot

Avaa **Settings > Privacy & storage** ja etsi **Share usage and diagnostics** kohdasta **Usage reporting**.

Kun jako on käytössä, sovellus lähettää koostettuja suorituskykymittauksia ja relediagnostiikkaa. Ilmoituksessa luetellaan:

- Satunnainen asennustunniste, jota käytetään, kunnes poistat jakamisen käytöstä.
- Sovelluksen ja laitteen tiedot, mukaan lukien sovelluksen versio ja käyttöjärjestelmän tiedot.
- Releiden nimet.

Keräin saa myös IP-osoitteesi. Tämä diagnostiikkavirta ei sisällä viestien sisältöä eikä tilien tai ryhmien tunnisteita. Käyttötapahtumien vientiä ei ole määritetty tässä julkaisussa. Kytkimen nimi ei takaa kaikenlaisen tuoteanalytiikan keräämistä.

Oletusarvoinen mittarikeräin on `https://otlp.ipf.dev/v1/metrics`. Kohdetta voidaan muuttaa mukautetulla `observability.toml`-määrityksellä. Sovellus ilmoittaa, ettei säilytyskäytäntöä ole tarkistettu, joten mobiilioppaiden säilytysajat eivät ole takuu työpöytäsovelluksen tietojen säilytysajasta.

Poista kytkin käytöstä, jos haluat pysäyttää tulevat diagnostiikkalähetykset. Jo lähetettyjä tietoja ei voi perua. Jos asetuksen muuttaminen epäonnistuu, sovellus näyttää tekstin **Couldn't change diagnostics sharing. Please try again.** Älä pidä epäonnistunutta muutosta vahvistuksena siitä, että jakaminen on käytössä.

## Tallenna ja tarkastele tarkastuslokeja

Avaa **Settings > Advanced** ja etsi **Audit logs**. Ota **Audit logs** käyttöön vain, jos tarvitset ryhmän diagnostiikkalokia. Sivu kertoo, että tunnisteista lasketaan tiivisteet. Pelkät tiivisteet eivät tee lokista turvallista julkaista.

Lataa **Audit log files** uudelleen valitsemalla **Refresh**. Jokaisella rivillä näkyy tiedostonimi, koko ja muokkausaika, jos se on saatavilla. Tyhjässä luettelossa lukee **No audit log files.**

Sivulla voit kytkeä tallennuksen päälle tai pois ja poistaa tiedostoja. Mobiilisovellusten toimintoja **Vie uusimmat audit-lokit** ja **Jaa ryhmien diagnostiikkalokit** ei ole. Mittarien jakamisen poistaminen käytöstä ei pysäytä tätä tallennusta.

Asiakasohjelma määrittää myös tarkastuslokien keräimeksi osoitteen `https://otlp.whitenoise.chat/v1/logs`, ellei määritystä muuteta. Sovelluksen näkymistä ei selviä, miten palvelu vastaanottaa lähetyksiä tai kuinka kauan se säilyttää niitä. Paikallinen lokiluettelo ei takaa, ettei lokeja voitaisi lähettää. Mittarivirran tunnisterajaukset eivät välttämättä koske tarkastuslokeja.

<figure><a href="/docs/linux/audit-logs.svg"><img src="/docs/linux/audit-logs.svg" alt="Aiemman julkaisun tarkastuslokiasetukset. Tallennus on pois päältä, Refresh-painike näkyy ja lokitiedostojen luettelo on tyhjä." loading="lazy" width="1036" height="340" /></a><figcaption class="type-small">Kuva on aiemmasta julkaisusta (v2026.10.6-build.1), jossa Advanced käytti välilehtiä. Nykyisessä julkaisussa Audit logs on suoraan kohdassa Settings > Advanced. Tarkastuslokien tallennus ja diagnostiikan jakaminen ovat erillisiä toimintoja, eikä tällä eristetyllä tilillä ole tallennettuja tarkastuslokitiedostoja. Suurenna valitsemalla kuva.</figcaption></figure>

## Poista loki

> **Ennen poistamista:** Poisto poistaa valitun paikallisen tiedoston pysyvästi. Säilytä se, jos tuki tarvitsee sitä. Paikallisen tiedoston poistaminen ei vaikuta muualla jo jaettuihin kopioihin.

1. Valitse **Audit log files** -luettelossa **Delete** tiedoston vierestä.
2. Tarkista tiedostonimi vielä kerran ja valitse **Confirm delete**.
3. Lue tuloksena oleva tila. Jos tiedostoon oltiin tallentamassa, White Noise aloittaa uuden tiedoston ja tallennus jatkuu.

Poista myös **Audit logs** käytöstä, jos haluat lopettaa tallennuksen. Tiedostoluettelon voi sen jälkeen päivittää ottamatta tallennusta uudelleen käyttöön.

## Kerää hyödyllinen ongelmailmoitus

Aloita kertomalla sovelluksen versio kohdasta **Settings > Help & about**, käyttämäsi paketti (Windows-asennusohjelma tai siirrettävä zip, AppImage, Flatpak tai tar-paketti), Windows-versio tai Linux-jakelu ja lyhyt kuvaus siitä, mitä teit. Kerro myös virheilmoituksen teksti ja se, käyttääkö tili paikallista avainta vai etäallekirjoittajaa. Yhteysongelmissa kirjaa yhdistettyjen releiden määrä kohdasta **Settings > Connection > Relay status**.

**Settings > Advanced > Developer mode** lisää **Debug**-näkymän ja **KP inspector** -työkalun. Teknisissä näkymissä voi näkyä tili- ja ryhmätietoja. Tarkista kuvakaappaukset ja lokit ennen lähettämistä. Älä koskaan sisällytä niihin nsec-avainta, holvin salasanaa, allekirjoittajan pariliitoksen salaisuutta tai varmuuskopion salasanaa.

Näitä oppaita varten ei ole tarkistettu lokien vientimenettelyä. Kysy tuelta, mitä tiedostoa he tarvitsevat ja miten se pitäisi lähettää, ennen kuin kopioit tiedostoja sovelluksen kansioista. Katso [Ilmoita ongelmasta](/docs/troubleshooting/report-problem) ja [tietosuojakäytäntö](/privacy).
