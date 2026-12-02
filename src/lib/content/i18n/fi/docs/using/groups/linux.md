# Ryhmät

Luo ryhmä, tarkista kutsut ja hallitse jäseniä White Noisen Linux-sovelluksessa.

Teksti perustuu [tarkistettuun Linux-lähdekoodiin](/docs/compatibility#linux). Kuvakaappaukset esittävät version `v2026.10.6-build.1` synteettisellä offline-datalla. Painikkeet ja valikot voivat poiketa kuvatuista. Sovellusten välistä viestintää ja täyttä palautusta ei ole varmennettu.

## Luo ryhmä

1. Avaa Keskustelut-näkymässä **Uusi keskustelu** ja valitse sitten **Uusi ryhmä**.
2. Anna **Ryhmän nimi**.
3. Voit halutessasi lisätä ryhmälle kuvan napsauttamalla **Valitse kuva** tai **Luo emojista**. **Poista** tyhjentää määrityksen aikana valitsemasi kuvan.
4. Valitse kohdassa **First member** (ensimmäinen jäsen) henkilö yhteystiedoistasi tai liitä Nostr-osoite.
5. Jos osoitteen kohdalle ilmestyy **Hae**, suorita haku loppuun ja napsauta sitten **Luo ryhmä**.

Linux-sovelluksessa ryhmään tarvitaan ensimmäinen jäsen. Tällä toiminnolla ei voi luoda tyhjää ryhmää. Luomisen jälkeen voit kutsua lisää ihmisiä Jäsenet-näkymässä.

## Hyväksy kutsu

Avaa odottava keskustelu ja tarkista, kuka sinut kutsui, ennen kuin napsautat **Hyväksy**. Jos haluat hylätä kutsun, napsauta **Hylkää** ja vahvista. Hylkääminen poistaa keskustelun listaltasi. Myöhempi liittyminen vaatii uuden kutsun.

## Avaa ryhmän asetukset tai jäsenet

Napsauta keskustelun nimeä tai avataria tai otsikon **Asetukset**-painiketta avataksesi **Ryhmän asetukset**. Erillinen **Jäsenet**-painike avaa jäsenluettelon.

Jäsenet voivat nähdä ryhmän nimen, kuvauksen, kuvan ja katoavien viestien ajastimen. Vain ylläpitäjät näkevät painikkeet, joilla voi muuttaa ryhmän tietoja, kutsua ihmisiä ja hallita ylläpito-oikeuksia.

<figure><a href="/docs/linux/group-settings.svg"><img src="/docs/linux/group-settings.svg" alt="Kuvitteellisen Acorn expedition -ryhmän ryhmäasetukset, joissa näkyvät sen kuva, kuvaus ja Nimeä uudelleen -painike." loading="lazy" width="700" height="610" /></a><figcaption class="type-small">Avaa Ryhmän asetukset muokataksesi ylläpitämääsi ryhmää. Kuvakaappauksessa on kuvitteellinen yhden jäsenen ryhmä. Kutsujen toimitusta ei testattu. Suurenna kuva valitsemalla se.</figcaption></figure>

## Muokkaa ryhmän tietoja

Avaa ylläpitäjänä Ryhmän asetukset:

- Anna uusi **Ryhmän nimi** ja napsauta **Nimeä uudelleen**.
- Napsauta kuvauksen vieressä **Muokkaa**, muuta kuvausta ja napsauta **Tallenna**. **Peruuta** säilyttää nykyisen kuvauksen.
- Napsauta **Vaihda kuva** ja sitten **Tiedostosta** tai **Emojista**.

Nämä muutokset jaetaan ryhmän kanssa. Jos kuvan purku epäonnistuu, kokeile PNG- tai JPEG-muotoa.

**Hae kuvia** on toinen kuvavaihtoehto. Verkkokuvahaku ottaa yhteyden ulkopuoliseen hakupalveluun ja kuvapalvelimiin. Käytä paikallista tiedostoa, jos et halua näitä pyyntöjä.

## Kutsu ja hallitse jäseniä

1. Avaa **Jäsenet**.
2. Anna ylläpitäjänä kohtaan **Lisää jäsen** `npub`, heksadesimaalinen julkinen avain, `name@domain` tai `.bit`-osoite.
3. Käytä pyydettäessä **Hae**-toimintoa ja napsauta sitten **Kutsu**.

Avaa nykyisen jäsenen **...**-valikko. Ylläpitäjät voivat valita **Ylennä**, **Alenna** tai **Poista** ja tarkistaa sitten vahvistuksen. Ylentäminen antaa henkilölle oikeuden lisätä ja poistaa jäseniä sekä muuttaa ryhmän tietoja. Alentaminen jättää hänet ryhmään tavallisena jäsenenä.

> Jäsenen poistaminen katkaisee hänen pääsynsä uusiin ryhmäviesteihin. Se ei voi pyyhkiä viestejä, tiedostoja, vientejä tai kuvakaappauksia, jotka hän on jo säilyttänyt.

Omalla ylläpitäjärivilläsi **Luovu roolista** poistaa ylläpito-oikeutesi ja pitää sinut ryhmässä. Vain toinen ylläpitäjä voi palauttaa oikeutesi.

Jäsenet voivat käyttää **Lempinimi**-toimintoa toisen henkilön rivillä ilman ylläpito-oikeuksia. Kirjoita lempinimi ja paina Enteriä. Tämä muuttaa paikallista nimitystä, ei henkilön julkista nimeä eikä ryhmän jäsenyyttä.

## Aseta katoavat viestit

> Ajastimen muuttaminen vaikuttaa keskustelussa jo oleviin viesteihin sekä uusiin viesteihin. Se koskee kaikkia. Ajastin ei voi poistaa kopioita, jotka joku on tallentanut, vienyt, välittänyt eteenpäin tai kaapannut näytöltä.

Avaa ylläpitäjänä Ryhmän asetukset ja valitse kohdassa **Katoavat viestit** vaihtoehto **Pois**, **1h**, **1d**, **1w** tai **4w**. Tarkista kehote ja ota muutos käyttöön napsauttamalla **Muuta ajastinta**. Muut kuin ylläpitäjät näkevät nykyisen ajastimen ilman muutospainikkeita.

## Mykistä, arkistoi tai poistu

Mykistä keskustelu napsauttamalla sen riviä keskustelulistassa hiiren kakkospainikkeella ja valitsemalla **Mykistä**. **Poista mykistys** palauttaa ilmoitukset. Tämä asetus on erillään yleisistä [ilmoitusasetuksista](/docs/using/notifications/linux).

**Arkistoi** samassa valikossa piilottaa keskustelun pääkeskustelulistalta, mutta et poistu keskustelusta. Kaikkien keskustelujen haku voi silti löytää arkistoitujen keskustelujen paikallisesti tallennetut viestit.

> Poistumisen jälkeen et saa enää uusia viestejä. Tarvitset uuden kutsun liittyäksesi uudelleen. Jos jonkun toisen on hallittava ryhmää, tee hänestä ylläpitäjä ennen poistumista tai roolista luopumista.

Avaa Ryhmän asetukset, napsauta **Poistu ryhmästä** ja vahvista valitsemalla **Poistu**.

## Tallenna keskusteluhistoria

Ryhmän asetuksissa on **Vie keskustelu** sekä vaihtoehdot **HTML** ja **Markdown**. Ne tuottavat luettavia tiedostoja ladatusta keskusteluikkunasta, eivät palautettavaa tilin varmuuskopiota. Lue viennin varoitus ja vaiheet kohdasta [Viestit](/docs/using/messages/linux#export-a-conversation).

## Aiheeseen liittyvää

- [Viestit](/docs/using/messages/linux)
- [Yhteystiedot](/docs/using/contacts/linux)
- [Ilmoitukset](/docs/using/notifications/linux)
