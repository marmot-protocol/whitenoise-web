# Lähetä viesti

Sekä sinulla että ystävälläsi on oltava White Noise tai jokin toinen yhteensopiva Marmot-sovellus. Kummankin tilin on oltava yhteydessä verkkoon, ja kummallakin on oltava julkaistut kutsuavaimet. Hänet tunnistaa julkisesta Nostr-avaimesta, joka alkaa merkeillä `npub`. Pelkkä Nostr-profiili ei tarkoita, että hän voi vastaanottaa salattuja keskustelukutsuja.

Ohje vastaa julkaisua `v2026.11.27-build.2` (katso [yhteensopivuus](/docs/compatibility#linux-and-windows)) ja koskee Windowsia ja Linuxia. Kuvakaappauksissa näkyy Linux-versio `v2026.10.6-build.1` ja keinotekoista testidataa ilman verkkoyhteyttä. Viestien toimitusta eri asiakasohjelmien välillä ja täyttä palautusta ei ole tarkistettu.

## Tarkista asetukset

Ennen ensimmäisen keskustelun aloittamista Chats-näkymässä näkyy lyhyt tarkistuslista. Tarkista ensin **Connect to relays** ja **Publish your key package**. Yritä yhdistää releisiin uudelleen valitsemalla **Check now** ja etsi olemassa olevaa avainpakettia valitsemalla **Check for a key package**. Jos pakettia ei ole julkaistu, valitse **Publish**. Kun avainpaketti on julkaistu, rivillä lukee **Key package published**.

Pidä etäallekirjoittaja auki ja hyväksy pyynnöt siellä, jos tilisi käyttää sellaista. Katkennut allekirjoittajayhteys voi viivästyttää toimintoja, vaikka releyhteydet olisivat kunnossa.

<a id="start-with-a-nostr-address-instead"></a>

## Aloita kahdenkeskinen keskustelu

1. Valitse **New chat** Chats-näkymässä tai tarkistuslistassa.
2. Kirjoita kenttään **Search by name or Nostr address, or paste a public key...** yhteystiedon nimi tai Nostr-osoite, esimerkiksi `name@example.com`, tai liitä hänen `npub`-avaimensa.
3. Valitse ystäväsi. Kun olet liittänyt avaimen tai löytänyt osoitteen, näkyviin tulee **Start chat**. Jos sinulla on jo keskustelu hänen kanssaan, näkyviin tulee sen sijaan **Open chat**. White Noise luo ja avaa keskustelun.

Jos haussa näkyy **This key has a typo.**, vertaa jokaista merkkiä alkuperäiseen avaimeen. Voit myös avata ystävän yhteystietosivun ja valita **Start chat**. Katso [Yhteystiedot](/docs/using/contacts/linux), jos haluat tallentaa henkilön.

Varmista julkinen avain luotettavan kanavan kautta ennen kuin aloitat keskustelun sen avulla. Kuka tahansa voi julkaista profiilin tutulla nimellä ja kuvalla.

## Aloita ryhmäkeskustelu

1. Valitse **New chat** -näkymässä **New group**.
2. Anna ryhmälle nimi kenttään **Group name**. Kuva, **Description** ja **Disappearing messages** ovat valinnaisia.
3. Etsi kohdassa **Members** yhteystietoja tai liitä yksi tai useita julkisia avaimia ja valitse **Add**. Jos käytät Nostr-osoitetta, valitse **Look up** ja tarkista, kenet se löytää.
4. Valitse **Create group**.

Ryhmässä täytyy olla sinun lisäksesi vähintään yksi jäsen. Katso hallintaohjeet oppaasta [Ryhmät](/docs/using/groups/linux).

Jos ryhmän luonti epäonnistuu, koska jollakulla ei ole kutsuavainta, pyydä häntä avaamaan yhteensopiva asiakasohjelmansa, muodostamaan yhteys releisiin ja julkaisemaan avainpaketti.

## Lähetä ensimmäinen viesti

1. Avaa keskustelu. Tyhjässä keskustelussa lukee **No messages yet**.
2. Kirjoita kenttään **Send a message...**.
3. Lähetä painamalla **Enter**. Tee rivinvaihto näppäimillä **Shift+Enter**.

Odotettu tulos: tekstisi tulee näkyviin keskusteluun. Tällä laitteella näkyvä lähetystila ei todista, että kukaan olisi saanut tai lukenut viestin. Ilman verkkoyhteyttä kirjoitetut viestit odottavat tämän laitteen lähetysjonossa, kunnes yhteys palaa. Holvin tai tilin poistaminen ei korjaa yhteysongelmaa, ja se hävittää vielä jonossa olevat viestit.

Jos näet ilmoituksen **You can't send messages to someone you blocked.**, tarkista henkilön identiteetti ja valitse **Unblock** vain, jos haluat jatkaa suoraa viestintää. Jos lähetys epäonnistuu muusta syystä, säilytä virhetiedot ja katso [Toimitusongelmat](/docs/troubleshooting/delivery) ja [diagnostiikka](/docs/settings/linux/diagnostics).

<figure><a href="/docs/linux/composer.svg"><img src="/docs/linux/composer.svg" alt="Viestikentässä on kuvitteellinen luonnos, jossa oravat lainasivat kokouksen esityslistan, sekä liite- ja mikrofonipainike." loading="lazy" width="692" height="107" /></a><figcaption class="type-small">Kuvitteellinen luonnos aiemman julkaisun viestikentässä. Paperiliittimellä lisätään liitteitä. Mikrofoni aloittaa tallennuksen. Mitään ei lähetetty. Suurenna valitsemalla kuva.</figcaption></figure>

## Vastaa kutsuun

Kun keskustelu odottaa hyväksyntääsi, siinä lukee **You were invited to this chat.** tai **You were invited to this group.** Valitse **Accept**, jos haluat liittyä, tai **Decline**, jos haluat hylätä kutsun. Hylkääminen poistaa keskustelun luettelostasi, ja myöhemmin liittymiseen tarvitaan uusi kutsu. Lue kutsu ennen hyväksymistä. Älä poista tiliä kutsun hylkäämiseksi.

Jaa oma osoitteesi avaamalla **Settings > Account & devices** ja valitsemalla **Copy** kohdan **Public key (npub)** vierestä. Jaa npub-avaimesi. Älä koskaan jaa salaista `nsec`-avaintasi tai varmuuskopion salasanaa.
