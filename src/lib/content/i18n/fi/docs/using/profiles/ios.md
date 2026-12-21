# Profiilisi

Profiilissasi ovat nimesi, vahvistettu Nostr-osoitteesi ja lyhyt esittelyteksti. Muut näkevät nämä tiedot, kun he löytävät sinut tai keskustelevat kanssasi, joten pidä niitä julkisina.

<figure><a href="/docs/ios/profile.svg"><img src="/docs/ios/profile.svg" alt="Emerald Flounderin profiili, jossa on Nimi, tyhjä Vahvistettu Nostr-osoite ja tyhjä Tietoja." loading="lazy" width="1206" height="2100" /></a><figcaption class="type-small">Profiili-näkymä näyttää julkiset tietosi. Tässä esimerkissä käytetään kuvitteellista nimeä. Suurenna kuva valitsemalla se.</figcaption></figure>

## Muokkaa tietojasi

1. Avaa **Profiili** ja napauta **Muokkaa**.
2. Päivitä **Nimi**, **Vahvistettu Nostr-osoite** (osoite, kuten name@example.com) ja **Tietoja**.
3. Tallenna muutokset napauttamalla **Valmis** tai hylkää ne napauttamalla **Peruuta**.

<figure><a href="/docs/ios/edit-profile.svg"><img src="/docs/ios/edit-profile.svg" alt="Muokattava Profiili-lomake, jossa on Peruuta, Valmis, Lisää kuva ja julkisen profiilin ilmoitus." loading="lazy" width="1206" height="2340" /></a><figcaption class="type-small">Muokkaa julkisia tietojasi ja valitse sitten Valmis tallentaaksesi tai Peruuta hylätäksesi. Suurenna kuva valitsemalla se.</figcaption></figure>

Odotettu tulos: Profiili-näkymä näyttää päivitetyt tietosi. Jos White Noise ilmoittaa **Profiiliasi ei voitu tallentaa**, tarkista yhteytesi ja napauta **Yritä uudelleen**. Jos se ilmoittaa **Profiiliasi ei voitu ladata**, lataa se uudelleen napauttamalla **Yritä uudelleen**.

## Jaa profiilisi

1. Napauta **Asetukset**-näkymässä yläreunan profiilikorttia (kuvasi ja nimesi sekä QR-kuvake), niin **Jaa ja yhdistä** aukeaa.
2. Vaihda **Tila**-valitsimella tilojen **Jaa** ja **Yhdistä** välillä. Tilassa **Jaa** QR-koodisi näkyy kuvatekstillä **Skannaa ja yhdistä.**
3. Napauta oikeassa yläkulmassa olevaa **Jaa profiili** -painiketta ja valitse sitten **Jaa profiilin URL** tai **Jaa profiilikuva**.

<figure><a href="/docs/ios/share-profile.svg"><img src="/docs/ios/share-profile.svg" alt="Jaa-välilehti, jossa synteettisen profiilin julkinen npub ja Skannaa ja yhdistä -QR-koodi." loading="lazy" width="1206" height="2340" /></a><figcaption class="type-small">Näytä julkisen profiilisi QR-koodi yhdistääksesi. Kuvassa oleva identiteetti on vain esimerkki. Suurenna kuva valitsemalla se.</figcaption></figure>

Edistymisilmaisin näkyy, kun White Noise valmistelee profiilikuvaa. Jos jakaminen epäonnistuu, White Noise pyytää yrittämään uudelleen.

## Vaihda profiilia tai lisää profiileja

Avaa **Asetukset**. Profiilikortin alla oleva profiilinhallintarivi riippuu siitä, montako muuta profiilia on kirjautuneena tällä laitteella:

- Kun vain nykyinen profiilisi on kirjautuneena, rivillä lukee **Lisää profiili**. Napauta sitä lisätäksesi toisen profiilin.
- Kun yksi tai useampi muu profiili on kirjautuneena, rivillä näkyvät niiden kuvat ja teksti **Vaihda profiilia**. Napauta sitä ja valitse sitten kirjautunut profiili tai napauta **Lisää profiili**.

## Kirjaudu ulos

1. Napauta **Asetukset**-näkymässä **Kirjaudu ulos**.
2. Jätä **Tyhjennä paikalliset tiedot** pois päältä ja napauta **Kirjaudu ulos**.

Odotettu tulos: olet kirjautunut ulos, ja tämä profiili ja sen keskustelut säilyvät tällä laitteella. Jos muita profiileja on kirjautuneena, valitse yksi jatkaaksesi tai napauta **Lisää profiili**. Kun myöhemmin avaat tervetulonäkymässä **Kirjaudu sisään**, tämä profiili näkyy kohdassa **Valmis kirjautumaan**. Sen **Kirjaudu sisään** -painike vaatii edelleen profiilin yksityisen avaimen. Jos haluat käyttää toista avainta, napauta **Kirjaudu sisään toisella tilillä**.

Jos haluat poistaa tältä laitteelta myös tämän profiilin keskustelut, median ja salaisen avaimen, kytke **Tyhjennä paikalliset tiedot** päälle, kirjoita profiilin nimi kohtaan **Profiilin nimi** ja napauta **Kirjaudu ulos ja poista tiedot**. Ilman muita yhdistettyjä laitteita poistut ryhmistäsi ja tarvitset uudet kutsut liittyäksesi uudelleen. Jos tällä profiililla on muita yhdistettyjä laitteita, ne pysyvät niissä keskusteluissa, joissa ne ovat, ja viimeistelevät tämän laitteen poistamisen niistä, ja sinä poistut vain muista keskusteluista. Keskusteluista poistuminen voi kestää jopa minuutin. Muut yhdistetyt laitteesi poistavat tämän laitteen keskusteluistaan noin 30 sekunnissa. Pidä White Noise auki, kunnes siivous on valmis. Jos osa siivouksesta epäonnistuu, **Siivouksen tiedot** listaa, mitä poistettiin ja mitä voi olla jäljellä.

## Poista profiili

> **Varoitus:** **Poista profiili** kirjaa sinut ulos ja poistaa pysyvästi tämän profiilin keskustelut, median, luonnokset, salaisen avaimen ja paikalliset asetukset tältä laitteelta. Kun kirjaudut uudelleen tallennetulla salaisella avaimella, Nostr-identiteettisi pysyy samana, mutta poistettuja keskusteluja ja mediaa ei palauteta, ja tarvitset uudet kutsut liittyäksesi ryhmiin uudelleen. Muiden ihmisten tai riippumattomien releiden hallussa olevat viestit ja profiilitiedot voivat säilyä.

1. Varmuuskopioi yksityinen avaimesi ja varmista, että varmuuskopio on tallennettu. Jos sinulla on salattu varmuuskopio, noudata ohjetta [Salatun varmuuskopion tuonti](/docs/settings/identity#encrypted-backup-import) ja varmista, että voit palauttaa avaimesi, ennen kuin poistat mitään.
2. Avaa **Asetukset** ja napauta **Poista profiili**.
3. Lue yhteenveto siitä, mitä poistetaan.
4. Kirjoita kohtaan **Profiilin nimi** profiilin nimi täsmälleen sellaisena kuin se näytetään.
5. Napauta **Poista profiili** ja pidä White Noise auki. Keskusteluista poistuminen voi kestää jopa minuutin. Muut yhdistetyt laitteesi poistavat tämän laitteen keskusteluistaan noin 30 sekunnissa.

Odotettu tulos: profiili on poistunut tältä laitteelta. Jos siivous on kesken, **Siivouksen tiedot** näyttää, mitä voi olla jäljellä.

Jos haluat tyhjentää koko sovelluksen, kohdassa **Yksityisyys ja suojaus** on **Tyhjennä sovelluksen tiedot**. Se kirjaa ulos jokaisen profiilin ja poistaa pysyvästi kaikki White Noisen tiedot tältä iPhonelta.

Lisätietoja avaimista, uloskirjautumisesta ja tietojen tyhjentämisestä löytyy sivulta [Identiteettiasetukset](/docs/settings/identity).

## Aiheeseen liittyvää

- [Identiteettiasetukset](/docs/settings/identity)
- [Yhteystiedot iOS:llä](/docs/using/contacts/ios)
- [Profiilisi Androidilla](/docs/using/profiles/android)
