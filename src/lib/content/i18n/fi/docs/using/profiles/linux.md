# Profiilisi

Muokkaa julkista Nostr-profiiliasi ja valitse, mitä tiliä käytät White Noisen Linux-sovelluksessa.

Teksti noudattaa [tarkistettua Linux-lähdettä](/docs/compatibility#linux). Englanninkielinen kuva on versiosta `v2026.10.6-build.1` ja suomenkielinen kuva versiosta v2026.11.28-build.1. Molemmissa on synteettistä offline-dataa. Painikkeet ja valikot voivat poiketa kuvatuista. Sovellusten välistä viestintää ja täyttä palautusta ei ole varmistettu.

> Profiilitietosi ja kuvasi ovat julkisia. Profiilikuva ladataan julkisesti Blossomiin, eikä sitä lähetetä salattuna keskustelun liitteenä. Julkaise vain tietoja, jotka haluat muiden näkevän.

## Muokkaa tietojasi

1. Avaa **Profiilisi** siirtymispalkista.
2. Tarkista tililuettelossa tili, jossa lukee **AKTIIVINEN**.
3. Napsauta **Muokkaa profiilia**.
4. Täytä **NÄYTTÖNIMI** ja halutessasi **TIETOJA**, **NIP-05** (`name@example.com`) ja **LIGHTNING** (`you@wallet.com`). Julkaisu vaatii näyttönimen.
5. Napsauta **Publish changes** (julkaise muutokset) tai paina Enter.

Siirry kenttien välillä Tab-näppäimellä. **Peruuta** tai Escape poistuu tekstin muokkauksesta julkaisematta luonnosta.

<figure><a href="/docs/linux/profile.svg"><img src="/docs/linux/profile.svg" alt="Kuvitteellinen Tame Badger -profiili, jossa on Muokkaa profiilia ja julkisen avaimen QR-koodi." loading="lazy" width="1050" height="758" /></a><figcaption class="type-small">Profiilin muokkaus ja julkisen avaimen jakaminen kuvitteellisella offline-tilillä. Tämä ei esittele profiilin julkaisua. Suurenna kuva valitsemalla se.</figcaption></figure>

## Vaihda kuvasi

Napsauta profiilia muokatessasi **Vaihda kuva** tai profiilin avataria ja valitse sitten kuva tietokoneeltasi. Sovellus lähettää ja julkaisee kuvan erillään tekstilomakkeesta; tekstimuutosten peruuttaminen ei kumoa tätä lähetystä. Odota, kunnes **Uploading picture** (kuvaa lähetetään) poistuu näkyvistä.

Jos tiedostoa ei voi lukea tai purkaa, valitse toinen kuva. Jo julkaistun kuvan kopiot voivat säilyä muilla palvelimilla, vaikka vaihtaisit kuvan.

## Jaa julkinen avaimesi

Napsauta profiilin **IDENTITEETTI**-kortissa **Kopioi** `npub`-kohdan vieressä tai anna jonkun skannata näkyvä QR-koodi. Julkinen avain tunnistaa tämän tilin, vaikka vaihtaisit sen nimeä tai kuvaa.

Jaa julkinen `npub`, älä yksityistä `nsec`-avainta. Yksityisen avaimen asetuksista kerrotaan sivulla [Linuxin asetukset](/docs/settings/linux).

## Vaihda tiliä

Napsauta toista tiliä profiilin tililuettelossa. Voit myös napsauttaa vasemman palkin avataria avataksesi **Tilit**-vaihtimen ja valita tilin siellä.

Paikallisen avaimen tilejä ja etäallekirjoittajan tilejä voi käyttää rinnakkain. Yhdistetyt tilit vastaanottavat viestejä edelleen taustalla. Sovellus avaa tavallisesti viimeksi käyttämäsi tilin; jos kyseinen tili käyttää etäallekirjoittajaa, sovellus avaa ensin paikallisen tilin odottaessaan yhteyttä allekirjoittajaan.

Tarkista aktiivinen tili, ennen kuin muokkaat profiilia tai lähetät viestin. Tilin vaihtaminen tyhjentää kaikkien keskustelujen hakulausekkeen ja tulokset.

## Lisää toinen tili

1. Napsauta **Lisää tili** profiilin tililuettelossa tai Tilit-vaihtimessa.
2. Valitse **I have an nsec** (minulla on nsec), **Generate a new key** (luo uusi avain), **Yhdistä bunker-linkillä** tai **Muodosta pari etäallekirjoittajan kanssa**.
3. Vie kirjautuminen loppuun. Jos käytät etäallekirjoittajaa, pidä se auki ja hyväksy siinä yhteys ja pyydetyt allekirjoitukset.

[Linuxin käyttöönotto-opas](/docs/get-started/install/linux) kattaa tilin luomisen ja kirjautumisen. Etäallekirjoittajan yksityinen avain pysyy kyseisessä allekirjoittajassa, eikä sitä voi näyttää tai viedä White Noisesta.

## Kirjaudu ulos tai poista tili

**Kirjaudu ulos** profiilisivulla säilyttää paikallisen tilin avaimet tämän laitteen holvissa. Etäallekirjoittajan kohdalla se poistaa tallennetun allekirjoittajaistunnon ja yrittää etäuloskirjautumista; pidä allekirjoittaja saatavilla yhdistääksesi uudelleen. Lue vahvistus ennen jatkamista.

> **Remove account** (poista tili) toimii eri tavalla. Roskakoripainike poistaa kyseisen tilin avaimet ja keskustelut tältä laitteelta. Sitä ei voi perua. Muut ryhmän jäsenet näkevät tilin edelleen jäsenenä; tilin poistaminen ei poista sitä ryhmistä. Lue [Tilin varmuuskopiointi ja palautus](/docs/using/recovery/linux), ennen kuin poistat mitään, mitä haluat säilyttää.

Jos haluat poistaa tilin, napsauta sen roskakoripainiketta tililuettelossa tai Tilit-vaihtimessa ja vahvista **Poista**.

## Aiheeseen liittyvää

- [Yhteystiedot](/docs/using/contacts/linux)
- [Linuxin asetukset](/docs/settings/linux)
- [Tilin varmuuskopiointi ja palautus](/docs/using/recovery/linux)
