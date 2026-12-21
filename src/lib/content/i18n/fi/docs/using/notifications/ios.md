# Ilmoitukset

Salli ilmoitukset, valitse, miten White Noise tarkistaa viestit, ja päätä, mitä ilmoituksissa näkyy. Avaa **Asetukset** ja sitten **Ilmoitukset**.

## Salli ilmoitukset

Jos iOS ei ole vielä kysynyt, näkymässä lukee **Salli ilmoitukset käyttääksesi näitä asetuksia** ja siinä on **Salli ilmoitukset** -painike.

1. Napauta **Salli ilmoitukset**.
2. Hyväksy iOS:n lupakysely.

Odotettu tulos: ilmoitusvalinnat tulevat käytettäviksi.

Jos näkymässä lukee **Ilmoitukset ovat pois päältä**, napauta **Avaa Asetukset**, kytke ilmoitukset päälle White Noiselle iOS:n asetuksissa ja palaa takaisin.

<figure><a href="/docs/ios/notifications.svg"><img src="/docs/ios/notifications.svg" alt="Ilmoitukset ovat pois päältä, ja näkyvillä ovat Avaa Asetukset sekä himmennetyt Ilmoitusten esikatselu -valinnat." loading="lazy" width="1206" height="2340" /></a><figcaption class="type-small">Kun iOS-ilmoitukset ovat pois päältä, salli ne Avaa Asetukset -painikkeella. Esikatseluvalinnat pysyvät poissa käytöstä, kunnes paikalliset ilmoitukset voidaan toimittaa. Tämä kuva ei esittele push-ilmoitusten toimitusta. Suurenna kuva valitsemalla se.</figcaption></figure>

## Valitse, miten viestit saapuvat

Kohdassa **Nykyinen profiili** jokaisella profiililla on omat valintansa:

- **Paikalliset ilmoitukset** näyttää viesti-ilmoitukset tällä iPhonella. Kun push-ilmoitukset ovat pois päältä, ilmoitukset saattavat näkyä vasta, kun White Noise on aktiivinen.
- **Push-ilmoitukset** käyttää yleistä herätesignaalia, jotta White Noise voi tarkistaa uudet viestit taustalla, ja auttaa ilmoituksia saapumaan, kun White Noise on suljettu. Viestien tiedot pysyvät tällä iPhonella.

Jos haluat saada ilmoituksen White Noisen ollessa taustalla, kytke molemmat kytkimet päälle. Jos näkyviin tulee **Push-ilmoitusten käyttöönotto on kesken.**, napauta sen alla olevaa **Yritä uudelleen**.

## Maininnat mykistetyissä keskusteluissa

Kun **Maininnat mykistetyissä keskusteluissa** on päällä, sinua koskevat maininnat lähettävät ilmoituksen myös mykistetyissä keskusteluissa, mukaan lukien keskustelut, joiden asetus on **Ei mitään**. Asetus koskee kaikkia tämän laitteen profiileja. Kytke se pois päältä, jos haluat mykistettyjen keskustelujen pysyvän täysin hiljaisina.

## Lukitusnäytön esikatselut

Kohdan **Kaikki tämän laitteen profiilit** asetus **Ilmoitusten esikatselu** koskee kaikkia profiileja. Valitse **Lähettäjä ja viesti**, **Vain lähettäjä** tai **Yleinen**; esimerkkirivistä näet, mitä kukin tila näyttää. Valitse suppeampi esikatselu, jos muut voivat nähdä puhelimesi. Esikatselussa maininta näyttää henkilön nimen tai lyhyen npub-avaimen, jos nimeä ei tiedetä.

Kun tämä iPhone irrotetaan profiilista, White Noise poistaa kyseisen profiilin ilmoitukset tästä iPhonesta. Muiden profiiliesi ilmoitukset säilyvät.

Esikatselu- ja mainintavalinnat pysyvät poissa käytöstä, kunnes **Paikalliset ilmoitukset** on päällä ja iOS-ilmoitukset on sallittu.

## Kehittäjätyökalut

Kun olet kytkenyt **Kehittäjätyökalut** päälle kohdassa **Asetukset > Kehittäjätyökalut**, ilmoitusnäkymässä on myös **Kehittäjä**-osio. Siinä näkyvät APNS-tunnuksen ja push-palvelimen tila sekä toiminnot **Pyydä APNS-tunnus**, **Päivitä APNS-tunnus** ja **Synkronoi natiivirekisteröinti** push-rekisteröinnin vianmääritystä varten. Tavallinen ilmoitusten käyttöönotto tarvitsee vain yllä olevat valinnat.

## Jos ilmoitukset myöhästyvät tai puuttuvat

1. Varmista, että ilmoitukset on sallittu White Noiselle iOS:n asetuksissa.
2. Tarkista, että **Paikalliset ilmoitukset** on päällä nykyiselle profiilille.
3. Kytke **Push-ilmoitukset** päälle, jotta tarkistukset voivat toimia taustalla.
4. Avaa White Noise. Odottaneet viestit saapuvat, kun sovellus on aktiivinen.

## Aiheeseen liittyvää

- [Media ja lataukset iOS:llä](/docs/using/media/ios)
- [Ilmoitukset Androidilla](/docs/using/notifications/android)
