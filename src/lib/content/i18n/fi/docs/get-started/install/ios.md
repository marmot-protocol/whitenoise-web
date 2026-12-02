# Asenna White Noise ja ota se käyttöön

White Noise for iOS toimii iOS 18:ssa tai uudemmassa. Asennuksen jälkeen voit luoda uuden profiilin tai kirjautua sisään Nostr-identiteetillä, joka sinulla jo on.

## Hanki sovellus

1. Siirry sivulle [Lataa](/download) ja noudata kyseisellä sivulla listattua iOS-vaihtoehtoa.
2. Avaa White Noise. Ensimmäisellä kerralla tervetulonäkymässä on linkit käyttöehtoihin ja hyväksyttävän käytön käytäntöön. Lue ne ja hyväksy ne napauttamalla **Hyväksy ja jatka**.

**Odotettu tulos:** tervetulonäkymässä on **Rekisteröidy** ja **Kirjaudu sisään**.

<figure><a href="/docs/ios/welcome.svg"><img src="/docs/ios/welcome.svg" alt="Tervetuloa White Noiseen ja Hyväksy ja jatka." loading="lazy" width="1206" height="1620" /></a><figcaption class="type-small">Lue linkitetyt ehdot, ennen kuin valitset Hyväksy ja jatka. Suurenna kuva valitsemalla se.</figcaption></figure>

## Luo uusi profiili

**Ennen kuin rekisteröidyt, huomaa, että profiilisi on julkinen.** Kuka tahansa näkee nimesi ja kuvasi sekä esittelytekstisi, myös muita sovelluksia samassa verkossa käyttävät. Kuvat voivat pysyä verkossa, vaikka poistaisit ne, joten harkitse lempinimeä ja kuvaa, jonka jakamisessa ei ole sinulle ongelmaa.

1. Napauta tervetulonäkymässä **Rekisteröidy**, niin profiililomake aukeaa.
2. Pidä ehdotettu **Nimi** tai kirjoita oma. **Tietoja**-teksti ja kuva ovat valinnaisia.
3. Luo profiilisi napauttamalla **Rekisteröidy**.

<figure><a href="/docs/ios/sign-up.svg"><img src="/docs/ios/sign-up.svg" alt="Rekisteröidy-lomake, jossa on kuvitteellinen nimi Emerald Flounder ja tyhjä Tietoja-kenttä." loading="lazy" width="1206" height="2340" /></a><figcaption class="type-small">Lempinimi riittää. Rekisteröidy-painike vaatii nimen. Nimesi, kuvasi ja esittelytekstisi ovat julkisia. Suurenna kuva valitsemalla se.</figcaption></figure>

Jos rekisteröitymisen edistymisen tallennus epäonnistuu, vapauta laitteen tallennustilaa ja yritä uudelleen. Jos keskeneräisen rekisteröitymisen palautus epäonnistuu, napauta **Yritä uudelleen** tai **Hylkää luonnos**. Luonnoksen hylkääminen poistaa tältä laitteelta vain tallennetun rekisteröitymislomakkeen ja säilyttää tilisi sekä kaiken jo lähetetyn tai julkaistun.

## Kirjaudu sisään olemassa olevalla identiteetillä

Jos sinulla on salattu varmuuskopio, noudata ensin ohjetta [Salatun varmuuskopion tuonti](/docs/settings/identity#encrypted-backup-import).

Julkinen avaimesi (npub) on osoite, jonka jaat muille, ja yksityinen avaimesi (nsec) kirjaa sinut sisään. Pidä nsec salassa, sillä jokainen, jolla se on, voi toimia nimissäsi.

**Ennen kuin hyväksyt relelistan:** tallennus julkaisee sen julkisena relelistanasi. Se korvaa aiemman listan ja poistaa merkinnät, jotka jätät pois, joten tarkista jokainen osoite ennen hyväksymistä.

1. Napauta tervetulonäkymässä **Kirjaudu sisään**, niin yksityisen avaimen lomake aukeaa.
2. Anna **Yksityinen avain**, joka alkaa merkeillä nsec. Voit myös skannata QR-koodin, jossa se on.
3. Napauta **Kirjaudu sisään** ja odota, kun White Noise valmistelee tiliäsi.

<figure><a href="/docs/ios/sign-in.svg"><img src="/docs/ios/sign-in.svg" alt="Kirjaudu sisään -taulu, jossa on tyhjä yksityisen avaimen kenttä ja QR-skannauspainike." loading="lazy" width="1158" height="780" /></a><figcaption class="type-small">Yksityisen avaimen kenttä on tässä esimerkissä tyhjä. Älä koskaan jaa kuvakaappausta, jossa näkyy yksityinen avaimesi. Suurenna kuva valitsemalla se.</figcaption></figure>

Kirjautumisen jälkeen **Valmistaudutaan keskusteluun** -tarkistuslista tarkistaa profiilisi, seuraamasi henkilöt, releet, saapuvien viestien vastaanoton, keskustelut tällä laitteella ja suojatun viestinnän. Napauta **Tarkista ja jatka** jokaisen kohdan kohdalla, joka vaatii huomiotasi, ja tarkista jokainen ehdotus ennen hyväksymistä. Kun kaikki on valmista, napauta **Avaa keskustelut**.

**Profiilisi.** Jos White Noise ei löydä profiilia tai löytää sellaisen, jonka haluaa sinun tarkistavan, se näyttää **Profiilisi**-lomakkeen. Julkaise profiili napauttamalla **Tallenna** tai ohita vaihe napauttamalla **Ei nyt**. Jos vaihe epäonnistuu, napauta **Yritä uudelleen**. Kun jatkaminen ei onnistu, myös **Peruuta kirjautuminen** näkyy tässä.

**Releet.** Saapuvien viestien releet vastaanottavat kutsut uusiin keskusteluihin ja ryhmiin. Jos White Noise ei löydä käyttökelpoista relelistaa, se tarjoaa oletusreleitä tai haun releestä, jota olet käyttänyt tämän profiilin kanssa. Haku vain lukee tietoja kyseisestä releestä. Valitessasi **Korvaa oletusreleillä** sinua pyydetään ensin vahvistamaan valinta. Jos sinulla on jo saapuvien viestien relelista, oletukset korvaavat sen, ja pois jättämäsi releet lakkaavat vastaanottamasta kutsujasi. Pääset tarkistamaan muutoksen, ennen kuin mitään julkaistaan.

**Keskustelut tällä laitteella.** Jokaisella kirjautumisella on oma keskusteluhistoriansa. Toisessa sovelluksessa tai toisella laitteella olevat keskustelut pysyvät siellä eivätkä näy täällä. Kun joku aloittaa uuden keskustelun kanssasi, se voi saapua kumpaan tahansa sovellukseen. Hyväksy tämä napauttamalla **Jatka** tai **Jatka silti**, jos White Noise löysi viestiavaimia toisesta sovelluksesta tai ei pystynyt tarkistamaan asiaa.

Käyttöönotto voi pysähtyä muutamassa kohdassa:

- **Vaihe on tarkistettava uudelleen:** toista tarkistukset napauttamalla **Tarkista uudelleen** tai korjaa näkyvä kohta napauttamalla **Tarkista ja jatka**.
- **Käyttöönotto pysähtyy virheeseen:** napauta **Yritä uudelleen**.
- **Tämä kirjautuminen ei voi jatkua:** napauta **Peruuta kirjautuminen** ja vahvista. Kirjaudut sen jälkeen uudelleen sisään; jo julkaistut muutokset säilyvät.
- **Avaimesi hylätään:** tarkista, ettei siitä puutu merkkejä eikä siinä ole ylimääräisiä.
- **Skannattu koodi sisältää jotain muuta kuin yksityisen avaimen:** napauta **Yritä uudelleen** ja skannaa oikea koodi.

## Palauta keskeneräinen käyttöönotto

White Noise tarjoaa kaksi palautusvaihtoehtoa. Kumpikin korjaa vain käyttöönoton, eikä kumpikaan palauta aiempaa keskusteluhistoriaa.

- **Palauta identiteetti** näkyy, kun aiempi kirjautuminen pysähtyi ennen käyttöönoton valmistumista. Se poistaa kyseisen keskeneräisen käyttöönoton tältä laitteelta ja yrittää sitten kirjautumista uudelleen. Epäonnistuneen yrityksen avainpaketti voi jäädä julkaistuksi releille.
- **Palauta käyttöönotto** näkyy **Kirjautumisen palautus** -näkymässä, kun White Noise ei voi palauttaa profiilin tallennettua kirjautumisen käyttöönottoa. Se kirjaa profiilin ulos ja nollaa sen käyttöönoton, joten sinun on kirjauduttava itse uudelleen yksityisellä avaimella. Releillä mikään ei muutu. Samassa näkymässä on **Poista profiili tästä laitteesta**, joka poistaa kyseisen profiilin tallennetun avaimen ja paikalliset keskustelut.

Kun olet kirjautunut ulos normaalisti, tervetulonäkymät näyttävät profiilin kohdassa **Valmis kirjautumaan**. Sen **Kirjaudu sisään** -painike pyytää edelleen profiilin yksityistä avainta. Jos haluat käyttää toista avainta, napauta **Kirjaudu sisään toisella tilillä**.

Lisäapua saat sivulta [Käyttöongelmat](/docs/troubleshooting/access) tai noudata ohjetta [Ilmoita ongelmasta](/docs/troubleshooting/report-problem), jos ongelma jatkuu. Kun käyttöönotto on valmis, jatka sivulle [Lähetä viesti](/docs/get-started/first-message/ios).
