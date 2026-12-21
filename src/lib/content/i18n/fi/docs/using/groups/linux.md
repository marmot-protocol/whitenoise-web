# Ryhmät

Näin luot ja hallitset ryhmäkeskusteluja White Noisessa Windowsissa ja Linuxissa.

Ohje vastaa julkaisua `v2026.11.27-build.2` (katso [yhteensopivuus](/docs/compatibility#linux-and-windows)) ja koskee Windowsia ja Linuxia. Kuvakaappauksissa näkyy Linux-versio `v2026.10.6-build.1` ja keinotekoista testidataa ilman verkkoyhteyttä. Viestien toimitusta eri asiakasohjelmien välillä ja täyttä palautusta ei ole tarkistettu.

## Luo ryhmä

1. Avaa Chats-näkymässä **New chat** ja valitse sitten **New group**.
2. Anna ryhmän nimi kenttään **Group name**.
3. Voit lisätä ryhmän kuvan valitsemalla **Choose image** tai **Create from emoji**. **Remove** poistaa määrityksen aikana valitsemasi kuvan.
4. Etsi kohdassa **Members** yhteystietoja tai liitä yksi tai useita julkisia avaimia ja valitse **Add**. Jos käytät Nostr-osoitetta, valitse **Look up** ja tarkista löytynyt henkilö.
5. Voit lisätä kuvauksen kenttään **Description** ja valita ajastimen kohdassa **Disappearing messages**.
6. Valitse **Create group**.

**Create group** on käytettävissä, kun ryhmällä on nimi ja vähintään yksi jäsen sinun lisäksesi. Kutsu lisää ihmisiä ryhmän luomisen jälkeen kohdassa **Members**.

## Hyväksy kutsu

Avaa odottava keskustelu ja tarkista, kuka sinut kutsui, ennen kuin valitset **Accept**. Hylkää kutsu valitsemalla **Decline** ja vahvistamalla. Hylkääminen poistaa keskustelun luettelostasi. Myöhemmin liittymiseen tarvitaan uusi kutsu.

## Avaa ryhmän asetukset tai jäsenet

Avaa **Group settings** napsauttamalla keskustelun nimeä tai kuvaa tai otsikon asetuspainiketta. Erillinen **Members**-toiminto avaa jäsenluettelon. Ryhmän asetusten **Group relays** näyttää ryhmän käyttämät releet.

Jäsenet näkevät ryhmän nimen, kuvauksen, kuvan ja katoavien viestien ajastimen. Vain ylläpitäjät näkevät toiminnot, joilla muutetaan ryhmän tietoja sekä hallitaan jäseniä ja ylläpito-oikeuksia.

<figure><a href="/docs/linux/group-settings.svg"><img src="/docs/linux/group-settings.svg" alt="Kuvitteellisen Acorn expedition -ryhmän asetuksissa näkyvät ryhmän kuva, kuvaus ja Rename-toiminto." loading="lazy" width="700" height="610" /></a><figcaption class="type-small">Kuvitteellisen yhden jäsenen ryhmän asetukset aiemmassa julkaisussa. Kutsun toimitusta ei testattu. Suurenna valitsemalla kuva.</figcaption></figure>

## Muokkaa ryhmän tietoja

Avaa ylläpitäjänä ryhmän asetukset (Group settings):

- Kirjoita uusi nimi kenttään **Group name** ja valitse **Rename**.
- Valitse kuvauksen vierestä **Edit**, muuta kuvausta ja valitse **Save**. **Cancel** säilyttää nykyisen kuvauksen.
- Valitse **Change photo** ja sitten **From file** tai **From emoji**.

Nämä muutokset jaetaan ryhmän kanssa. Jos kuvan purku epäonnistuu, kokeile PNG- tai JPEG-muotoa.

**Search images** tarjoaa toisen kuvalähteen. Verkkokuvahaku ottaa yhteyden ulkopuoliseen hakupalveluun ja kuvapalvelimiin. Käytä paikallista tiedostoa, jos et halua näitä pyyntöjä.

## Kutsu ja hallitse jäseniä

1. Avaa **Members**.
2. Anna ylläpitäjänä kohtaan **Add member** `npub`, heksadesimaalinen julkinen avain, `name@domain` tai `.bit`-osoite.
3. Valitse pyydettäessä **Look up** ja sitten **Invite**.

Avaa nykyisen jäsenen **...**-valikko. Ylläpitäjä voi valita **Promote**, **Demote** tai **Remove** ja tarkistaa sitten vahvistuksen. Ylläpitäjäksi korottaminen antaa henkilölle oikeuden lisätä ja poistaa jäseniä sekä muuttaa ryhmän tietoja. Ylläpito-oikeuksien poistamisen jälkeen hän jää ryhmään tavallisena jäsenenä.

> Jäsenen poistaminen katkaisee hänen pääsynsä uusiin ryhmäviesteihin. Se ei voi pyyhkiä viestejä, tiedostoja, vientejä tai kuvakaappauksia, jotka hän on jo säilyttänyt.

Oman ylläpitäjärivisi **Step down** poistaa ylläpito-oikeutesi ja jättää sinut ryhmään. Oikeudet voi palauttaa vain toinen ylläpitäjä.

Jäsenet voivat käyttää **Nickname**-toimintoa toisen henkilön rivillä ilman ylläpito-oikeuksia. Kirjoita lempinimi ja paina Enter. Toiminto muuttaa paikallisen nimityksen. Henkilön julkinen nimi ja ryhmäjäsenyys säilyvät.

## Aseta katoavat viestit

> Ajastimen muuttaminen vaikuttaa keskustelussa jo oleviin viesteihin sekä uusiin viesteihin. Se koskee kaikkia. Ajastin ei voi poistaa kopioita, jotka joku on tallentanut, vienyt, välittänyt eteenpäin tai kaapannut näytöltä.

Avaa ylläpitäjänä ryhmän asetukset ja valitse kohdassa **Disappearing messages** **Off**, **1h**, **1d**, **1w** tai **4w**. Tarkista kehote ja ota muutos käyttöön valitsemalla **Change timer**. Muut kuin ylläpitäjät näkevät nykyisen ajastimen ilman muutostoimintoja.

## Mykistä, arkistoi tai poistu

Mykistä keskustelu napsauttamalla sen riviä keskusteluluettelossa hiiren kakkospainikkeella ja valitsemalla **Mute**. **Unmute** palauttaa ilmoitukset. Asetus on erillään yleisistä [ilmoitusasetuksista](/docs/using/notifications/linux).

Saman valikon **Archive** piilottaa keskustelun pääluettelosta. Jäät silti keskusteluun. Kaikkien keskustelujen haku voi yhä löytää arkistoitujen keskustelujen paikallisesti tallennetut viestit.

> Poistumisen jälkeen et saa enää uusia viestejä. Tarvitset uuden kutsun liittyäksesi uudelleen. Jos jonkun toisen on hallittava ryhmää, tee hänestä ylläpitäjä ennen poistumista tai roolista luopumista.

Avaa ryhmän asetukset ja valitse **Leave group**. Lue **Leave this group?** ja vahvista valitsemalla **Leave**.

> **Ennen ryhmän poistamista.** Jos olet ainoa jäljellä oleva jäsen, ryhmän asetuksissa näkyy **Delete group** toiminnon **Leave group** tilalla. Poistaminen hävittää keskustelun ja sen viestit tältä laitteelta. Toimintoa ei voi perua. Vie ensin kaikki, minkä haluat säilyttää.

Poista ryhmä valitsemalla **Delete group**. Lue **Delete this group?** ja valitse **Delete**.

## Tallenna keskusteluhistoria

Ryhmän asetusten **Export chat** tarjoaa muodot **HTML** ja **Markdown**. Ne tuottavat ladatusta historiasta luettavat tiedostot. Niistä ei voi palauttaa tiliä. Lue vientivaroitus ja ohjeet oppaasta [Viestit](/docs/using/messages/linux#export-a-conversation).

## Aiheeseen liittyvää

- [Viestit](/docs/using/messages/linux)
- [Yhteystiedot](/docs/using/contacts/linux)
- [Ilmoitukset](/docs/using/notifications/linux)
