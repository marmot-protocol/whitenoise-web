# Profiilisi

Muokkaa julkista Nostr-profiiliasi ja valitse White Noisessa käytettävä tili Windowsissa ja Linuxissa.

Ohje vastaa julkaisua `v2026.11.27-build.2` (katso [yhteensopivuus](/docs/compatibility#linux-and-windows)) ja koskee Windowsia ja Linuxia. Kuvakaappauksissa näkyy Linux-versio `v2026.10.6-build.1` ja keinotekoista testidataa ilman verkkoyhteyttä. Viestien toimitusta eri asiakasohjelmien välillä ja täyttä palautusta ei ole tarkistettu.

> Profiilisi tiedot ja kuva ovat julkisia. Profiilikuva ladataan julkiselle Blossom-kuvapalvelimelle, ja keskusteluliitteet salataan. Julkaise vain tiedot, jotka haluat muiden näkevän.

## Muokkaa tietojasi

1. Avaa sivupalkista **Your profile**.
2. Tarkista tililuettelosta tili, jossa lukee **ACTIVE**.
3. Valitse **Edit profile**.
4. Täytä **DISPLAY NAME** ja halutessasi **ABOUT**, **VERIFIED ADDRESS** (NIP-05 Nostr -osoite, esimerkiksi `name@example.com`) ja **LIGHTNING** (`you@wallet.com`). Julkaisemiseen tarvitaan näyttönimi.
5. Lue painikkeen yläpuolella oleva huomautus ja valitse **Publish text changes**.

> **Ennen julkaisua.** Julkaiseminen tekee näyttönimestä, esittelystä, vahvistetusta osoitteesta ja Lightning-osoitteesta julkisia Nostr-releillä.

Siirry kenttien välillä Tab-näppäimellä. **Cancel text edit** hylkää tekstiluonnoksen julkaisematta sitä.

<figure><a href="/docs/linux/profile.svg"><img src="/docs/linux/profile.svg" alt="Aiemman julkaisun kuvitteellinen Tame Badger -profiili, jossa näkyvät Edit profile ja julkisen avaimen QR-koodi." loading="lazy" width="1050" height="758" /></a><figcaption class="type-small">Profiilin muokkaaminen ja julkisen avaimen jakaminen kuvitteellisella tilillä ilman verkkoyhteyttä aiemmassa julkaisussa. Kuvassa profiilia ei julkaista. Suurenna valitsemalla kuva.</figcaption></figure>

## Vaihda kuvasi

> **Ennen kuvan vaihtamista.** Uusi kuva ladataan ja julkaistaan heti, kun valitset sen, erillään tekstilomakkeesta. **Cancel text edit** ei peru kuvan lataamista.

Kun muokkaat profiilia, valitse **Change picture** tai profiilikuva ja valitse kuva tietokoneeltasi. Odota, että **Uploading and publishing your picture…** valmistuu.

Jos tiedostoa ei voi lukea tai purkaa, valitse toinen kuva. Jo julkaistun kuvan kopiot voivat säilyä muilla palvelimilla, vaikka vaihtaisit kuvan.

## Jaa julkinen avaimesi

Valitse profiilin **IDENTITY**-kortissa **Copy** avaimen `npub` vierestä tai anna jonkun skannata näkyvä QR-koodi. Julkinen avain tunnistaa tilin, vaikka vaihtaisit sen nimeä tai kuvaa.

Jaa julkinen `npub`-avain. Älä koskaan jaa yksityistä `nsec`-avainta. Katso yksityisen avaimen toiminnot oppaasta [Linuxin ja Windowsin asetukset](/docs/settings/linux#account--devices).

## Vaihda tiliä

Valitse toinen tili profiilin tililuettelosta. Voit myös napsauttaa vasemman sivupalkin profiilikuvaa, avata **Accounts**-tilinvaihtajan ja valita tilin sieltä.

Paikallisen avaimen tilejä ja etäallekirjoittajan tilejä voi käyttää rinnakkain. Yhdistetyt tilit vastaanottavat viestejä edelleen taustalla. Sovellus avaa tavallisesti viimeksi käyttämäsi tilin; jos kyseinen tili käyttää etäallekirjoittajaa, sovellus avaa ensin paikallisen tilin odottaessaan yhteyttä allekirjoittajaan.

Tarkista aktiivinen tili, ennen kuin muokkaat profiilia tai lähetät viestin. Tilin vaihtaminen tyhjentää kaikkien keskustelujen hakulausekkeen ja tulokset.

## Lisää toinen tili

1. Valitse **Add account** profiilin tililuettelossa tai Accounts-tilinvaihtajassa.
2. Valitse **Create an account**, jos haluat luoda uuden identiteetin, tai **Use an existing account**, jos haluat kirjautua toiminnolla **Import a secret key (nsec)**, **Connect with a bunker link** tai **Pair with a remote signer**.
3. Vie kirjautuminen loppuun. Jos käytät etäallekirjoittajaa, pidä se auki ja hyväksy siinä yhteys ja pyydetyt allekirjoitukset.

Ohje tilin luomiseen ja kirjautumiseen on oppaassa [Asenna White Noise ja ota se käyttöön](/docs/get-started/install/linux#add-an-account). Etäallekirjoittajan yksityinen avain pysyy allekirjoittajassa. Avainta ei voi näyttää eikä viedä White Noisesta.

<a id="sign-out-or-remove-an-account"></a>

## Uloskirjautuminen tai tilin tyhjentäminen

> **Ennen uloskirjautumista.** **Sign out** poistaa tilin yksityiset kontaktimuistiinpanot ja -kuvat tältä laitteelta.

Profiilisivun **Sign out** näyttää kysymyksen **Sign out of this account?**. Paikallinen tili säilyttää avaimensa ja keskustelunsa tämän laitteen holvissa, joten voit kirjautua takaisin ilman salaista avaintasi. Etäallekirjoittajaa käyttävän tilin keskustelut säilyvät, ja kirjautuessasi takaisin yhdistät allekirjoittajan uudelleen.

> **Ennen tyhjentämistä.** **Sign out and wipe** poistaa tilin avaimet ja keskustelut tältä laitteelta. Toimintoa ei voi perua. Jos linkitettyjä laitteita ei ole, laite yrittää ensin poistua keskusteluistaan. Linkitetyt laitteet säilyttävät omat keskustelunsa. Lue [Tilin varmuuskopiointi ja palautus](/docs/using/recovery/linux) ja varmuuskopioi identiteetti ensin.

Tyhjennä tili valitsemalla profiilisivulla **Sign out and wipe**. Lue **Sign out and wipe your profile?** ja vahvista valitsemalla **Sign out and wipe**.

## Aiheeseen liittyvää

- [Yhteystiedot](/docs/using/contacts/linux)
- [Linuxin ja Windowsin asetukset](/docs/settings/linux)
- [Tilin varmuuskopiointi ja palautus](/docs/using/recovery/linux)
