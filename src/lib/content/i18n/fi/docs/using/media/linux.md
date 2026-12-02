# Kuvat, tiedostot ja ääniviestit

Liitä tiedostoja, nauhoita ääntä ja avaa vastaanotettua mediaa White Noisen Linux-sovelluksessa.

Teksti perustuu [tarkistettuun Linux-lähdekoodiin](/docs/compatibility#linux). Kuvakaappaukset esittävät version `v2026.10.6-build.1` synteettisellä offline-datalla. Painikkeet ja valikot voivat poiketa kuvatuista. Sovellusten välistä viestintää ja täyttä palautusta ei ole varmennettu.

## Lähetä kuvia tai tiedostoja

1. Avaa keskustelu ja napsauta viestikentän paperiliitintä.
2. Valitse yksi tai useampi tiedosto tiedostovalitsimessa.
3. Tarkista viestikentän yläpuolella näkyvät liitteet. Napsauta liitteen poistopainiketta, jos valitsit väärän tiedoston.
4. Lähetä painamalla Enteriä. Voit lähettää liitteitä ilman tekstiä.

Voit myös liittää kopioidun kuvan tai kopioidut tiedostot viestikenttään näppäinyhdistelmällä Ctrl+V. Tuettu leikepöydän kuva tai tiedosto muuttuu valmisteltavaksi liitteeksi sen sijaan, että se liitettäisiin tekstinä.

Keskustelun liitteet lähetetään Marmotin salatulla mediansiirrolla. Profiilikuvat ovat eri asia: ne julkaistaan kaikkien nähtäviksi. Katso [Profiilisi](/docs/using/profiles/linux).

<figure><a href="/docs/linux/composer.svg"><img src="/docs/linux/composer.svg" alt="Viestikenttä, jossa on kuvitteellinen luonnos The squirrels borrowed the meeting agenda sekä liite- ja mikrofonipainikkeet." loading="lazy" width="692" height="107" /></a><figcaption class="type-small">Kuvitteellinen luonnos oikeassa viestikentässä. Paperiliitin lisää liitteitä ja mikrofoni aloittaa nauhoituksen. Mitään ei lähetetty. Suurenna kuva valitsemalla se.</figcaption></figure>

## Nauhoita ääniviesti

Mikrofonipainike aloittaa nauhoituksen järjestelmäsi oletussyöttölaitteella. Toisin kuin mobiilisovelluksissa, joissa nauhoituspainiketta pidetään painettuna, Linuxissa nauhoitus alkaa napsautuksella.

1. Napsauta viestikentän mikrofonia.
2. Seuraa puhuessasi **Tallennus**-ajastinta ja tulotason mittaria.
3. Napsauta **Lähetä** tai paina Enteriä pysäyttääksesi nauhoituksen ja lähettääksesi sen WAV-liitteenä.
4. Jos haluat sen sijaan hylätä nauhoituksen, napsauta **Peruuta** tai paina Escape-näppäintä.

**Lähetä** lähettää nauhoituksen. Se ei lisää esikatselua luonnokseesi tarkistettavaksi. Jos White Noise ei voi avata mikrofonia, tarkista syöttölaite ja mikrofonin käyttöoikeus työpöytäympäristön asetuksista ja yritä sitten uudelleen.

## Toista ja esikatsele liitteitä

Kuvat voivat näkyä albumeina, ja videoita ja ääntä voi toistaa suoraan keskustelussa toistosäätimillä. Liitteen esikatselu avautuu, kun avaat liitteen. Tuettuja esikatseluja ovat PDF-tiedostot, arkistot, lähdekooditiedostot syntaksikorostuksella sekä STL-, OBJ-, FBX- ja GLB-mallit.

PDF-ruuduissa ja -esikatseluissa on **Koko näyttö**. Se täyttää sovellusikkunan, ei työpöytää. Siirry asiakirjassa sivusäätimillä. **Poistu koko näytöstä** palauttaa esikatseluun, ja Escape sulkee sen.

GLB-esikatselut ovat staattisia näkymiä, joissa on kiertäminen, zoomaus ja tarkastin. Animaatiota ja joitakin pakattuja tai edistyneitä mallin ominaisuuksia ei tueta, eikä katselin hae mallin ulkoisia resursseja. Se, että tiedosto avautuu ilman näitä ominaisuuksia, ei tarkoita, että alkuperäisestä tiedostosta ne puuttuisivat.

Tukematon tiedostotyyppi voidaan silti tallentaa. Esikatselu ei takaa, että tiedoston voi turvallisesti suorittaa toisessa ohjelmassa.

## Tallenna tiedosto White Noisen ulkopuolelle

> Tallennettu liite on luettava kopio keskustelun salatun tallennustilan ulkopuolella. Muut ohjelmat ja kaikki, joilla on pääsy kohteeseen, voivat mahdollisesti lukea sen. Katoavat viestit ja myöhempi poistaminen eivät poista tuota kopiota.

Napsauta liitteen esikatselussa **Tallenna** tai napsauta viestiä hiiren kakkospainikkeella ja valitse **Tallenna** sekä sen jälkeen liitteen tiedostonimi. Valitse kohde tallennusikkunassa.

Keskusteluotsikon **Tiedostot**-painike avaa keskustelun tiedostoselaimen. Ryhmän asetuksissa näkyy myös jaettu media. Nämä näkymät auttavat löytämään liitteen ilman, että keskustelua tarvitsee selata käsin.

## Litteroi ääntä tai sanele luonnos

1. Avaa Asetukset ja etsi **Puheesta tekstiksi**.
2. Ota se käyttöön ja valitse ladattava **Litterointimalli**. Odota, että se on käytettävissä.
3. Muunna puhe tekstiksi paikallisesti valitsemalla ääniliitteen kohdalla **Litteroi**.

M4A-liitteet käyttävät äänikorttia ja sen Litteroi-toimintoa, myös tiedostot, jotka jokin toinen sovellus merkitsee tyypillä `video/mp4`. Mallien lataaminen vaatii verkkoyhteyden. Itse puheentunnistus toimii laitteellasi.

Kun Puheesta tekstiksi -toiminto on käytössä, viestikentässä näkyy **Sanele**. Se tuottaa luonnostekstiä eikä lähetä äänitallennetta. Tarkista teksti ennen sen lähettämistä. Jos haluat lähettää oman äänesi, käytä edellä kuvattuja mikrofonin nauhoitusvaiheita.

## Kuvalinkit ja yksityisyys

> Automaattiset linkkien esikatselut ottavat yhteyden ulkopuolisiin palvelimiin, jotka voivat nähdä IP-osoitteesi. Linkki kuvaan ei ole sama asia kuin keskustelun kautta lähetetty salattu liite.

Suorat JPG-, PNG-, GIF- ja WebP-linkit voivat näyttää upotettuja kuvakortteja. Voit estää uudet automaattiset esikatselupyynnöt poistamalla **Linkkien esikatselut** käytöstä kohdassa **Asetukset > Lisäasetukset > Privacy** (yksityisyys). Tämä ei estä keskustelun liitteiden latauksia.

Karttalinkit voivat myös näyttää sijaintikortteja. Ensimmäinen kortti pyytää lupaasi ennen karttatietojen lataamista. Tarkista kehote, ennen kuin sallit ulkopuoliset pyynnöt. Karttakortin vastaanottaminen ei saa Linux-sovellusta jakamaan omaa sijaintiasi. Katso [Yksityisyyden säätimet](/docs/using/privacy/linux).

## Jos tiedosto ei saavu tai aukea

Jos kuvan tai muun liitteen lataus epäonnistui, yritä ladata se uudelleen napsauttamalla virheilmoitusta. Jos lähtevän viestin rivillä lukee **failed · tap to retry** (epäonnistui · yritä uudelleen napauttamalla), yritä lähetystä uudelleen napsauttamalla riviä. Tarkista yhteys ja lue tilaviesti, ennen kuin lähetät uuden kopion.

Toistuvissa latausongelmissa katso [Linuxin diagnostiikka ja paikalliset lokit](/docs/settings/linux/diagnostics). Älä sisällytä yksityisiä liitteitä tai purettua viestitekstiä julkiseen virheraporttiin.

## Aiheeseen liittyvää

- [Viestit](/docs/using/messages/linux)
- [Yksityisyyden säätimet](/docs/using/privacy/linux)
- [Linuxin asetukset](/docs/settings/linux)
