# Yksityisyyden hallinta

White Noisen tietosuoja-asetukset Windowsissa ja Linuxissa koskevat laiteholvia, ilmoituksia, verkkopyyntöjä ja yhteystietojen paikallista estämistä. Salatut keskustelut pitävät viestien sisällön yksityisenä. Julkinen profiilisi, ladatut tiedostot ja osa sovellusasetuksista jäävät suojauksen ulkopuolelle.

Ohje vastaa julkaisua `v2026.11.27-build.2` (katso [yhteensopivuus](/docs/compatibility#linux-and-windows)) ja koskee Windowsia ja Linuxia, ellei kohdassa toisin mainita. Kuvakaappauksissa näkyy Linux-versio `v2026.10.6-build.1` ja keinotekoista testidataa ilman verkkoyhteyttä. Viestien toimitusta eri asiakasohjelmien välillä ja täyttä palautusta ei ole tarkistettu.

## Lukitse laitteen holvi

Valitse **Lock now** tilapalkista tai keskusteluluettelon valikosta. Voit myös painaa **Ctrl+P** ja valita komennon luettelosta. Lukitus sulkee sovelluksen yhteydet ja tyhjentää holvin avaimen ja istunnon tilan muistista. Ikkuna jää auki salasananäkymään. Muodosta yhteys uudelleen antamalla holvin salasana.

Etäallekirjoittajaa käyttävän tilin yhteys katkeaa, kun lukitset White Noisen tai käynnistät sen uudelleen. Yksityinen identiteettiavain pysyy allekirjoittajassa. Laiteholvissa ovat tallennetut asiakasistunnon avaimet ja paikalliset avaimet.

**Close to tray** piilottaa vain ikkunan. Holvi jää auki. Nämä oppaat eivät käsittele automaattista lukitusta käyttämättömyyden jälkeen, biometristä kirjautumista tai kuvakaappausten estoa. Lukitse myös tietokoneen näyttö, kun poistut sen äärestä.

Säilytä holvin salasana turvallisesti. Jos unohdat sen, joudut poistamaan holvin ja sen salatut salaisuudet. Lue [Tilin varmuuskopiointi ja palautus](/docs/using/recovery/linux) ennen laitteen vaihtoa tai tiedot tyhjentävää nollausta.

## Ymmärrä, mitä tallennetaan paikallisesti

Holvi suojaa tilien salaisuudet ja avaimen, jolla salataan paikallisia tietovarastoja, kuten lähetysjono ja mediavälimuisti. Salaus kattaa kyseiset tietovarastot. White Noise kirjoittaa asetukset, kuten luonnokset, yksityiset lempinimet ja estot, erilliseen asetustiedostoon. Piilotettujen viestien tunnisteetkin tallennetaan erikseen. Holvin salasana ei suojaa näitä tiedostoja eikä koko kansiota.

Myös itse tallentamasi ja viemäsi tiedostot ovat suojauksen ulkopuolella. Suojaa tietokoneesi käyttäjätili ja tallennustila ja tarkista varmuuskopiot ennen jakamista. **Settings > Privacy & storage > Data folder** näyttää sovelluksen tietokansion. Linuxissa siinä ei välttämättä näy kaikkia erillisiä asetustiedostoja.

Windowsissa tietokansio on `%LOCALAPPDATA%\whitenoise` sekä asennusohjelmalla että siirrettävällä zip-paketilla. White Noisen asennuksen poistaminen tai asennusohjelman suorittaminen uudelleen poistaa kansion sisällön. Lue ensin varoitus oppaasta [Asenna White Noise ja ota se käyttöön](/docs/get-started/install/linux#windows).

## Rajoita automaattisia linkkipyyntöjä

Avaa **Settings > Connection** ja poista **Link previews** käytöstä, jos et halua, että viestien linkkejä haetaan automaattisesti. Asetus on oletuksena päällä. Esikatselupalvelimet voivat nähdä IP-osoitteesi. Kytkimen poistaminen käytöstä estää vain uudet automaattiset esikatselut. Se ei vaikuta aiempiin pyyntöihin eikä liitteiden latauksiin.

Kun avaat viestin linkin, sovellus voi näyttää kehotteen **Open this link?**, sivuston ja koko URL-osoitteen ennen linkin avaamista selaimessa. Tarkista molemmat ennen kuin valitset **Open**. **Always open links to this site** ohittaa myöhemmät vahvistukset juuri kyseiselle sivustolle. Palauta vahvistus poistamalla sivusto kohdasta **Trusted link sites** tai palauta vahvistukset koko luettelolle valitsemalla **Forget all** ja sitten **Confirm forget all**.

Linkin avaamisen vahvistus jättää automaattiset esikatselupyynnöt päälle. Poista esikatselut käytöstä erikseen, jos haluat estää pyynnöt.

<figure><a href="/docs/linux/privacy.svg"><img src="/docs/linux/privacy.svg" alt="Aiemman julkaisun tietosuojavälilehti, jossa linkkien esikatselu on käytössä ja käytön ja diagnostiikan jakaminen pois käytöstä." loading="lazy" width="1036" height="356" /></a><figcaption class="type-small">Aiemman julkaisun linkkien esikatselu ja diagnostiikan jakaminen. Nykyisessä julkaisussa Link previews on kohdassa Settings > Connection ja diagnostiikan jakaminen kohdassa Settings > Privacy &amp; storage. Suurenna valitsemalla kuva.</figcaption></figure>

<a id="location-cards"></a>

## Sijainnit

Ensimmäinen sijaintikortti pyytää luvan ennen karttatietojen lataamista. Voit muuttaa valintaa myöhemmin kohdassa **Settings > Connection > Location maps**. Karttakuvat tulevat OpenStreetMapista, joka näkee IP-osoitteesi ja katselemasi alueen. Nominatim saa sijainnin noin 100 metriin pyöristettynä paikannimien hakua varten. **Link previews** -asetuksen poistaminen käytöstä piilottaa myös nämä kortit.

**Open locations in** valitsee kortin ulkoisen linkin kohteeksi OpenStreetMapin, Apple Mapsin, Kagi Mapsin tai Google Mapsin. Linkin avaaminen lähettää sijainnin valitulle sivustolle. Kortti itse käyttää edelleen OpenStreetMapia.

Viestikentän **More tools** -valikon **Send location** lähettää kartalle asettamasi pisteen keskusteluun. Mitään ei lähetetä ennen kuin valitset **Send location**. Linuxissa **Use current location** pyytää sijaintiasi järjestelmältä. Windowsissa se ilmoittaa, ettei sijaintia saatu, joten aseta merkki kartalle itse.

## Ilmoitusten esikatselut

Avaa **Settings > Notifications** ja poista **Message previews** käytöstä, jos haluat korvata viestin tekstin ilmoituksella **New message**. Ilmoituksen otsikko välitetään yhä työpöydälle. Poista **Desktop notifications** käytöstä, jos otsikonkaan ei pitäisi näkyä, ja tarkista myös järjestelmän ilmoitus- ja lukitusnäyttöasetukset.

Estetyt lähettäjät ja mykistetyt keskustelut eivät aiheuta ilmoituksia. Muut ehdot luetellaan oppaassa [Ilmoitukset](/docs/using/notifications/linux).

## Estä yhteystieto

1. Avaa henkilön yhteystietosivu.
2. Valitse **Block**, lue **Block this contact?** ja vahvista valitsemalla **Block**.

Esto on paikallinen eikä julkaise mitään. Henkilön viestit ovat piilossa, kunnes näytät ne. Suorasta keskustelusta hänen kanssaan poistuu viestikenttä. Historia säilyy. Voit jatkaa viestintää valitsemalla **Unblock** hänen sivullaan tai suorassa keskustelussa. Henkilö jää yhteisiin ryhmiin, ja muilla laitteilla olevat viestikopiot säilyvät.

Mobiilisovellusten **Estä ja ilmianna** -toimintoa ei ole työpöytäsovelluksessa. Katso [Yhteystiedot](/docs/using/contacts/linux), jos haluat etsiä henkilön tai hallita paikallisia nimityksiä.

## Välityspalvelimen ja diagnostiikan rajat

Kohdassa **Settings > Connection > SOCKS5 proxy** on asetus **Use a SOCKS5 proxy**. Tallenna muutokset ja ota ne käyttöön käynnistämällä sovellus uudelleen. Releiden nimet selvitetään välityspalvelimen kautta, mutta mediapalvelinten tarkistukset käyttävät edelleen paikallista DNS:ää. Ulkoiset selaimet, muut sovellukset ja Windowsin päivitystarkistukset ohittavat välityspalvelimen, joten asetus koskee vain White Noisen rele- ja sovellusyhteyksiä.

**Share usage and diagnostics** ja **Audit logs** otetaan käyttöön erikseen. Molemmat ovat aluksi pois päältä. Mittarit voivat sisältää asennuksen tunnisteen, sovelluksen ja laitteen tietoja sekä releiden nimikkeitä. Mittarikeräin saa IP-osoitteesi. Tarkastuslokit sisältävät diagnostiikkatapahtumia ja tunnisteiden tiivisteitä. Palvelimen säilytysaikaa ja tarkastuslokien keräimen siirtokäytäntöä ei ole tarkistettu. Katso [diagnostiikka ja paikalliset lokit](/docs/settings/linux/diagnostics) ennen asetusten käyttöönottoa tai lokien jakamista.

Nostr-profiilisi ja profiilikuvasi ovat julkisia. Käytä nimeä ja kuvaa, jonka julkaiseminen sopii sinulle; salattujen keskustelujen liitteet kulkevat eri reittiä. Katso [Profiilisi](/docs/using/profiles/linux) ja [tietosuojakäytäntö](/privacy).
