# Ilmoitukset

Hallitse työpöytäilmoituksia, ääniä ja viestien esikatseluja White Noisen Linux-versiossa.

Teksti noudattaa [tarkistettua Linux-lähdettä](/docs/compatibility#linux). Englanninkielinen kuva on versiosta `v2026.10.6-build.1` ja suomenkielinen kuva versiosta v2026.11.28-build.1. Molemmissa on synteettistä offline-dataa. Käyttöliittymä voi vaihdella versiosta toiseen; viestien lähettämistä eri sovellusten välillä ja täyttä palautusta ei ole varmistettu.

## Valitse, mitä työpöydällä näkyy

> Työpöytäilmoitukset näytetään salatun keskustelun ulkopuolella. Työpöytäsi ilmoituskeskus tai lukitusnäyttö voi paljastaa ne. Viestien esikatselun poistaminen käytöstä piilottaa viestin tekstin, ei ilmoituksen otsikkoa.

1. Avaa **Asetukset > Ilmoitukset**.
2. Kytke viesti-ilmoitukset päälle tai pois asetuksella **Työpöytäilmoitukset**.
3. Valitse ilmoitusten ääni asetuksella **Työpöytäilmoitusten ääni**.
4. Kytke **Viestien esikatselut** pois päältä, jos haluat, että ilmoituksen tekstinä lukee **Uusi viesti** viestin sisällön sijaan.
5. Tarkista nykyiset ääni- ja esikatseluvalinnat painikkeella **Lähetä testi** kohdassa **Lähetä testi-ilmoitus**.

Testipainike lähettää ilmoituksen, vaikka Työpöytäilmoitukset olisi pois päältä, jotta voit tarkastella ilmoitusta ennen sen käyttöönottoa. Uudessa asennuksessa viestien esikatselut ja ilmoitusäänet ovat oletuksena päällä; tarkista ne, ennen kuin käytät White Noisea jaetulla näytöllä.

**Viestiäänet** on erillinen asetus lyhyille äänille, jotka kuuluvat viestin lähtiessä, saapuessa tai lähetyksen epäonnistuessa. Kytke se myös pois päältä, jos haluat hiljentää nämä sovelluksen äänet.

<figure><a href="/docs/linux/notifications.svg"><img src="/docs/linux/notifications.svg" alt="Työpöytäilmoituksen, äänen ja viestin esikatselun kytkimet sekä Lähetä testi -painike." loading="lazy" width="1110" height="442" /></a><figcaption class="type-small">Työpöytäilmoituksilla, ilmoitusäänillä, käyttöliittymän äänillä ja viestien esikatselulla on omat kytkimensä. Suurenna kuva valitsemalla se.</figcaption></figure>

## Mykistä yksi keskustelu

1. Napsauta keskustelun riviä keskustelulistassa hiiren kakkospainikkeella.
2. Valitse **Mykistä**.
3. Palauta ilmoitukset myöhemmin napsauttamalla riviä hiiren kakkospainikkeella ja valitsemalla **Poista mykistys**.

Mykistys muuttaa paikallista asetustasi, ei ryhmän jäsenyyttä eikä muiden asetuksia. Se on eri asia kuin työpöytäilmoitusten poistaminen käytöstä koko sovelluksessa.

Keskustelun otsikkopalkin kello avaa sen mainintojen luettelon; se ei ole mykistyskytkin. Käytä Mykistä- ja Poista mykistys -toimintoihin keskustelulistan valikkoa.

## Ymmärrä, milloin ilmoitus lähetetään

Saapuva viesti voi lähettää ilmoituksen, kun katselet toista keskustelua tai sovellus on taustalla. White Noise estää ilmoituksen, kun sen ikkuna on aktiivinen ja katselet jo kyseistä keskustelua.

Mykistetyt keskustelut, omat viestisi ja estämiesi henkilöiden viestit eivät tuota työpöytäilmoituksia saapuvista viesteistä. Muokkaukset, reaktiot, poistot ja järjestelmärivit eivät ole uusien viestien ilmoituksia. Yhdistetyt tilit voivat vastaanottaa viestejä taustalla, vaikka ne eivät olisi tili, jota parhaillaan katselet.

Työpöytäilmoitukset vaativat, että sovellus ja sen tiliyhteys ovat käynnissä. White Noisen lukitseminen sulkee sen viestinnän ajoympäristön, kunnes avaat lukituksen; kyse ei ole mobiililaitteiden tapaisesta push-ilmoituspalvelusta, joka toimisi sovelluksesta riippumatta.

## Jos ilmoitukset tai äänet puuttuvat

1. Napsauta **Lähetä testi**. Se tarkistaa ilmoitusten näkymisen työpöydällä sekä nykyiset esikatselu- ja äänivalinnat ilman uutta viestiä.
2. Tarkista työpöytäsi ilmoitusasetukset, Älä häiritse -tila ja äänilähtö. Työpöytäympäristön käytännöt voivat piilottaa tai hiljentää ilmoituksen, vaikka White Noise pyytäisi sitä.
3. Tarkista, ettei keskustelua ole mykistetty ja että Työpöytäilmoitukset on käytössä.
4. Tarkista toimivuus oikealla viestillä poistumalla keskustelusta tai siirtämällä kohdistus toiseen ikkunaan. Aktiiviseen avoimeen keskusteluun saapuva viesti on tarkoituksella hiljainen.
5. Jos viesti ei ole saapunut, tarkista myös yhteys ja allekirjoittajan tila.

Jos ongelma jatkuu, käytä sivua [Linuxin diagnostiikka ja paikalliset lokit](/docs/settings/linux/diagnostics). Poista lokeista viestien sisältö ja tilitiedot, joita et halua paljastaa, ennen kuin jaat ne.

## Aiheeseen liittyvää

- [Linuxin asetukset](/docs/settings/linux)
- [Ryhmät](/docs/using/groups/linux)
- [Yksityisyyden hallinta](/docs/using/privacy/linux)
