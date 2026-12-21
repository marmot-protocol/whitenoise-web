# Yksityisyys- ja suojausasetukset

Useimmat näistä toiminnoista ovat asetusten kohdassa **Yksityisyys ja suojaus**.

Ohjeet perustuvat [tarkistettuun macOS-lähdekoodiin](/docs/compatibility#macos).

## Profiilisi on julkinen

Kuka tahansa voi nähdä nimesi, kuvasi ja esittelysi, myös samaa verkkoa muilla sovelluksilla käyttävät ihmiset. Voit käyttää nimenä lempinimeä. Kuvat voivat jäädä verkkoon, vaikka poistaisit ne profiilistasi.

## Diagnostiikka

**Diagnostiikka ja parannukset** sisältää kaksi jakamisvaihtoehtoa, **Jaa käyttötiedot ja telemetria** sekä **Jaa ryhmien diagnostiikkalokit**. Ne koskevat tämän Macin kaikkia tilejä. Kun avaat Keskustelut-näkymän ensimmäisen kerran, **Auta parantamaan White Noisea** kysyy, haluatko ottaa ne käyttöön. Molemmat ovat aluksi pois päältä. Jos suljet näkymän ottamatta kumpaakaan käyttöön, valinnaksi tallentuu, että molemmat ovat pois käytöstä. Katso [macOS:n diagnostiikka ja paikalliset lokit](/docs/settings/macos/diagnostics).

## Etäsisältö

Osa sisällöstä ladataan keskustelujesi ulkopuolisilta palvelimilta. Lataaminen paljastaa niille IP-osoitteesi. Kohdassa **Etäsisältö** on seuraavat asetukset.

- **Lataa etä-GIFit automaattisesti**. Kun asetus on päällä, keskustelun avaaminen voi välittää GIPHYlle IP-osoitteesi ja tiedon pyydetystä GIF-kuvasta. Muuten vastaanotetut GIF-kuvat ladataan vain, kun napsautat niitä.
- **Lataa tarrat automaattisesti**. Kun asetus on päällä, keskustelun avaaminen voi välittää tarrapaketin palvelimelle IP-osoitteesi ja tiedon pyydetystä tarrasta. Muuten asentamattomien pakettien tarrat ladataan vain, kun napsautat niitä.
- **Näytä linkkien esikatselut** näyttää keskustelun linkkien otsikot ja kuvat sekä Nostr-julkaisut, joihin ne viittaavat. Esikatselun lataaminen välittää IP-osoitteesi linkitetyille sivustoille, niiden kuvia tarjoaville palvelimille sekä releille ja hakupalveluille, joista julkaisu haetaan. Haetut esikatselut tallennetaan salattuina välimuistiin tällä Macilla, ja ne poistetaan yhdessä jaetun median välimuistien kanssa, kun kirjaudut ulos, purat linkityksen tai poistat tilin.

Kun etsit lähetettävää GIF-kuvaa GIPHYstä tai profiilikuvaa verkosta, hakusi välitetään kyseiselle palvelulle.

<figure><a href="/docs/macos/privacy-security.svg"><img src="/docs/macos/privacy-security.svg" alt="Macin White Noisen Yksityisyys ja suojaus -asetukset, joissa näkyvät Etäsisältö- sekä Diagnostiikka ja parannukset -kytkimet." loading="lazy" width="760" height="672" /></a><figcaption class="type-small">Yksityisyys ja suojaus hallitsee kohtia Etäsisältö, Diagnostiikka ja parannukset sekä tallennettuja lokeja. Suurenna kuva valitsemalla se.</figcaption></figure>

## Estetyt käyttäjät

Esto piilottaa henkilön viestit ja estää viestien lähettämisen hänelle suorissa keskusteluissa. Aiempi viestihistoria säilyy.

1. Avaa **Estetyt käyttäjät** kohdasta **Yksityisyys ja suojaus**.
2. Valitse **Poista esto** henkilön vierestä.

Henkilön viestit tulevat taas näkyviin ja voit lähettää hänelle viestejä. Ohje henkilön estämiseen on oppaassa [Yhteystiedot](/docs/using/contacts/macos#block-someone).

## Sovelluksen tietojen tyhjentäminen

> **Varoitus.** **Tyhjennä sovelluksen tiedot…** kirjaa kaikki tilit ulos ja poistaa tältä Macilta pysyvästi kaikki White Noisen tiedot, myös keskustelut ja viestit. Seuraavalla avauskerralla White Noise on samassa tilassa kuin juuri asennettuna. Toimintoa ei voi perua. Varmuuskopioi ensin jokaisen profiilin yksityinen avain ja varmista ennen tyhjentämistä, että sinulla on toimiva kopio tai luotettava paikallinen salauksenpurkutapa. Katso [Salatun varmuuskopion tuonti](/docs/settings/identity#encrypted-backup-import).

1. Avaa **Yksityisyys ja suojaus** ja valitse kohdassa **Laitteen tiedot** **Tyhjennä sovelluksen tiedot…**.
2. Valitse kysymyksessä **Tyhjennetäänkö sovelluksen tiedot?** **Tyhjennä sovelluksen tiedot**.

Jos haluat poistaa vain yhden profiilin, katso [Profiilisi](/docs/using/profiles/macos#delete-a-profile).

## Aiheeseen liittyvät oppaat

- [Tilin varmuuskopiointi ja palautus](/docs/using/recovery/macos)
- [Ilmoitukset](/docs/using/notifications/macos)
- [macOS-asetukset](/docs/settings/macos)
