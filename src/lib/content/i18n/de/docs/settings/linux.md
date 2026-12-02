# Linux-Einstellungen

Öffne **Einstellungen** in der Navigationsleiste. Die Startseite bietet Aufgaben und Kategorien; eine Kategorie kann mehrere Seiten haben. Die Pfade unten verwenden die Bezeichnungen der deutschen App; Bezeichnungen, die die App nicht übersetzt, stehen auf Englisch.

Der Text folgt dem [geprüften Linux-Quellstand](/docs/compatibility#linux). Die Screenshots zeigen `v2026.10.6-build.1` mit synthetischen Offline-Daten. Bedienelemente können abweichen; clientübergreifende Nachrichten und die vollständige Wiederherstellung wurden nicht verifiziert.

<figure><a href="/docs/linux/settings-overview.svg"><img src="/docs/linux/settings-overview.svg" alt="Linux-Einstellungskategorien, darunter Erscheinungsbild, Allgemein, Benachrichtigungen, Schlüssel und Identität, Speicher und Erweitert." loading="lazy" width="1036" height="580" /></a><figcaption class="type-small">Wähle eine Einstellungskategorie, dann eine Aufgabe oder Seite. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

## Allgemein und Erscheinungsbild

### Allgemein > Start

Wähle **Beim Anmelden starten**, **Minimiert im Tray starten**, **In den Tray schließen** und **Letzten Chat beim Start wiederherstellen**. Das minimierte Starten wirkt beim nächsten Start. Das Schließen in den Tray blendet das Fenster aus, statt die App zu beenden.

### Allgemein > Sprache

Lege **Oberflächensprache**, **Zeitformat** und **Datumsformat** fest. Verfügbar sind Englisch, Italienisch, Deutsch und Japanisch.

### Allgemein > Nachrichten

Konfiguriere **Ein-Tipp-Reaktionen** und **Benutzerdefinierte Emojis**, einschließlich des Imports von Nostr-Emoji-Sets. Beim Ansehen und Importieren von Sets werden deren Bild-Hosts kontaktiert.

### Erscheinungsbild > Theme

Sieh dir die Themes unter **Dark** (Dunkel) und **Light** (Hell) an. Wenn du mit der Maus über ein Theme fährst, siehst du eine Vorschau; sobald du den Bereich verlässt oder Esc drückst, kehrt deine gespeicherte Auswahl zurück. Klicke, um ein Theme zu behalten.

### Erscheinungsbild > Oberfläche

Passe die Steuerung für Lesen und Unterhaltungen an:

- **Oberflächen-Zoom** und **Textgröße von Nachrichten**.
- **Emoji-Stil** und **Scrollgeschwindigkeit**.
- **Bewegung reduzieren** und **Zentrierte Unterhaltung**.
- **Message line limit** (Zeilenlimit für Nachrichten). Ein Zeilenlimit von 0 hält Nachrichten aufgeklappt.

### Erscheinungsbild > Avatare

Ändere das Aussehen der Avatare.

**Ordner** organisiert Chats und ihre automatischen Ablageregeln. Siehe [Nachrichten](/docs/using/messages/linux) für die alltägliche Chat-Steuerung. Die Eingabetaste sendet Nachrichten und Umschalt+Eingabe fügt eine neue Zeile ein; diese Anleitungen gehen nicht davon aus, dass die Einstellung der Eingabetaste vom Handy unter Linux existiert.

## Benachrichtigungen

Öffne **Einstellungen > Benachrichtigungen**:

- **Desktop-Benachrichtigungen** weist dich auf neue Nachrichten außerhalb der Unterhaltung hin, die du gerade ansiehst.
- **Ton abspielen** steuert den Benachrichtigungston.
- **Oberflächentöne** spielt kurze Töne, wenn eine Nachricht abgeht, ankommt oder nicht gesendet werden kann.
- **Nachrichtenvorschau anzeigen** steuert den Text der Benachrichtigung. Ist sie aus, steht dort stattdessen **Neue Nachricht**; der Titel der Benachrichtigung wird dadurch nicht entfernt.
- **Test senden** sendet einen Test mit den aktuellen Auswahlen für Ton und Vorschau, auch wenn Desktop-Benachrichtigungen aus sind.

Die App muss weiterlaufen und entsperrt bleiben, um Nachrichten zu empfangen. **In den Tray schließen** hält sie am Laufen; beim Sperren werden Verbindungen geschlossen, bis du entsperrst. Die Anzeige von Desktop-Benachrichtigungen hängt außerdem von deinem Linux-Benachrichtigungsdienst ab. Siehe [Benachrichtigungen](/docs/using/notifications/linux).

## Sprache & Stimme

**Sprache & Stimme > Diktieren** enthält die Steuerung für Sprache-zu-Text, und **Sprache & Stimme > Vorlesen** enthält die Steuerung für das Vorlesen. Sprache-zu-Text verarbeitet Audio lokal, nachdem du es aktiviert hast; erforderliche Sprachmodelle müssen möglicherweise heruntergeladen werden. Siehe [Fotos, Dateien und Sprachnachrichten](/docs/using/media/linux).

## Netzwerk und Identität

**Netzwerk & Relays > Relays** zeigt die Konnektivität und deine veröffentlichten Outbox- und Inbox-Listen. **Verlinkte Ereignisse** legt Relays zum Abrufen von Ereignissen und den Web-Client fest, mit dem Nostr-Ereignisse geöffnet werden. Das sind verschiedene Listen: Relays zum Abrufen von Ereignissen sind nicht deine Chat-Relay-Einstellungen. Siehe [Relays](/docs/settings/relays).

Die Einstellungen unter **SOCKS5 proxy** (SOCKS5-Proxy) erfordern **Speichern** und einen Neustart der App. Verwende eine numerische IP-Adresse und einen Port, keine URL und keinen Hostnamen. Zugangsdaten werden, wenn aktiviert, im Tresor gespeichert. Relay-Namen werden vom Proxy aufgelöst, aber Prüfungen von Medien-Hosts nutzen weiterhin lokales DNS, und externe Browser und andere Apps verwenden diese Einstellung nicht.

**Schlüssel & Identität** hat drei Seiten:

- **Identität**: Unter **Öffentlicher Schlüssel (npub)** siehst du deinen öffentlichen Schlüssel und kannst ihn kopieren.
- **Schlüsselpakete**: **Veröffentlichen**, **Aktualisieren** und **Erneuern** von Einladungsschlüsseln. Das Erneuern macht das aktuelle Paket ungültig; es ist kein Konto-Backup.
- **Sicherheit**: **Tresor-Passwort ändern**, dazu **Verschlüsselten Schlüssel exportieren (ncryptsec)** und **Privaten Schlüssel anzeigen (nsec)** für Konten mit lokalem Schlüssel. Private Schlüssel von Remote-Signern lassen sich hier weder anzeigen noch exportieren.

Lies [Konto sichern und wiederherstellen](/docs/using/recovery/linux), bevor du Passwörter änderst oder Konten entfernst. Das Wechseln von Konten und **Abmelden** findest du auf den Konto- und Profilbildschirmen, nicht auf einer Seite für Profilschlüssel wie auf dem Handy.

## Speicher

**Einstellungen > Speicher** zeigt **Zwischengespeicherte Anhänge** und eine Aktion **Cache leeren**, dazu **Speicherort**, **Backup erstellen...**, **Importieren...** und **Letztes Backup**.

> **Vor dem Leeren oder Importieren:** Das Leeren des Caches entfernt lokal zwischengespeicherte Anhänge. Ein Backup-Import ersetzt gespeicherte Einstellungen und andere enthaltene Dateien. Das Backup unter Speicher enthält trotz der Beschriftung **Alles sichern** der Zeile weder Kontoschlüssel noch den Verschlüsselungsstatus der Gruppen noch den Nachrichtenverlauf. Bewahre ein separates Identitäts-Backup auf und lies zuerst die [Wiederherstellungsanleitung](/docs/using/recovery/linux).

Nutze **Speicherort > Kopieren** oder **Ordner öffnen**, um das Datenverzeichnis der App zu finden. Das Einstellungsverzeichnis ist getrennt, daher ist dieser Speicherort keine vollständige Aufstellung der App-Dateien.

## Erweitert, KI-Agenten und Über

**Erweitert > Datenschutz** enthält **Linkvorschauen**, **Location maps** (Standortkarten), **Open locations in** (Standorte öffnen in), **Nutzung und Diagnose teilen** und **Vertrauenswürdige Websites**. **Erweitert > Audit-Protokolle** verwaltet aufgezeichnete Protokolldateien. Sowohl das Teilen von Diagnosedaten als auch die Audit-Protokollierung sind zu Beginn aus. Siehe [Datenschutzeinstellungen](/docs/using/privacy/linux) und [Linux-Diagnose und lokale Protokolle](/docs/settings/linux/diagnostics).

**Erweitert > Entwickler > Entwicklermodus** blendet **Debug** und technische Werkzeuge für Schlüsselpakete ein. Für normales Messaging wird er nicht gebraucht.

**AI agents** (KI-Agenten) bietet Einrichtungs-Prompts für Konnektoren. Prüfe einen Prompt, bevor du ihn in einen Agenten kopierst, den du selbst betreibst und dem du vertraust. Er enthält den öffentlichen npub des aktiven Kontos, nicht dessen privaten Schlüssel; White Noise installiert den Konnektor nicht für dich.

**Über** zeigt die App-Version und Sitzungsinformationen. Gehe nicht davon aus, dass die Steuerung für automatische Updates unter Windows auch unter Linux verfügbar ist; nutze die Anleitung zum Linux-Release oder -Paket für deine Installation.
