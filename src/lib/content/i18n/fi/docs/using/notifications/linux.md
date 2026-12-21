# Ilmoitukset

Hallitse työpöytäilmoituksia, ääniä ja viestien esikatselua White Noisessa Windowsissa ja Linuxissa.

Ohje vastaa julkaisua `v2026.11.27-build.2` (katso [yhteensopivuus](/docs/compatibility#linux-and-windows)) ja koskee Windowsia ja Linuxia, ellei kohdassa toisin mainita. Kuvakaappauksissa näkyy Linux-versio `v2026.10.6-build.1` ja keinotekoista testidataa ilman verkkoyhteyttä. Viestien toimitusta eri asiakasohjelmien välillä ja täyttä palautusta ei ole tarkistettu.

## Valitse, mitä työpöydällä näkyy

> Työpöytäilmoitukset näytetään salatun keskustelun ulkopuolella. Työpöytäsi ilmoituskeskus tai lukitusnäyttö voi paljastaa ne. Viestien esikatselun poistaminen käytöstä piilottaa viestin tekstin, ei ilmoituksen otsikkoa.

1. Avaa **Settings > Notifications**.
2. Kytke viesti-ilmoitukset päälle tai pois kohdassa **Desktop alerts** asetuksella **Desktop notifications**.
3. Valitse ilmoitusäänten asetus kohdasta **Desktop alert sound**.
4. Poista **Message previews** käytöstä, jos haluat näyttää viestin tekstin sijaan ilmoituksen **New message**.
5. Tarkista ääni- ja esikatseluasetukset valitsemalla **Send test** kohdan **Send a test notification** vierestä.

Ääni-, esikatselu- ja testitoiminnot ovat käytettävissä, kun **Desktop notifications** on päällä. Uudessa asennuksessa työpöytäilmoitukset, äänet ja esikatselut ovat kaikki käytössä. Tarkista asetukset ennen White Noisen käyttöä jaetulla näytöllä.

**In-app sounds** -kohdan **Message tones** on erillinen kytkin lyhyille äänille, jotka kuuluvat viestin lähtiessä, saapuessa tai lähetyksen epäonnistuessa. Poista sekin käytöstä, jos haluat hiljentää sovelluksen äänet.

Windowsissa ilmoitus tulee tilapäiseltä White Noise -kuvakkeelta ilmoitusalueella. Ilmoitusääni on Windowsin Asterisk-järjestelmä-ääni. Linuxissa ilmoitukset toimitetaan työpöytäympäristön ilmoituspalveluun.

<figure><a href="/docs/linux/notifications.svg"><img src="/docs/linux/notifications.svg" alt="Aiemman julkaisun työpöytäilmoitusten, äänten ja viestien esikatselun kytkimet sekä Send test -painike." loading="lazy" width="1110" height="442" /></a><figcaption class="type-small">Aiemman julkaisun ilmoitusasetukset. Nykyisessä julkaisussa ne ovat ryhmissä Desktop alerts ja In-app sounds. Suurenna valitsemalla kuva.</figcaption></figure>

## Mykistä yksi keskustelu

1. Napsauta keskustelun riviä keskustelulistassa hiiren kakkospainikkeella.
2. Valitse **Mute**.
3. Palauta ilmoitukset myöhemmin napsauttamalla riviä hiiren kakkospainikkeella ja valitsemalla **Unmute**.

Mykistys muuttaa paikallista asetustasi, ei ryhmän jäsenyyttä eikä muiden asetuksia. Se on eri asia kuin työpöytäilmoitusten poistaminen käytöstä koko sovelluksessa.

Keskustelun otsikon kellokuvake avaa keskustelun **Mentions**-näkymän. Se ei ole mykistyskytkin: mykistä ja poista mykistys keskusteluluettelon valikon toiminnoilla Mute ja Unmute.

## Ymmärrä, milloin ilmoitus lähetetään

Saapuvasta viestistä voi tulla ilmoitus, kun katsot toista keskustelua tai sovellus on taustalla. White Noise ei ilmoita, kun sen ikkuna on aktiivinen ja katsot jo kyseistä keskustelua.

Mykistetyt keskustelut eivät ilmoita, eivätkä omat viestisi tai estämiesi henkilöiden viestit aiheuta ilmoituksia. Muokkaukset, reaktiot, poistot ja järjestelmärivit eivät aiheuta uuden viestin ilmoituksia. Yhdistetyt tilit voivat vastaanottaa viestejä taustalla, kun katsot toista tiliä.

Työpöytäilmoitukset edellyttävät, että White Noise on käynnissä ja tilillä on yhteys. **Lock now** sulkee viestintätoiminnot, kunnes syötät holvin salasanan uudelleen. Push-palvelua, joka ilmoittaisi sovelluksen ollessa suljettuna, ei ole.

## Jos ilmoitukset tai äänet puuttuvat

1. Varmista, että **Desktop notifications** on käytössä, ja valitse sitten **Send test**. Linuxissa sovellus ilmoittaa, hyväksyikö ilmoituspalvelu testin. Windowsissa sovellus pyytää sinua tarkistamaan itse, näkyykö testi-ilmoitus.
2. Tarkista järjestelmän ilmoitusasetukset, Älä häiritse- tai Keskittyminen-tila ja äänilähtö. Nämä voivat piilottaa tai hiljentää ilmoituksen, vaikka White Noise pyytäisi sen näyttämistä.
3. Tarkista, ettei keskustelu ole mykistetty.
4. Tarkista toimivuus oikealla viestillä poistumalla keskustelusta tai siirtämällä kohdistus toiseen ikkunaan. Aktiiviseen avoimeen keskusteluun saapuva viesti on tarkoituksella hiljainen.
5. Jos viesti itsessään ei ole saapunut, tarkista ilmoitusasetusten lisäksi yhteyden ja allekirjoittajan tila.

Jos ongelma jatkuu, käytä [diagnostiikkaa ja paikallisia lokeja](/docs/settings/linux/diagnostics). Poista ennen lokien jakamista viestien sisältö ja tilitiedot, joita et halua paljastaa.

## Aiheeseen liittyvää

- [Linuxin ja Windowsin asetukset](/docs/settings/linux)
- [Ryhmät](/docs/using/groups/linux)
- [Yksityisyyden hallinta](/docs/using/privacy/linux)
