# Asenna White Noise ja ota se käyttöön

White Noise for iOS toimii iOS 18:ssa tai uudemmassa. Asennuksen jälkeen voit luoda uuden profiilin tai kirjautua sisään Nostr-identiteetillä, joka sinulla jo on.

## Hanki sovellus

1. Siirry sivulle [Lataa](/download) ja noudata kyseisellä sivulla listattua iOS-vaihtoehtoa.
2. Avaa White Noise. Ensimmäisellä kerralla tervetulonäkymässä on painikkeiden yläpuolella linkit käyttöehtoihin ja hyväksyttävän käytön käytäntöön. Lue ne ensin, koska painikkeen **Kirjaudu sisään** tai **Rekisteröidy** napauttaminen hyväksyy ne.

**Odotettu tulos:** tervetulonäkymässä on **Rekisteröidy** ja **Kirjaudu sisään**.

<figure><a href="/docs/ios/welcome.svg"><img src="/docs/ios/welcome.svg" alt="White Noisen tervetulonäkymä, jossa on Kirjaudu sisään- ja Rekisteröidy-painikkeet." loading="lazy" width="1206" height="1520" /></a><figcaption class="type-small">Tervetulonäkymä, jossa on Kirjaudu sisään ja Rekisteröidy. Ensimmäisellä käynnistyskerralla kumman tahansa painikkeen napauttaminen hyväksyy linkitetyt ehdot. Suurenna kuva valitsemalla se.</figcaption></figure>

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

<figure><a href="/docs/ios/sign-in.svg"><img src="/docs/ios/sign-in.svg" alt="Kirjaudu sisään -taulu, jossa on tyhjä yksityisen avaimen kenttä, liitä-painike ja QR-skannauspainike." loading="lazy" width="1206" height="900" /></a><figcaption class="type-small">Yksityisen avaimen kenttä on tässä esimerkissä tyhjä. Älä koskaan jaa kuvakaappausta, jossa näkyy yksityinen avaimesi. Suurenna kuva valitsemalla se.</figcaption></figure>

Kirjautumisen jälkeen **Valmistaudutaan keskusteluun** -tarkistuslista tarkistaa profiilisi, seuraamasi henkilöt, releet, saapuvien viestien vastaanoton, keskustelut tällä laitteella ja suojatun viestinnän. Napauta **Tarkista ja jatka** jokaisen kohdan kohdalla, joka vaatii huomiotasi, ja tarkista jokainen ehdotus ennen hyväksymistä. Kun kaikki on valmista, napauta **Avaa keskustelut**.

**Profiilisi.** Jos White Noise ei löydä profiilia tai löytää sellaisen, jonka haluaa sinun tarkistavan, profiililomake avautuu itsestään. Jos profiilia ei ole, lomakkeen otsikko on **Lisää profiilisi**, ja voit lisätä nimen ja kuvan nyt tai myöhemmin Asetuksissa. Julkaise profiili napauttamalla **Tallenna** tai ohita vaihe napauttamalla **Ei nyt**. Jos vaihe epäonnistuu, napauta **Yritä uudelleen**. Kun jatkaminen ei onnistu, myös **Peruuta kirjautuminen** näkyy tässä.

**Releet.** Saapuvien viestien releet vastaanottavat kutsut uusiin keskusteluihin ja ryhmiin. Jos White Noise ei löydä käyttökelpoista relelistaa, se tarjoaa oletusreleitä tai haun releestä, jota olet käyttänyt tämän profiilin kanssa. Haku vain lukee tietoja kyseisestä releestä. Valitessasi **Korvaa oletusreleillä** sinua pyydetään ensin vahvistamaan valinta. Jos sinulla on jo saapuvien viestien relelista, oletukset korvaavat sen, ja pois jättämäsi releet lakkaavat vastaanottamasta kutsujasi. Pääset tarkistamaan muutoksen, ennen kuin mitään julkaistaan.

**Keskustelut tällä laitteella.** Jokainen kirjautuminen alkaa omalla keskusteluhistoriallaan. Toisessa sovelluksessa tai toisella laitteella olevat keskustelut pysyvät siellä eivätkä näy täällä. Kun joku aloittaa uuden keskustelun kanssasi, se voi saapua kumpaan tahansa sovellukseen. Kirjautuessasi White Noise yleensä hyväksyy tämän vaiheen puolestasi ja näyttää sen vain, jos jokin vaatii tarkistamista. Napauta silloin **Jatka** tai **Jatka silti**, jos White Noise löysi viestiavaimia toisesta sovelluksesta tai ei pystynyt tarkistamaan asiaa. Käyttöönoton jälkeen voit [yhdistää tämän iPhonen](#link-this-iphone) toiseen laitteeseen, jolla olet kirjautuneena samaan profiiliin.

Käyttöönotto voi pysähtyä muutamassa kohdassa:

- **Vaihe on tarkistettava uudelleen:** toista tarkistukset napauttamalla **Tarkista uudelleen** tai korjaa näkyvä kohta napauttamalla **Tarkista ja jatka**.
- **Käyttöönotto pysähtyy virheeseen:** napauta **Yritä uudelleen**.
- **Tämä kirjautuminen ei voi jatkua:** napauta **Peruuta kirjautuminen** ja vahvista. Kirjaudut sen jälkeen uudelleen sisään; jo julkaistut muutokset säilyvät.
- **Avaimesi hylätään:** tarkista, ettei siitä puutu merkkejä eikä siinä ole ylimääräisiä.
- **Skannattu koodi sisältää jotain muuta kuin yksityisen avaimen:** napauta **Yritä uudelleen** ja skannaa oikea koodi.
- **Toinen laitteistasi irrotti tämän laitteen:** White Noise kysyy **Poistetaanko irrotettu profiili?** Poistaminen poistaa kyseisen profiilin keskustelut tältä laitteelta. Napauta **Poista ja kirjaudu sisään** poistaaksesi sen ja kirjautuaksesi uudelleen sisään, ja yhdistä sitten tämä laite uudelleen. Säilytä se napauttamalla **Peruuta**.

## Yhdistä tämä iPhone

Yhdistäminen tuo keskustelut tähän iPhoneen laitteelta, jolla olet jo kirjautuneena samaan profiiliin. Kirjaudu ensin tällä iPhonella sisään profiilin yksityisellä avaimella. Molemmissa laitteissa on oltava White Noisen ajantasainen versio.

Jos White Noise huomaa, että tähän profiiliin on kirjauduttu toisella laitteella ennen tätä, keskusteluluettelo kysyy käyttöönoton jälkeen kerran **Kirjauduttu toisella laitteella?**. Aloita napauttamalla **Yhdistä tämä iPhone** tai ohita napauttamalla **Ei nyt**. Jos haluat yhdistää myöhemmin, avaa **Asetukset**, napauta **Laitteet** ja napauta sitten **Yhdistä toiseen laitteeseen**.

1. Napauta **Yhdistä tämä laite** -näkymässä **Aloita yhdistäminen**, jos se näkyy. Keskusteluluettelosta aloitettu yhdistäminen alkaa heti.
2. Avaa White Noise toisella laitteellasi. Sen on oltava verkossa. Pyyntö näkyy siellä ja vanhenee 10 minuutin kuluttua.
3. Tarkista, että molemmissa laitteissa näkyvät samat seitsemän emojia samassa järjestyksessä. Napauta **Ne täsmäävät** vain, jos niin on.
4. Vahvista toisella laitteellasi. Pidä White Noise auki molemmissa laitteissa, kun se lisää tämän laitteen.
5. Kun **Laite yhdistetty** tulee näkyviin, voit kirjoittaa nimen kohtaan **Nimeä tämä iPhone** ja napauttaa **Tallenna nimi**. Napauta **Valmis**.

Jos emojit eivät täsmää, napauta **Ne eivät täsmää**. Laitteita ei yhdistetä. Jos et odottanut erilaisia emojeja, jollakulla muulla saattaa olla yksityinen avaimesi. Sama varoitus näkyy, kun laitteet eivät pysty varmentamaan toisiaan.

Jos yhdistäminen keskeytyy, näkymä kertoo syyn, esimerkiksi kun se kesti liian kauan tai toinen laite tarvitsee päivityksen. Napauta **Yritä uudelleen**, kun molemmat laitteet ovat auki, tai **Sulje**.

Valmiit keskustelut ilmestyvät sitä mukaa, kun toinen laitteesi lisää tämän laitteen. Päivitystä tarvitsevat vanhemmat keskustelut pysyvät toisella laitteellasi, kunnes kaikki päivittävät White Noisen, ja tulevat sitten käyttöön automaattisesti. Lisätietoja saat napauttamalla tyhjässä keskusteluluettelossa **Miksi keskusteluni eivät ole täällä?** tai **Puuttuuko vanhempia keskusteluja?** -bannerissa **Lisätietoja**.

Jos et halua yhdistää, voit aloittaa alusta. White Noise lakkaa silloin kysymästä aiemmista kirjautumisistasi, ja tänne tulevat vain keskustelut, joihin sinut kutsutaan tästä eteenpäin. Voit silti yhdistää tämän laitteen myöhemmin. Avaa **Asetukset > Laitteet**, napauta kohdassa **Tarkistettavat kirjautumiset** painiketta **Ei, aloita alusta** ja vahvista.

iPadilla samat vaiheet käyttävät painiketta **Yhdistä tämä iPad**. Jos haluat hyväksyä yhdistämisen toisella laitteellasi, poistaa laitteen tai tarkistaa kirjautumisia, katso [Laitteet](/docs/settings/ios#devices).

## Palauta keskeneräinen käyttöönotto

White Noise tarjoaa kaksi palautusvaihtoehtoa. Kumpikin korjaa vain käyttöönoton, eikä kumpikaan palauta aiempaa keskusteluhistoriaa.

- **Palauta identiteetti** näkyy, kun aiempi kirjautuminen pysähtyi ennen käyttöönoton valmistumista. Se poistaa kyseisen keskeneräisen käyttöönoton tältä laitteelta ja yrittää sitten kirjautumista uudelleen. Epäonnistuneen yrityksen avainpaketti voi jäädä julkaistuksi releille.
- **Palauta käyttöönotto** näkyy **Kirjautumisen palautus** -näkymässä, kun White Noise ei voi palauttaa profiilin tallennettua kirjautumisen käyttöönottoa. Se kirjaa profiilin ulos ja nollaa sen käyttöönoton, joten sinun on kirjauduttava itse uudelleen yksityisellä avaimella. Releillä mikään ei muutu. Samassa näkymässä on **Poista profiili tästä laitteesta**, joka poistaa kyseisen profiilin tallennetun avaimen ja paikalliset keskustelut.

Kun olet kirjautunut ulos normaalisti, tervetulonäkymät näyttävät profiilin kohdassa **Valmis kirjautumaan**. Sen **Kirjaudu sisään** -painike pyytää edelleen profiilin yksityistä avainta. Jos haluat käyttää toista avainta, napauta **Kirjaudu sisään toisella tilillä**.

Lisäapua saat sivulta [Käyttöongelmat](/docs/troubleshooting/access) tai noudata ohjetta [Ilmoita ongelmasta](/docs/troubleshooting/report-problem), jos ongelma jatkuu. Kun käyttöönotto on valmis, jatka sivulle [Lähetä viesti](/docs/get-started/first-message/ios).
