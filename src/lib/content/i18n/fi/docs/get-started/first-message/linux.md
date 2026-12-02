# Lähetä viesti

Molemmilla on oltava White Noise tai jokin toinen yhteensopiva Marmot-sovellus, jossa on yhdistetty tili ja julkaistut kutsuavaimet. Henkilön tunnistaa Nostr-julkisesta avaimesta, joka alkaa merkeillä `npub`. Pelkkä Nostr-profiili ei tarkoita, että henkilö voi vastaanottaa salattuja keskustelukutsuja.

Teksti noudattaa [tarkistettua Linux-lähdettä](/docs/compatibility#linux). Kuvakaappaukset ovat versiosta `v2026.10.6-build.1`, ja niissä on synteettistä offline-dataa. Painikkeet ja muut säätimet voivat poiketa kuvissa näkyvistä; viestien lähettämistä eri sovellusten välillä ja täyttä palautusta ei ole varmistettu.

## Tarkista asetukset

Jos Keskustelut-näkymässä lukee **Get started** (Aloita), tarkista ensin **Yhdistä releisiin** ja **Julkaise avainpakettisi**. Päivitä odottava tarkistus valitsemalla **Tarkista nyt** ja tarvittaessa **Julkaise**. Kun avainpaketti on julkaistu, rivillä lukee **Avainpaketti julkaistu**.

Pidä etäallekirjoittaja auki ja hyväksy pyynnöt siellä, jos tilisi käyttää sellaista. Katkennut allekirjoittajayhteys voi viivästyttää toimintoja, vaikka releyhteydet olisivat kunnossa.

## Aloita kahdenkeskinen keskustelu

1. Valitse **Uusi keskustelu** Keskustelut-näkymästä tai **Get started** -tarkistuslistasta.
2. Etsi tallennettu yhteystieto kentällä **Hae yhteystietoja...**.
3. Valitse yhteystieto. White Noise luo keskustelun ja avaa sen.

Voit myös avata henkilön yhteystietosivun ja valita **Aloita keskustelu**. Jos henkilö ei ole yhteystietolistassasi, katso [Yhteystiedot](/docs/using/contacts/linux).

## Aloita Nostr-osoitteella

Uuden keskustelun yhteystiedon haku on yhteystietojen valitsin, ei mobiilisovelluksen osoitteensyöttönäkymä. Voit luoda ryhmän henkilön kanssa, jota ei ole tallennettu yhteystiedoksi, näin:

1. Valitse **Uusi keskustelu** -näkymässä **Uusi ryhmä**.
2. Anna **Ryhmän nimi**. Kuva on valinnainen.
3. Liitä kohtaan **First member** (ensimmäinen jäsen) henkilön npub tai hae yhteystieto ja valitse se.
4. Valitse **Luo ryhmä**. Jos annat osoitteen, joka on selvitettävä, toiminnon nimi voi ensin olla **Hae**. Tarkista, kenelle osoite kuuluu, ennen kuin luot ryhmän.

Ryhmässä on oltava ensimmäinen jäsen sinun lisäksesi. Tämä luo ryhmän, ei erityistä kahdenkeskisen keskustelun hakua. Ryhmän hallinnasta kerrotaan sivulla [Ryhmät](/docs/using/groups/linux).

Jos luominen epäonnistuu, koska henkilöllä ei ole kutsuavainta, pyydä häntä avaamaan yhteensopiva sovelluksensa, yhdistämään releisiin ja julkaisemaan avainpaketti. Varmista hänen julkinen avaimensa luotettavaa kanavaa pitkin, ennen kuin yrität uudelleen.

## Lähetä ensimmäinen viesti

1. Avaa keskustelu. Tyhjässä keskustelussa lukee **Ei vielä viestejä**, ja siinä kehotetaan lähettämään ensimmäinen viesti.
2. Kirjoita kenttään **Kirjoita viesti...**.
3. Lähetä painamalla **Enter**. Rivinvaihdon saat näppäimillä **Vaihto+Enter**.

Odotettu tulos: tekstisi näkyy keskustelussa. Paikallinen lähetystulos ei todista, että toinen henkilö on vastaanottanut tai lukenut viestin. Offline-tilassa kirjoitetut viestit siirtyvät laitteen lähetysjonoon yhteyden palautumista varten; älä poista holvia tai tiliä yhteysongelman korjaamiseksi.

Jos näet tekstin **Et voi lähettää viestejä estämällesi henkilölle**, tarkista henkilön identiteetti ja valitse **Poista esto** vain, jos haluat jatkaa kahdenkeskistä viestittelyä. Muissa virhetilanteissa säilytä virhetiedot ja katso [Toimitusongelmat](/docs/troubleshooting/delivery) ja [Linuxin diagnostiikka](/docs/settings/linux/diagnostics).

<figure><a href="/docs/linux/composer.svg"><img src="/docs/linux/composer.svg" alt="Viestikenttä, jossa on kuvitteellinen luonnos Oravat lainasivat kokouksen esityslistan, sekä liite- ja mikrofonipainikkeet." loading="lazy" width="692" height="107" /></a><figcaption class="type-small">Kuvitteellinen luonnos oikeassa viestikentässä. Paperiliitin lisää liitteitä ja mikrofoni aloittaa äänityksen. Mitään ei lähetetty. Suurenna kuva valitsemalla se.</figcaption></figure>

## Vastaa kutsuun

Odottavassa keskustelussa lukee **Sinut kutsuttiin tähän ryhmään.** Valitse **Hyväksy**, jos haluat liittyä, tai **Hylkää**, jos haluat kieltäytyä. Lue kutsu ennen hyväksymistä; älä käytä tilin poistamista tapana hylätä kutsua.

Voit jakaa oman osoitteesi avaamalla **Asetukset > Avaimet ja identiteetti > Identiteetti** ja käyttämällä painiketta **Kopioi** kohdan **Julkinen avain (npub)** vieressä. Jaa npub, älä koskaan yksityistä `nsec`-avaintaan tai varmuuskopion salasanaa.
