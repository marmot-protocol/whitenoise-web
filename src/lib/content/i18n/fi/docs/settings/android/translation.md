# Viestien kääntäminen

Käännöksestä huolehtii **Offline Translator**, erillinen sovellus, joka suorittaa käännöksen laitteellasi. White Noise välittää viestin tekstin kyseiselle sovellukselle, ja kielipaketteja hallitset siinä.

> **Yksityisyys:** Offline Translator voi kirjoittaa viestien tekstejä ja käännöksiä Androidin järjestelmälokeihin. White Noise ei voi taata toisen sovelluksen käsittelemän tekstin turvallisuutta.

## Offline Translatorin käyttöönotto

Tämänhetkinen tarkistettu White Noisen Android-koontiversio toimii vain Offline Translatorin versioiden 0.8.3, 0.8.4 ja 0.8.5 kanssa, ja nekin toimivat vain, jos alkuperäinen kehittäjä on allekirjoittanut ne. White Noise ei hyväksy uudempia versioita automaattisesti. Jokaisen uuden version yhteensopivuus on tarkistettava, ennen kuin White Noise tukee sitä.

1. Asenna [Offline Translator 0.8.5](https://github.com/DavidVentura/offline-translator/releases/tag/v0.8.5) julkaisijan GitHub-julkaisusta. Jos sitä ei ole asennettu, **Asetukset > Ääni ja kieli > Käännä** näyttää **Asenna Zapstoresta**, kun Zapstoressa on tuettu versio, ja muuten **Asenna GitHubista**. Tällä hetkellä Zapstoressa on vanhempi versio, joten sovellus avaa GitHubin.
2. Avaa Offline Translator ja asenna tarvitsemasi kielipaketit. Asenna paketti jokaiselle käännöksissä käyttämällesi lähde- ja kohdekielelle.
3. Palaa White Noiseen. Pidä tekstiviestiä painettuna ja napauta sitten **Käännä**.

Ensimmäisellä käännöskerralla sovellus näyttää tietosuojailmoituksen. Jatka napauttamalla **Hyväksy**. Käännösohjelma tunnistaa viestin kielen ja kääntää sen keskustelun kohdekielelle. Jos keskustelulla ei ole käyttökelpoista kohdekieltä, käytetään laitteesi kieltä. Yli 16 384 merkin viestejä ei voi kääntää.

Kun käännös on valmis, viestin vieressä oleva painike vaihtaa käännöksen ja alkuperäisen välillä. Se näyttää edistymisrenkaan, kun sovellus on tilassa **Käännetään laitteella…**. Viestin hallintalaitteista kerrotaan kohdassa [Käännä viesti](/docs/using/messages/android#translate-a-message).

### Käännä ennen lähettämistä

Lisää **Käännä**-pikatoiminto kirjoituskenttään tai ota **Käännä** käyttöön siellä kääntääksesi oman tekstisi. Ensimmäisellä käyttökerralla näytetään sama tietosuojailmoitus. Kirjoituskenttä näyttää tekstit **Käännös näkyy tässä** ja **Lähetetään** ja lähettää käännetyn tekstin, ei alkuperäistä. Lähetys estyy, kun käännös puuttuu, on kesken tai on vanhentunut. Lähtevän tekstin kohdekieli tallennetaan keskustelukohtaisesti. Käännös on pois päältä, kun sanelet. Jos sovellus ei tunnista kieltä, se pyytää kirjoittamaan hieman lisää.

### Vianmääritys

- **Asenna Offline Translator, jotta voit kääntää tällä laitteella:** Asenna se yllä olevasta linkistä.
- **Tämä käännösohjelma on varmentamaton tai sitä ei tueta. Tekstiä ei lähetetty:** Asenna tuettu versio yllä olevasta linkistä.
- **Valitse lähdekieli ja yritä uudelleen:** Sovellus ei tunnistanut kieltä. Valitse se käännösohjelmassa ja yritä sitten uudelleen.
- **Asenna lähdekielen kielipaketti käännösohjelmaan:** Avaa Offline Translator, asenna kyseisen kielen paketti ja yritä sitten uudelleen.
- **Tämä kieli vaatii uudemman Offline Translatorin:** Päivitä Offline Translator tuettuun versioon ja yritä sitten uudelleen.
- **Käännös epäonnistui. Tarkista käännösohjelman kielipaketit ja yritä sitten uudelleen:** Avaa Offline Translator ja tarkista, että tarvitsemasi paketit on asennettu.
- **Käännös ei ole saatavilla. Yritä uudelleen napauttamalla Käännä tai avaa käännösohjelma:** Napauta **Käännä** uudelleen.
- **Mikään sovellus ei voinut avata Offline Translatoria tai sen lataussivua:** Asenna verkkoselain ja yritä sitten uudelleen.
- **Tallennettu kohdekieli ei ole saatavilla Offline Translatorissa. Valitse toinen kieli:** Valitse toinen **Kohdekieli**.

## Yleiset asetukset

<figure><a href="/docs/android/translation-settings.svg"><img src="/docs/android/translation-settings.svg" alt="Käännöksen asetukset: Offline Translator -ilmoitus, Käännä viestit automaattisesti pois päältä, Kohdekieli ja Asenna GitHubista." loading="lazy" width="360" height="440" /></a><figcaption class="type-small">Käännösnäkymä nimeää suositellun käännösohjelman ja kertoo, missä teksti käsitellään, ennen kuin otat automaattisen käännöksen käyttöön. Suurenna kuva valitsemalla se.</figcaption></figure>

Avaa **Asetukset > Ääni ja kieli > Käännä**. Näkymä suosittelee Offline Translatoria, joka kääntää laitteellasi, ja toistaa yllä olevan yksityisyysvaroituksen.

| Hallintalaite | Vaikutus |
|---|---|
| Käännä viestit automaattisesti | Ottaa automaattisen käännöksen käyttöön tai poistaa sen käytöstä jokaisessa keskustelussa, joka käyttää yleistä asetusta. Se on aluksi pois päältä. |
| Kohdekieli | Kieli, jolle viestit käännetään. Se on aluksi englanti. Kielen valitseminen luettelosta ei asenna kielipakettia. Asenna paketti Offline Translatorissa. |
| Avaa käännösohjelma | Avaa Offline Translatorin, jossa asennat ja hallitset kielipaketteja. Jos sitä ei ole asennettu, tämä hallintalaite näyttää sen sijaan **Asenna Zapstoresta** tai **Asenna GitHubista**. |

Viestin **Käännä** toimii aina, riippumatta tästä asetuksesta. Automaattinen käännös toimii vain siellä, missä keskustelun voimassa oleva asetus on päällä.

## Yksittäinen keskustelu

Avaa keskustelun tiedot ja napauta **Käännä viestit automaattisesti** asettaaksesi sen kyseiselle keskustelulle. Valinta tallennetaan erikseen kullekin profiilille. Muutokset tulevat voimaan heti, kun teet ne, ja **Sulje** sulkee valintaikkunan.

- **Käytä yleistä asetusta** seuraa kohtaa **Asetukset > Ääni ja kieli > Käännä**. **Päällä** tai **Pois** ohittaa sen vain tässä keskustelussa.
- **Käytä yleistä kohdekieltä** on aluksi valittuna. Poista valinta, jos haluat valita tälle keskustelulle toisen kielen kohdassa **Kohdekieli**.
- **Avaa käännösohjelma** avaa Offline Translatorin tai näyttää asennustoiminnon, jos sitä ei ole asennettu.

Tilan vaihtaminen ei muuta kohdekieltä. Nämä asetukset tallentavat vain valintasi. Viestien tekstit ja käännökset pidetään niiden ulkopuolella.

[Androidin asetukset](/docs/settings/android)
