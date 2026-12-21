# Viestit

Näin kirjoitat, haet ja viet viestejä White Noisessa Windowsissa ja Linuxissa.

Ohje vastaa julkaisua `v2026.11.27-build.2` (katso [yhteensopivuus](/docs/compatibility#linux-and-windows)) ja koskee Windowsia ja Linuxia. Kuvakaappauksissa näkyy Linux-versio `v2026.10.6-build.1` ja keinotekoista testidataa ilman verkkoyhteyttä. Viestien toimitusta eri asiakasohjelmien välillä ja täyttä palautusta ei ole tarkistettu.

## Kirjoita ja lähetä

Kirjoita keskustelun viestikenttään ja lähetä painamalla Enter. Shift+Enter lisää rivinvaihdon. Markdown-muotoilua tuetaan, myös linkit ja matemaattiset `$$`-lohkot. Laajenna kutistettu pitkä viesti valitsemalla **Read more**.

Uudesta keskustelusta katso [Lähetä viesti](/docs/get-started/first-message/linux). Liitteistä ja nauhoituksesta katso [Kuvat, tiedostot ja ääniviestit](/docs/using/media/linux).

Kun yhteysongelma siirtää viestin jonoon, sen rivillä lukee **Will retry automatically**. White Noise lähettää viestin yhteyden palattua. Jonossa tai lähetettävänä oleva viesti ei ole vahvistus toimituksesta. Jos rivillä lukee **Failed**, valitse **Retry**. Jos odottavan viestin rivillä on **Delete for me**, voit perua lähetyksen sitä käyttämällä.

<figure><a href="/docs/linux/composer.svg"><img src="/docs/linux/composer.svg" alt="Viestikentässä on kuvitteellinen luonnos, jossa oravat lainasivat kokouksen esityslistan, sekä liite- ja mikrofonipainike." loading="lazy" width="692" height="107" /></a><figcaption class="type-small">Kuvitteellinen luonnos aiemman julkaisun viestikentässä. Paperiliittimellä lisätään liitteitä. Mikrofoni aloittaa tallennuksen. Mitään ei lähetetty. Suurenna valitsemalla kuva.</figcaption></figure>

## Vastaa ja reagoi

Avaa viestin toiminnot napsauttamalla viestiä hiiren kakkospainikkeella.

- Valitse **Reply**, jos haluat lainata viestiä seuraavassa viestissäsi. Tarkista viestikentän yläpuolella oleva vastauspalkki ja lähetä viesti. **Cancel** poistaa vastauksen kohteen.
- Avaa viestille erillinen ketju valitsemalla **Reply in thread**.
- Valitse emoji reaktiokaistalta tai avaa emojivalitsin toista reaktiota varten.
- Kopioi viestin teksti leikepöydälle valitsemalla **Copy text**.

Valikon toiminnot riippuvat viestistä. Omissa viesteissä sekä liitteitä tai mukautettuja emojeja sisältävissä viesteissä on eri toimintoja.

## Muokkaa viestiä

1. Napsauta lähettämääsi viestiä hiiren kakkospainikkeella ja valitse **Edit message**.
2. Muuta viestin tekstiä viestikentässä. **Editing message** -palkki vahvistaa, että muokkaat olemassa olevaa viestiä.
3. Lähetä muutos painamalla Enter tai jätä viesti ennalleen valitsemalla **Cancel**.

Napsauta viestin muokkausmerkintää, niin **Edit history** avautuu. Siinä näkyvät **Original**, välivaiheiden muokkaukset, jos ne ovat käytettävissä, sekä **Current**. Muokkaaminen ei poista tietoja, jotka joku on jo lukenut tai tallentanut.

## Välitä viesti

> Välittäminen lähettää kopion toiseen keskusteluun. Tarkista kohde ja se, odottaisivatko alkuperäisen keskustelun osallistujat, että kyseinen sisältö jaetaan siellä.

1. Napsauta viestiä hiiren kakkospainikkeella ja valitse **Forward**.
2. Käytä näkymässä **Forward to** tarvittaessa toimintoa **Filter chats**.
3. Välitä viesti napsauttamalla kohdekeskustelua.

Liitteet ladataan ja valmistellaan taustalla. Tilarivi nimeää kohteen ja pysyy näkyvissä, jos vaihdat keskustelua. Jos välittäminen epäonnistuu, avaa kohdekeskustelu ja yritä uudelleen epäonnistuneen viestin riviltä.

## Hae viestejä

Hae avoimesta keskustelusta valitsemalla otsikosta **Search**, kirjoittamalla kenttään **Search messages** ja painamalla Enter. Escape palauttaa tavalliseen aikajanaan.

Keskustelujen välinen haku:

1. Avaa **Search all chats** painamalla Ctrl+K.
2. Kirjoita viestin tarkka teksti. Tämä on tekstihaku, ei säännöllisen lausekkeen haku.
3. Voit rajata hakua keskustelun, liitetyypin tai lähettäjän mukaan. Kirjoita lähettäjän nimi tai heksadesimaalinen julkinen avain tai käytä toimintoa **Known senders**.
4. Anna päivämäärät kenttiin **Start day** ja **End day (inclusive)** asetuksen **Date format** mukaisessa muodossa tai muodossa `YYYY-MM-DD`. Päivät määräytyvät tietokoneesi aikavyöhykkeen mukaan.
5. Avaa keskustelu viestin kohdalta napsauttamalla tulosta. **More results** näyttää seuraavan sivun osumia.

Kaikkien keskustelujen haku sisältää arkistoidut keskustelut, mutta hakee vain paikallisesti tallennetusta historiasta. Se ei löydä viestejä, joita ei ole synkronoitu tälle laitteelle. Vanhemman tuloksen avaaminen lataa historiaa tarpeen mukaan. Arkistoidun tuloksen avaaminen ei palauta sitä arkistosta.

Haun sulkeminen säilyttää hakuehdot ja tulokset nykyisellä tilillä. Tilin vaihtaminen tyhjentää ne. **Search again** yrittää epäonnistunutta hakua uudelleen.

## Vie keskustelu

> White Noise ei salaa vietyjä HTML- ja Markdown-tiedostoja. Ne paljastavat keskustelun tekstin ja tunnisteet, ja HTML voi upottaa kuvia. Kuka tahansa, joka voi avata tiedoston, voi lukea sen. Valitse kohde ja vastaanottajat huolellisesti.

1. Avaa keskustelu ja lataa tarvitsemasi osa historiasta.
2. Avaa keskustelun nimestä tai otsikon asetuspainikkeesta **Group settings** tai suorassa keskustelussa **Chat details**.
3. Valitse kohdassa **Export chat** joko **HTML** tai **Markdown**. Voit myös napsauttaa keskusteluluettelon riviä hiiren kakkospainikkeella ja valita **Export as HTML** tai **Export as Markdown**.
4. Odota valmistelua ja valitse sitten kohde tallennusikkunassa.

Avoimesta keskustelusta tehty vienti sisältää siihen ladatun historian. Keskusteluluettelosta tehty vienti sisältää uusimman sivullisen viestejä. Kumpikaan ei välttämättä sisällä koko historiaa. Piilotetut viestit ja estämiesi henkilöiden viestit jätetään pois. HTML-vienti valmistelee upotetut kuvat taustalla ja näyttää kuvien etenemisen. Jos kuvaa ei saada, tiedostoon lisätään merkintä puuttuvasta kuvasta. Keskustelusta poistuminen tai tilin vaihtaminen peruu keskeneräisen viennin.

Viety tiedosto on tarkoitettu luettavaksi. Sen avulla ei voi palauttaa tilin avaimia tai ryhmän salaustilaa. Erillisistä palautustoiminnoista ja niiden rajoista katso [Varmuuskopioi ja palauta tilisi](/docs/using/recovery/linux).

## Poista viesti

> Poistaminen ei voi poistaa kuvakaappauksia, vientejä, välitettyjä viestejä tai toisen sovelluksen säilyttämiä kopioita. Älä käytä sitä lupauksena siitä, että jokainen kopio on poissa.

Napsauta viestiä hiiren kakkospainikkeella ja valitse **Delete for me**, jos haluat piilottaa sen tällä laitteella ja jättää sen näkyviin muille. Omissa viesteissäsi on myös **Delete for everyone**. Tarkista vahvistus ennen poistamista. Kaikilta poistamista ei voi perua tällä toiminnolla.

## Aiheeseen liittyvää

- [Kuvat, tiedostot ja ääniviestit](/docs/using/media/linux)
- [Ryhmät](/docs/using/groups/linux)
- [Yksityisyyden hallinta](/docs/using/privacy/linux)
