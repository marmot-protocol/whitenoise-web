# Kuvat, tiedostot ja ääniviestit

Näin lähetät ja avaat liitteitä ja ääniviestejä White Noisessa Windowsissa ja Linuxissa.

Ohje vastaa julkaisua `v2026.11.27-build.2` (katso [yhteensopivuus](/docs/compatibility#linux-and-windows)) ja koskee Windowsia ja Linuxia, ellei kohdassa toisin mainita. Kuvakaappauksissa näkyy Linux-versio `v2026.10.6-build.1` ja keinotekoista testidataa ilman verkkoyhteyttä. Viestien toimitusta eri asiakasohjelmien välillä ja täyttä palautusta ei ole tarkistettu.

## Lähetä kuvia tai tiedostoja

1. Avaa keskustelu ja napsauta viestikentän paperiliitintä.
2. Valitse yksi tai useampi tiedosto tiedostovalitsimessa.
3. Tarkista viestikentän yläpuolella näkyvät liitteet. Napsauta liitteen poistopainiketta, jos valitsit väärän tiedoston.
4. Lähetä painamalla Enteriä. Voit lähettää liitteitä ilman tekstiä.

Voit liittää kopioidun kuvan tai kopioituja tiedostoja viestikenttään myös näppäimillä Ctrl+V. Leikepöydältä liitetty tuettu kuva tai tiedosto lisätään luonnokseen liitteeksi.

Keskustelun liitteet lähetetään Marmotin salatulla mediansiirrolla. Profiilikuvat ovat eri asia: ne julkaistaan kaikkien nähtäviksi. Katso [Profiilisi](/docs/using/profiles/linux).

<figure><a href="/docs/linux/composer.svg"><img src="/docs/linux/composer.svg" alt="Viestikentässä on kuvitteellinen luonnos, jossa oravat lainasivat kokouksen esityslistan, sekä liite- ja mikrofonipainike." loading="lazy" width="692" height="107" /></a><figcaption class="type-small">Kuvitteellinen luonnos aiemman julkaisun viestikentässä. Paperiliittimellä lisätään liitteitä. Mikrofoni aloittaa tallennuksen. Mitään ei lähetetty. Suurenna valitsemalla kuva.</figcaption></figure>

## Nauhoita ääniviesti

Mikrofonipainike aloittaa tallennuksen järjestelmän oletusäänitulosta. Työpöytäsovelluksessa tallennus alkaa napsautuksesta. Mobiilisovelluksessa painiketta pidetään pohjassa.

1. Napsauta viestikentän mikrofonia.
2. Odota, että **Starting microphone…** vaihtuu **Recording**-ajastimeen. Tarkkaile ajastinta ja tulotasomittaria puhuessasi.
3. Lopeta tallennus ja lähetä se WAV-liitteenä valitsemalla **Send** tai painamalla Enter.
4. Jos haluat hylätä tallenteen, valitse **Cancel** tai paina Escape.

**Send** lähettää tallenteen heti ilman esikatselua luonnoksessa. Jos White Noise ei voi avata mikrofonia, tarkista äänitulo ja mikrofonin käyttöoikeus järjestelmäasetuksista ja yritä uudelleen. Varmista Windowsissa, että **Let desktop apps access your microphone** (Salli työpöytäsovellusten käyttää mikrofoniasi) on käytössä Windowsin asetuksissa kohdassa **Privacy & security > Microphone** (Tietosuoja ja suojaus > Mikrofoni) tai Windows 10:ssä kohdassa **Privacy > Microphone** (Tietosuoja > Mikrofoni).

## Toista ja esikatsele liitteitä

Kuvat voivat näkyä albumeina, ja videoita ja ääntä voi toistaa suoraan keskustelussa toistosäätimillä. Liitteen esikatselu avautuu, kun avaat liitteen. Tuettuja esikatseluja ovat PDF-tiedostot, arkistot, lähdekooditiedostot syntaksikorostuksella sekä STL-, OBJ-, FBX- ja GLB-mallit.

PDF-tiedostojen ruuduissa ja esikatseluissa on **Fullscreen**. Se täyttää sovellusikkunan, ei koko näyttöä. Siirry asiakirjassa sivupainikkeilla. **Exit fullscreen** palauttaa esikatseluun ja Escape sulkee sen.

GLB-esikatselu näyttää paikallaan pysyvän näkymän, jota voi kiertää ja zoomata ja jossa on tarkastustyökalu. Animaatiota ja joitakin pakattuja tai edistyneitä malliominaisuuksia ei tueta. Katselin ei hae mallin ulkoisia resursseja. Vaikka ominaisuudet eivät näy avatussa tiedostossa, ne voivat silti olla alkuperäisessä tiedostossa.

Tukematon tiedostotyyppi voidaan silti tallentaa. Esikatselu ei takaa, että tiedoston voi turvallisesti suorittaa toisessa ohjelmassa.

Linuxissa webxdc-sovellukset (`.xdc`) toimivat erillisessä katselimessa. Windowsissa ne näkyvät ruutuina, mutta niitä ei voi suorittaa. Muut liitteet toimivat samoin kuin Linuxissa.

## Tallenna tiedosto White Noisen ulkopuolelle

> Tallennettu liite on luettava kopio keskustelun salatun tallennustilan ulkopuolella. Muut ohjelmat ja kaikki, joilla on pääsy kohteeseen, voivat mahdollisesti lukea sen. Katoavat viestit ja myöhempi poistaminen eivät poista tuota kopiota.

Valitse liitteen esikatselussa **Save** tai napsauta viestiä hiiren kakkospainikkeella ja valitse **Save** ja sitten liitteen tiedostonimi. Valitse kohde tallennusikkunassa.

Keskustelun otsikon **Files** avaa keskustelun tiedostoselaimen. Jaettu media näkyy myös ryhmän asetuksissa. Näistä näkymistä löydät liitteen selaamatta keskustelua käsin.

## Litteroi ääntä tai sanele luonnos

1. Avaa **Settings > Language & speech** ja etsi **Speech to text**.
2. Ota toiminto käyttöön ja valitse ladattava **Transcription model**. Odota, että malli on käytettävissä.
3. Muunna ääniliitteen puhe tekstiksi paikallisesti toiminnolla **Transcribe**.

M4A-liitteet käyttävät äänikorttia ja sen Transcribe-toimintoa, myös tiedostot, jotka jokin toinen sovellus merkitsee tyypillä `video/mp4`. Mallien lataaminen vaatii verkkoyhteyden. Itse puheentunnistus toimii laitteellasi.

Kun puheentunnistus on käytössä, viestikentässä näkyy **Dictate**. Se muuntaa puheesi luonnostekstiksi eikä lähetä mitään automaattisesti. Tarkista teksti ennen lähettämistä. Lähetä oma äänesi yllä olevilla mikrofonin tallennusohjeilla.

## Kuvalinkit ja yksityisyys

> Automaattiset linkkien esikatselut ottavat yhteyden ulkopuolisiin palvelimiin, jotka voivat nähdä IP-osoitteesi. Linkki kuvaan ei ole sama asia kuin keskustelun kautta lähetetty salattu liite.

Suorat JPG-, PNG-, GIF- ja WebP-linkit voivat näyttää kuvakortin viestin yhteydessä. Estä uudet automaattiset esikatselupyynnöt poistamalla **Link previews** käytöstä kohdassa **Settings > Connection**. Tämä ei estä keskusteluliitteiden lataamista.

Karttalinkit voivat näyttää sijaintikortteja. Ensimmäinen kortti pyytää luvan ennen karttatietojen lataamista. Tarkista pyyntö ennen ulkopuolisten yhteyksien sallimista. Sijaintikortin vastaanottaminen ei jaa omaa sijaintiasi. Lähetä oma sijaintisi valitsemalla **Send location** viestikentän **More tools** -valikosta. Katso [Yksityisyyden hallinta](/docs/using/privacy/linux#locations).

## Jos tiedosto ei saavu tai aukea

Yritä latausta uudelleen napsauttamalla epäonnistuneen kuvan tai median uudelleenyritysilmoitusta. Jos lähtevän viestin kohdalla lukee **Failed**, valitse **Retry**. Tarkista yhteys ja lue tilailmoitus ennen kuin lähetät toisen kopion.

Jos latausongelmat toistuvat, katso [diagnostiikka ja paikalliset lokit](/docs/settings/linux/diagnostics). Vältä yksityisten liitteiden tai salauksesta puretun viestitekstin sisällyttämistä julkiseen virheraporttiin.

## Aiheeseen liittyvää

- [Viestit](/docs/using/messages/linux)
- [Yksityisyyden hallinta](/docs/using/privacy/linux)
- [Linuxin ja Windowsin asetukset](/docs/settings/linux)
