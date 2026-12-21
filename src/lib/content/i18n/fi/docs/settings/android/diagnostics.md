# Androidin diagnostiikka ja paikalliset lokit

White Noisessa Androidille on kaksi valinnaista jakamiskytkintä, ja molemmat koskevat kaikkia laitteen profiileja. Lähetykset alkavat vasta, kun otat jakamisen käyttöön. Voit milloin tahansa tarkastella, viedä tai tyhjentää laitteelle tallennettuja diagnostiikkalokeja. Katso [tietosuojakäytäntö](/privacy).

## Avaa asetukset

1. Avaa **Asetukset > Yksityisyys ja suojaus**.
2. Napauta **Diagnostiikka ja parannukset**. Rivin arvona näkyy Päällä, Käyttö, Lokit tai Pois. Näkymän alussa ovat **Jaa käyttötiedot ja telemetria** ja **Jaa ryhmien diagnostiikkalokit**, ja niiden jälkeen **Audit-lokien toimitus** ja **Tallennetut diagnostiikkalokit**.

Jos näet ilmoituksen **Asetuksia ei voitu ladata tai tallentaa.**, napauta **Yritä uudelleen**. Jos näet ilmoituksen **Käyttötietojen jakaminen sisältää nyt ominaisuuksien käytön. Tarkista ja valitse uudelleen.**, lue kuvaus ja tee valinta uudelleen.

## Milloin White Noise kysyy ensimmäisen kerran

Uudella asennuksella White Noise tallentaa diagnostiikkalokeja vain tälle laitteelle ja pitää lähetyksen pois käytöstä. Kun sinulla on keskustelu tai olet käyttänyt sovellusta noin viisi minuuttia, keskusteluluettelossa näkyy **Auta meitä korjaamaan virheet nopeammin**.

- **Tarkista ja jaa** avaa näkymän **Auta parantamaan White Noisea**, jossa on valinnat **Jaa käyttötiedot** ja **Jaa diagnostiikkalokit**. Kummankin alla on **Tiedot**, josta näet, mitä jaetaan. **Jaa diagnostiikkalokit** voi myös lähettää laitteella jo olevat soveltuvat lokit. Kumpikin kytkin vaikuttaa heti ilman erillistä vahvistusikkunaa.
- **Ei kiitos** jättää molemmat pois käytöstä ja poistaa käyttöönoton jälkeen tallennetut lokit.

Jos suljet näkymän jakamatta tietoja tai jätät vastaamatta 24 tunniksi, lokien tallennus päättyy ja nämä lokit poistetaan. Käyttötietoja kerätään vasta, kun otat niiden jakamisen käyttöön.

## Jaa käyttötiedot ja telemetria

**Jaa käyttötiedot ja telemetria** jakaa ominaisuuksien käytön ja suorituskyvyn kaikilta tämän laitteen profiileilta. Tiedoissa on väliaikainen istuntotunnus ja asennustunnus, jonka voit nollata, mutta tili- ja ryhmätunnukset jätetään pois.

## Jaa ryhmien diagnostiikkalokit

Kun otat tämän käyttöön, White Noise tallentaa ryhmien diagnostiikkalokeja kaikilta tämän laitteen profiileilta ja lähettää ne White Noisen audit-keruupalvelimelle, jota ylläpitää Internet Privacy Foundation.

> **Ennen kuin otat tämän käyttöön:** Myös tälle laitteelle jo tallennetut lokit voidaan lähettää. Lokit voivat sisältää ryhmä- ja viestitunnuksia, releosoitteita, aikaleimoja, pseudonyymejä tiliviittauksia, asennustunnuksen, laitteesi mallin ja sovelluksen version, ja jäseniin viitataan tiivisteviittauksilla. Viestien sisältö, profiilien nimet, ryhmien nimet ja yksityiset avaimet jätetään pois.

1. Ota käyttöön **Jaa ryhmien diagnostiikkalokit**.
2. Lue vahvistus ja napauta sitten **Ota automaattinen jakaminen käyttöön** tai napauta **Peruuta**, jos haluat jättää jakamisen pois päältä.

Jos jakamisen tiedot muuttuvat, sovellus näyttää tekstin **Jakamisen ehdot ovat muuttuneet. Tarkista ne ennen kuin otat lokit uudelleen käyttöön.**

## Säilytys ja jakamisen poistaminen käytöstä

White Noisen palvelimet poistavat ryhmien diagnostiikkalokit 30 päivän, telemetrian 90 päivän ja tuoteanalytiikan 180 päivän kuluttua. Kun poistat jakamisen käytöstä, uusi tallennus ja uudet lähetykset loppuvat, vaikka jo käynnissä oleva lähetys voi valmistua. Tämän laitteen lokit säilyvät, kunnes tyhjennät ne, ja jo lähetettyihin kopioihin sovelletaan yllä mainittuja säilytysaikoja.

## Tilaviestit

| Tila | Merkitys |
|---|---|
| Valmis jaettavaksi | Jakaminen on määritetty. |
| Lupa tarvitaan | Lupa vaaditaan ensin. |
| Ei määritetty, Ei saatavilla tässä versiossa | Jakaminen on poistettu käytöstä tässä koontiversiossa. |
| Määritys hylättiin | Määritys evättiin. |
| Ei ladattu | Tilaa ei ole vielä ladattu. |
| Asetuksia ei voitu ladata tai tallentaa. | Napauta **Yritä uudelleen**. |

## Audit-lokien toimitus

<figure><a href="/docs/android/audit-delivery.svg"><img src="/docs/android/audit-delivery.svg" alt="Audit-lokien toimitus keskeytetty HTTP 403 -vastauksen jälkeen, viimeisin onnistunut tarkistus Ei koskaan, 8,2 kt odottaa lähetystä, vaihtoehdot Jatka toimitusta ja Päivitä." loading="lazy" width="360" height="325" /></a><figcaption class="type-small">Audit-lokien toimitus näyttää, ovatko lähetykset keskeytettyinä, milloin viimeisin tarkistus onnistui ja kuinka paljon odottaa lähetystä. Jatka toimitusta käynnistää keskeytetyt lähetykset uudelleen. Suurenna kuva valitsemalla se.</figcaption></figure>

**Audit-lokien toimitus** näyttää, tavoittavatko ryhmien lokit keruupalvelimen: Pois, Ei määritetty, Aktiivinen, Yritetään automaattisesti uudelleen, Keskeytetty, Tila ei saatavilla tai Ladataan. Se lisää HTTP-koodin, kun sellainen on.

- **Viimeisin onnistunut tarkistus** näyttää päivämäärän ja kellonajan tai tekstin **Ei koskaan**. Se on piilotettu, kun toimitus on tilassa Pois tai Ei määritetty.
- **Odottaa lähetystä** näyttää, kuinka paljon tallennettua dataa odottaa, jos sitä on.
- **Jatka toimitusta** näkyy vain, kun toimitus on tilassa Keskeytetty. Jos se epäonnistuu, sovellus näyttää tekstin **Toimitusta ei voitu jatkaa**.
- **Päivitä** tarkistaa tilan uudelleen, ellei toimitus ole tilassa Pois.

**Säilytä audit-lokeja** määrittää, kuinka kauan tämä laite säilyttää audit-lokit: 1, 3, 7, 14 tai 30 päivää tai jo tallennetun arvon. Se toimii riippumatta siitä, onko jakaminen päällä. Lyhyempi aika poistaa pysyvästi tämän laitteen vanhemmat lokit, myös lähetystä yhä odottavat, joten sovellus pyytää vahvistamaan kohdalla **Poista vanhemmat lokit** otsikon **Poistetaanko vanhemmat audit-lokit?** alla.

## Vie tallennetut lokit

Jos haluat viedä vain joitakin tiedostoja, napauta **Valitse audit-tiedostot**, valitse tiedostot ja napauta **Vie**. Jos vietävää ei ole, sovellus kertoo: **Ei vietäviä diagnostiikkalokeja**.

Jos haluat viedä kaiken:

1. Napauta kohdassa **Tallennetut diagnostiikkalokit** kohtaa **Vie diagnostiikkalokit**.
2. Lue varoitus siitä, että lokit sisältävät teknisiä tunnisteita ja toimintatietoja, ja napauta sitten **Jatka**.
3. Valitse **Tallenna laitteelle** tai **Jaa**.

Lokit pakataan yhteen .zip-tiedostoon. Jaa se vain henkilölle, johon luotat. Jos valmistelu tai tallennus epäonnistuu, sovellus näyttää virheen ja voit yrittää uudelleen.

## Tyhjennä tallennetut lokit

1. Napauta **Tyhjennä diagnostiikkalokit**.
2. Vahvista valinnalla **Tyhjennä lokit**.

Valintaikkuna **Tyhjennetäänkö diagnostiikkalokit?** varoittaa, että tämä poistaa pysyvästi kaikkien profiilien diagnostiikkalokit tältä laitteelta. Jakamisasetuksesi pysyvät ennallaan, ja jo lähetetyt kopiot säilyvät palvelimilla.

## Kehittäjän diagnostiikka

Ota **Kehittäjätila** käyttöön kohdassa **Asetukset > Ohjeet ja tuki > Kehittäjätyökalut** ja avaa sitten **Diagnostiikka**. Sen **Toiminnot**-valikossa ovat **Kunto ja suorituskyky** (Releiden kunto, Ajonaikainen ja Suorituskykylokit), **Lähetä itselle** ja **Tyhjennä**, ja näkymä luettelee Tapahtumat. **Lähetä itselle** suorittaa toimitustestin. Se luo väliaikaisen ryhmän, lähettää sinne testiviestin ja arkistoi sen.

**Suorituskykylokit** keräävät yksityisyyttä suojaavia ajoitustapahtumia tälle laitteelle rajoitetun ajan, ja keruu päättyy 30 minuutin kuluttua tai kun White Noise käynnistyy uudelleen. **Kopioi suorituskykylokit** kopioi nykyisen tai viimeisimmän istunnon tapahtumat, ja kyseinen istunto sisältyy myös seuraavaan tallennettujen lokien vientiin.

## Ilmoita ongelmasta

**Asetukset > Ohjeet ja tuki > Ohje > Ilmoita virheestä** avaa tarkistusnäkymän, joka kertoo, ettei mukaan ole liitetty mitään. Sitten avautuu tyhjä julkinen GitHub-lomake. Kaikki lomakkeelle lisäämäsi on julkista. Jos liität lokeja, vie ne ensin ja poista tiedot, jotka haluat pitää yksityisinä. Voit myös napauttaa **Keskustele White Noisen tiimin kanssa** kohdassa **Ohjeet ja tuki** ja sitten **Aloita keskustelu** näkymässä **White Noisen tuki**. Rivi näkyy vain, kun profiili on aktiivinen. Profiili tarvitsee ensin julkaistun saapuvien viestien releen. Katso [Ilmoita ongelmasta](/docs/troubleshooting/report-problem).
