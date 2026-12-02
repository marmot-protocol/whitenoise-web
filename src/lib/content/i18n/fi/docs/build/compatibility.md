# Asiakasohjelmien yhteensopivuus

Kaksi Marmot-asiakasohjelmaa voi toimia yhdessä, kun ne käsittelevät identiteetit, kutsut ja ryhmämuutokset samalla tavalla. Määrittely kuvaa nämä säännöt, ja kirjastot toteuttavat ne. Jokainen kirjaston tai sovelluksen versio voi kattaa määrittelystä eri osan.

## Ennen kuin ilmoitat yhteensopivuudesta

1. Kirjoita muistiin testaamasi määrittelyn, kirjaston ja sovelluksen tarkat commitit tai versiot.
2. Tarkista identiteetti. Tilit käyttävät Nostr-julkisia avaimia, ja jokaisen asiakasohjelman on varmistettava, että tili valtuutti jokaisen laitteen MLS-jäsenyysavaimen.
3. Tarkista kutsut. Julkaise avainmateriaali, lähetä kutsu ja hyväksy kutsu kummastakin asiakasohjelmasta.
4. Tarkista ryhmämuutokset. Lisää ja poista jäseniä ja käsittele päivityksiä, jotka saapuvat väärässä järjestyksessä.
5. Tarkista toimitus useamman kuin yhden releen kautta. Marmotin kuljetus ei saa riippua yhdestä palvelimesta.
6. Lähetä vaaraton testiviesti kummaltakin puolelta. Arvioi jokainen vaihe sen perusteella, mitä vastaanottaja näkee, ei paikallisen lähetystilan perusteella.

## Odotettu tulos

Saat kirjallisen yhteenvedon siitä, mitkä toiminnot toimivat testattujen versioiden välillä. Ilmoita yhteensopivuudesta vain näiden toimintojen ja versioiden osalta.

## Tunnetut rajoitukset

- Linkitettyjen laitteiden tuki on yhä kehitteillä. Saman identiteetin tuominen toiselle laitteelle ei synkronoi historiaa tai salaustilaa.

## Eskalointi

Jos kaksi asiakasohjelmaa on eri mieltä ryhmän tilasta, tallenna molempien asiakasohjelmien versiot ja virheet. Tee sitten virheilmoitus määrittelyn tai kirjaston repositorioon ja kerro, miten ongelman voi toistaa.
