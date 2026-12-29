# Lähetä agentillesi viestejä puhelimesta

## Aloitus

Kun olet poissa työpöydän äärestä, avaa White Noise -keskustelu, jossa aloitit tehtävän, ja kysy, miten se etenee. Agentti toimii niillä työkaluilla ja tileillä, jotka olet määrittänyt tietokoneellesi. Se voi asentaa liittimen, kun olet tarkistanut ja hyväksynyt ehdotetut muutokset.

Tarvitset White Noisen puhelimeesi, toimivan agenttiympäristön Mac- tai Linux-tietokoneellesi sekä White Noise -tilisi julkisen avaimen (`npub`).

1. Valitse agenttisi alta. Kopioi sen käyttöönottokehote ja liitä se agentille tietokoneellasi.
2. Anna agentille White Noise -julkinen avaimesi (`npub`), kun se pyytää sitä. Tarkista ehdotetut muutokset ja hyväksy asennus, kun olet valmis.
3. Avaa asennuksen jälkeen White Noisessa Uusi viesti ja lisää agentin julkinen avain. Lähetä vaaraton testiviesti ja tarkista, tuleeko vastaus.

Voit myös seurata alla linkitettyjä manuaalisia asennusoppaita.

[Täydellinen asennusdokumentaatio GitHubissa](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#installing-an-agent)

## Hermes

Käytä tätä liitintä, jos Hermes on jo käytössäsi. Se lisää White Noisen Hermes-yhdyskäytävään ja tukee viestejä, reaktioita, mediaa ja live-esikatseluja.

Asenna Marmot-laajennus, noudata yhdyskäytävän uudelleenkäynnistysohjeita ja lisää sitten agentti White Noisessa.

```agent-setup
Connect this Hermes installation to White Noise through Marmot. Read the current connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, install and verify the connector, then reply with your agent public key.
```

[Täydellinen Hermes-dokumentaatio GitHubissa](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#hermes-and-openclaw)

## OpenClaw

Käytä tätä liitintä, jos OpenClaw on jo käytössäsi. Se lisää White Noisen kanavaksi nykyiseen yhdyskäytävääsi ja tukee viestejä, mediaa ja live-esikatseluja.

Asenna kanavalaajennus ja käynnistä yhdyskäytävä uudelleen, kun sitä pyydetään. Kutsu sitten agentti keskusteluusi.

```agent-setup
Connect this OpenClaw instance to White Noise through Marmot. Read the current connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, install and verify the connector, then reply with your agent public key.
```

[Täydellinen OpenClaw-dokumentaatio GitHubissa](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#hermes-and-openclaw)

## Codex

Käytä tätä liitintä, kun haluat työskennellä Codexin kanssa White Noisen kautta. Codexin on oltava jo asennettuna ja kirjautuneena sillä tietokoneella, jolla liitin toimii.

Lisää asennuksen jälkeen agentti White Noisessa. Voit valita työhakemiston lähettämällä viestin, joka sisältää sen polun, esimerkiksi `/path/to/project`.

```agent-setup
Connect this Codex setup to White Noise through Marmot. Read the Codex harness guide at https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses and the connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Confirm that Codex CLI is installed and authenticated. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, use the documented verified installation flow, reply with your agent public key, and ask me to send a test message.
```

[Täydellinen Codex-dokumentaatio GitHubissa](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses)

## Claude

Käytä tätä liitintä, kun haluat työskennellä Claude Coden kanssa White Noisen kautta. Tarvitset Claude Coden version 2.1.0 tai uudemman, asennettuna ja kirjautuneena Mac- tai Linux-tietokoneellasi.

Lisää asennuksen jälkeen agentti White Noisessa. Valitse luotettu projektihakemisto kotikansiosi alta ja lähetä sitten pelkkää tekstiä sisältävä testiviesti.

```agent-setup
Connect this Claude Code setup to White Noise through Marmot. Read the Claude harness guide at https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses and the connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Confirm that Claude Code 2.1.0 or newer is installed and authenticated. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, use the documented verified installation flow, reply with your agent public key, and ask me to send a text-only test message.
```

[Täydellinen Claude-dokumentaatio GitHubissa](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses)

## OpenCode

Käytä tätä liitintä, kun haluat työskennellä OpenCoden kanssa White Noisen kautta. Varmista, että OpenCode on asennettu ja toimii, ennen kuin asennat liittimen.

Lisää agentti White Noisessa ja valitse projektihakemisto, jossa haluat sen työskentelevän.

```agent-setup
Connect this OpenCode setup to White Noise through Marmot. Read the current connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, install and verify the connector, then reply with your agent public key.
```

[Täydellinen OpenCode-dokumentaatio GitHubissa](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses)

## Pi

Tämän liittimen avulla voit käyttää Pi-agenttia White Noisen kautta. Asenna Pi ja kirjaudu siihen samalla tietokoneella ennen liittimen asentamista.

Kun asennus on valmis, lisää agentti White Noisessa ja lähetä testiviesti tililtä, jolle annoit luvan.

```agent-setup
Connect this Pi setup to White Noise through Marmot. Read the Pi harness guide at https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses and the connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Confirm that Pi is installed and authenticated. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, use the documented verified installation flow, reply with your agent public key, and ask me to send a test message.
```

[Täydellinen Pi-dokumentaatio GitHubissa](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses)

## Goose

Käytä tätä liitintä, kun haluat työskennellä Goosen kanssa White Noisen kautta. Tarvitset Goose CLI:n version 1.53.0 tai uudemman, asennettuna ja mallintarjoajalla määritettynä sillä tietokoneella, jolla liitin toimii.

Kun asennus on valmis, lisää agentti White Noisessa ja lähetä testiviesti tililtä, jolle annoit luvan.

```agent-setup
Connect this Goose setup to White Noise through Marmot. Read the Goose harness guide at https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses and the connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Confirm that Goose CLI 1.53.0 or newer is installed and configured with a provider. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, use the documented verified installation flow, reply with your agent public key, and ask me to send a test message.
```

[Täydellinen Goose-dokumentaatio GitHubissa](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses)
