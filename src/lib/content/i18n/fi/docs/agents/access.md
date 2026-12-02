# Agentin käyttöoikeudet

Liitin antaa Mac- tai Linux-tietokoneellasi toimivan agentin lukea White Noise -viestejä ja vastata niihin. Suunnittele sen käyttöoikeudet, ennen kuin hyväksyt asennuksen.

**Mitä salaus kattaa.** Viestit salataan White Noisen ja liittimen välillä, joten releet eivät voi lukea niitä. Liitin purkaa sitten jokaisen vastaanottamansa viestin salauksen. Siitä lähtien agenttiympäristösi, sen mallintarjoaja, työkalut ja lokiasetukset käsittelevät sisältöä omien käytäntöjensä mukaan. Pilvimalli pysyy pilvimallina, vaikka käytät sitä White Noisen kautta. Vain omalla tietokoneellasi toimiva malli pitää päättelyn paikallisena.

## Edellytykset

- White Noise puhelimessasi ja tilisi julkinen avain (`npub`)
- Toimiva, kirjautunut agenttiympäristö Mac- tai Linux-tietokoneella. Windows-tukea ei ole vahvistettu.

## Aseta käyttöoikeudet

1. Anna käyttöönottokehotteessa vain niiden tilien julkiset avaimet (`npub`), joiden pitää saada lähettää agentille viestejä. Pidä tämä luettelo mahdollisimman lyhyenä.
2. Lue agentin ehdottama asennussuunnitelma. Tarkista, mitä tiedostoja, hakemistoja, tilejä ja työkaluja se voi käyttää ja millä koneella se toimii.
3. Hyväksy vasta, kun laajuus vastaa sitä, mitä haluat agentin tekevän.
4. Käsittele vastaanotettuja liitteitä, repositorion tiedostoja ja verkkosivuja epäluotettavana datana. Niiden sisältämät ohjeet voivat yrittää ohjata agenttia.
5. Lähetä valtuutetulta tililtä vaaraton testiviesti.

## Odotettu tulos

Agentti vastaa valtuutetulle tilille, ja käytettävissä olevat työkalut vastaavat hyväksymiäsi. Liittimen opas kuvaa, miten sallitut lähettäjät määritetään.

## Jos käyttöoikeudet näyttävät vääriltä

Pysäytä liitin, ennen kuin lähetät arkaluonteisia pyyntöjä, ja tarkista sitten asetukset ympäristön oppaan avulla. Katso [Pysäytä agentti](/docs/agents/stop).
