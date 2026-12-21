# Ryhmät

Ryhmä on salattu keskustelu, jossa on useita jäseniä. Jokaisella lisättävällä henkilöllä pitää jo olla käytössä White Noise tai muu yhteensopiva Marmot-asiakasohjelma.

Ohjeet perustuvat [tarkistettuun macOS-lähdekoodiin](/docs/compatibility#macos).

## Ryhmän luominen

1. Valitse **Tiedosto > Uusi keskustelu…** tai paina komento-N ja valitse sitten **Uusi ryhmä**.
2. Valitse jäsenet ja sitten **Jatka**.
3. Täytä kohdassa **Määritä ryhmä** kenttä **Ryhmän nimi (pakollinen)**. Voit halutessasi määrittää asetuksen **Katoavat viestit**.
4. Valitse **Luo**.

Jos jollakulla valitsemallasi henkilöllä ei vielä ole White Noisea, sovellus kertoo, ettei häntä lisätä ryhmään, ja tarjoaa toimintoa **Kutsu**. Kutsu henkilö ja lisää hänet ryhmään, kun hän on ottanut sovelluksen käyttöön.

Ryhmä avautuu ja White Noise lähettää kutsut valitsemillesi henkilöille.

<figure><a href="/docs/macos/new-group.svg"><img src="/docs/macos/new-group.svg" alt="Macin White Noisen Määritä ryhmä -paneeli, jossa näkyvät ryhmän nimi, Katoavat viestit -valitsin, valittu jäsen ja Luo-painike." loading="lazy" width="1040" height="700" /></a><figcaption class="type-small">Määritä ryhmä -näkymä, jossa on ryhmän nimi, katoavien viestien ajastin ja valittu synteettinen jäsen. Suurenna kuva valitsemalla se.</figcaption></figure>

## Ryhmän tietojen avaaminen

Valitse ryhmä ja sitten **Näytä > Näytä inspektori** tai paina ctrl-komento-I. Voit valita myös **Keskustelu > Näytä keskustelun tiedot**. Tietonäkymässä näkyvät ryhmän nimi ja kuvaus, pikatoiminnot, jäsenet ja tila.

Pikatoiminnot ovat seuraavat.

- **Mykistä** valituksi ajaksi.
- **Katoavat** asettaa ajastimen uusille viesteille. Valitse **Pois**, valmis kesto tai **Mukautettu…**. Jos joku on ilman verkkoyhteyttä viestin lähettämisestä ajastimen päättymiseen saakka, viesti voi jäädä häneltä saamatta.
- **Arkistoi** piilottaa ryhmän aktiivisten keskustelujen luettelosta. Etsi se uudelleen suodattimella **Arkistoidut**.
- **Muokkaa** näkyy, jos saat muuttaa ryhmän tietoja.

<figure><a href="/docs/macos/group-info.svg"><img src="/docs/macos/group-info.svg" alt="Macin White Noisen ryhmän tietojen inspektori, jossa näkyvät pikatoiminnot, Kvanttiturvallinen-tila, Näytä jaettu media, Jäsenet ja Ilmiannot." loading="lazy" width="1040" height="700" /></a><figcaption class="type-small">Ryhmän tiedot näyttävät pikatoiminnot, salaustilan, kohdan Näytä jaettu media, Jäsenet ja Ilmiannot. Suurenna kuva valitsemalla se.</figcaption></figure>

## Nimen, kuvauksen tai kuvan muokkaaminen

1. Valitse ryhmän tiedoissa **Muokkaa**.
2. Muuta näkymässä **Muokkaa ryhmän tietoja** kenttää **Ryhmän nimi** tai **Kuvaus** tai vaihda kuva.
3. Valitse **Tallenna**.

Ryhmän kaikki jäsenet näkevät nimen ja kuvauksen. Poista kuvaus jättämällä se tyhjäksi.

## Jäsenten hallinta

- Lisää henkilöitä valitsemalla kohdassa **Jäsenet** **Lisää jäseniä…**. Valitse henkilöt kentän **Nimi tai npub** avulla ja valitse sitten **Kutsu**.
- Etsi henkilöä suuresta ryhmästä toiminnolla **Hae jäseniä** tai näytä kaikki jäsenet valitsemalla **Näytä kaikki jäsenet ([määrä])**.
- Avaa jäsenen tiedot napsauttamalla häntä. Ylläpitäjille näkyvät lisäksi **Tee ylläpitäjäksi**, **Poista ylläpitäjän oikeudet** ja **Poista ryhmästä…**.

## Ylläpitäjän roolista luopuminen tai ryhmästä poistuminen

**Luovu ylläpitäjän roolista…** pitää sinut ryhmässä, mutta vain toinen ylläpitäjä voi palauttaa oikeutesi. Tee ensin toisesta jäsenestä ylläpitäjä.

**Poistu ryhmästä…** lopettaa ryhmän viestien saapumisen tälle tilille. Jos olet ainoa ylläpitäjä, White Noise näyttää kehotuksen **Valitse uusi ylläpitäjä**. Valitse jäsen ja sitten **Tee ylläpitäjäksi ja poistu**. Poistumisen jälkeen voit edelleen lukea historiaa. Uusia viestejä ei voi lähettää.

## Ryhmän lopettaminen

> **Varoitus.** **Lopeta ryhmä…** poistaa kaikki jäsenet ja purkaa ryhmän pysyvästi. Kukaan ei voi lähettää uusia viestejä. Toimintoa ei voi perua.

Ylläpitäjät löytävät toiminnon **Lopeta ryhmä…** ryhmän tietojen alareunasta.

## Ryhmän poistaminen tältä Macilta

Ryhmän lopettamisen jälkeen ryhmän tiedoissa näkyy **Poista tältä laitteelta…**, joka poistaa ryhmän paikallisen historian tältä Macilta.

Ylläpitäjät näkevät lisäksi toiminnon **Poista paikallinen ryhmä…**. Se tyhjentää ryhmän historian ja tilan tältä Macilta. Et poistu ryhmästä eikä ryhmä pääty muille jäsenille. Tarvitset uuden kutsun liittyäksesi uudelleen tällä Macilla.

## Ilmiannot

Kun joku ilmiantaa ryhmäviestin, ilmianto jaetaan ryhmässä ja ryhmän jäsenet voivat lukea sen. Katso [Viestit](/docs/using/messages/macos#report-a-message). Ylläpitäjät tarkistavat ilmiannot ryhmän tietojen kohdassa **Ilmiannot**. **Ohita ilmianto** poistaa ilmiannon luettelosta.

## Aiheeseen liittyvät oppaat

- [Viestit](/docs/using/messages/macos)
- [Yhteystiedot](/docs/using/contacts/macos)
- [Kutsuongelmat](/docs/troubleshooting/invitations)
