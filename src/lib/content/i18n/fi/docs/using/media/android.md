# Media ja lataukset

Lähetä kuvia, videoita, tiedostoja ja ääniviestejä, katso vastaanottamasi sisältö ja valitse, mitä ladataan automaattisesti ja kuinka kauan se säilyy tällä laitteella.

## Ennen jakamista

- Kuvista poistetaan aina sijainti- ja laitetiedot, myös **Alkuperäinen**-laadulla.
- Ennen kuin video liitetään, White Noise poistaa siitä yksityisiä tietoja, kuten sijainnin. Jos se ei onnistu, videota ei liitetä ja näkyviin tulee ”Videosta ei voitu poistaa yksityisiä tietoja, kuten sijaintia, joten sitä ei liitetty.” Sama koskee videotiedostoja.
- Galleriasta valitut kuvat ja videot lähetetään satunnaisilla tiedostonimillä. Kohdassa **Tiedostot** valitut tiedostot säilyttävät nimensä.
- White Noise poistaa ennen lähettämistä PDF-tiedoston metatiedot, kuten tekijän, päivämäärät ja luomiseen käytetyt sovellukset. Allekirjoitetun, salasanasuojatun tai sellaisen PDF:n metatiedot säilyvät, jonka tietoja White Noise ei voi poistaa turvallisesti. White Noise kysyy vahvistusta ennen lähettämistä. Katso [PDF-metatiedot](#pdf-metadata).
- Muut tiedostot, myös tuodut äänitiedostot, lähetetään muuttamattomina, joten niihin mahdollisesti tallennetut sijainti- ja laitetiedot lähtevät mukana.
- **Jaa** ja **Avaa toisessa sovelluksessa** antavat valitsemasi sisällön kyseiselle sovellukselle.
- Merkinnällä **via GIPHY** varustetut GIFit ladataan GIPHYstä, joka näkee IP-osoitteesi. Ne latautuvat, kun napautat niitä, tai automaattisesti, jos **Lataa ulkoiset GIFit automaattisesti** on käytössä.
- **Hae GIFejä** lähettää hakusi, kieliasetuksesi ja IP-osoitteesi GIPHYlle. Vastaanottajien puhelimet voivat ladata lähettämäsi GIFin automaattisesti GIPHYstä ja jakaa IP-osoitteensa.

## Lähetä liitteitä viestikentästä

<figure><a href="/docs/android/attachment-menu.svg"><img src="/docs/android/attachment-menu.svg" alt="Liitevalikko, jossa Kamera, Kuvat ja videot, Tiedostot, Sijainti, Yhteystieto, Laitteen yhteystieto ja Luo kysely." loading="lazy" width="208" height="390" /></a><figcaption class="type-small">Lisää liite avaa valinnat medialle, tiedostoille, sijainnille ja yhteystiedoille sekä Luo kysely -toiminnon. Suurenna kuva valitsemalla se.</figcaption></figure>

1. Napauta viestikentässä **Lisää liite**. Jos haluat ottaa uuden kuvan tai videon, valitse **Kamera**. Voit myös valita valmiita kohteita kohdasta **Kuvat ja videot** tai **Tiedostot**. Valitse kamerassa **Kuva** tai **Video**, ja napauta sitten **Ota kuva** tai **Aloita tallennus**. Jos mikrofonin käyttöoikeus on poistettu käytöstä, videot tallentuvat ilman ääntä.
2. Tarkista esikatselu, jossa voit:
   - Kirjoittaa kuvatekstin kenttään **Lisää kuvateksti…**, jos haluat lisätä median yhteyteen tekstiä.
   - Napauttaa **Lisää muita** ja valita kohteita kohdista **Kuvakirjasto** tai **Dokumentti**.
   - Merkitä jokaisen kohteen tilaan **Mukana** tai **Ei mukana** ja tarkistaa sen **Lähetysjärjestys**-numeron.
   - Toistaa videon painikkeilla **Toista**, **10 sekuntia taaksepäin**, **10 sekuntia eteenpäin**, **Toistonopeus** ja **Mykistä**.
   - Napauta **Valmis**, jos haluat säilyttää kohteet viestikentässä lähettämättä niitä. Jokaisella kohteella on viestikentässä oma poistopainike.
   - Napauttaa PDF-, HTML-, Markdown- tai tekstitiedostoa lukeaksesi sen ennen lähettämistä. Tässä esikatselussa ei ole jakamis- tai tallennustoimintoja, ja se sulkeutuu, kun poistat tai lähetät tiedoston.
3. Napauta **Lähetä** ja seuraa, kuinka tila vaihtuu vaiheista **Valmistellaan** ja **Salataan** vaiheeseen **Lähetetään**. Jos näet **Lähetys epäonnistui**, napauta **Yritä uudelleen**.

Yhdessä lähetyksessä voi olla enintään 100 kohdetta. Sadan ylittävät kohteet jätetään pois, ja White Noise kertoo, kuinka moni ei mahtunut mukaan. Suuret valinnat lähetetään useana viestinä, joissa kussakin on enintään 10 kohdetta. Jos kohdetta ei voi valmistella, sitä ei lähetetä, ja White Noise kertoo, kuinka monta jäi väliin.

### PDF-metatiedot

Viestikentässä näkyy PDF:n ensimmäinen sivu, sivumäärä ja tieto metatietojen käsittelystä:

- **Metatiedot poistettu** tai **Metatiedot poistetaan lähetettäessä** tarkoittaa, että tiedot poistetaan ennen lähettämistä.
- **Lähetetään metatietoineen** tarkoittaa, että olet valinnut metatietojen säilyttämisen.
- **Allekirjoitettu: metatiedot säilyvät**, **Suojattu: metatiedot säilyvät** tai **Metatietoja ei voi poistaa** tarkoittaa, ettei White Noise voi poistaa tietoja.

Jos PDF:n metatiedot säilyvät, keskustelun osallistujat voivat nähdä esimerkiksi tekijän, luomiseen käytetyt sovellukset ja luonti- tai muokkausajan. Jos haluat säilyttää metatiedot, avaa kortista **PDF-metatietojen vaihtoehdot** ja valitse **Säilytä metatiedot**. Kun metatietoja ei voi poistaa, White Noise kysyy lähetettäessä **Lähetetäänkö metatietoineen?** Napauta **Lähetä sellaisenaan** tai jätä PDF viestikenttään napauttamalla **Peruuta**.

White Noise ei lähetä edelleenlähetettyä tai siihen jaettua PDF-tiedostoa, jos tiedoston metatietoja ei voi poistaa. Lähetä PDF viestikentästä, jos haluat päättää, lähetetäänkö se sellaisenaan.

### Lähetä GIF

GIF-haku käyttää GIPHYä, joten lue ensin GIPHYä koskevat tiedot kohdasta [Ennen kuin jaat](#before-you-share). Valitse sitten **Hae GIFejä** kohdasta **Lisää liite** tai viestikentän työkaluriviltä ja valitse lähetettävä GIF.

### Kuvan muokkaus

Napauta esikatselussa **Muokkaa kuvaa** avataksesi muokkaimen:

- **Rajaa**: vedä kahvoista tai valitse **Vapaa**, **Alkuperäinen**, **1:1**, **4:3**, **3:4**, **16:9** tai **9:16**. **Säädä rajausta** asettaa reunat tarkasti.
- **Kierrä 90 astetta myötäpäivään**.
- **Piirrä**: valitse väri ja koko. **Pyyhi** poistaa vain piirrosviivat. Piirroksilla on raja (”Piirtoraja saavutettu. Jatka kumoamalla tai nollaamalla.”), ja pitkä viiva voidaan yksinkertaistaa.
- **Kumoa** ja **Tee uudelleen** liikkuvat muokkauksissasi vaihe kerrallaan taakse- ja eteenpäin, ja **Nollaa** aloittaa alusta.
- **Kuvan laatu**: **Heikko**, **Normaali**, **Korkea** tai **Alkuperäinen**. Muokattu kuva, jonka asetus on **Alkuperäinen**, lähetetään laadulla **Korkea**. Alkuperäinen kuva säilytetään, jotta voit muokata sitä uudelleen.

Napauta **Tallenna**, kun olet valmis. Jos suljet muokkaimen tallentamattomin muutoksin, näkyviin tulee **Hylätäänkö muutokset?**, ja **Jatka muokkausta** antaa sinun jatkaa. Jos tallennus epäonnistuu, aiempi liite pysyy ennallaan. Jos näet **Tätä kuvaa ei voi muokata turvallisesti.**, lähetä kuva muokkaamatta sitä.

## Ääniviestit

<figure><a href="/docs/android/composer-voice.svg"><img src="/docs/android/composer-voice.svg" alt="Viestikenttä, jossa on Viesti-kenttä, mikrofoni sanelua varten ja erillinen aaltomuotopainike ääniviesteille." loading="lazy" width="320" height="60" /></a><figcaption class="type-small">Napauta mikrofonia sanellaksesi tekstiä. Pidä aaltomuotopainiketta painettuna nauhoittaaksesi ääniviestin. Suurenna kuva valitsemalla se.</figcaption></figure>

Ääniviestillä lähetät ääntä, kun taas **Sanele tekstiä** lähettää tekstiä (katso [Viestit](/docs/using/messages/android)). Nauhoitus päättyy viiden minuutin kohdalla, ja White Noise varoittaa sinua 30 sekuntia ennen sitä.

1. Aloita nauhoitus pitämällä **Nauhoita ääniviesti pitämällä painettuna** painettuna. Jos nauhoitus on liian lyhyt säilytettäväksi, White Noise näyttää viestin **Nauhoita pitämällä pidempään**.
2. Vapauta painike tarkistaaksesi äänityksen, liu’uta sormi pois painikkeelta peruuttaaksesi tai ylöspäin lukitaksesi äänityksen ja jatkaaksesi ilman painikkeen pitämistä. Myös nopea napautus tai **Ääniviesti** valikossa **Lisää liite** aloittaa lukitun nauhoituksen. Kun nauhoituksen tila on **Lukittu**, voit napauttaa **Keskeytä nauhoitus** ja **Jatka**. Kun olet valmis, napauta **Lopeta nauhoitus**.
3. Kuuntele nauhoitus näkymässä **Tarkista ääniviesti** napauttamalla **Toista ääniviesti**. Napauta sitten **Lähetä** tai **Nauhoita uudelleen**, tai hylkää nauhoitus valitsemalla **Hylkää**.

**Hylkää** poistaa nauhoituksen. White Noise kysyy ensin **Hylätäänkö ääniviesti?** Jos haluat lähettää painettuna tallentamasi ääniviestin heti, kun päästät irti, katso [Ääniviestit](/docs/settings/android#voice-notes).

Nauhoitus jatkuu, jos poistut keskustelusta, ja sen painikkeet pysyvät näkyvissä. Keskusteluluettelossa näkyy merkintä, jos keskustelussa on käynnissä oleva nauhoitus tai lähettämätön ääniviesti. Vain yksi nauhoitus voi olla käynnissä kerrallaan.

Jos jokin toinen sovellus käyttää mikrofonia, lopeta mikrofonin käyttö siinä sovelluksessa ja yritä uudelleen. Keskeytys, joka pysäyttää nauhoituksen, jättää silti tallennetun äänen tarkistettavaksi ennen lähettämistä. **Nauhoitus ei saatavilla** tarkoittaa, että nauhoitusta ei voitu palauttaa, joten napauta **Nauhoita uudelleen**.

### Litteroi vastaanotettu ääniviesti

Napauta **Litteroi** toisen henkilön ladatun ääniviestin vieressä tai valitse se viestin toiminnoista. Offline Speech to Text käsittelee äänitteen laitteellasi. Se vaatii Android 13:n tai uudemman sekä Offline Speech to Text 0.21.0:n tai uudemman, jossa puhemalli on otettu käyttöön. Jos sitä ei ole asennettu, napauta **Hanki Offline Speech to Text**.

Litterointi näkyy ääniviestin alla merkinnällä **Luotu litterointi · ei lähettäjän tekstiä**. Siinä voi olla virheitä. Piilota se napauttamalla uudelleen **Litteroi**. Litterointi poistetaan, kun poistut White Noisesta, eikä sitä tallenneta viestin yhteyteen. White Noise ei nauhoita mikrofonia eikä lähetä viestiä. Jos haluat litteroida kaikki ladatut ääniviestit automaattisesti, katso [Ääniviestit](/docs/settings/android#voice-notes).

## Vastaanotetun median katselu ja tallentaminen

- Napauta **Lataa napauttamalla** -kohtaa mediassa, jota ei ole vielä ladattu, ja avaa se sitten napauttamalla. Koko näytön katselimessa näkyy **Media 1/3**, ja siinä on **Tallenna**, **Jaa**, **Välitä viesti**, **Siirry viestiin** ja **Lisää vaihtoehtoja**. Ryhmän ylläpitäjät voivat nähdä myös **Aseta ryhmän kuvaksi**.
- Kuvat: käytä **Lähennä**, **Loitonna**, **Sovita kuva** tai **Todellinen koko (1:1)**. **Näytä tai piilota säätimet** näyttää tai piilottaa työkalurivin.
- Ääniviestit: **Toista ääniviesti**, säädettävällä toistonopeudella.
- Tiedostot: napauta **Avaa**. White Noise ei näe, mitä toinen sovellus tekee tiedostolle. Se kysyy **Avataanko toisessa sovelluksessa?** ja näyttää tiedostotyypin. Napauta **Avaa** vain, jos luotat tiedostoon. Jos näet viestin **Tämän tiedoston avaamiseen ei ole asennettu sovellusta**, tallenna tiedosto. Tekstitiedostot avautuvat lukijassa, jossa on **Lue ääneen**, **Kopioi teksti**, **Tallenna** ja **Avaa toisessa sovelluksessa**.
- PDF- ja HTML-tiedostot avautuvat White Noisen omaan lukijaan. Napauta **Jaa** tai avaa **Lisää vaihtoehtoja** nähdäksesi **Tallenna** ja **Avaa toisessa sovelluksessa**. Zoomaa PDF-sivua nipistämällä tai kaksoisnapauttamalla. HTML avautuu **Näkymä**-tilassa ilman kuvia, tyylejä tai upotettua sisältöä, ja **Lähdekoodi** näyttää tiedoston koodin. Tiedostossa oleva linkki pyytää vahvistusta ennen avaamista. Jos tiedostoa ei voi esikatsella, napauta **Yritä uudelleen** tai **Avaa toisessa sovelluksessa**.
- **Liian suuri esikatseltavaksi**: tallenna tai jaa tiedosto nähdäksesi sen toisessa sovelluksessa.
- Tallennetut kuvat ja videot menevät galleriaan. Asiakirjat tallennetaan kansioon **Download/White Noise**, ellet muuta valintaa **Tallenna asiakirjat kansioon** kohdassa **Asetukset > Data ja tallennustila > Hallitse tallennustilaa**. Vaihtoehdot ovat **Lataukset**, **Valitse kansio…** ja **Kysy joka kerta**.
- Asenna APK-tiedostoja vain lähteestä, johon luotat. Asennettu sovellus voi käyttää laitettasi ja tietojasi, joten White Noise kysyy tiedostoa napautettaessa **Asennetaanko sovellus tästä keskustelusta?** Jatka napauttamalla **Jatka**. Jos näet viestin **Tämä versio ei voi asentaa APK-liitteitä.**, tallenna tiedosto ja avaa se luotetulla asennusohjelmalla.

## Selaa jaettua mediaa

Avaa keskustelun tiedot ja etsi **Jaettu keskustelussa**. Näet vain luokat, joissa tässä keskustelussa on jaettu sisältöä: **Kuvat ja videot**, **Linkit**, **Dokumentit** ja **Ääni**. Kuvia ja videoita voi suodattaa valinnoilla **Kaikki**, **Kuvat** ja **Videot**.

<figure><a href="/docs/android/shared-media-entry.svg"><img src="/docs/android/shared-media-entry.svg" alt="Jaettu keskustelussa -luokat kuville ja videoille, linkeille, dokumenteille ja äänelle." loading="lazy" width="360" height="355" /></a><figcaption class="type-small">Avaa jaetun sisällön luokka keskustelun tiedoista. Vain luokat, joissa tässä keskustelussa on jaettu sisältöä, näkyvät. Suurenna kuva valitsemalla se.</figcaption></figure>

Näkyvissä ovat vain viestit, jotka tähän keskusteluun on jo ladattu. Käytä **Lataa lisää** selataksesi vanhempia liitteitä, kun se on tarjolla, tai **Yritä uudelleen** latausvirheen jälkeen. Osittainen tai latautuva tulos tarkoittaa, että historiaa voi olla vielä jäljellä, ja **Paikallisen liitehistorian loppu** tarkoittaa, ettei tällä laitteella ole enempää. Avaa kohde katsoaksesi tai toistaaksesi sen tai napauta **Siirry viestiin** siirtyäksesi siihen. Ulkoisen linkin avaaminen ottaa yhteyden kyseiselle sivustolle.

Napauta kohdassa **Kuvat ja videot** **Siirry päivämäärään**, niin voit siirtyä päivään, jolta on mediaa. Jos haluat jakaa useita kuvia, aloita valinta pitämällä yhtä kuvaa painettuna. Napauta muita kuvia ja valitse **Jaa valitut kuvat**. Videoita ei voi valita.

## Etsi tiedostoja ja mediaa kaikista keskusteluista

<figure><a href="/docs/android/search.svg"><img src="/docs/android/search.svg" alt="Keskustelujen haku, jossa Minulta, Kaikki, Kuvat &amp; videot ja Tiedostot -valinnat on korostettu ja Ääni on katkennut reunasta." loading="lazy" width="1080" height="290" /></a><figcaption class="type-small">Hakutilat ovat hakukentän alla. Vieritä riviä sivusuunnassa nähdäksesi Kaikki liitteet. Suurenna kuva valitsemalla se.</figcaption></figure>

Avaa keskustelulistassa haku ja valitse tila hakukentän alta: **Kuvat ja videot**, **Tiedostot**, **Ääni** tai **Kaikki liitteet**. Jokaisessa tuloksessa näkyy, kuka sen lähetti ja mistä keskustelusta se on peräisin. Valitse **Kaikki** palataksesi viestihakuun. Nämä tilat luettelevat vain liitteitä, joten joitakin muita suodattimia ei voi yhdistää niihin (”Näillä suodattimilla ei voi selata tiedostoja ja mediaa”).

## Latausten hallinta

Kun lataus on käynnissä, napauta **Peruuta lataus**. Kun näkyviin on tullut **Lataus peruttu. Lataa uudelleen napauttamalla** tai **Yritä uudelleen napauttamalla**, napauta kohdetta uudelleen. Tekstit **Jonossa latausta varten** ja **Lataus keskeytetty** tulevat Data ja tallennustila -asetuksistasi, samoin kuin **Käytäntö esti latauksen**. Kohteen napauttaminen lataa sen, vaikka automaattiset lataukset olisivat pois päältä, kunhan lähettäjän kopio on yhä saatavilla.

Tiedostokorteissa käytetään lyhyempiä merkintöjä, kuten **Jonossa**, **Keskeytetty**, **Yritetään uudelleen**, **Poistettu** tai **Ei saatavilla**. **Lähettäjä ei ole luotetuissa henkilöissä. Lataa kerran.** tarkoittaa, että automaattiset lataukset on rajattu luotettuihin henkilöihin. Voit ladata kyseisen liitteen napauttamalla **Lataa kerran**. Automaattiset lataukset odottavat myös akun ollessa vähissä tai virransäästön ollessa käytössä. Käyttömäärän mukaan laskutettavassa verkossa ne odottavat, kun datansäästö on käytössä.

## Data ja tallennustila -asetukset

<figure><a href="/docs/android/data-storage.svg"><img src="/docs/android/data-storage.svg" alt="Data ja tallennustila -asetukset, joissa Kuvien, Videoiden, Äänen ja Tiedostojen automaattiset lataukset on korostettu." loading="lazy" width="1080" height="1970" /></a><figcaption class="type-small">Valitse kullekin mediatyypille sallitut verkot. Näytetyt arvot ovat yhden profiilin asetuksia. Suurenna kuva valitsemalla se.</figcaption></figure>

Avaa **Asetukset** ja sitten **Data ja tallennustila**.

- **Automaattiset lataukset**: valitse kohdille **Kuvat**, **Ääni**, **Videot** ja **Tiedostot**, mitkä verkot sallitaan (**Wi-Fi**, **Mobiilidata**, **Verkkovierailu** tai **Käytön mukaan laskutettava verkko**), ja napauta sitten **Valmis**. Lataus alkaa automaattisesti vain, jos jokainen yhteyttäsi koskeva sääntö sallii sen. **Nollaa latausasetukset** palauttaa oletuksen jokaiselle mediatyypille.
- **Latausjono**: **Pysäytä automaattiset lataukset** tyhjentää tämän profiilin odottavat automaattiset lataukset, kun taas käynnissä olevat ja manuaaliset lataukset jatkuvat. **Käynnistä automaattiset lataukset uudelleen** jatkaa jonoa.
- **Automaattiset lataukset lähettäjiltä** voi olla **Kaikki lähettäjät** tai **Vain luotetut henkilöt**. Katso [Lataukset ja media](/docs/settings/android#downloads-and-media).
- **Lähetetty media**: **Median laatu** koskee uusia kuvia ja ääniviestejä sekä White Noisen kameralla tallennettuja videoita. Muita videoita ja äänitiedostoja ei koodata uudelleen. Kuvien koot ovat **Heikko** (noin 150 kt), **Normaali** (noin 500 kt), **Korkea** (noin 1,5 Mt) ja **Alkuperäinen** (täysi tarkkuus, suurimmat tiedostot).
- **Kuvien esikatselu keskustelussa** ja **Lataa ulkoiset GIFit automaattisesti** ovat oletusarvoisesti pois käytöstä. Jos otat ne käyttöön, kuvia tarjoava palvelin tai GIPHY näkee IP-osoitteesi.
- **Vähäisen datan tila** keskeyttää automaattiset lataukset, lähettää pienempiä mediatiedostoja ja ohittaa taustalla tehtävät esilataukset.

## Vapauta tilaa tältä laitteelta

<figure><a href="/docs/android/manage-storage.svg"><img src="/docs/android/manage-storage.svg" alt="Hallitse tallennustilaa -näkymä, jossa 2,4 Gt käytössä jaettuna liitteisiin, viesteihin ja keskustelutietoihin, käyttämättömään tietokantatilaan, profiili- ja ryhmäkuviin sekä väliaikaisiin tiedostoihin, sitten Vapauta tilaa -vaihtoehdot ja Säilytä media -asetuksena Ikuisesti." loading="lazy" width="360" height="930" /></a><figcaption class="type-small">Hallitse tallennustilaa näyttää, mitä tämä profiili käyttää tällä laitteella ja mistä voit vapauttaa tilaa. Näytetyt koot ovat esimerkkejä. Suurenna kuva valitsemalla se.</figcaption></figure>

Liitteiden poistaminen poistaa ne vain tältä laitteelta. Viestit pysyvät keskusteluissaan, ja voit ladata liitteen uudelleen vain niin kauan kuin lähettäjän kopio on yhä saatavilla. Jos lähettäjän kopio on poistunut, liitettä ei voi palauttaa.

Avaa **Asetukset**, sitten **Data ja tallennustila** ja **Hallitse tallennustilaa**. Näet tämän profiilin tilankäytön luokittain: **Liitteet**, **Viestit ja keskustelutiedot**, **Käyttämätön tietokantatila**, **Profiili- ja ryhmäkuvat** ja **Väliaikaiset tiedostot**. Kaikki laitteen profiilit käyttävät samoja väliaikaisia tiedostoja. Napauta tilankäyttöpalkin osaa tai luokkaa nähdäksesi sen koon ja osuuden kokonaismäärästä.

Kohdassa **Vapauta tilaa**:

- **Suurimmat liitteet**: valitse keskustelu ja valitse sitten liitteet suurimmasta alkaen. Napauta **Poista**. Jos haluat tarkistaa liitteen ensin, avaa se napauttamalla. Valitse liite napauttamalla sen valintamerkkiä tai pitämällä liitettä painettuna. Useaan keskusteluun jaettu liite lasketaan jokaiseen niistä. Keskustelun toiminto **Poista kaikki liitteet** poistaa sen kaikki liitteet.
- **Poista vanhemmat liitteet**: valitse **Yli 1 viikon vanhat**, **Yli 1 kuukauden vanhat**, **Yli 3 kuukauden vanhat**, **Yli 6 kuukauden vanhat** tai **Yli 1 vuoden vanhat** ja vahvista. Tämä koskee jokaista keskustelua.
- **Tyhjennä kuvat ja väliaikaiset tiedostot**: vapauttaa välimuistitilaa. Kuvat latautuvat uudelleen, kun tarvitset niitä.

Napauta kohdassa **Automaattinen siivous** valintaa **Säilytä media** ja valitse **30 päivää**, **6 kuukautta**, **1 vuosi** tai **Ikuisesti**. Ajanjaksoa vanhemmat liitteet poistetaan laitteelta nyt ja jatkossa, kun ne ylittävät aikarajan. Jos lataat liitteen uudelleen, sitä säilytetään koko jakson ajan.

## Aiheeseen liittyvää

- [Viestit](/docs/using/messages/android)
- [Media ja lataukset iOS:ssä](/docs/using/media/ios)
