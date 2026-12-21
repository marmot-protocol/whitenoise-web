# macOS:n diagnostiikka ja paikalliset lokit

White Noisessa on macOS:ssä kaksi valinnaista jakamisasetusta. Molemmat koskevat tämän Macin kaikkia tilejä. Tietoja lähetetään vasta, kun otat jakamisen käyttöön. Voit myös määrittää, kauanko lokit säilyvät Macilla, tyhjentää lokit ja viedä tarkastuslokeja. Katso [tietosuojakäytäntö](/privacy).

Ohjeet perustuvat [tarkistettuun macOS-lähdekoodiin](/docs/compatibility#macos).

Kun avaat Keskustelut-näkymän ensimmäisen kerran, **Auta parantamaan White Noisea** tarjoaa samat kaksi asetusta. Kumpikin on aluksi pois päältä. Jos suljet näkymän ottamatta kumpaakaan käyttöön, valinnaksi tallentuu, että molemmat ovat pois käytöstä. Voit muuttaa asetuksia myöhemmin.

<figure><a href="/docs/macos/diagnostics-consent.svg"><img src="/docs/macos/diagnostics-consent.svg" alt="Macin White Noisen Auta parantamaan White Noisea -näkymä, jossa molemmat valinnaiset jakamiskytkimet ovat pois päältä." loading="lazy" width="1040" height="700" /></a><figcaption class="type-small">Ensimmäisen käyttökerran Auta parantamaan White Noisea -näkymä, jossa molemmat jakamisvalinnat ovat oletuksena pois päältä. Suurenna kuva valitsemalla se.</figcaption></figure>

## Jakamisasetusten avaaminen

Avaa asetukset ja **Yksityisyys ja suojaus**. Jakamisasetukset ovat kohdassa **Diagnostiikka ja parannukset**.

## Mitä asetukset jakavat

| Asetus | Lähetettävät tiedot |
|---|---|
| Jaa käyttötiedot ja telemetria | Ominaisuuksien käyttökerrat ja sovelluksen suorituskykymittarit. Käyttötiedoissa käytetään tilapäisiä istuntotunnisteita. Telemetriassa käytetään nollattavaa asennustunnistetta. Kumpikaan ei sisällä tilien tai ryhmien tunnisteita. |
| Jaa ryhmien diagnostiikkalokit | Tekniset lokit, jotka sisältävät ryhmien ja viestien tunnisteita, aikaleimoja ja jäsenyysmuutoksia. Jäseniin viitataan vain tiivisteillä. Lokit eivät koskaan sisällä viestien sisältöä, profiilien nimiä, ryhmien nimiä tai yksityisiä avaimia. |

> **Ennen lokien jakamisen käyttöönottoa.** Myös tälle Macille jo tallennetut lokit voidaan lähettää.

Kun käyttötietojen jakaminen on päällä, **Käyttö** ja **Telemetria** näyttävät, voiko tietoja lähettää. Tilana voi olla esimerkiksi **Valmis jaettavaksi** tai **Ei määritetty**.

White Noisen palvelimet poistavat ryhmien diagnostiikkalokit 30 päivän, telemetrian 90 päivän ja tuoteanalytiikan 180 päivän kuluttua. Jakamisen poistaminen käytöstä pysäyttää uuden tallennuksen ja uudet automaattiset lähetykset. Jo käynnissä oleva lähetys voi valmistua. Asetuksen muuttaminen ei poista Macille tai palvelimille jo tallennettuja tietoja.

## Tallennetut lokit

**Tallennetut diagnostiikkalokit** näyttää, paljonko tietoja on tallessa kohdassa **Tällä Macilla**, tai ilmoituksen **Tälle Macille ei ole tallennettu lokeja**.

- **Lähetä nyt** lähettää tallennetut lokit odottamatta seuraavaa automaattista lähetystä.
- **Tyhjennä lokit…** avaa kysymyksen **Tyhjennetäänkö diagnostiikkalokit?**. Valitse **Tyhjennä lokit**, jos haluat poistaa tältä Macilta pysyvästi kaiken tallennetun diagnostiikkatoiminnan. Jakamisasetuksesi säilyy, ja jo lähetetyt kopiot jäävät palvelimille.

Kohdassa **Lokien säilytys** valinta **Säilytä lokeja** määrittää, kuinka monta päivää lokit säilyvät tällä Macilla. **Tallennusraja tiliä kohden** rajoittaa niiden käyttämää tilaa. Vanhat lokit poistetaan automaattisesti. Kun tallennusraja ylittyy, vanhimmat jo lähetetyt lokit ja lokit, joilla ei ole lähetyskohdetta, poistetaan ensin. Lähetystä odottavat lokit säilyvät ikärajan täyttymiseen asti.

## Tarkastuslokien vienti

1. Avaa asetukset ja **Kehittäjätyökalut**, ja ota **Kehittäjätila** käyttöön.
2. Valitse kohdassa **Audit-lokitiedostot** **Vie…** tiedoston vierestä ja valitse, minne haluat tallentaa sen.

Lokit voivat sisältää ryhmä- ja viestitunnisteita. Tarkista viety tiedosto ennen lähettämistä ja jaa se vain luotettavan henkilön kanssa.

## Muut työkalut

Kun **Kehittäjätila** on käytössä, **Kehittäjätyökalut** näyttää myös White Noisen tietojen sijainnin tällä Macilla toiminnolla **Näytä Finderissa** sekä sivut **Avainpaketit** ja **Karanteenissa olevat ryhmät**. **Avainpaketit** näyttää aktiiviset avainpaketit kohdissa **Nykyinen tällä Macilla** ja **Muut KeyPackaget releillä** (merkinnällä **Kvanttiturvallinen** tai **Klassinen**) sekä kohdan **Relen tapahtumahistoria**, ja toiminnolla **Päivitä** voit tehdä kyselyn releillesi. Ryhmä asetetaan karanteeniin, kun White Noise ei voi ladata turvallisesti sen tälle Macille tallennettua salaustilaa. **Yritä palautusta uudelleen** yrittää palautusta uudelleen poistamatta viestihistoriaa tai liittymättä ryhmään uudelleen.

## Ongelmasta ilmoittaminen

Avaa asetuksissa **Tuki** ja valitse **Aloita keskustelu** tai **Avaa keskustelu**, jos haluat kysyä jotakin tai ilmoittaa ongelmasta. Kuvaile tapahtunutta ennen lokien lähettämistä. Katso [Ilmoita ongelmasta](/docs/troubleshooting/report-problem).
