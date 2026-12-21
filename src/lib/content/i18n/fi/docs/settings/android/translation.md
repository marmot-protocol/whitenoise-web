# Viestien kääntäminen

Käännöksestä huolehtii **Offline Translator**, erillinen sovellus, joka suorittaa käännöksen laitteellasi. White Noise välittää viestin tekstin kyseiselle sovellukselle, ja kielipaketteja hallitset siinä.

> **Yksityisyys:** Offline Translator saattaa kirjoittaa viestejä ja käännöksiä Androidin järjestelmälokeihin. White Noise ei voi taata toisen sovelluksen käsittelemän tekstin turvallisuutta.

## Offline Translatorin käyttöönotto

White Noise tukee vain alkuperäisen kehittäjän allekirjoittamaa Offline Translatorin versiota 0.8.3 tai uudempaa. Jos allekirjoittaja on joku muu, White Noise hylkää sovelluksen eikä lähetä sille tekstiä.

1. Avaa **Asetukset > Ääni ja kieli > Käännä** ja napauta **Asenna Offline Translator**. Useimmissa puhelimissa tämä avaa Offline Translatorin Zapstoressa tai sen Zapstore-sivun selaimessa. Muilla laitteilla avautuu julkaisijan GitHub-julkaisu [Offline Translator 0.8.7](https://github.com/DavidVentura/offline-translator/releases/tag/v0.8.7).
2. Avaa Offline Translator ja asenna tarvitsemasi kielipaketit. Asenna paketti jokaiselle käännöksissä käyttämällesi lähde- ja kohdekielelle.
3. Palaa White Noiseen. Pidä tekstiviestiä painettuna ja napauta sitten **Käännä**.

Ensimmäisellä käännöskerralla sovellus näyttää tietosuojailmoituksen. Jatka napauttamalla **Hyväksy**. Käännösohjelma tunnistaa viestin kielen ja kääntää sen keskustelun kohdekielelle. Yli 16 384 merkin viestejä ei voi kääntää.

Kun käännös on valmis, viestin vieressä oleva painike vaihtaa käännöksen ja alkuperäisen välillä. Se näyttää edistymisrenkaan, kun sovellus on tilassa **Käännetään laitteella…**. Viestin hallintalaitteista kerrotaan kohdassa [Käännä viesti](/docs/using/messages/android#translate-a-message).

### Käännä ennen lähettämistä

Lisää **Käännä**-pikavalinta viestikenttään tai ota siellä käyttöön **Käännä**, niin voit kääntää oman tekstisi. Ensimmäisellä käyttökerralla näkyy sama tietosuojailmoitus. Viestikenttä näyttää tekstit **Käännös näkyy tässä** ja **Lähetetään**. White Noise lähettää käännetyn tekstin. Lähettäminen on estetty, jos käännös puuttuu, on kesken tai ei vastaa nykyistä tekstiä. Lähtevän tekstin kohdekieli tallennetaan keskustelukohtaisesti. Kun sanelet ja **Käännä** on käytössä, teksti käännetään sanelun päätyttyä. Jos sovellus ei tunnista kieltä, se pyytää kirjoittamaan hieman lisää.

### Vianmääritys

- **Asenna Offline Translator, jotta voit kääntää tällä laitteella:** Asenna se yllä olevien ohjeiden mukaan.
- **Tämä käännösohjelma on varmentamaton tai sitä ei tueta. Tekstiä ei lähetetty.** Asenna Offline Translator alkuperäiseltä kehittäjältä yllä olevien ohjeiden mukaan.
- **Tätä Offline Translatorin versiota ei tueta. Päivitä se ja yritä uudelleen.** Päivitä Offline Translator versioon 0.8.3 tai uudempaan.
- **Offline Translatoriin ei saatu yhteyttä. Avaa se kerran ja yritä uudelleen.** Avaa Offline Translator, palaa White Noiseen ja yritä uudelleen.
- **Offline Translator pysähtyi tai kesti liian kauan. Yritä uudelleen.** Yritä uudelleen. Pitkien viestien kääntäminen kestää kauemmin.
- **Valitse lähdekieli ja yritä uudelleen:** Sovellus ei tunnistanut kieltä. Valitse se käännösohjelmassa ja yritä sitten uudelleen.
- **Asenna lähdekielen kielipaketti käännösohjelmaan:** Avaa Offline Translator, asenna kyseisen kielen paketti ja yritä sitten uudelleen.
- **Tämä kieli vaatii uudemman Offline Translatorin.** Päivitä Offline Translator ja yritä uudelleen.
- **Käännös epäonnistui. Tarkista käännösohjelman kielipaketit ja yritä sitten uudelleen:** Avaa Offline Translator ja tarkista, että tarvitsemasi paketit on asennettu.
- **Käännös ei ole saatavilla. Yritä uudelleen napauttamalla Käännä tai avaa käännösohjelma:** Napauta **Käännä** uudelleen.
- **Mikään sovellus ei voinut avata Offline Translatoria tai sen lataussivua:** Asenna verkkoselain ja yritä sitten uudelleen.
- **Tallennettu kohdekieli ei ole saatavilla Offline Translatorissa.** Valitse toinen **Kohdekieli**.

## Yleiset asetukset

<figure><a href="/docs/android/translation-settings.svg"><img src="/docs/android/translation-settings.svg" alt="Käännöksen asetukset: Offline Translator -ilmoitus, Käännä viestit automaattisesti pois päältä, Kohdekieli ja Asenna GitHubista." loading="lazy" width="360" height="440" /></a><figcaption class="type-small">Kuva versiosta 2026.11.17 (jossa asennuspainikkeessa luki Asenna GitHubista; versiossa 2026.12.18 teksti on Asenna Offline Translator). Suurenna kuva valitsemalla se.</figcaption></figure>

Avaa **Asetukset > Ääni ja kieli > Käännä**. Näytössä toistetaan yllä oleva tietosuojavaroitus. Nämä ovat laitekohtaisia asetuksia. Voit muuttaa niitä profiilikohtaisesti kohdassa **Asetukset > Tili > Keskustelujen oletukset** ja keskustelukohtaisesti kohdassa **Keskustelun asetukset**.

| Hallintalaite | Vaikutus |
|---|---|
| Käännä viestit automaattisesti | Ottaa automaattisen käännöksen käyttöön tai pois käytöstä kaikissa keskusteluissa, joissa ei ole omaa valintaa. Oletusarvoisesti pois käytöstä. |
| Kohdekieli | Kieli, jolle viestit käännetään. Oletuksena on laitteen kieli, jos Offline Translator tukee sitä, ja muuten englanti. Kun valitset kielen listasta, sen kielipaketti ei asennu ennen kuin lisäät sen Offline Translatorissa. |
| Avaa Offline Translator | Avaa Offline Translatorin, jossa voit asentaa ja hallita kielipaketteja. Jos sovellusta ei ole asennettu, näet valinnan **Asenna Offline Translator**. |

Viestin **Käännä** toimii aina, riippumatta tästä asetuksesta. Automaattinen käännös toimii vain siellä, missä keskustelun voimassa oleva asetus on päällä.

## Yksittäinen keskustelu

Avaa keskustelun tiedot ja **Keskustelun asetukset**. Napauta sitten **Käännä viestit automaattisesti** tai **Kohdekieli**. Valinta tallennetaan kullekin profiilille erikseen. Muutokset tulevat voimaan heti.

- **Oletus** noudattaa profiilin kohtaa **Keskustelujen oletukset**. Profiilin oletus noudattaa laitteen asetusta, jos profiililla ei ole omaa valintaa. Käytettävä arvo näkyy valinnan vieressä.
- **Päällä**, **Pois** tai valittu kieli koskee vain tätä keskustelua.
- Näiden rivien alla on **Avaa Offline Translator** tai **Asenna Offline Translator**, jos sovellusta ei ole asennettu.

Tilan vaihtaminen ei muuta kohdekieltä. Nämä asetukset tallentavat vain valintasi. Viestien tekstit ja käännökset pidetään niiden ulkopuolella.

[Androidin asetukset](/docs/settings/android)
