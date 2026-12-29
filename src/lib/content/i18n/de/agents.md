# Schreib deinem Agenten vom Handy aus

## Erste Schritte

Wenn du nicht am Schreibtisch bist, öffne in White Noise die Unterhaltung, in der du eine Aufgabe gestartet hast, und frag nach dem Stand. Der Agent läuft mit den Werkzeugen und Konten, die du auf deinem Computer eingerichtet hast. Er kann den Connector installieren, nachdem du die vorgeschlagenen Änderungen geprüft und bestätigt hast.

Du brauchst White Noise auf deinem Handy, eine funktionierende Agent-Laufzeitumgebung auf deinem Mac- oder Linux-Computer und den öffentlichen Schlüssel (`npub`) deines White-Noise-Kontos.

1. Wähle unten deinen Agenten aus. Kopiere seinen Einrichtungs-Prompt und füge ihn auf deinem Computer in diesen Agenten ein.
2. Gib dem Agenten deinen öffentlichen White-Noise-Schlüssel (`npub`), wenn er danach fragt. Prüfe die vorgeschlagenen Änderungen und bestätige die Installation, wenn du bereit bist.
3. Öffne nach der Einrichtung in White Noise „Neue Nachricht“ und füge den öffentlichen Schlüssel des Agenten hinzu. Sende eine harmlose Testnachricht und prüfe, ob eine Antwort kommt.

Du kannst auch den unten verlinkten Anleitungen zur manuellen Einrichtung folgen.

[Vollständige Einrichtungsdokumentation auf GitHub](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#installing-an-agent)

## Hermes

Nutze diesen Connector, wenn du bereits Hermes betreibst. Er fügt White Noise zum Hermes-Gateway hinzu, mit Unterstützung für Nachrichten, Reaktionen, Medien und Live-Vorschauen.

Installiere das Marmot-Plugin, folge den Anweisungen zum Neustart des Gateways und füge den Agenten dann in White Noise hinzu.

```agent-setup
Connect this Hermes installation to White Noise through Marmot. Read the current connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, install and verify the connector, then reply with your agent public key.
```

[Vollständige Hermes-Dokumentation auf GitHub](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#hermes-and-openclaw)

## OpenClaw

Nutze diesen Connector, wenn du bereits OpenClaw betreibst. Er fügt White Noise als Kanal in dein bestehendes Gateway ein, mit Unterstützung für Nachrichten, Medien und Live-Vorschauen.

Installiere das Kanal-Plugin und starte das Gateway neu, wenn du dazu aufgefordert wirst. Lade den Agenten anschließend in deine Unterhaltung ein.

```agent-setup
Connect this OpenClaw instance to White Noise through Marmot. Read the current connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, install and verify the connector, then reply with your agent public key.
```

[Vollständige OpenClaw-Dokumentation auf GitHub](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#hermes-and-openclaw)

## Codex

Nutze diesen Connector, um über White Noise mit Codex zu arbeiten. Codex muss bereits auf dem Computer installiert und angemeldet sein, auf dem der Connector läuft.

Füge den Agenten nach der Einrichtung in White Noise hinzu. Ein Arbeitsverzeichnis wählst du mit einer Nachricht aus, die seinen Pfad enthält, zum Beispiel `/path/to/project`.

```agent-setup
Connect this Codex setup to White Noise through Marmot. Read the Codex harness guide at https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses and the connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Confirm that Codex CLI is installed and authenticated. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, use the documented verified installation flow, reply with your agent public key, and ask me to send a test message.
```

[Vollständige Codex-Dokumentation auf GitHub](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses)

## Claude

Nutze diesen Connector, um über White Noise mit Claude Code zu arbeiten. Claude Code muss in Version 2.1.0 oder neuer auf deinem Mac- oder Linux-Computer installiert und angemeldet sein.

Füge den Agenten nach der Einrichtung in White Noise hinzu. Wähle ein vertrauenswürdiges Projektverzeichnis in deinem Home-Ordner aus und sende dann eine reine Textnachricht zum Testen.

```agent-setup
Connect this Claude Code setup to White Noise through Marmot. Read the Claude harness guide at https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses and the connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Confirm that Claude Code 2.1.0 or newer is installed and authenticated. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, use the documented verified installation flow, reply with your agent public key, and ask me to send a text-only test message.
```

[Vollständige Claude-Dokumentation auf GitHub](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses)

## OpenCode

Nutze diesen Connector, um über White Noise mit OpenCode zu arbeiten. OpenCode muss installiert sein und funktionieren, bevor du den Connector installierst.

Füge den Agenten in White Noise hinzu und wähle das Projektverzeichnis aus, in dem er arbeiten soll.

```agent-setup
Connect this OpenCode setup to White Noise through Marmot. Read the current connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, install and verify the connector, then reply with your agent public key.
```

[Vollständige OpenCode-Dokumentation auf GitHub](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses)

## Pi

Nutze diesen Connector, um über White Noise mit Pi zu arbeiten. Pi muss bereits auf dem Computer installiert und angemeldet sein, auf dem der Connector läuft.

Füge den Agenten nach der Einrichtung in White Noise hinzu und sende eine Testnachricht von dem Konto, das du autorisiert hast.

```agent-setup
Connect this Pi setup to White Noise through Marmot. Read the Pi harness guide at https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses and the connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Confirm that Pi is installed and authenticated. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, use the documented verified installation flow, reply with your agent public key, and ask me to send a test message.
```

[Vollständige Pi-Dokumentation auf GitHub](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses)

## Goose

Nutze diesen Connector, um über White Noise mit Goose zu arbeiten. Goose CLI muss in Version 1.53.0 oder neuer auf dem Computer, auf dem der Connector läuft, installiert und mit einem Modellanbieter konfiguriert sein.

Füge den Agenten nach der Einrichtung in White Noise hinzu und sende eine Testnachricht von dem Konto, das du autorisiert hast.

```agent-setup
Connect this Goose setup to White Noise through Marmot. Read the Goose harness guide at https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses and the connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Confirm that Goose CLI 1.53.0 or newer is installed and configured with a provider. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, use the documented verified installation flow, reply with your agent public key, and ask me to send a test message.
```

[Vollständige Goose-Dokumentation auf GitHub](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses)
