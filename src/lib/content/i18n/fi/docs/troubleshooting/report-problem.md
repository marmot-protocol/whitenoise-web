# Ilmoita ongelmasta

Hyvä ilmoitus kuvaa, mitä tapahtui ja missä, ja vertaa sitä siihen, mitä odotit. Se jakaa mahdollisimman vähän keskustelutietoja.

**Yksityisyys ensin.** Kuvakaappaukset ja lokit voivat paljastaa yhteystietojesi nimet ja avaimet. Viestien kopioiminen paljastaa myös niiden sisällön. Rajaa tai peitä muiden ihmisten tiedot ja kysy heiltä lupa, ennen kuin jaat mitään, minkä he ovat kirjoittaneet. Ryhmien diagnostiikkalokien jakaminen vaatii erillisen suostumuksen. Lokit sisältävät ryhmä- ja viestitunnisteita. iOS:ssä ja Androidissa lokien jakamisen käyttöönotto lähettää jakamisen piiriin kuuluvat lokit automaattisesti IPF:lle. macOS:ssä käyttöönotto voi lähettää myös Maciin jo tallennetut lokit.

## Mihin ilmoittaa

Androidissa avaa **Asetukset > Ohjeet ja tuki > Keskustele White Noisen tiimin kanssa**, joka näkyy, kun profiili on aktiivinen. iOS:ssä avaa **Asetukset > Keskustele tuen kanssa**. Avaa macOS:ssä asetukset, valitse **Tuki** ja napsauta **Aloita keskustelu** tai **Avaa keskustelu**. Windowsissa ja Linuxissa avaa **Settings > Help & about > Reach out to support**. Mikä tahansa näistä avaa ohjeet White Noisen sisällä. Jos virheen voi toistaa, valitse projekti, jossa se ilmenee:

- [Androidin tiketit](https://github.com/marmot-protocol/whitenoise-android/issues)
- [iOS:n tiketit](https://github.com/marmot-protocol/whitenoise-ios/issues)
- [macOS:n tiketit](https://github.com/marmot-protocol/whitenoise-mac/issues)
- [Windowsin ja Linuxin tiketit](https://github.com/marmot-protocol/whitenoise-linux/issues)
- [Agenttiliittimen tiketit](https://github.com/marmot-protocol/mdk/issues)
- [Verkkosivuston tiketit](https://github.com/marmot-protocol/whitenoise-web/issues)

## Androidin virheilmoitusnäkymä

Avaa **Asetukset > Ohjeet ja tuki > Ohje > Ilmoita virheestä**. Ensin White Noise näyttää tarkistusnäkymän, jossa kerrotaan, ettei mitään liitetä mukaan: viestit, media, yhteystiedot, profiilin tiedot, avaimet ja lokit pysyvät lomakkeen ulkopuolella. Avaa julkinen tikettilomake napauttamalla **Avaa GitHub** ja tarkista sitten kaikki, minkä lisäät. Jos selainta ei ole saatavilla, palaa Ohjeeseen tai yritä uudelleen sen asentamisen jälkeen.

## Ennen kuin ilmoitat

Windowsin ja Linuxin lokien hallintalaitteista ja niiden yksityisyysrajoituksista kerrotaan oppaassa [Linuxin ja Windowsin diagnostiikka ja paikalliset lokit](/docs/settings/linux/diagnostics). Katso myös [macOS:n diagnostiikka ja paikalliset lokit](/docs/settings/macos/diagnostics).

1. Kirjaa alustasi ja laitteesi. Lisää myös White Noisen versio; [Yhteensopivuus](/docs/compatibility#find-your-version) kertoo, mistä se löytyy.
2. Kirjoita ylös vaiheet, jotka johtivat ongelmaan, ja milloin se tapahtui. Kopioi myös tarkka virhetunniste, jos sellainen näkyi.
3. Pidä kaksi tilatyyppiä erillään. Jos viesti näkyy laitteellasi lähetettynä, tila kertoo vain laitteesi omasta lähetyksestä. Se ei osoita, että vastaanottaja luki sen, joten varmista vastaanotto tai lukeminen kysymällä vastaanottajalta toisen kanavan kautta. Androidissa **Viestin tiedot** näyttää **Vastaanotettu**-tilan vain viesteille, jotka saapuivat laitteellesi, ei toimituskuittauksena lähettämillesi viesteille.
4. Tarkista yhteytesi oppaalla [Yhteys](/docs/troubleshooting/connection). Rele tai VPN voi estää tai viivästyttää liikennettä. Verkkopalveluntarjoajat voivat tehdä samoin, ja White Noisen verkkoyhteys riippuu niistä kaikista.
5. Jos ilmoitukset puuttuvat, varmista, että käyttöjärjestelmä sallii White Noisen ilmoittaa sinulle ja toimia taustalla. Ilmoitus auttaa huomaamaan viestin. Vastaanottaja voi vahvistaa, että viesti tuli perille.

## Pidä paikalliset tiedot ehjinä

Tallennustilan tyhjentäminen tai sovelluksen nollaaminen voi poistaa paikallisen tilan, josta keskustelusi riippuvat, ja uudelleenasennuksella on sama vaikutus. Pelkkä identiteettisi avain ei palauta MLS-keskusteluhistoriaa. Ilmoita ongelmasta, ennen kuin kokeilet mitään näistä vaiheista.

## Agenttien ongelmat

Yhdistetyn agentin kohdalla liitä mukaan ajoympäristön nimi (esimerkiksi Hermes tai Claude Code) ja se, mitä agentti vastasi. Lisää liittimen virheilmoitukset, joista olet poistanut yksityisen sisällön. Liittimen oppaat ovat MDK-repositoriossa.

## Odotettu tulos

Ylläpitäjät voivat toistaa tai rajata ongelman, kun yksityiset keskustelusi pysyvät yksityisinä.
