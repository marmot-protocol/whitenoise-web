# Releet

Releiden avulla profiilisi voi julkaista tietoja, vastaanottaa keskustelukutsuja ja toimittaa viestejä. Jokaisella profiililla on omat releasetuksensa. Muiden ihmisten sovellukset lukevat julkaistut relelistasi selvittääkseen, mistä sinut tavoittaa, joten jos nämä listat puuttuvat, ihmiset eivät ehkä voi kutsua sinua.

## Releiden roolit

| Rooli | Androidin nimi | iOS:n nimi | Tarkoitus |
|---|---|---|---|
| Julkaisu | Missä julkaisen (Profiili) | Tilin releet | Julkaisee profiilisi ja tiedot siitä, miten sinut tavoittaa. Muokkaukset julkaistaan NIP-65-relelistanasi. |
| Vastaanotto | Missä vastaanotan (Inbox) | Saapuvien viestien releet | Paikka, johon ihmiset lähettävät sinulle keskustelu- ja ryhmäkutsuja. Muokkaukset julkaistaan saapuvien viestien relelistanasi. |

Alla olevat Androidin ja iOS:n relehallintalaitteet vaativat wss://-URL-osoitteita. Windowsin ja Linuxin relehallintalaitteista kerrotaan oppaassa [Linuxin ja Windowsin asetukset](/docs/settings/linux). Katso myös [macOS-asetukset](/docs/settings/macos#relays).

## Android

<figure><a href="/docs/android/relays.svg"><img src="/docs/android/relays.svg" alt="Releet-näkymä, jossa julkaistut Missä julkaisen- ja Missä vastaanotan -listat on korostettu, viisi profiilin relettä ja Lisää rele." loading="lazy" width="1080" height="2160" /></a><figcaption class="type-small">Relelistat näyttää, onko Missä julkaisen ja Missä vastaanotan julkaistu. Profiilin releet luettelee jokaisen releen, jota tämä profiili käyttää. Suurenna kuva valitsemalla se.</figcaption></figure>

Avaa **Asetukset > Tili > Releet**. **Relelistat** näyttää, onko listasi julkaistu, ja **Profiilin releet** luettelee jokaisen releen, jota tämä profiili käyttää. Avaa **Rele** napauttamalla relettä; näkymässä näkyvät sen osoite ja **Käyttö**-roolit.

### Lisää rele

1. Napauta **Lisää rele**.
2. Anna yksilöllinen URL-osoite, joka alkaa merkeillä wss://.
3. Valitse kohdassa **Käyttö** vähintään yksi rooli ja tallenna.

### Poista rele

Avaa rele ja napauta **Poista rele**, ja vahvista. Tämä profiili lakkaa käyttämästä relettä, ja olemassa olevat keskustelut säilyttävät omat releensä. Jos rele on roolin ainoa rele, **Poista rele** ei ole käytettävissä ja näkymä pyytää lisäämään ensin toisen releen kyseiselle roolille.

### Relelistat

Tila voi olla Julkaistu, Puuttuu tai Tila ei saatavilla. **Päivitä julkaistut listat** tarkistaa tilan uudelleen. **Julkaise puuttuvat listat** julkaisee puuttuvat listat, jotta muut tietävät, miten sinut tavoittaa. Jos julkaisu epäonnistuu, releasetuksesi säilyvät.

Rele, jossa lukee **Vaatii huomiota**, tuotiin osoitteella, joka ei ole suojattu wss://-osoite tai jota ei voi käyttää. Sen roolimääritykset säilytettiin tuonnissa. Lisää suojattu korvaaja tai poista tuotu rele.

Tuotu .onion-rele on merkitty tekstillä **Vaatii Torin**. White Noise ei yhdistä Torin kautta, joten se ohittaa kyseisen releen. Listojen muokkaaminen täällä julkaisee ne uudelleen ilman sitä.

### Kutsujen välitys

**Kutsujen välitys** tarkistaa listan **Missä vastaanotan** releet. **Tarkista saapuvien viestien releet** pyytää kutakin relettä etsimään kutsuja kuten kutsun lähettäjä, eikä muuta mitään. Kunkin releen kohdalla näkyy sitten **Vahvistettu saapuville viesteille**, **Ei vahvistettu saapuville viesteille** tai **Kieltäytyi välittämästä kutsujasi**.

Jos kutsut eivät ehkä tavoita sinua, näet varoituksen, kuten **Vain yksi saapuvien viestien rele** tai **Osa saapuvien viestien releistä kieltäytyi**. Voit korjata saapuvien viestien listan valinnoilla **Lisää varalle saapuvien viestien rele**, **Lisää saapuvien viestien rele** ja **Poista saapuvien viestien listalta**. Muutokset julkaistaan vasta vahvistuksen jälkeen. Jos poistamasi rele on myös listalla **Missä julkaisen**, se pysyy siellä.

### Palauta oletukset

> **Varoitus:** **Palauta oletusreleet** korvaa tämän profiilin relelistan ja roolimääritykset oletuksilla, ja mukautetut releesi poistetaan.

### Tukikeskustelu

**Keskustele White Noisen tiimin kanssa** kohdassa **Asetukset > Ohjeet ja tuki** edellyttää, että profiililla on julkaistu saapuvien viestien rele. Jos tukinäkymässä lukee **Profiilin releet vaativat huomiota**, napauta **Avaa releet**.

## iOS

Kuva esittää aiempaa paikallista iOS-simulaattorin koontiversiota, ei App Store -ohjelmatiedostoa. Katso [iPhonen kuvaustiedot](/docs/compatibility#iphone).

<figure><a href="/docs/ios/relays.svg"><img src="/docs/ios/relays.svg" alt="iOS:n Releet-näkymä, jossa näkyvät Tilin releet ja Saapuvien viestien releet sekä Lisää rele -toiminnot." loading="lazy" width="1206" height="2120" /></a><figcaption class="type-small">Tilin releillä ja Saapuvien viestien releillä on erilliset listat. Nämä ovat tämän synteettisen profiilin esimerkkiosoitteita, eivät taattuja oletuksia. Suurenna kuva valitsemalla se.</figcaption></figure>

Avaa **Asetukset > Releet**. Tyhjässä listassa lukee Releitä ei ole julkaistu.

1. Napauta kohdassa **Tilin releet** tai **Saapuvien viestien releet** **Lisää rele**.
2. Anna releen URL-osoite, joka alkaa merkeillä wss://, ja napauta sitten **Lisää**.

Poista rele pyyhkäisemällä sitä vasemmalle ja poistamalla se tai napauttamalla **Muokkaa** ja käyttämällä poistotoimintoja. Jokaiseen listaan on jäätävä vähintään yksi rele, joten White Noise näyttää tekstin **Pidä vähintään yksi rele.**, jos yrität poistaa viimeisen.

**Julkaistut relelistat** sisältää laajennettavat **NIP-65**- ja **Saapuvien viestien releet** -rivit, joilla näkyvät kussakin listassa julkaistut releet ja lukumäärä. Alatunnisteessa lukee **Kaikki relelistat on julkaistu.**, tai siinä nimetään puuttuvat listat ja pyydetään lisäämään rele niiden julkaisemiseksi. Jos näkymä ei lataudu, napauta **Yritä uudelleen**.

Kun kirjaudut sisään, White Noise tarkistaa tämän profiilin relelistat ja voi ehdottaa muutoksia ennen kuin jatkat. Poistettavaksi ehdotetun releen kohdalla voi näkyä syy, kuten ”Tämä rele on maksullinen.”, ”Tämä rele vaatii kirjautumista, jota White Noise ei pysty sille antamaan.” tai ”Tämä rele ei ole enää toiminnassa.” Jos tarkistus jäi kesken, ehdotuksen tallentaminen kysyy **Tallennetaanko ilman täyttä tarkistusta?**. **Tallenna silti** julkaisee muutoksen, ja siihen sisältyvät toimimattomat releet voivat estää muita löytämästä sinua tai tavoittamasta saapuvien viestien laatikkoasi. Jos rele rajoittaa tarkistusta, odota hetki ja yritä uudelleen.

## Kutsuavaimet

Kutsuavaimet, joita kutsutaan myös avainpaketeiksi, julkaistaan releissä, jotta muut voivat lisätä sinut ryhmiin. Katso [Henkilöllisyys ja avaimet](/docs/settings/identity) ja Ryhmät: [Android](/docs/using/groups/android), [iOS](/docs/using/groups/ios), [macOS](/docs/using/groups/macos) tai [Windows ja Linux](/docs/using/groups/linux).
