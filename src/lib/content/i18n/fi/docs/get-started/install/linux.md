# Asenna White Noise ja ota se käyttöön

White Noisen Linux-sovelluksesta on saatavilla x86-64-AppImage ja Flatpak-paketti sekä siirrettävät tarball-paketit x86-64:lle ja ARM64:lle. Valitse prosessorillesi sopiva paketti, luo laitteelle salasanalla suojattu holvi ja lisää Nostr-tili.

Teksti noudattaa [tarkistettua Linux-lähdettä](/docs/compatibility#linux). Kuvakaappaukset ovat versiosta `v2026.10.6-build.1`, ja niissä on synteettistä offline-dataa. Painikkeet ja valikot voivat poiketa kuvatuista. Sovellusten välistä viestintää ja täyttä palautusta ei ole varmistettu.

## Hanki sovellus

Avaa projektin [GitHub-julkaisut](https://github.com/marmot-protocol/whitenoise-linux/releases). Lataa yksi paketti, älä kaikkia kolmea muotoa.

ARM64-käyttäjien tulee käyttää ARM64-tarballia, ei x86-64-AppImagea tai Flatpakia. Tarkistetuissa julkaisuohjeissa ei ole 32-bittistä Linux-pakettia eikä takuuta musl- tai Alpine-yhteensopivuudesta.

### AppImage

AppImage on vain x86-64:lle ja sisältää omat kirjastonsa, fonttinsa ja emojinsa. Japaninkielinen teksti vaatii järjestelmän Noto Sans CJK -fontin: asenna `noto-fonts-cjk` Archilla tai `fonts-noto-cjk` Debianilla ja Ubuntulla.

Tee AppImagesta suoritettava ja käynnistä se kansiossa, jossa lataus on. Alla olevat jokerimerkkikomennot olettavat, että kansiossa on vain yksi vastaava lataus:

```sh
chmod +x WhiteNoise-*-x86_64.AppImage
./WhiteNoise-*-x86_64.AppImage
```

### Flatpak

Flatpak-paketti on vain x86-64:lle. Se vaatii Flatpakin ja GNOME 50 -ajoympäristön, jota paketti käyttää.

Asenna ladattu paketti käyttäjätilillesi ja käynnistä se sitten:

```sh
flatpak install --user WhiteNoise-*-x86_64.flatpak
flatpak run dev.ipf.whitenoise
```

Flatpak säilyttää sovelluksen tiedot hakemistossa `~/.var/app/dev.ipf.whitenoise/`. Asetus **Käynnistä kirjautuessa** toimii hiekkalaatikon ulkopuolella.

### Siirrettävä tarball

Siirrettävä tarball vaatii glibc 2.39:n tai uudemman. Lataa x86-64:lle `WhiteNoise-<version>-linux-amd64.tar.gz` tai ARM64:lle `WhiteNoise-<version>-linux-arm64.tar.gz`.

Pura koko arkisto arkistonhallinnalla ja pidä sen tiedostot yhdessä. Avaa purettu kansio ja suorita sen ylätason `whitenoise`-skripti. Älä käynnistä sisäistä binääritiedostoa, jos olet erottanut sen paketin mukana tulevista resursseista.

”Siirrettävä” kuvaa pakettia, eikä se lupaa, että tilin tiedot pysyvät suoritettavan tiedoston vieressä. Sovelluksen tietohakemisto näkyy kohdassa **Asetukset > Storage > Sijainti** (Storage = tallennustila).

## Luo laitteen holvi

> **Ennen kuin jatkat:** Holvin salasanaa ei voi nollata niin, että salaisuutesi säilyvät. Säilytä salasana turvallisessa paikassa. Sen menettäminen voi estää tämän laitteen avainten ja salattujen tietojen käytön, vaikka sinulla olisi yhä asetusten varmuuskopio.

1. Avaa White Noise. Uusi asennus pyytää valitsemaan salasanan.
2. Anna ainutlaatuinen salasana kenttään **Salasana** ja toista se kentässä **Vahvista salasana**.
3. Valitse **Jatka**. Jos vahvuustarkistus hylkää salasanan, käytä toisiinsa liittymättömiä sanoja tai salasanojen hallintaohjelman salasanaa.

Salasanan vahvuustarkistus toimii offline-tilassa. Se ei vaadi tiettyä merkkiluokkien yhdistelmää. Myöhemmillä käynnistyskerroilla näkyy **Avaa lukitus**, joka vaatii tämän laitteen holvin salasanan. Salasana on eri asia kuin Nostr-identiteettisi yksityinen avain tai salasana, jonka valitset viedylle varmuuskopiolle.

<figure><a href="/docs/linux/vault-setup.svg"><img src="/docs/linux/vault-setup.svg" alt="Holvin salasanan asetus, jossa molemmat salasanakentät ovat tyhjiä." loading="lazy" width="990" height="625" /></a><figcaption class="type-small">Holvin asetusnäkymä. Sanamuodosta huolimatta kaikki asetustiedostot eivät ole salattuja; katso <a href="/docs/using/privacy/linux#understand-what-is-stored-locally">yksityisyysopas</a>. Suurenna kuva valitsemalla se.</figcaption></figure>

## Lisää tili

Kirjautumisnäkymässä on neljä vaihtoehtoa:

- **Generate a new key** (luo uusi avain) luo Nostr-identiteetin ja julkaisee aloitusprofiilin. Julkaistut profiilitiedot ja profiilikuvat ovat julkisia. Muokkaa niitä myöhemmin sivulla [Profiilisi](/docs/using/profiles/linux).
- **I have an nsec** (minulla on nsec) tuo olemassa olevan yksityisen avaimen. Liitä `nsec1...`-arvo ja valitse **Jatka**. `npub` on julkinen eikä sillä voi kirjautua sisään.
- **Yhdistä bunker-linkillä** hyväksyy `bunker://`-linkin, jonka NIP-46-etäallekirjoittajasi antaa. Valitse **Jatka**, pidä allekirjoittaja auki ja hyväksy sen pyynnöt siellä.
- **Muodosta pari etäallekirjoittajan kanssa** pyytää allekirjoittajan käyttämän releen osoitteen, esimerkiksi `wss://...`. Valitse **Luo parituslinkki** ja skannaa sitten näkyvä koodi allekirjoittajassasi tai käytä **Kopioi parituslinkki** -toimintoa saadaksesi sen `nostrconnect://`-linkin. Hyväksy yhteys ja pyydetyt allekirjoitukset allekirjoittajassa.

Paikallinen tili säilyttää yksityisen avaimensa tämän laitteen salatussa holvissa. Etäallekirjoittajan tili säilyttää identiteetin yksityisen avaimen allekirjoittajassa; White Noise tallentaa asiakasistunnon avaimet ja laitekohtaiset avaimet holviin. Etäallekirjoittajan yksityistä avainta ei voi näyttää eikä viedä. Säilytä erillinen varmuuskopio kyseisessä allekirjoittajassa.

Kirjautumisnäkymän **Tuo varmuuskopio** tuo Linuxin asetusten varmuuskopion, ei tilin tai viestihistorian varmuuskopiota. Jos sinulla on salattu `ncryptsec`-identiteettivarmuuskopio, lue [Tilin varmuuskopiointi ja palautus](/docs/using/recovery/linux), ennen kuin poistat vanhan asennuksesi.

Jos kirjautuminen epäonnistuu, lue virheilmoitus ja käytä **Kopioi virhe** -toimintoa, jos tarvitset apua. Etäyhteydet voivat tarjota vaihtoehdot **Tarkista allekirjoittajan hyväksyntälinkki** tai **Peruuta yhteys**. Älä luo uutta avainta palauttaaksesi identiteetin, jota jo käytät.

<figure><a href="/docs/linux/sign-in.svg"><img src="/docs/linux/sign-in.svg" alt="Linuxin kirjautumisvaihtoehdot paikallisille avaimille ja etäallekirjoittajille." loading="lazy" width="990" height="548" /></a><figcaption class="type-small">Valitse paikallinen avain tai etäallekirjoittaja, kun olet avannut laitteen holvin lukituksen. Suurenna kuva valitsemalla se.</figcaption></figure>

## Viimeistele yhteyden muodostus

Tyhjällä Keskustelut-sivulla **Get started** (Aloita) tarkistaa releyhteyden, julkaistun avainpakettisi ja ensimmäisen keskustelusi. Valitse odottavan tarkistuksen kohdalla **Tarkista nyt** ja valitse **Julkaise**, jos avainpakettia ei ole julkaistu. Avainpakettien avulla muut voivat kutsua sinut.

Ennen laitteen vaihtamista tai tilin poistamista [varmuuskopioi sen identiteetti](/docs/using/recovery/linux). Noudata sitten ohjetta [Lähetä viesti](/docs/get-started/first-message/linux).
