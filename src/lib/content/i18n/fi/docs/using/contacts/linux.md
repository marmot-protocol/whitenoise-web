# Yhteystiedot

Sivupalkin **People** näyttää yhteystietosi. Siellä voit avata keskustelun henkilön kanssa tai siirtää yhteystietoluettelosi toiseen asiakasohjelmaan.

Ohje vastaa julkaisua `v2026.11.27-build.2` (katso [yhteensopivuus](/docs/compatibility#linux-and-windows)) ja koskee Windowsia ja Linuxia. Kuvakaappauksissa näkyy Linux-versio `v2026.10.6-build.1` ja keinotekoista testidataa ilman verkkoyhteyttä. Viestien toimitusta eri asiakasohjelmien välillä ja täyttä palautusta ei ole tarkistettu.

## Avaa yhteystieto ja aloita keskustelu

1. Valitse ystävä People-listasta.
2. Tarkista hänen nimensä ja julkinen avaimensa. Sivulla näkyvät myös avainpaketin tila, yhteiset releet ja yhteiset ryhmät, kun ne ovat saatavilla.
3. Valitse **Start chat**.

Voit myös valita Chats-näkymässä **New chat** ja hakea yhteystietoa valitsimesta. Katso [Lähetä viesti](/docs/get-started/first-message/linux).

Näyttönimi ei ole yksilöllinen tunniste. Vertaa henkilön julkista avainta luotettavaksi tietämääsi kanavaa pitkin, ennen kuin luotat tuttuun nimeen tai kuvaan.

## Anna jollekulle yksityinen lempinimi

1. Avaa yhteystieto.
2. Kirjoita lempinimi kenttään **Nickname**.
3. Tallenna painamalla Enter.

Lempinimi muuttaa vain sitä, millä nimellä ystäväsi näkyy sinulle tällä laitteella. Se ei muuta hänen julkaistua Nostr-profiiliaan. Poista lempinimi tyhjentämällä kenttä ja painamalla Enter. Lempinimet säilyvät tällä laitteella, mutta ne sisältyvät yhteystietojen vientiin. Käsittele vietyä tiedostoa yksityisenä.

## Lisää yksityinen muistiinpano ja kuva

> **Ennen uloskirjautumista.** Yksityiset muistiinpanot ja kuvat poistetaan tältä laitteelta, kun kirjaudut ulos tililtä. Asetusten varmuuskopiot eivät sisällä niitä.

1. Avaa yhteystieto ja etsi **PRIVATE NOTE AND PHOTO**.
2. Valitse **Edit private note and photo**.
3. Kirjoita muistiinpano kenttään **Private note** ja valitse vain itsellesi näkyvä kuva toiminnolla **Choose photo** tai **Change photo**. **Remove private photo** poistaa kuvan.
4. Valitse **Save**.

Muistiinpano ja kuva ovat salattuina laiteholvissa. Niitä ei julkaista eikä sisällytetä yhteystietojen vientiin.

## Kopioi tai näytä yhteystiedon julkinen avain

Valitse **IDENTITY**-kohdassa **Copy** avaimen `npub` vierestä tai anna toisen henkilön skannata näkyvä QR-koodi. Jos haluat jakaa oman tilisi, avaa [Profiilisi](/docs/using/profiles/linux#share-your-public-key).

## Vie yhteystiedot

> Viety yhteystietotiedosto on luettavissa White Noisen ulkopuolella. Se sisältää nimet, julkiset avaimet, yksityiset lempinimesi ja estotilan. Tallenna se sopivaan paikkaan ja tarkista se, ennen kuin jaat sen.

1. Avaa **People**.
2. Valitse People-palkin alaosasta **Export CSV** tai **Export JSON**.
3. Valitse tiedoston kohde tallennusikkunassa.

Painikkeet näkyvät, kun sinulla on yhteystietoja. Vienti koskee vain yhteystietoluetteloa. Se ei varmuuskopioi tiliä, viestejä, yksityisiä muistiinpanoja eikä ryhmien salaustilaa.

<figure><a href="/docs/linux/contacts.svg"><img src="/docs/linux/contacts.svg" alt="Aiemman julkaisun tyhjä People-palkki, jossa on yhteystietohaku ja Import contacts -toiminto." loading="lazy" width="365" height="250" /></a><figcaption class="type-small">Aiemman julkaisun People-palkki, jossa on yhteystietohaku ja Import contacts -toiminto. Vientitoiminnot näkyvät, kun luettelossa on yhteystietoja. Suurenna valitsemalla kuva.</figcaption></figure>

## Tuo yhteystiedot

> Tuonti lisää ihmisiä Nostr-yhteystietolistaasi seurantatoimintojen kautta. Julkaistu yhteystietolistasi ei ole yksityinen osoitekirja. Lempinimet ja estotila palautetaan paikallisesti vasta lisätyille tietueille.

1. Avaa **People** ja valitse palkin alaosasta **Import contacts**.
2. Valitse yhteystietojen `.csv`- tai `.json`-vienti.
3. Odota ilmoitusta **Contacts imported:**, jossa näkyvät lisättyjen, ohitettujen ja epäonnistuneiden yhteystietojen määrät.

Olemassa olevat yhteystiedot ja julkisten avainten kaksoiskappaleet ohitetaan ja jätetään ennalleen. Tuodut nimet eivät korvaa kenenkään julkaistua profiilinimeä, joka haetaan Nostr-verkosta.

Käytä White Noisen työpöytäsovelluksesta vietyä tiedostoa esimerkkinä muodosta. CSV-tiedoston otsikkorivin on oltava täsmälleen `name,npub,nickname,blocked`, ja blocked-sarakkeen arvojen on oltava `true` tai `false`. JSON-tiedostossa on oltava taulukko tietueista, joiden ainoat kentät ovat `name`, `npub` ja `nickname` (merkkijonoja) sekä `blocked` (totuusarvo). Jokaisen julkisen avaimen on oltava kelvollinen `npub`.

Jos tuonti epäonnistuu, korjaa ilmoituksessa mainittu tietue ja yritä tuontia uudelleen. Jos kyse on relevirheestä, tarkista **Settings > Connection** oppaasta [Linuxin ja Windowsin asetukset](/docs/settings/linux#connection) ennen uutta yritystä. Jo lisätyt yhteystiedot ohitetaan.

## Poista tai estä joku

> Yhteystiedon poistaminen muuttaa julkaistua yhteystietolistaasi. Se ei poista kumpaakaan teistä ryhmistä, joissa jo olette yhdessä.

Valitse yhteystietosivulla **Remove contact**, lue **Remove this contact?** ja vahvista valitsemalla **Remove**.

Esto on erillinen paikallinen toiminto. Piilota henkilön viestit ja estä suora viestintä hänen kanssaan valitsemalla **Block** ja vahvistamalla. Esto ei julkaise mitään. **Unblock** poistaa eston. Esto ei poista henkilöä yhteisestä ryhmästä eikä hävitä hänen jo saamiaan viestejä. Katso [Yksityisyyden hallinta](/docs/using/privacy/linux).

## Aiheeseen liittyvää

- [Profiilisi](/docs/using/profiles/linux)
- [Ryhmät](/docs/using/groups/linux)
- [Yksityisyyden hallinta](/docs/using/privacy/linux)
