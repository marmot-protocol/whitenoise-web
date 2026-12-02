# Yksityisyys- ja suojausasetukset

Nämä asetukset rajoittavat, mitä muut ihmiset ja sovellukset näkevät puhelimellasi. Avaa Asetukset ja sitten **Yksityisyys ja suojaus**.

## Laitteen suojaus

<figure><a href="/docs/android/privacy.svg"><img src="/docs/android/privacy.svg" alt="Yksityisyys- ja suojausasetukset, joissa laitteen suojaus, estetyt käyttäjät ja katoavien viestien oletus." loading="lazy" width="1080" height="1870" /></a><figcaption class="type-small">Laitteen suojaus kattaa näytön suojauksen, Incognito-näppäimistön ja laitteen tunnistautumisen, joka vaatii ensin näytön lukituksen. Suurenna kuva valitsemalla se.</figcaption></figure>

- **Näytön suojaus** estää kuvakaappaukset ja piilottaa White Noisen Androidin viimeisimpien sovellusten esikatselusta. Kytke se pois päältä, jos haluat sallia kuvakaappaukset. Tämä on laitteen asetus.
- **Incognito-näppäimistö** pyytää näppäimistöäsi olemaan oppimatta siitä, mitä kirjoitat White Noisessa. Näppäimistöt voivat ohittaa pyynnön, joten asetus ei takaa, ettei näppäimistö opi kirjoittamastasi tekstistä.
- **Vaadi laitteen tunnistautuminen** pyytää tunnistautumaan laitteen näytön lukituksen avaustavalla, kun palaat White Noiseen **Automaattinen lukitus** -ajan kuluttua.
- **Automaattinen lukitus** määrittää, kuinka kauan White Noise voi olla taustalla, ennen kuin se kysyy uudelleen: **Heti**, **1 minuutin kuluttua**, **5 minuutin kuluttua** tai **15 minuutin kuluttua**; vaihtoehto tulee näkyviin, kun laitteen tunnistautuminen on päällä.

### Kytke laitteen tunnistautuminen päälle

1. Etsi kohdasta **Laitteen suojaus** asetus **Vaadi laitteen tunnistautuminen**.
2. Jos siinä lukee **Aseta ensin laitteen näytön lukitus.**, napauta **Avaa Androidin suojausasetukset**, aseta näytön lukitus ja palaa White Noiseen.
3. Kytke asetus päälle ja valitse sitten sinulle sopiva **Automaattinen lukitus** -aika.

Odotettu tulos: kun olet ollut poissa pidempään kuin automaattisen lukituksen aika, White Noise pyytää tunnistautumaan palatessasi. Nopea vaihto sovelluksesta toiseen tämän ajan sisällä voi avata sovelluksen ilman kehotetta.

## Estetyt käyttäjät

Estäminen estää henkilöä lähettämästä sinulle suoria viestejä. Yhteiset ryhmät toimivat edelleen, ja ryhmän historia pysyy tällä laitteella.

1. Napauta kohdassa **Estetyt käyttäjät** vaihtoehtoa **Estetyt käyttäjät**.
2. Napauta henkilöä ja sitten **Poista esto**.

Joskus White Noise tallentaa pyyntösi, ennen kuin se voi vahvistaa sen; saman toiminnon toistaminen saattaa sen valmiiksi. Kun estolista ei ole käytettävissä, yritä myöhemmin uudelleen. Epäonnistuneen muutoksen voi yrittää uudelleen.

## Katoavien viestien oletus

Kohdassa **Viestien yksityisyys** **Katoavien viestien oletus** määrittää, kuinka kauan viestit säilyvät keskusteluissa ja ryhmissä, jotka tämä profiili aloittaa. Se koskee vain uusia keskusteluja, ja voit muuttaa jokaista keskustelua myöhemmin.

> **Varoitus:** Katoavat viestit rajoittavat, kuinka kauan viestit pysyvät White Noisessa. Vastaanottajat voivat silti säilyttää kopioita, esimerkiksi kuvakaappauksilla tai toisella kameralla, eikä vanheneminen koske mitään jo tallennettua.

## Diagnostiikka

Jakaminen on pois päältä, kunnes valitset sen. Avaa **Yksityisyys ja suojaus** ja napauta **Diagnostiikka**-otsikon alla kohtaa **Diagnostiikka ja parannukset**. Rivin yhteenvedossa lukee Päällä, Käyttö, Lokit tai Pois. Molemmat kytkimet koskevat kaikkia tämän laitteen profiileja.

- **Jaa käyttötiedot ja telemetria** jakaa toimintojen käytön ja sovelluksen suorituskyvyn väliaikaisen istuntotunnuksen ja nollattavissa olevan asennustunnuksen kanssa. Se ei koskaan sisällä tili- tai ryhmätunnuksia.
- **Jaa ryhmien diagnostiikkalokit** lähettää ryhmiä koskevat tekniset lokit White Noisen audit-keräimeen, jota ylläpitää Internet Privacy Foundation. Sen kytkeminen päälle voi lähettää myös tälle laitteelle jo tallennettuja lokeja. Lokit voivat sisältää ryhmä- ja viestitunnuksia, releosoitteita, aikaleimoja, pseudonyymejä tiliviittauksia, asennustunnuksen, laitemallin ja sovellusversion. Ne eivät koskaan sisällä viestien sisältöä tai yksityisiä avaimia.

Palvelimet poistavat ryhmälokit 30 päivän, telemetrian 90 päivän ja analytiikan 180 päivän kuluttua.

Kytkimen poistaminen päältä lopettaa uuden tallennuksen ja lähetykset, vaikka jo käynnissä oleva voi valmistua. Se ei poista tällä laitteella tai palvelimilla jo olevia lokeja. Poistaaksesi tämän laitteen kopiot napauta **Tyhjennä diagnostiikkalokit** kohdassa **Tallennetut diagnostiikkalokit** ja vahvista valinnalla **Tyhjennä lokit**. Tämä poistaa pysyvästi kaikkien profiilien diagnostiikkalokit laitteelta ja jättää jakamisvalintasi ennalleen.

Käyttöönoton aikana tekemäsi valinta tallennetaan ilman vahvistusikkunaa. Katso [Asenna White Noise Androidille](/docs/get-started/install/android).

## Aiheeseen liittyvää

- [Tilin varmuuskopiointi ja palautus](/docs/using/recovery/android)
