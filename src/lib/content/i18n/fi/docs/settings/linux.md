# Linuxin ja Windowsin asetukset

Avaa **Settings** sivupalkista. Asetussivut on ryhmitelty luokkiin. **Search settings** etsii asetuksia nimellä. Alla olevissa poluissa käytetään englanninkielisiä nimikkeitä.

Ohje vastaa julkaisua `v2026.11.27-build.2` (katso [yhteensopivuus](/docs/compatibility#linux-and-windows)) ja koskee Windowsia ja Linuxia, ellei kohdassa toisin mainita. Kuvakaappauksissa näkyy Linux-versio `v2026.10.6-build.1` ja keinotekoista testidataa ilman verkkoyhteyttä. Viestien toimitusta eri asiakasohjelmien välillä ja täyttä palautusta ei ole tarkistettu.

<figure><a href="/docs/linux/settings-overview.svg"><img src="/docs/linux/settings-overview.svg" alt="Aiemman julkaisun asetusluokkia, kuten Appearance, General, Notifications, Keys and identity, Storage ja Advanced." loading="lazy" width="1036" height="580" /></a><figcaption class="type-small">Aiemman julkaisun asetukset. Nykyisen julkaisun luokat ovat Account &amp; devices, Appearance, Notifications, Chats, Language &amp; speech, Privacy &amp; storage, Connection, Advanced ja Help &amp; about. Suurenna valitsemalla kuva.</figcaption></figure>

<a id="linux-settings"></a>
<a id="network-and-identity"></a>

## Tili ja laitteet

- **Profile & devices** sisältää **Edit profile**- ja **Linked devices** -toiminnot. Katso [Profiilisi](/docs/using/profiles/linux).
- **Keys & identity** -kohdassa voit kopioida tai näyttää julkisen avaimesi kohdasta **Public key (npub)**.
- **Device vault** sisältää toiminnon **Change vault password** ja paikallista avainta käyttäville tileille toiminnon **Export encrypted key (ncryptsec)**.
- **Key packages** sisältää toiminnot **Publish** ja **Refresh** kutsuavaimille, joiden avulla muut voivat lisätä sinut keskusteluihin.
- **Security actions** sisältää **Rotate key package now** -toiminnon, joka mitätöi nykyisen paketin ja lähettää uuden. Toiminto ei varmuuskopioi tiliä. **Reveal secret key (nsec)** näyttää paikallisen tilin salaisen avaimen.

Etäallekirjoittajan salaisia avaimia ei voi näyttää tai viedä täällä. Lue [Tilin varmuuskopiointi ja palautus](/docs/using/recovery/linux) ennen salasanojen vaihtamista, laitteiden linkittämistä tai tilien poistamista. Voit vaihtaa tiliä tai valita **Sign out** tai **Sign out and wipe** profiilissasi.

<a id="general-and-appearance"></a>
<a id="appearance--theme"></a>
<a id="appearance--interface"></a>
<a id="appearance--avatars"></a>

## Ulkoasu

- Valitse **Theme**-kohdassa **System**, **Light**, **Dark** tai **Browse themes**. Kun osoitin on teeman päällä, näet sen esikatselun. Siirrä osoitin pois tai paina Escape, niin tallennettu valinta palautuu.
- **Text & size** sisältää asetukset **Message text size** ja **Interface zoom**.
- **Accent color**.
- **Interface** sisältää asetukset **Hand-drawn filter**, **Theme font**, **Emoji style** ja **Scroll speed**.
- **Layout** sisältää **Center the conversation**- ja **Message line limit** -asetukset sekä profiilikuvien muodot. **Never** säilyttää viestit laajennettuina.
- **Sharing**-kohdan **Share this theme** lähettää mukautetun teeman keskusteluun.
- **Accessibility** sisältää asetukset **Reduce motion** ja **Increase contrast**.

## Ilmoitukset

**Desktop alerts** sisältää **Desktop notifications**-, **Desktop alert sound**- ja **Message previews** -asetukset sekä **Send a test notification** -toiminnon. Ääni-, esikatselu- ja testitoimintojen käyttö edellyttää, että **Desktop notifications** on päällä. **In-app sounds** sisältää **Message tones** -asetuksen. Katso [Ilmoitukset](/docs/using/notifications/linux).

<a id="general--messaging"></a>

## Keskustelut

- **Customize composer** määrittää, mitkä pikatoiminnot näkyvät luonnoksen vieressä.
- **Quick reactions** -kohdassa voi määrittää enintään 16 pikareaktiota kohtaan **One-tap reactions**.
- **Custom emoji** -kohdassa voi hallita itse ladattuja emojeja ja selata emojisarjoja valitsemalla **Browse emoji sets**. Sarjojen esikatselu ja tuonti muodostavat yhteyden kuvapalvelimiin.
- **GM button** määrittää, mitä GM-painike lähettää.
- **Folders** järjestää keskustelut ja määrittää niiden automaattisen kansioinnin säännöt. Katso [Viestit](/docs/using/messages/linux).

Enter lähettää viestin ja Shift+Enter lisää rivinvaihdon.

<a id="general--language"></a>
<a id="speech"></a>

## Kieli ja puhe

- **Language and formats** sisältää asetukset **Interface language**, **Time format** ja **Date format**. Sovelluksen käyttöliittymä on saatavilla englanniksi, italiaksi, saksaksi, japaniksi ja koreaksi.
- **Message translation** kääntää saapuvat viestit laitteellasi noin 2,5 Gt:n latauksen jälkeen. Kun otat **Enable local translation** -asetuksen käyttöön, hyväksyt Gemman käyttöehdot ja kiellettyä käyttöä koskevan käytännön. Toiminto on saatavilla vain natiiveissa Linux-koontiversioissa, kuten AppImagessa ja Flatpakissa. Windowsissa ja siirrettävissä tar-paketeissa sivulla lukee **Message translation is available in native Linux builds.**
- **On this device** sisältää asetukset **Speech to text** ja **Read aloud**. Kun otat **Speech to text** -asetuksen käyttöön, näkyviin tulee **Transcription model**, ja kun otat **Read aloud** -asetuksen käyttöön, näkyviin tulee **Speech model**. Kumpikin toimii laitteellasi, kun olet ladannut sen mallin laitteelle. Katso [Kuvat, tiedostot ja ääniviestit](/docs/using/media/linux).

<a id="storage"></a>

## Tietosuoja ja tallennustila

- **Disappearing messages** -kohdan **Default disappearing messages** asettaa ajastimen nykyisellä tilillä luomillesi uusille keskusteluille. Olemassa olevien keskustelujen ajastimet säilyvät.
- **Usage reporting** -kohdan **Share usage and diagnostics** on oletuksena pois päältä. Katso [diagnostiikka](/docs/settings/linux/diagnostics).
- **Media cache** sisältää näkymän **Cached attachments** ja toiminnon **Clear cache**.
- **Data folder** sisältää kohdan **Location** sekä toiminnot **Copy** ja **Open folder**. Windowsissa kansio on `%LOCALAPPDATA%\whitenoise`.
- **Encrypted backups** sisältää kohdat **Back up local data**, **Import a backup** ja **Last backup**.

> **Ennen tyhjentämistä tai tuontia.** Välimuistin tyhjentäminen poistaa paikallisesti välimuistiin tallennetut liitteet. Varmuuskopion tuonti korvaa laitteen asetukset, luonnokset, mukautetut emojit ja teemat. Varmuuskopio ei sisällä tiliavaimia, ryhmien salaustilaa eikä viestihistoriaa. Säilytä erillinen identiteetin varmuuskopio ja lue ensin [palautusopas](/docs/using/recovery/linux).

Linuxissa tietokansio ei välttämättä sisällä kaikkia sovellustiedostoja. Asetukset voivat olla erillisessä asetuskansiossa.

## Yhteys

**Relay status** näyttää yhteyden tilan. **Published outbox relays** ja **Published inbox relays** näyttävät julkaisemasi releluettelot, ja **Republish relay lists** julkaisee ne uudelleen. **Event fetch relays** -releillä avataan linkitettyjä Nostr-tapahtumia. Ne eivät ole keskustelureleitä. Katso [Releet](/docs/settings/relays).

Sivulla ovat myös **Link previews**, **Trusted link sites**, **Location maps**, **Open locations in**, **Open events in** ja **Open git patches in**. Katso [Yksityisyyden hallinta](/docs/using/privacy/linux).

Kohdassa **SOCKS5 proxy** ota **Use a SOCKS5 proxy** käyttöön, kirjoita numeerinen IP-osoite ja portti, valitse **Save** ja käynnistä White Noise uudelleen. **Use username and password** tallentaa tunnistetiedot holviin. Välityspalvelin selvittää releiden nimet, mutta mediapalvelinten tarkistukset käyttävät edelleen paikallista DNS:ää. Ulkoiset selaimet ja muut sovellukset eivät käytä asetusta, eivätkä Windowsin päivitystarkistuksetkaan käytä sitä. Linuxissa AppImagen päivitystarkistukset ovat pois käytöstä, kun välityspalvelin on määritetty.

<a id="general--startup"></a>
<a id="advanced-ai-agents-and-about"></a>

## Lisäasetukset

- **Audit logs** tallentaa ryhmien tarkastuslokitiedostot tälle laitteelle. Asetus on oletuksena pois päältä. Katso [diagnostiikka](/docs/settings/linux/diagnostics).
- **Graphics** sisältää **Renderer**-asetuksen. Jos ikkuna ei piirry oikein, kokeile OpenGL- tai CPU-asetusta ja käynnistä White Noise uudelleen.
- **Startup** sisältää asetukset **Launch at login**, **Start minimized to tray**, **Close to tray** ja **Restore last selected chat on launch**. Ilmoitusalueelle pienennettynä käynnistäminen tulee voimaan seuraavalla käynnistyskerralla. Kun **Close to tray** on päällä, ikkunan sulkeminen jättää White Noisen käyntiin ilmoitusalueelle.
- **AI agents** tarjoaa asennuskehotteita agenttiliittimille. Tarkista kehote ennen sen liittämistä käyttämääsi ja luottamaasi agenttiin. Kehote sisältää aktiivisen tilin julkisen npub-avaimen. Se ei sisällä salaista avainta, eikä White Noise asenna liitintä puolestasi.
- **Developer**-kohdan **Developer mode** lisää **Debug**-näkymän ja **KP inspector** -työkalun. Kehittäjätilaa ei tarvita tavalliseen viestintään.

Windowsissa **Launch at login** lisää `WhiteNoise`-merkinnän käyttäjätilisi käynnistysohjelmiin. Jos siirrät siirrettävän paketin kansiota, poista asetus käytöstä ja ota se uudelleen käyttöön, jotta se osoittaa uuteen sijaintiin.

## Ohje ja sovelluksen tiedot

- **Support**-kohdan **Reach out to support** avaa yksityisen keskustelun White Noisen tuen kanssa. **Keyboard shortcuts** luettelee pikanäppäimet.
- **Troubleshooting** sisältää linkkejä yleisten ongelmien ratkaisuohjeisiin.
- Sovelluksen versio ja **Updates**. Windowsissa ja AppImagessa **Updates** näyttää päivitysten tilan ja toiminnon **Check now**. AppImagessa on myös **Automatically download updates**. Muissa Linux-paketeissa ei ole päivitystoimintoja. Katso [White Noisen päivittäminen](/docs/get-started/install/linux#keep-white-noise-up-to-date).
