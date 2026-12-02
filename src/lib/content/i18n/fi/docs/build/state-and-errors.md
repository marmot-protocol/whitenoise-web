# Tila ja virheet

Marmot-asiakasohjelma tallentaa paikallisen tilan, jotta keskustelut voivat jatkua uudelleenkäynnistyksen jälkeen. Tila sisältää MLS-ryhmän tiedot, joita asiakasohjelmasi tarvitsee viestien salauksen purkamiseen ja lähettämiseen, joten käsittele sitä varoen, kun jokin menee rikki.

## Mitä paikallinen tila tarkoittaa

- Identiteettiavain tunnistaa tilin. Yksinään se ei voi palauttaa viestihistoriaa tai MLS-ryhmän tilaa.
- Tallennustilan tyhjentäminen tai uudelleenasennus voi poistaa keskustelut pysyvästi kyseiseltä laitteelta. Aloita vianmääritys muilla keinoilla.
- Ryhmämuutokset voivat saapua väärässä järjestyksessä. Käsittele ne kirjaston ryhmä- ja viestitoiminnoilla, jotta tilasi pysyy yhdenmukaisena muiden jäsenten kanssa.

## Seuraa tilaa erikseen

Näytä paikallinen lähetystila ja vastaanottajan tila kahtena eri asiana. Kun rele hyväksyy tapahtuman, se osoittaa, että asiakasohjelmasi julkaisi sen. Se ei osoita, että vastaanottaja sai, purki tai luki sen. Push-ilmoitukset riippuvat käyttöjärjestelmän luvasta ja taustaolosuhteista, joten ne eivät myöskään voi todistaa toimitusta.

## Virheen selvittäminen

1. Ennen kuin muutat mitään, tallenna täsmällinen pyyntö, virheteksti sekä kirjaston versio ja commit.
2. Selvitä, mikä kerros epäonnistui: identiteetti, kutsu, ryhmän käsittely, tallennus vai kuljetus.
3. Tarkista kuljetusvirheiden kohdalla, ovatko releet tavoitettavissa. Releet, VPN:t ja verkkoyhteyden tarjoajat voivat kaikki estää liikennettä.
4. Jos et ole varma, päätyikö jokin verkkoon, kuten viesti tai ryhmämuutos, varmista se ensin. Tarkista releet tai kysy vastaanottajalta.
5. Yritä uudelleen vasta, kun tiedät aiemman yrityksen epäonnistuneen. Lähettäminen uudelleen varmistamatta edellisen yrityksen tulosta voivat aiheuttaa toistuvia viestejä tai ristiriitaisia ryhmämuutoksia.

## Lokit ja kuvakaappaukset

Lokit voivat sisältää muiden ihmisten tunnisteita ja sisältöä. Ennen kuin jaat lokin, peitä vertaisten avaimet, ryhmien ja viestien tunnisteet sekä viestien teksti. Älä koskaan liitä mukaan yksityisiä avaimia.

## Eskalointi

Jos tila näyttää yhä epäjohdonmukaiselta, avaa issue kirjaston repositoriossa tallentamillasi tiedoilla. Kysy ylläpitäjiltä, ennen kuin poistat paikallisia tietoja.
