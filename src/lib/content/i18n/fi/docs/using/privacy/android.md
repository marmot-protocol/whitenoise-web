# Yksityisyys- ja suojausasetukset

Nämä asetukset rajoittavat, mitä muut ihmiset ja sovellukset näkevät puhelimellasi. Avaa Asetukset ja sitten **Yksityisyys ja suojaus**.

## Laitteen suojaus

<figure><a href="/docs/android/privacy.svg"><img src="/docs/android/privacy.svg" alt="Yksityisyys- ja suojausasetukset, joissa laitteen suojaus, estetyt käyttäjät ja katoavien viestien oletus." loading="lazy" width="1080" height="1870" /></a><figcaption class="type-small">Kuva versiosta 2026.11.17: Laitteen suojaus kattaa näytön suojauksen, Incognito-näppäimistön ja laitteen tunnistautumisen; versio 2026.12.18 lisää valinnan Tyhjennä, kun linkitys poistetaan ja piilottaa kohdan Estetyt käyttäjät, kun se on tyhjä. Suurenna kuva valitsemalla se.</figcaption></figure>

- **Näytön suojaus** estää kuvakaappaukset ja piilottaa White Noisen Androidin viimeisimpien sovellusten esikatselusta. Kytke se pois päältä, jos haluat sallia kuvakaappaukset. Tämä on laitteen asetus.
- **Incognito-näppäimistö** pyytää näppäimistöä olemaan oppimatta siitä, mitä kirjoitat White Noisessa. Näppäimistö ei välttämättä noudata pyyntöä. Tämä asetus koskee laitetta.
- **Tyhjennä, kun linkitys poistetaan** on oletusarvoisesti pois käytöstä. Kun asetus on käytössä ja toinen laitteesi poistaa tämän laitteen linkityksen, White Noise poistaa kyseisen tilin keskustelut, median ja avaimet heti saatuaan tiedon linkityksen poistosta. Jos puhelin on sammutettu tai offline-tilassa, tiedot säilyvät siihen asti, kun se muodostaa seuraavan kerran yhteyden. Ennen asetuksen käyttöönottoa linkityksestä poistetut tilit säilyvät ennallaan. Jos poistaminen jää kesken, tili jää näkyviin poistamista varten. Tämä asetus koskee laitetta.
- **Vaadi laitteen tunnistautuminen** pyytää tunnistautumaan laitteen näytön lukituksen avaustavalla, kun palaat White Noiseen **Automaattinen lukitus** -ajan kuluttua.
- **Automaattinen lukitus** määrittää, kuinka kauan White Noise voi olla taustalla, ennen kuin se kysyy uudelleen: **Heti**, **1 minuutin kuluttua**, **5 minuutin kuluttua** tai **15 minuutin kuluttua**; vaihtoehto tulee näkyviin, kun laitteen tunnistautuminen on päällä.

### Kytke laitteen tunnistautuminen päälle

1. Etsi kohdasta **Laitteen suojaus** asetus **Vaadi laitteen tunnistautuminen**.
2. Jos siinä lukee **Aseta ensin laitteen näytön lukitus.**, napauta **Avaa Androidin suojausasetukset**, aseta näytön lukitus ja palaa White Noiseen.
3. Kytke asetus päälle ja valitse sitten sinulle sopiva **Automaattinen lukitus** -aika.

Odotettu tulos: kun olet ollut poissa pidempään kuin automaattisen lukituksen aika, White Noise pyytää tunnistautumaan palatessasi. Nopea vaihto sovelluksesta toiseen tämän ajan sisällä voi avata sovelluksen ilman kehotetta.

Laitetunnistautumisen poistaminen käytöstä tai pidemmän **Automaattinen lukitus** -ajan valitseminen vaatii ensin näytön lukituksen avaamisen. Puhelimen uudelleenkäynnistyksen jälkeen White Noise pyytää avaamaan näytön lukituksen **Automaattinen lukitus** -ajasta riippumatta. Kun laitetunnistautuminen on käytössä, White Noise piilotetaan myös viimeksi käytettyjen sovellusten esikatselusta, vaikka **Näytön suojaus** olisi pois käytöstä. Jos poistat puhelimen näytön lukituksen käytöstä, White Noise avautuu ilman vahvistusta siihen asti, kunnes määrität lukituksen uudelleen.

## Estetyt käyttäjät

Estäminen estää henkilöä lähettämästä sinulle suoria viestejä. Yhteiset ryhmät toimivat edelleen, ja ryhmän historia pysyy tällä laitteella.

Voit estää henkilön hänen profiilissaan. Rivi **Estetyt käyttäjät** tulee näkyviin, kun olet estänyt jonkun, ja kertoo estettyjen henkilöiden määrän.

1. Napauta kohdassa **Estetyt käyttäjät** vaihtoehtoa **Estetyt käyttäjät**.
2. Napauta henkilön vierestä **Poista esto**.

Joskus White Noise tallentaa pyyntösi, ennen kuin se voi vahvistaa sen; saman toiminnon toistaminen saattaa sen valmiiksi. Kun estolista ei ole käytettävissä, yritä myöhemmin uudelleen. Epäonnistuneen muutoksen voi yrittää uudelleen.

## Luotetut henkilöt

Jos haluat sallia median automaattiset lataukset vain valitsemiltasi henkilöiltä, avaa **Asetukset > Data ja tallennustila**, valitse kohdassa **Automaattiset lataukset lähettäjiltä** vaihtoehto **Vain luotetut henkilöt** ja lisää henkilöt kohdassa **Hallitse luotettuja henkilöitä**. Luettelo on tämän profiilin yksityinen tieto, joka pysyy tällä laitteella ja jota ei julkaista. Tyhjä luettelo estää automaattiset lataukset kaikilta lähettäjiltä. Henkilön lisääminen luotetuksi ei vahvista hänen henkilöllisyyttään. Katso [Lataukset ja media](/docs/settings/android#downloads-and-media).

## Katoavien viestien oletus

Kohdassa **Viestien yksityisyys** **Katoavien viestien oletus** määrittää, kuinka kauan viestit säilyvät keskusteluissa ja ryhmissä, jotka tämä profiili aloittaa. Se koskee vain uusia keskusteluja, ja voit muuttaa jokaista keskustelua myöhemmin.

> **Varoitus:** Katoavat viestit rajoittavat, kuinka kauan viestit pysyvät White Noisessa. Vastaanottajat voivat silti säilyttää kopioita, esimerkiksi kuvakaappauksilla tai toisella kameralla, eikä vanheneminen koske mitään jo tallennettua.

## Diagnostiikka

Jakaminen on pois päältä, kunnes valitset sen. Avaa **Yksityisyys ja suojaus** ja napauta **Diagnostiikka**-otsikon alla kohtaa **Diagnostiikka ja parannukset**. Rivin yhteenvedossa lukee Päällä, Käyttö, Lokit tai Pois. Molemmat kytkimet koskevat kaikkia tämän laitteen profiileja.

- **Jaa käyttötiedot ja telemetria** jakaa toimintojen käytön ja sovelluksen suorituskyvyn väliaikaisen istuntotunnuksen ja nollattavissa olevan asennustunnuksen kanssa. Se ei koskaan sisällä tili- tai ryhmätunnuksia.
- **Jaa ryhmien diagnostiikkalokit** lähettää ryhmiä koskevat tekniset lokit White Noisen audit-keräimeen, jota ylläpitää Internet Privacy Foundation. Sen kytkeminen päälle voi lähettää myös tälle laitteelle jo tallennettuja lokeja. Lokit voivat sisältää ryhmä- ja viestitunnuksia, releosoitteita, aikaleimoja, pseudonyymejä tiliviittauksia, asennustunnuksen, laitemallin ja sovellusversion. Ne eivät koskaan sisällä viestien sisältöä tai yksityisiä avaimia.

Palvelimet poistavat ryhmälokit 30 päivän, telemetrian 90 päivän ja analytiikan 180 päivän kuluttua.

Kytkimen poistaminen päältä lopettaa uuden tallennuksen ja lähetykset, vaikka jo käynnissä oleva voi valmistua. Se ei poista tällä laitteella tai palvelimilla jo olevia lokeja. Poistaaksesi tämän laitteen kopiot napauta **Tyhjennä diagnostiikkalokit** kohdassa **Tallennetut diagnostiikkalokit** ja vahvista valinnalla **Tyhjennä lokit**. Tämä poistaa pysyvästi kaikkien profiilien diagnostiikkalokit laitteelta ja jättää jakamisvalintasi ennalleen.

Uudella asennuksella White Noise säilyttää diagnostiikkalokeja laitteella lähettämättä niitä, kunnes vastaat keskusteluluettelossa kysymykseen **Auta meitä korjaamaan virheet nopeammin**. Lokeja säilytetään enintään vuorokausi. Katso [Milloin White Noise kysyy ensimmäisen kerran](/docs/settings/android/diagnostics#when-white-noise-first-asks).

## Aiheeseen liittyvää

- [Tilin varmuuskopiointi ja palautus](/docs/using/recovery/android)
