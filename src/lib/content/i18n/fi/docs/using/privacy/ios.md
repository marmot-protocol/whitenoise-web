# Yksityisyys- ja suojausasetukset

Suurin osa näistä asetuksista on Asetuksissa kohdassa **Yksityisyys ja suojaus**.

## Sovelluksen suojaus

- **Piilota arkaluonteinen sisältö** piilottaa sovelluksen sisällön sovellusvalitsimessa ja kun iOS havaitsee näytön tallennuksen tai jakamisen. Tavalliset kuvakaappaukset ovat edelleen mahdollisia.
- **Vaadi Face ID**, **Vaadi Touch ID**, **Vaadi Optic ID** tai **Vaadi pääsykoodi** lukitsee White Noisen, kun poistut siitä. Kytkimen nimi kertoo iPhonesi käyttämän tavan, ja iPhonen pääsykoodi on varavaihtoehto. Aseta ensin iPhonen pääsykoodi, tai muuten kytkin ei ole käytettävissä.
- **Automaattinen lukitus** tulee näkyviin, kun lukitus on päällä, ja määrittää, milloin White Noise lukittuu. Käytettävissä olevat viiveet löytyvät sivulta [iOS:n asetukset](/docs/settings/ios#privacy--security).

<figure><a href="/docs/ios/privacy.svg"><img src="/docs/ios/privacy.svg" alt="Yksityisyys ja suojaus, jossa näkyvät Sovelluksen suojaus -kytkimet, Media &amp; External Content -säätimet, Estetyt käyttäjät ja Diagnostiikka." loading="lazy" width="1206" height="2340" /></a><figcaption class="type-small">Yksityisyys ja suojaus hallitsee osioita Sovelluksen suojaus, Media &amp; External Content, Estetyt käyttäjät ja Diagnostiikka. Tässä esimerkissä Piilota arkaluonteinen sisältö ja sovelluksen lukitus eivät ole käytössä. Suurenna kuva valitsemalla se.</figcaption></figure>

## Media ja ulkoinen sisältö

Kuvan, linkin esikatselun tai GIFin lataaminen jonkun toisen palvelimelta voi paljastaa IP-osoitteesi kyseiselle palvelimelle. Valitse kohdassa **Yksityisyys ja suojaus > Media & External Content** (media ja ulkoinen sisältö), kuka voi käynnistää automaattisen latauksen:

| Rivi | Mitä se säätää |
|---|---|
| Chat Avatars | Profiilikuvat sekä se, milloin profiili- ja ryhmäkuvat näkyvät ilman napautusta. Estetyt profiilit ja hyväksymättömät kutsut pysyvät piilossa. |
| Chat Attachments | Keneltä kuvat, äänet, videot ja tiedostot noudattavat **Data & Storage** -kohdan Automaattinen lataus -asetuksia. |
| Link Previews | Keneltä linkkien esikatselut latautuvat keskusteluissa automaattisesti. Esikatselu jakaa IP-osoitteesi linkitetylle verkkosivustolle ja kuvapalvelimelle. |
| Remote GIFs | Keneltä GIFit latautuvat automaattisesti. GIFin lataaminen jakaa IP-osoitteesi ja pyydetyn GIFin GIPHYlle. |

Jokaisessa rivissä on vaihtoehdot **Pois** (lataa napauttamalla), **Contacts** (yhteystiedot: seuraamasi ihmiset ja hyväksytyt kahdenkeskiset keskustelut) ja **Accepted Chats** (hyväksytyt keskustelut: yhteystiedot sekä kaikki hyväksytyt keskustelut ja ryhmät). Odottavat kutsut odottavat aina napautusta. Muutos tulee voimaan heti. **Reset to Defaults** (palauta oletukset) tulee näkyviin, kun muutat jotakin riviä, ja se palauttaa kaikki neljä. Jos olit kytkenyt vanhemman linkkien esikatselu- tai etä-GIF-asetuksen päälle tai pois, valintasi siirtyy muodossa **Accepted Chats** tai **Pois**.

## Lukitustila

Kun iOS:n lukitustila on päällä, White Noise asettaa kaikkien neljän rivin oletukseksi **Pois** ja näyttää niiden yläpuolella **Lockdown Mode Is On** -ilmoituksen (lukitustila on päällä). Rivit, joita et ole muuttanut, lataavat silloin kuvat, liitteet, linkkien esikatselut ja GIFit vain, kun napautat niitä. Ilman lukitustilaa oletus on **Accepted Chats**.

Itse asettamasi rivi säilyttää valintasi riippumatta siitä, onko lukitustila päällä vai ei, joten lukitustilan käyttöönotto ei kumoa aiemmin tekemääsi valintaa. Kun lukitustila on päällä, palautuspainikkeessa lukee **Reset to Lockdown Mode Defaults** (palauta lukitustilan oletukset). Myös **Data & Storage** kertoo, että automaattiset lataukset ovat oletuksena pois päältä, kun lukitustila on päällä.

## Yhdistetyt laitteet

Jokainen profiiliisi yhdistetty laite voi lukea ja lähettää viestejä nimissäsi. Hyväksy yhdistäminen vain, jos aloitit sen itse ja uusi laite on mukanasi. White Noise ei koskaan ota sinuun yhteyttä pyytääkseen yhdistämään laitteen tai vertaamaan emojeja. Jos **Jollakulla muulla voi olla yksityinen avaimesi** näkyy keskustelulistalla tai kohdassa **Asetukset > Laitteet**, tarkista siellä **Tarkistettavat kirjautumiset**. Katso [Laitteet](/docs/settings/ios#devices).

## Diagnostiikka

Avaa **Diagnostiikka ja parannukset** valitaksesi, mitä jaat, määrittääksesi lokien säilytysajan tai tyhjentääksesi tämän laitteen diagnostiikkalokit. Kunnes valinta on tallennettu, keskustelulistalla näkyy **Auta parantamaan White Noisea** -näkymä. Molemmat valinnat ovat aluksi pois päältä. Jos napautat **Valmis** muuttamatta niitä, tietoja ei jaeta. Katso [iOS:n diagnostiikka ja paikalliset lokit](/docs/settings/ios/diagnostics).

## Estetyt käyttäjät

Estäminen piilottaa henkilön viestit ja estää sinua lähettämästä hänelle suorissa keskusteluissa. Aiempi historia säilyy. **Estetyt käyttäjät** näyttää vain nimikirjaimet, joten sen avaaminen ei lataa estettyjen henkilöiden profiilikuvia.

1. Avaa **Estetyt käyttäjät** kohdasta **Yksityisyys ja suojaus**.
2. Pyyhkäise henkilön riviä ja napauta **Poista esto**.
3. Vahvista **Poistetaanko tämän käyttäjän esto?** valinnalla **Poista käyttäjän esto**.

Odotettu tulos: henkilön viestit näkyvät taas ja voit lähettää hänelle.

## Ilmoitukset ja linkkien esikatselut

- **Ilmoitukset**-kohdassa **Push-ilmoitukset** käyttää yleistä herätesignaalia uusien viestien tarkistamiseen. Viestien tiedot pysyvät tällä iPhonella. Jos käytössä on vain **Paikalliset ilmoitukset**, viestit saattavat saapua vasta, kun White Noise on aktiivinen.
- Linkkien esikatselut näyttävät linkin otsikon ja kuvan. Esikatselun lataaminen paljastaa IP-osoitteesi linkitetylle verkkosivustolle ja sivustolle, joka isännöi sen kuvaa. Valitse kohdassa **Yksityisyys ja suojaus > Media & External Content**, keneltä esikatselut latautuvat; katso [Media ja ulkoinen sisältö](#media-and-external-content).

## Profiilisi on julkinen

Kuka tahansa näkee nimesi, kuvasi ja esittelytekstisi, myös muita sovelluksia samassa verkossa käyttävät. Lempinimi käy hyvin. Kuvat voivat pysyä verkossa, kun olet poistanut ne.

## Tyhjennä sovelluksen tiedot

> **Varoitus:** **Tyhjennä sovelluksen tiedot** kirjaa ulos jokaisen profiilin ja poistaa pysyvästi kaikki White Noisen tiedot tältä iPhonelta, mukaan lukien keskustelut, median, luonnokset, avaimet ja asetukset. Tätä ei voi perua. Varmuuskopioi ensin jokaisen profiilin yksityinen avain ja varmista, että jokainen varmuuskopio on tallennettu. Nykyiset kirjautumisnäkymät vaativat puretun yksityisen avaimen, joka näkyy näissä oppaissa muodossa `nsec`. Ennen tyhjentämistä noudata ohjetta [Salatun varmuuskopion tuonti](/docs/settings/identity#encrypted-backup-import) ja varmista, että luotettu paikallinen purkutapa tuottaa jokaisen profiilin `nsec`-avaimen, kun nykyinen profiili on yhä kirjautuneena. Säilytä jokainen salattu varmuuskopio ja sen salalause saatavilla.

1. Napauta kohdassa **Yksityisyys ja suojaus** otsikon **Laitteen tiedot** alla **Tyhjennä sovelluksen tiedot**.
2. Kirjoita näytetyt kolme sanaa täsmälleen sellaisina kuin ne on kirjoitettu.
3. Vahvista.

Jos näet tekstin ”Poisto jäi kesken. Tietoja voi olla jäljellä.”, pidä viesti näytöllä ja kirjaa sen tiedot ylös. Jos näkymässä voi yrittää uudelleen tai käyttää palautustoimintoa, valitse tarjottu toiminto. Muussa tapauksessa ota yhteyttä tukeen tietojen kanssa, ennen kuin teet muita toimia, kuten poistat sovelluksen.

## Aiheeseen liittyvää

- [Tilin varmuuskopiointi ja palautus](/docs/using/recovery/ios)
