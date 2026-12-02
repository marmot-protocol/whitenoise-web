# Agentin reititys

Ennen kuin pyydät agenttia muuttamaan tiedostoja tai toimimaan puolestasi, varmista, minne viestisi menevät. Jos projektihakemisto tai tili on väärä, agentti voi tehdä työn väärässä paikassa.

## Edellytykset

- Liitin, joka on asennettu ja hyväksytty tilillesi
- Agentin julkinen avain, lisättynä White Noisen Uusi viesti -toiminnolla

## Tarkista reitti

1. Avaa keskustelu agentin kanssa siltä tililtä, jolle annoit luvan asennuksen aikana.
2. Valitse työskentelypaikka. Codexin kanssa lähetä viesti, joka sisältää hakemistopolun, esimerkiksi `/path/to/project`. Claude Coden kanssa valitse luotettu projektihakemisto kotikansiosi alta. OpenCoden kanssa valitse projektihakemisto, jota haluat sen käyttävän. Noudata muissa ympäristöissä niiden omia oppaita.
3. Lähetä vaaraton testipyyntö ja tarkista vastaus. Voit esimerkiksi kysyä, mitä ympäristöä ja hakemistoa agentti käyttää. Claude Code -asennus pyytää pelkkää tekstiä sisältävää testiviestiä.
4. Vertaa vastausta odottamaasi: ympäristö, tietokone, keskustelu ja projekti.
5. Toista tarkistus, kun olet vaihtanut hakemistoa, keskustelua, tiliä tai liittimen asetuksia.

## Odotettu tulos

Agentti vastaa samassa keskustelussa ja kertoo valitsemasi ympäristön ja projektin.

## Jos reitti on väärä

- Älä lähetä tehtäväpyyntöjä, ennen kuin reitti on korjattu.
- Pidä jokainen keskustelu ja projekti erillään. Toisen ryhmän ympäristön käyttäminen kiertotienä voi paljastaa kyseisen ryhmän tiedostot tai asiayhteyden vääriltä ihmisiltä.
- Tarkista asetukset uudelleen ympäristön oppaasta MDK-repositoriossa.
- Jos vastauksia ei koskaan tule, noudata ohjetta [Palauta agentti](/docs/agents/recovery).
