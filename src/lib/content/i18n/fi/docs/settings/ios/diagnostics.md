# iOS:n diagnostiikka ja paikalliset lokit

White Noisessa iOS:lle on kaksi valinnaista jakamisasetusta, ja molemmat koskevat kaikkia laitteen profiileja. Lähetykset alkavat vasta, kun otat jakamisen käyttöön. Voit myös valita, kuinka kauan lokit pysyvät iPhonessasi, tyhjentää ne ja viedä audit-lokit. Katso [tietosuojakäytäntö](/privacy).

Kun valintaa ei ole vielä tallennettu, keskustelulistalla näkyy kertaluonteinen **Auta parantamaan White Noisea** -ikkuna, jossa on samat kaksi asetusta. Molemmat ovat aluksi pois päältä, eikä **Valmis**-napautus ilman muutoksia ota niitä käyttöön. Voit muuttaa niitä myöhemmin.

## Avaa asetukset

Avaa **Asetukset > Yksityisyys ja suojaus** ja napauta kohdassa **Diagnostiikka** **Diagnostiikka ja parannukset**. Rivillä näkyy yhteenveto nykyisestä valinnastasi.

<figure><a href="/docs/ios/diagnostics.svg"><img src="/docs/ios/diagnostics.svg" alt="Diagnostiikka ja parannukset, molemmat jakamisvaihtoehdot pois päältä, Säilytä lokeja -asetuksena 30 päivää eikä tallennettuja diagnostiikkalokeja." loading="lazy" width="1206" height="1600" /></a><figcaption class="type-small">Molemmat jakamisvalinnat ovat pois päältä. Säilytä lokeja on 30 päivää; tässä esimerkissä diagnostiikkalokeja ei ole tallennettu. Suurenna kuva valitsemalla se.</figcaption></figure>

## Mitä kukin asetus jakaa

| Asetus | Mitä lähetetään |
|---|---|
| Jaa käyttötiedot ja telemetria | Ominaisuuksien käyttömäärät ja sovelluksen suorituskykymittarit. Käyttötiedoissa käytetään väliaikaisia istuntotunnisteita, ja telemetriassa asennustunnistetta, jonka voit nollata. Tili- ja ryhmätunnisteet jätetään pois. |
| Jaa ryhmien diagnostiikkalokit | Tekniset lokit, jotka voivat sisältää ryhmä- ja viestitunnisteita, aikaleimoja ja jäsenyysmuutoksia, ja jäseniin viitataan tiivisteviittauksilla. Viestien sisältö, profiilien nimet, ryhmien nimet ja yksityiset avaimet jätetään pois. |

> **Ennen kuin otat lokien jakamisen käyttöön:** Myös tälle laitteelle jo tallennetut lokit voidaan lähettää.

White Noisen palvelimet poistavat ryhmien diagnostiikkalokit 30 päivän, telemetrian 90 päivän ja tuoteanalytiikan 180 päivän kuluttua. Jakamisen poistaminen käytöstä pysäyttää uuden tallennuksen ja uudet automaattiset lähetykset, vaikka jo lähetettävänä oleva erä voi valmistua. Tämän laitteen tallennetut lokit noudattavat asetusta **Säilytä lokeja**, tai voit tyhjentää ne aiemmin. Lähetettyihin tietoihin sovelletaan yllä mainittuja palvelimen säilytysaikoja.

## Tyhjennä tallennetut lokit

Kohdassa **Tallennetut diagnostiikkalokit** **Säilytä lokeja** määrittää, kuinka kauan lokit pysyvät tällä iPhonella: 1, 3, 7, 14 tai 30 päivää. Sitä vanhemmat lokit poistetaan tältä laitteelta, myös ne, joita ei ole vielä lähetetty. Pidempi aika tulee voimaan heti. Lyhyemmän ajan kohdalla White Noise kysyy **Poistetaanko vanhemmat lokit?**; vahvista napauttamalla **Poista vanhemmat lokit**.

Jos haluat poistaa kaiken:

1. Napauta kohdassa **Tallennetut diagnostiikkalokit** **Tyhjennä diagnostiikkalokit**. Painike näkyy vain, kun lokeja on tallennettu.
2. Vahvista valinnalla **Tyhjennä lokit**.

Tämä poistaa pysyvästi kaikkien profiilien tallennetun diagnostiikkatoiminnan tältä iPhonelta. Jo lähetetyt kopiot säilyvät palvelimilla, ja tallennus ja automaattiset lähetykset jatkuvat, kun jakaminen on päällä.

## Vie audit-lokit

Voit viedä audit-lokit Kehittäjätyökaluista.

1. Avaa **Asetukset > Kehittäjätyökalut** ja ota käyttöön **Kehittäjätyökalut**.
2. Napauta kohdassa **Diagnostiikkalokit** **Vie uusimmat audit-lokit** ja valitse sitten **Viimeiset 24 tuntia**, **Viimeiset 48 tuntia** tai **Viimeiset 72 tuntia**. White Noise niputtaa kyseisenä aikana muuttuneet lokit yhteen .zip-tiedostoon, jonka tallennat Tiedostoihin.
3. Jos haluat viedä yhden lokin, napauta sen riviä ja valitse **Jaa** tai **Tallenna Tiedostoihin**.

Viennit säilyttävät täydellisen alkuperäisen JSONL-tiedoston, tapahtumien tiedot mukaan lukien, ja lokit voivat sisältää ryhmä- ja viestitunnisteita. Tarkista vienti ennen sen lähettämistä ja jaa se vain henkilölle, johon luotat. Kun lokiluettelo on tyhjä, näkymässä lukee ”Lokeja ei ole.”

## Muut työkalut

Kun **Kehittäjätyökalut** on päällä, **Keskustelujen vianetsintätila** lisää teknisiä keskustelutietoja, ja **Avainpaketit** ja **Käynnistyksen diagnostiikka** näyttävät teknisiä testaustietoja. **Simulate Lockdown Mode** (simuloi lukitustilaa) ottaa tällä laitteella testausta varten käyttöön [lukitustilan](/docs/using/privacy/ios#lockdown-mode) median, profiilikuvien, linkkien esikatselujen ja GIF-kuvien oletusasetukset. **Audit-toimitus** näyttää tämän profiilin lokilähetysten tilan. Jos toimitus keskeytyy, **Jatka toimitusta** yrittää uudelleen. **Käyttö ja diagnostiikka** -kohdassa on **Päivitä**-toiminto, joka lataa jakamisvalintasi uudelleen.

## Ilmoita ongelmasta

Käytä Asetusten kohtaa **Keskustele tuen kanssa** kysyäksesi jotain tai ilmoittaaksesi ongelmasta. Kuvaile, mitä tapahtui, ennen kuin lähetät lokeja. Katso [Ilmoita ongelmasta](/docs/troubleshooting/report-problem).
