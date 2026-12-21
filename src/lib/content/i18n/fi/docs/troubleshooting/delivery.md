# Viestien toimitus

**Lopputulos:** Voit seurata viestin kulkua laitteeltasi vastaanottajalle ja löytää kohdan, jossa se pysähtyi.

Laitteellasi näkyvä tila kertoo vain, miten lähetys etenee laitteelta. Vain vastaanottaja voi vahvistaa, että viesti on noudettu ja sen salaus on purettu, ja sama pätee siihen, onko hän lukenut sen.

Androidissa omat viestisi näyttävät tekstin **Lähetetään…**, **Lähetetty** tai **Epäonnistui**, ja viesti, jonka julkaisemista White Noise ei voinut vahvistaa, näyttää tekstin **Toimitusta ei vahvistettu**. **Vastaanotettu** näkyy muiden ihmisten viesteissä: se tarkoittaa, että viesti saapui laitteellesi ja sen salaus purettiin. Se ei ole kuittaus lähettämillesi viesteille. **Viestin tiedot** näyttää viestin tilan, ajat ja lähettäjän.

## Selvitä

1. Tarkista tila laitteellasi. Viesti, joka jää tilaan **Lähetetään…**, viittaa yleensä yhteys- tai releongelmaan, joten käy ensin läpi [Yhteys](/docs/troubleshooting/connection). Jos iOS:ssä näkyy **Mitään tämän keskustelun releistä ei voi käyttää, joten mitään ei lähetetty.**, avaa keskustelun tiedot ja tarkista **Releet**.
2. Epäonnistuneen viestin kohdalla tarjotaan **Hylkää epäonnistunut viesti**, joka poistaa sen keskustelusta. Muuten kysy vastaanottajalta, saapuiko se, joko keskustelussa tai toisen luotetun kanavan kautta. Toimitus hidastuu, kun osallistuja on offline-tilassa tai kun osallistujilla ei ole relettä, jonka kaikki tavoittavat.
3. Ennen uudelleenlähetystä selvitä, saapuiko alkuperäinen, sillä kaksoiskappaleet sotkevat ryhmää ja voivat saada agentin toistamaan toiminnon. Säilytä viestin tarkka teksti sekä sen virhetunniste.
4. Varmista, että vastaanottaja on yhä ryhmän jäsen. Kun poisto tulee voimaan, poistettu jäsen menettää kyvyn purkaa uusia viestejä.
5. Testaa agenttia vaarattomalla viestillä. Pyydä esimerkiksi, että agentti vastaa tietyllä sanalla. Tarkista, että vastaus tulee odotetulta ajoympäristöltä ja tililtä ja että se vastaa odotettua ryhmää ja projektia. Anna jokaiselle ympäristölle oma ryhmä.
6. Jos agentin tehtävä on voinut suorittua osittain, tarkista sen ulkoiset tulokset, ennen kuin pyydät sitä yrittämään uudelleen. Katso muuttuneet tiedostot ja commitit sekä kaikki palvelut, joita tehtävä kosketti.

## Odotettu tulos

Vastaanottaja vahvistaa vastaanoton, tai olet tunnistanut osallistujan tai releen, joka ei saa yhteyttä.

## Eskalointi

Kerää versiosi ja alustasi. Lisää aikaleimat ja virhetunnisteet ja noudata sitten ohjetta [Ilmoita ongelmasta](/docs/troubleshooting/report-problem).

**Ennen lokien jakamista:** ryhmien diagnostiikkalokien jakaminen vaatii suostumuksesi. Lokit sisältävät ryhmä- ja viestitunnisteita. iOS:ssä, Androidissa ja macOS:ssä lokien jakamisen käyttöönotto lähettää jakamisen piiriin kuuluvat lokit automaattisesti Internet Privacy Foundationille. Androidissa ja macOS:ssä kytkin on **Jaa ryhmien diagnostiikkalokit**. Se kattaa jokaisen laitteen profiilin, ja jo tallennetut lokit voidaan myös lähettää. Pyydä muilta osallistujilta suostumus ennen sellaisten lokien tai kuvakaappausten jakamista, jotka paljastavat heidät.
