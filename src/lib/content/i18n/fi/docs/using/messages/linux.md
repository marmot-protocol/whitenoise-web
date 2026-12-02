# Viestit

Kirjoita viestejä, etsi paikallista historiaa ja tallenna keskusteluja tiedostoiksi White Noisen Linux-sovelluksessa.

Teksti perustuu [tarkistettuun Linux-lähdekoodiin](/docs/compatibility#linux). Kuvakaappaukset esittävät version `v2026.10.6-build.1` synteettisellä offline-datalla. Toiminnot voivat poiketa toisistaan. Sovellusten välistä viestintää ja täyttä palautusta ei ole varmennettu.

## Kirjoita ja lähetä

Avaa keskustelu, kirjoita viestikenttään ja lähetä painamalla Enteriä. Shift+Enter lisää rivinvaihdon. Markdown-muotoilua tuetaan, myös linkkejä ja `$$`-matematiikkalohkoja. Käytä **Lue lisää** laajentaaksesi tiivistetyn pitkän viestin.

Uudesta keskustelusta katso [Lähetä viesti](/docs/get-started/first-message/linux). Liitteistä ja nauhoituksesta katso [Kuvat, tiedostot ja ääniviestit](/docs/using/media/linux).

Jos viesti jää jonoon siirtovirheen takia, sovellus voi yrittää lähettää sen uudelleen, kun yhteys palaa. Jonossa oleva tai lähetettävä rivi ei ole toimituksen vahvistus. Jos rivillä lukee **failed · tap to retry** (epäonnistui · yritä uudelleen napauttamalla), napsauta sitä yrittääksesi uudelleen. Odottavan rivin poistopainikkeella voit hylätä sen, kun se on käytettävissä.

<figure><a href="/docs/linux/composer.svg"><img src="/docs/linux/composer.svg" alt="Viestikenttä, jossa on kuvitteellinen luonnos The squirrels borrowed the meeting agenda sekä liite- ja mikrofonipainikkeet." loading="lazy" width="692" height="107" /></a><figcaption class="type-small">Kuvitteellinen luonnos oikeassa viestikentässä. Paperiliitin lisää liitteitä ja mikrofoni aloittaa nauhoituksen. Mitään ei lähetetty. Suurenna kuva valitsemalla se.</figcaption></figure>

## Vastaa ja reagoi

Napsauta viestiä hiiren kakkospainikkeella avataksesi sen toiminnot.

- Valitse **Vastaa** lainataksesi sitä seuraavassa viestissäsi. Tarkista viestikentän yläpuolella oleva vastausbanneri ja lähetä sitten. **Peruuta** poistaa vastauksen kohteen.
- Valitse **Vastaa ketjussa** avataksesi viestille erillisen ketjun.
- Valitse emoji reaktiokaistalta tai avaa emojivalitsin toista reaktiota varten.
- Valitse **Kopioi teksti** kopioidaksesi viestin tekstin leikepöydälle.

Valikko riippuu viestistä. Mukautetut emojit, liitteet ja omat viestisi voivat tarjota eri toimintoja.

## Muokkaa viestiä

1. Napsauta lähettämääsi viestiä hiiren kakkospainikkeella ja valitse **Muokkaa viestiä**.
2. Muuta sen tekstiä viestikentässä. **Muokataan viestiä** -banneri vahvistaa, että muokkaat etkä kirjoita uutta viestiä.
3. Lähetä muutos painamalla Enteriä tai jätä viesti ennalleen valitsemalla **Peruuta**.

Napsauta viestin muokkausmerkintää avataksesi **Muokkaushistoria**. Se näyttää **Alkuperäinen**-version, välivaiheiden muokkaukset, kun ne ovat saatavilla, ja **Nykyinen**-tekstin. Muokkaus ei ole keino poistaa tietoa, jonka joku on jo lukenut tai tallentanut.

## Välitä viesti

> Välittäminen lähettää kopion toiseen keskusteluun. Tarkista kohde ja se, odottaisivatko alkuperäisen keskustelun osallistujat, että kyseinen sisältö jaetaan siellä.

1. Napsauta viestiä hiiren kakkospainikkeella ja valitse **Välitä**.
2. Käytä kohdassa **Välitä keskusteluun** tarvittaessa **Suodata keskusteluja**.
3. Napsauta kohdekeskustelua välittääksesi viestin.

Liitteet ladataan ja valmistellaan taustalla. Tilarivi nimeää kohteen ja pysyy näkyvissä, jos vaihdat keskustelua. Jos välittäminen epäonnistuu, avaa kohdekeskustelu ja yritä uudelleen epäonnistuneen viestin riviltä.

## Hae viestejä

Napsauta avoimessa keskustelussa sen otsikon **Hae**, kirjoita kenttään **Hae viestejä** ja paina Enteriä. Escape palauttaa tavalliseen aikajanaan.

Keskustelujen välinen haku:

1. Avaa **Hae kaikista keskusteluista** painamalla Ctrl+K.
2. Kirjoita viestin tarkka teksti. Tämä on tekstihaku, ei säännöllisen lausekkeen haku.
3. Voit halutessasi suodattaa keskustelun, liitetyypin tai lähettäjän mukaan. Voit kirjoittaa lähettäjän nimen tai heksadesimaalisen julkisen avaimen tai käyttää **Tunnetut lähettäjät**.
4. Päivämääriä varten kirjoita `YYYY-MM-DD` kenttiin **Aloituspäivä (UTC)** ja **Loppupäivä (UTC, mukaan lukien)**. Nämä päivämäärät käyttävät UTC-aikaa, eivät työpöytäsi paikallista aikavyöhykettä.
5. Napsauta tulosta avataksesi keskustelun kyseisen viestin kohdalta. Käytä **Lisää tuloksia** nähdäksesi seuraavan osumasivun.

Kaikkien keskustelujen haku sisältää arkistoidut keskustelut, mutta hakee vain paikallisesti tallennetusta historiasta. Se ei löydä viestejä, joita ei ole synkronoitu tälle laitteelle. Vanhemman tuloksen avaaminen lataa historiaa tarpeen mukaan. Arkistoidun tuloksen avaaminen ei palauta sitä arkistosta.

Haun sulkeminen säilyttää sen hakusanan ja tulokset nykyiselle tilille. Tilin vaihtaminen tyhjentää ne. **Hae uudelleen** yrittää epäonnistunutta hakua uudelleen.

## Vie keskustelu

> White Noise ei salaa viedyjä HTML- ja Markdown-tiedostoja. Ne paljastavat keskustelun tekstin ja tunnisteet, ja HTML voi upottaa kuvia. Kuka tahansa, joka voi avata tiedoston, voi lukea sen. Valitse kohde ja vastaanottajat huolellisesti.

1. Avaa keskustelu ja lataa tarvitsemasi osa historiasta.
2. Avaa sen **Ryhmän asetukset** keskustelun nimestä tai otsikon Asetukset-painikkeesta.
3. Valitse kohdassa **Vie keskustelu** **HTML** tai **Markdown**. Voit myös napsauttaa keskustelulistan riviä hiiren kakkospainikkeella ja valita **Vie HTML-muodossa** tai **Vie Markdown-muodossa**.
4. Odota valmistelua ja valitse sitten kohde tallennusikkunassa.

Viennit kattavat ladatun keskusteluikkunan, eivät välttämättä koko historiaa. HTML valmistelee upotetut kuvat taustalla ja näyttää kuvien edistymisen. Kuva, jota ei voida hankkia, kirjataan huomautuksena kuvan puuttumisesta. Keskustelusta poistuminen tai tilin vaihtaminen hylkää keskeneräisen viennin.

Viety tiedosto on tarkoitettu luettavaksi. Sen avulla ei voi palauttaa tilin avaimia tai ryhmän salaustilaa. Erillisistä palautustoiminnoista ja niiden rajoista katso [Varmuuskopioi ja palauta tilisi](/docs/using/recovery/linux).

## Poista viesti

> Poistaminen ei voi poistaa kuvakaappauksia, vientejä, välitettyjä viestejä tai toisen sovelluksen säilyttämiä kopioita. Älä käytä sitä lupauksena siitä, että jokainen kopio on poissa.

Napsauta viestiä hiiren kakkospainikkeella ja valitse **Poista minulta** piilottaaksesi sen tällä laitteella jättäen sen muille näkyviin. Omissa viesteissäsi on käytettävissä myös **Poista kaikilta**. Tarkista vahvistus ennen poistamista. Kaikilta poistamista ei voi perua tämän säätimen kautta.

## Aiheeseen liittyvää

- [Kuvat, tiedostot ja ääniviestit](/docs/using/media/linux)
- [Ryhmät](/docs/using/groups/linux)
- [Yksityisyyden säätimet](/docs/using/privacy/linux)
