# Osallistu

Marmot-työ jakautuu useaan julkiseen repositorioon. Valitse muutostasi vastaava ja lue sen README ensin rakennus- ja osallistumisohjeiden vuoksi.

| Alue | Repositorio |
|---|---|
| Protokollamäärittely | [marmot-protocol/marmot](https://github.com/marmot-protocol/marmot) |
| Rust-MDK ja agenttiintegraatiot | [marmot-protocol/mdk](https://github.com/marmot-protocol/mdk) |
| TypeScript-kirjasto | [marmot-protocol/marmot-ts](https://github.com/marmot-protocol/marmot-ts) |
| Verkkosivuston sisältö | [marmot-protocol/whitenoise-web](https://github.com/marmot-protocol/whitenoise-web) |

Jos kohtaat ongelman sovellusta käyttäessäsi, aloita ohjeesta [Ilmoita ongelmasta](/docs/troubleshooting/report-problem).

## Ennen kuin jaat mitään

Issuet ovat julkisia. Poista nämä tiedot ennen julkaisemista:

- Yksityiset avaimet ja käyttöoikeustunnukset
- Vertaisten julkiset avaimet
- Ryhmien ja viestien tunnisteet sekä viestien teksti
- Kuvakaappaukset, jotka näyttävät muiden ihmisten keskusteluja

Jos epäilet löytäneesi tietoturvahaavoittuvuuden, etsi repositoriosta tietoturvakäytäntö, ennen kuin julkaiset yksityiskohtia.

## Hyödyllisen raportin kirjoittaminen

1. Nimeä repositorio ja anna koko commit-SHA.
2. Ilmoita toolchainin versio ja käyttöjärjestelmä sekä täsmällinen suorittamasi komento ja sen koko tuloste.
3. Kuvaa, mitä odotit, ja sitten, mitä tapahtui sen sijaan.
4. Mainitse kaikki ulkoiset vaikutukset, kuten viestit, jotka on voitu jo lähettää.

## Koodin tai dokumentaation muuttaminen

- Pidä jokainen muutos keskittyneenä yhteen ongelmaan.
- Ilmoita vain tulokset, jotka olet itse nähnyt. Merkitse rajattu testiryhmä rajatuksi ja luettele se erikseen koko testisarjan tai laitetestien tuloksista.
- Linkitä dokumentaatiossa jokaisen väitteen taustalla olevaan julkiseen lähteeseen ja kerro, mitä ei ole vielä testattu.

## Odotettu tulos

Ylläpitäjät voivat toistaa ongelman käyttäen vain raportissasi olevia julkisia tietoja.
