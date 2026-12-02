# Yhteystiedot

Avaa **Yhteystiedot**, jos haluat selata **Henkilöt**-listaa, aloittaa keskustelun tai siirtää yhteystietolistan sovelluksesta toiseen.

Teksti noudattaa [tarkistettua Linux-lähdettä](/docs/compatibility#linux). Englanninkielinen kuva on versiosta `v2026.10.6-build.1` ja suomenkielinen kuva versiosta v2026.11.28-build.1. Molemmissa on synteettistä offline-dataa. Käyttöliittymä voi vaihdella versiosta toiseen; viestien lähettämistä eri sovellusten välillä ja täyttä palautusta ei ole varmistettu.

## Avaa yhteystieto ja aloita keskustelu

1. Valitse henkilö Henkilöt-listasta.
2. Tarkista hänen nimensä ja julkinen avaimensa. Sivulla näkyvät myös avainpaketin tila, yhteiset releet ja yhteiset ryhmät, kun ne ovat saatavilla.
3. Napsauta **Aloita keskustelu**.

Voit myös käyttää Keskustelut-näkymän **Uusi keskustelu** -toimintoa ja hakea yhteystietovalitsimesta. Katso [Lähetä viesti](/docs/get-started/first-message/linux).

Näyttönimi ei ole yksilöllinen tunniste. Vertaa henkilön julkista avainta luotettavaksi tietämääsi kanavaa pitkin, ennen kuin luotat tuttuun nimeen tai kuvaan.

## Anna jollekulle yksityinen lempinimi

1. Avaa yhteystieto.
2. Kirjoita nimi kenttään **Lempinimi**.
3. Tallenna painamalla Enter.

Lempinimi muuttaa nimen omassa sovelluksessasi, ei henkilön julkaistua Nostr-profiilia. Poista lempinimi tyhjentämällä kenttä ja painamalla Enter. Lempinimet ovat vain paikallisia, mutta yhteystietojen viennit sisältävät ne, joten älä jaa vientiä ikään kuin se sisältäisi vain julkisia tietoja.

## Kopioi tai näytä yhteystiedon julkinen avain

Napsauta **Kopioi** `npub`-kohdan vieressä tai napsauta **Show as QR** (näytä QR-koodina), jos haluat näyttää henkilön koodin. Jos haluat jakaa oman tilisi, avaa [Profiilisi](/docs/using/profiles/linux#share-your-public-key).

## Vie yhteystiedot

> Viety yhteystietotiedosto on luettavissa White Noisen ulkopuolella. Se sisältää nimet, julkiset avaimet, yksityiset lempinimesi ja estotilan. Tallenna se sopivaan paikkaan ja tarkista se, ennen kuin jaat sen.

1. Avaa Yhteystiedot.
2. Napsauta yhteystietopalkin alareunassa **Vie CSV** tai **Vie JSON**.
3. Valitse tiedoston kohde tallennusikkunassa.

Nämä painikkeet näkyvät, kun sinulla on yhteystietoja. Tämä on yhteystietolistan vienti, ei tilisi, viestiesi tai ryhmän salaustilan varmuuskopio.

<figure><a href="/docs/linux/contacts.svg"><img src="/docs/linux/contacts.svg" alt="Tyhjä Henkilöt-palkki, jossa näkyvät Hae yhteystietoja -kenttä ja Tuo yhteystietoja -painike." loading="lazy" width="365" height="250" /></a><figcaption class="type-small">Henkilöt-palkki sisältää yhteystietohaun ja Tuo yhteystietoja -painikkeen. Vientipainikkeet tulevat näkyviin, kun yhteystietoja on. Suurenna kuva valitsemalla se.</figcaption></figure>

## Tuo yhteystiedot

> Tuonti lisää ihmisiä Nostr-yhteystietolistaasi seurantatoimintojen kautta. Julkaistu yhteystietolistasi ei ole yksityinen osoitekirja. Lempinimet ja estotila palautetaan paikallisesti vasta lisätyille tietueille.

1. Avaa Yhteystiedot ja napsauta palkin alareunassa **Tuo yhteystietoja**.
2. Valitse yhteystietojen `.csv`- tai `.json`-vienti.
3. Odota tulosta, joka kertoo, kuinka monta yhteystietoa lisättiin tai ohitettiin ja monenko tuonti epäonnistui.

Olemassa olevat yhteystiedot ja kaksoiskappaleina olevat julkiset avaimet ohitetaan eikä niitä ylikirjoiteta. Tuodut nimet eivät korvaa henkilön julkaistua profiilinimeä, joka haetaan Nostrista.

Käytä White Noise Linuxin vientiä mallina. CSV-tiedostoissa on oltava täsmälleen otsikkorivi `name,npub,nickname,blocked`, ja blocked-sarakkeessa `true` tai `false`. JSON-tiedostoissa on oltava taulukko tietueita, jotka sisältävät täsmälleen `name`, `npub`, `nickname` (merkkijonoja) ja `blocked` (totuusarvo). Jokaisen julkisen avaimen on oltava kelvollinen `npub`.

Jos tuonti epäonnistuu, korjaa mainittu tietue ja tuo uudelleen. Relevirheen yhteydessä tarkista [Linuxin asetukset](/docs/settings/linux), ennen kuin yrität uudelleen; jo lisätyt yhteystiedot ohitetaan.

## Poista tai estä joku

> Yhteystiedon poistaminen muuttaa julkaistua yhteystietolistaasi. Se ei poista kumpaakaan teistä ryhmistä, joissa jo olette yhdessä.

Valitse yhteystietosivulla **Poista yhteystieto** ja vahvista **Poista**.

Estäminen on erillinen paikallinen toiminto. Valitse **Estä** ja vahvista, jos haluat piilottaa henkilön viestit ja estää kahdenkeskiset viestit hänen kanssaan. Esto ei julkaise mitään. **Poista esto** kumoaa sen. Esto ei poista henkilöä yhteisestä ryhmästä eikä poista viestejä, jotka hän on jo vastaanottanut; katso [Yksityisyyden hallinta](/docs/using/privacy/linux).

## Aiheeseen liittyvää

- [Profiilisi](/docs/using/profiles/linux)
- [Ryhmät](/docs/using/groups/linux)
- [Yksityisyyden hallinta](/docs/using/privacy/linux)
