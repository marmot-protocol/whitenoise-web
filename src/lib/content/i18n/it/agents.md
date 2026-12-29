# Scrivi al tuo agente dal telefono

## Per iniziare

Quando sei lontano dalla scrivania, apri la conversazione di White Noise in cui hai avviato un’attività e chiedi a che punto è. L’agente usa gli strumenti e gli account che hai configurato sul tuo computer. Può installare il connettore dopo che hai esaminato e approvato le modifiche proposte.

Ti servono White Noise sul telefono, un runtime dell’agente funzionante sul tuo Mac o computer Linux e la chiave pubblica (`npub`) del tuo account White Noise.

1. Scegli qui sotto il tuo agente. Copia il prompt di configurazione e incollalo nell’agente che hai scelto, sul tuo computer.
2. Quando te la chiede, dai all’agente la tua chiave pubblica White Noise (`npub`). Esamina le modifiche proposte e approva l’installazione quando sei pronto.
3. Dopo la configurazione, apri Nuovo messaggio in White Noise e aggiungi la chiave pubblica dell’agente. Invia un messaggio di prova innocuo e controlla se arriva una risposta.

Puoi anche seguire le guide di configurazione manuale collegate qui sotto.

[Documentazione completa di configurazione su GitHub](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#installing-an-agent)

## Hermes

Usa questo connettore se usi già Hermes. Aggiunge White Noise al gateway di Hermes, con supporto per messaggi, reazioni, contenuti multimediali e anteprime in tempo reale.

Installa il plugin Marmot, segui le istruzioni per riavviare il gateway, poi aggiungi l’agente in White Noise.

```agent-setup
Connect this Hermes installation to White Noise through Marmot. Read the current connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, install and verify the connector, then reply with your agent public key.
```

[Documentazione completa di Hermes su GitHub](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#hermes-and-openclaw)

## OpenClaw

Usa questo connettore se usi già OpenClaw. Aggiunge White Noise come canale al tuo gateway esistente, con supporto per messaggi, contenuti multimediali e anteprime in tempo reale.

Installa il plugin del canale e riavvia il gateway quando richiesto. Poi invita l’agente nella tua conversazione.

```agent-setup
Connect this OpenClaw instance to White Noise through Marmot. Read the current connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, install and verify the connector, then reply with your agent public key.
```

[Documentazione completa di OpenClaw su GitHub](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#hermes-and-openclaw)

## Codex

Usa questo connettore per lavorare con Codex tramite White Noise. Sul computer che esegue il connettore, installa Codex e accedi prima di procedere.

Dopo la configurazione, aggiungi l’agente in White Noise. Puoi scegliere una directory di lavoro con un messaggio che ne contiene il percorso, come `/path/to/project`.

```agent-setup
Connect this Codex setup to White Noise through Marmot. Read the Codex harness guide at https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses and the connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Confirm that Codex CLI is installed and authenticated. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, use the documented verified installation flow, reply with your agent public key, and ask me to send a test message.
```

[Documentazione completa di Codex su GitHub](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses)

## Claude

Usa questo connettore per lavorare con Claude Code tramite White Noise. Ti serve Claude Code 2.1.0 o successivo sul tuo Mac o computer Linux. Installalo e accedi prima di procedere.

Dopo la configurazione, aggiungi l’agente in White Noise. Scegli una directory di progetto attendibile nella tua cartella home, poi invia un messaggio di prova solo testo.

```agent-setup
Connect this Claude Code setup to White Noise through Marmot. Read the Claude harness guide at https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses and the connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Confirm that Claude Code 2.1.0 or newer is installed and authenticated. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, use the documented verified installation flow, reply with your agent public key, and ask me to send a text-only test message.
```

[Documentazione completa di Claude su GitHub](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses)

## OpenCode

Usa questo connettore per lavorare con OpenCode tramite White Noise. Prima di installare il connettore, assicurati che OpenCode sia installato e funzionante.

Aggiungi l’agente in White Noise e scegli la directory del progetto in cui vuoi che lavori.

```agent-setup
Connect this OpenCode setup to White Noise through Marmot. Read the current connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, install and verify the connector, then reply with your agent public key.
```

[Documentazione completa di OpenCode su GitHub](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses)

## Pi

Usa questo connettore per lavorare con Pi tramite White Noise. Sul computer che esegue il connettore, installa Pi e accedi prima di procedere.

Una volta completata la configurazione, aggiungi l’agente in White Noise e invia un messaggio di prova dall’account che hai autorizzato.

```agent-setup
Connect this Pi setup to White Noise through Marmot. Read the Pi harness guide at https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses and the connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Confirm that Pi is installed and authenticated. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, use the documented verified installation flow, reply with your agent public key, and ask me to send a test message.
```

[Documentazione completa di Pi su GitHub](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses)

## Goose

Usa questo connettore per lavorare con Goose tramite White Noise. Ti serve Goose CLI 1.53.0 o successivo, installato e configurato con un provider di modelli sul computer che esegue il connettore.

Una volta completata la configurazione, aggiungi l’agente in White Noise e invia un messaggio di prova dall’account che hai autorizzato.

```agent-setup
Connect this Goose setup to White Noise through Marmot. Read the Goose harness guide at https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses and the connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Confirm that Goose CLI 1.53.0 or newer is installed and configured with a provider. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, use the documented verified installation flow, reply with your agent public key, and ask me to send a test message.
```

[Documentazione completa di Goose su GitHub](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses)
