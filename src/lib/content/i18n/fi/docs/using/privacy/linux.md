# Yksityisyyden hallinta

Linuxin yksityisyysasetukset kattavat laitteen holvin, ilmoitukset, verkkopyynnöt ja paikallisen yhteystietojen eston. Salatut keskustelut eivät tee julkisista profiilitiedoista, ladatuista tiedostoista tai kaikista sovellusasetuksista yksityisiä.

Teksti noudattaa [tarkistettua Linux-lähdettä](/docs/compatibility#linux). Kuvakaappaukset ovat versiosta `v2026.10.6-build.1`, ja niissä on synteettistä offline-dataa. Hallintalaitteet voivat poiketa; viestien lähettämistä eri sovellusten välillä ja täyttä palautusta ei ole varmistettu.

## Lukitse laitteen holvi

Valitse **Lukitse nyt** tilarivillä tai paina **Ctrl+P** ja valitse se komentopaletista. Lukitus sulkee ajoympäristön yhteydet, tyhjentää holvin avaimen ja istunnon tilan ja palaa salasanan syöttönäkymään sulkematta ikkunaa. Anna holvin salasana ja valitse **Avaa lukitus** yhdistääksesi uudelleen.

Etäallekirjoittajan tili katkaisee yhteyden, kun se lukitaan tai käynnistetään uudelleen ilman uloskirjautumista. Sen yksityinen identiteettiavain pysyy allekirjoittajassa; laitteen holvi sisältää tallennetun asiakasistunnon ja paikalliset avaimet.

**Sulje ilmoitusalueelle** vain piilottaa ikkunan. Se ei ole holvin lukitus. Nämä oppaat eivät osoita, että Linuxissa olisi automaattista lepolukitusta, biometristä avausta tai kuvakaappausten estoa. Käytä myös työpöytäsi näytön lukitusta, kun poistut tietokoneen luota.

Säilytä holvin salasana turvassa. Salasanan palautusta, joka säilyttäisi salatut salaisuudet, ei ole. Lue [Tilin varmuuskopiointi ja palautus](/docs/using/recovery/linux), ennen kuin vaihdat laitetta tai teet tuhoavan nollauksen.

## Ymmärrä, mitä tallennetaan paikallisesti

Holvi suojaa tilin salaisuuksia ja avainta, jota käytetään salattuihin paikallisiin tallennuspaikkoihin, kuten lähetysjonoon ja mediavälimuistiin. Se ei ole koko kansion salaus. Tarkistettu sovellus kirjoittaa asetukset, mukaan lukien luonnokset, yksityiset lempinimet ja estotilan, erilliseen asetusten JSON-tiedostoon; piilotettujen viestien tunnukset tallennetaan myös erikseen. Älä oleta, että holvin salasana suojaa näitä tiedostoja.

Myöskään tiedostot, jotka tallennat tai viet tarkoituksella, eivät kuulu tämän suojauksen piiriin. Suojaa Linux-tilisi ja tallennustilasi ja tarkista varmuuskopiot, ennen kuin jaat ne. **Asetukset > Tallennustila > Sijainti** näyttää sovelluksen tietokansion, ei jokaista erillistä asetustiedostoa.

## Rajoita automaattisia linkkipyyntöjä

Avaa **Asetukset > Lisäasetukset > Yksityisyys** ja kytke **Linkkien esikatselut** pois päältä, jos et halua viestien linkkejä haettavan automaattisesti. Se on oletuksena päällä. Esikatselusisältöä tarjoavat sivustot voivat nähdä IP-osoitteesi, ja tämä kytkin lopettaa uudet automaattiset esikatselut mutta ei peru aiempia pyyntöjä. Se ei estä liitteiden latauksia.

Viestin linkin avaaminen voi näyttää tekstin **Avataanko tämä linkki?**, jossa näkyvät sivusto ja koko URL-osoite, ennen kuin linkki annetaan selaimellesi. Tarkista molemmat, ennen kuin valitset **Avaa**. Valinta **Avaa aina linkit tälle sivustolle** ohittaa myöhemmät vahvistukset juuri sille sivustolle. Poista sivusto kohdasta **Luotetut linkkisivustot** tai käytä **Unohda kaikki** ja sitten **Vahvista kaiken unohtaminen**, jos haluat palauttaa listan vahvistukset.

Linkin avaamisen vahvistus ei estä automaattisia esikatselupyyntöjä. Kytke esikatselut pois päältä erikseen, jos se on tavoitteesi.

<figure><a href="/docs/linux/privacy.svg"><img src="/docs/linux/privacy.svg" alt="Yksityisyys-välilehti, jossa Linkkien esikatselut on käytössä ja Jaa käyttö- ja diagnostiikkatiedot pois käytöstä." loading="lazy" width="1036" height="356" /></a><figcaption class="type-small">Linkkien esikatselut ja diagnostiikan jakaminen ovat erillisiä asetuksia. Esikatselun isännät voivat saada IP-osoitteesi. Suurenna kuva valitsemalla se.</figcaption></figure>

## Sijaintikortit

Ensimmäinen sijaintikortti kysyy ennen karttatietojen lataamista. **Lisäasetukset > Yksityisyys > Sijaintikartat** muuttaa tätä valintaa myöhemmin. Karttalaatat tulevat OpenStreetMapista, ja Nominatim saa kolmeen desimaaliin pyöristetyt koordinaatit paikannimiä varten. Linkkien esikatselujen poistaminen käytöstä piilottaa myös nämä kortit.

**Avaa sijainnit sovelluksella** valitsee OpenStreetMapin, Apple Mapsin, Kagi Mapsin tai Google Mapsin kortin ulkoiselle linkille. Linkin avaaminen lähettää sijainnin valitulle sivustolle; itse kortti käyttää yhä OpenStreetMapia. Tarkistettu Linux-sovellus näyttää vastaanotetut sijainnit mutta ei jaa nykyistä sijaintiasi.

## Ilmoitusten esikatselut

Avaa **Asetukset > Ilmoitukset** ja kytke **Näytä viestin esikatselu** pois päältä, jos haluat korvata viestitekstin tekstillä **Uusi viesti**. Ilmoituksen otsikko välitetään silti työpöydälle, joten tämä ei ole nimetön ilmoitustila. Kytke **Työpöytäilmoitukset** pois päältä, jos et halua otsikon näkyvän, ja tarkista myös työpöytäsi ilmoitus- ja lukitusnäytön asetukset.

Estetyt lähettäjät ja mykistetyt keskustelut eivät laukaise tavallisia uusien viestien ilmoituksia. Muut ehdot löytyvät sivulta [Ilmoitukset](/docs/using/notifications/linux).

## Estä yhteystieto

1. Avaa henkilön yhteystieto- tai profiilisivu.
2. Valitse **Estä**, lue **Estetäänkö tämä yhteystieto?** ja vahvista valinnalla **Estä**.

Estäminen on paikallista: mitään ei julkaista. Henkilön viestit piilotetaan Näytä-toiminnon taakse, historia säilyy, eikä suorassa keskustelussa hänen kanssaan ole enää kirjoituskenttää. Voit valita **Poista esto** hänen sivullaan tai suorassa keskustelussa jatkaaksesi viestittelyä. Tämä ei poista henkilöä yhteisistä ryhmistä eikä poista viestien kopioita muilta laitteilta.

Linux ei tarjoa näissä asetuksissa mobiilin **Estä ja ilmianna** -toimintoa. Katso [Yhteystiedot](/docs/using/contacts/linux), jos haluat etsiä henkilön ja hallita paikallisia nimikkeitäsi.

## Välityspalvelimen ja diagnostiikan rajat

Kohdassa **Verkko ja releet** on **Käytä SOCKS5-välityspalvelinta**. Tallenna muutokset ja käynnistä uudelleen, jotta ne tulevat voimaan. Releiden nimet selvitetään välityspalvelimen kautta, mutta mediaisäntien tarkistukset käyttävät yhä paikallista DNS:ää. Ulkoiset selaimet ja muut sovellukset eivät käytä tätä asetusta. Älä pidä kytkintä laitteen laajuisena anonymiteettitakuuna.

**Jaa käyttö- ja diagnostiikkatiedot** ja **Audit-lokit** ovat erillisiä asetuksia, jotka ovat aluksi pois päältä. Mittarit voivat sisältää asennustunnisteen, sovellus- ja laitetietoja sekä releiden nimiä, ja niiden keräin saa IP-osoitteesi. Audit-lokit sisältävät diagnostiikkatoimintaa ja tiivistettyjä tunnisteita. Linux-palvelimen säilytysaikoja ja audit-seurannan siirtokäyttäytymistä ei ole vahvistettu näissä oppaissa; katso [Linuxin diagnostiikka ja paikalliset lokit](/docs/settings/linux/diagnostics), ennen kuin otat lokit käyttöön tai jaat niitä.

Nostr-profiilisi ja profiilikuvasi ovat julkisia. Käytä nimeä ja kuvaa, jonka julkaiseminen sopii sinulle; salattujen keskustelujen liitteet kulkevat eri reittiä. Katso [Profiilisi](/docs/using/profiles/linux) ja [tietosuojakäytäntö](/privacy).
