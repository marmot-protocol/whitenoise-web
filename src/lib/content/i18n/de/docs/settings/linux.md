# Einstellungen unter Linux und Windows

Öffne **Einstellungen** in der Navigationsleiste. Die Einstellungsseiten sind in Kategorien gruppiert. Mit **Einstellungen durchsuchen** findest du ein Bedienelement anhand seines Namens. Die folgenden Pfade verwenden die deutschen Bezeichnungen der App.

Die Anleitung folgt der Version `v2026.11.27-build.2` (siehe [Kompatibilität](/docs/compatibility#linux-and-windows)) und gilt für Windows und Linux, sofern nicht anders angegeben. Die Screenshots zeigen die Linux-App in Version `v2026.10.6-build.1` mit Testdaten im Offlinebetrieb. Der Nachrichtenaustausch zwischen verschiedenen Clients und die vollständige Wiederherstellung wurden nicht geprüft.

<figure><a href="/docs/linux/settings-overview.svg"><img src="/docs/linux/settings-overview.svg" alt="Einstellungskategorien in einer früheren Version, darunter Erscheinungsbild, Allgemein, Benachrichtigungen, Schlüssel und Identität, Speicher und Erweitert." loading="lazy" width="1036" height="580" /></a><figcaption class="type-small">Einstellungen in einer früheren Version. Die aktuelle Version verwendet die Kategorien Konto &amp; Geräte, Erscheinungsbild, Benachrichtigungen, Chats, Sprache &amp; Sprachausgabe, Datenschutz &amp; Speicher, Verbindung, Erweitert und Hilfe &amp; Info. Wähle das Bild zum Vergrößern aus.</figcaption></figure>

<a id="linux-settings"></a>
<a id="network-and-identity"></a>

## Konto & Geräte

- **Profil & Geräte** enthält **Profil bearbeiten** und **Verknüpfte Geräte**. Siehe [Dein Profil](/docs/using/profiles/linux).
- Unter **Schlüssel & Identität** kannst du im Abschnitt **Öffentlicher Schlüssel (npub)** deinen öffentlichen Schlüssel kopieren oder anzeigen.
- **Gerätetresor** enthält **Tresor-Passwort ändern** und für Konten mit lokalem Schlüssel **Verschlüsselten Schlüssel exportieren (ncryptsec)**.
- Unter **Schlüsselpakete** kannst du mit **Veröffentlichen** und **Aktualisieren** die Einladungsschlüssel verwalten, mit denen andere dich zu Chats einladen können.
- Unter **Sicherheitsaktionen** macht **Schlüsselpaket jetzt erneuern** das bisherige Paket ungültig und lädt ein neues hoch. Dabei wird kein Konto-Backup erstellt. **Geheimen Schlüssel anzeigen (nsec)** zeigt den geheimen Schlüssel eines lokalen Kontos.

Geheime Schlüssel eines Remote-Signers kannst du hier weder anzeigen noch exportieren. Lies [Dein Konto sichern und wiederherstellen](/docs/using/recovery/linux), bevor du Passwörter änderst, Geräte verknüpfst oder Konten entfernst. In deinem Profil kannst du das Konto wechseln und **Abmelden** oder **Abmelden und löschen** wählen.

<a id="general-and-appearance"></a>
<a id="appearance--theme"></a>
<a id="appearance--interface"></a>
<a id="appearance--avatars"></a>

## Erscheinungsbild

- Unter **Theme** kannst du **System**, **Hell**, **Dunkel** oder **Designs durchsuchen** wählen. Zeige mit der Maus auf ein Theme, um die Vorschau zu sehen. Wenn du den Zeiger wegbewegst oder Esc drückst, erscheint wieder deine gespeicherte Auswahl.
- Unter **Text und Größe** findest du **Textgröße von Nachrichten** und **Oberflächen-Zoom**.
- **Akzentfarbe** legt die Akzentfarbe fest.
- Unter **Oberfläche** findest du **Handgezeichneter Filter**, **Theme-Schrift**, **Emoji-Stil** und **Scrollgeschwindigkeit**.
- Unter **Layout** findest du **Unterhaltung zentrieren**, **Zeilenlimit für Nachrichten** und die Avatarformen. Mit **Nie** bleiben Nachrichten ausgeklappt.
- Unter **Teilen** sendet **Dieses Theme teilen** ein eigenes Theme an einen Chat.
- Unter **Barrierefreiheit** findest du **Bewegung reduzieren** und **Kontrast erhöhen**.

## Benachrichtigungen

Der Abschnitt **Desktop-Benachrichtigungen** enthält **Desktop-Benachrichtigungen**, **Ton für Desktop-Benachrichtigungen**, **Nachrichtenvorschau** und **Testbenachrichtigung senden**. Für Ton, Vorschau und Test muss **Desktop-Benachrichtigungen** aktiv sein. Unter **Töne in der App** findest du **Nachrichtentöne**. Siehe [Benachrichtigungen](/docs/using/notifications/linux).

<a id="general--messaging"></a>

## Chats

- **Nachrichtenfeld anpassen** legt fest, welche Schnellzugriffe neben deinem Entwurf erscheinen.
- Unter **Schnellreaktionen** kannst du bis zu 16 **Ein-Tipp-Reaktionen** festlegen.
- Unter **Benutzerdefinierte Emojis** verwaltest du hochgeladene Emojis und kannst **Emoji-Sets durchsuchen** wählen. Bei der Vorschau und beim Import von Sets werden die Bildserver kontaktiert.
- **GM-Taste** legt fest, was die GM-Taste sendet.
- Unter **Ordner** organisierst du Chats und die Regeln für ihre automatische Zuordnung. Siehe [Nachrichten](/docs/using/messages/linux).

Die Eingabetaste sendet die Nachricht. Umschalt+Eingabe fügt einen Zeilenumbruch ein.

<a id="general--language"></a>
<a id="speech"></a>

## Sprache & Sprachausgabe

- **Sprache und Formate** enthält **Oberflächensprache**, **Zeitformat** und **Datumsformat**. Die App-Oberfläche ist auf Englisch, Italienisch, Deutsch, Japanisch und Koreanisch verfügbar.
- **Nachrichtenübersetzung** übersetzt empfangene Nachrichten nach einem Download von etwa 2,5 GB auf deinem Gerät. Mit **Lokale Übersetzung aktivieren** stimmst du den Nutzungsbedingungen und der Richtlinie zu unzulässigen Nutzungen von Gemma zu. Die Funktion gibt es nur in nativen Linux-Versionen wie AppImage und Flatpak. Unter Windows und in portablen Tarballs steht auf der Seite **Die Nachrichtenübersetzung ist in nativen Linux-Versionen verfügbar.**
- **Auf diesem Gerät** enthält **Sprache zu Text** und **Vorlesen**. Wenn du **Sprache zu Text** einschaltest, erscheint **Transkriptionsmodell**, und wenn du **Vorlesen** einschaltest, erscheint **Sprachmodell**. Jede Funktion läuft auf deinem Gerät, sobald du ihr Modell dort heruntergeladen hast. Siehe [Fotos, Dateien und Sprachnachrichten](/docs/using/media/linux).

<a id="storage"></a>

## Datenschutz & Speicher

- Unter **Selbstlöschende Nachrichten** gilt der **Standardtimer für selbstlöschende Nachrichten** für neue Chats, die du mit dem aktuellen Konto erstellst. Bestehende Chats behalten ihre Timer.
- Unter **Nutzungsberichte** ist **Nutzung und Diagnose teilen** zunächst aus. Siehe [Diagnose](/docs/settings/linux/diagnostics).
- Unter **Medien-Cache** findest du **Zwischengespeicherte Anhänge** mit **Cache leeren**.
- Unter **Datenordner** findest du **Speicherort** mit **Kopieren** und **Ordner öffnen**. Unter Windows lautet der Ordner `%LOCALAPPDATA%\whitenoise`.
- **Verschlüsselte Sicherungen** enthält **Lokale Daten sichern**, **Backup importieren** und **Letztes Backup**.

> **Vor dem Leeren oder Importieren:** Beim Leeren des Caches werden lokal zwischengespeicherte Anhänge entfernt. Beim Import eines Backups werden Einstellungen, Entwürfe, eigene Emojis und Themes auf diesem Gerät ersetzt. Backups enthalten keine Kontoschlüssel, keinen Verschlüsselungszustand von Gruppen und keinen Nachrichtenverlauf. Bewahre ein separates Identitätsbackup auf und lies zuerst die [Wiederherstellungsanleitung](/docs/using/recovery/linux).

Unter Linux enthält der Datenordner nicht alle App-Dateien. Einstellungen können in einem separaten Konfigurationsordner liegen.

## Verbindung

**Relay-Status** zeigt den Zustand der Verbindungen. Unter **Veröffentlichte Ausgangs-Relays** und **Veröffentlichte Empfangs-Relays** stehen deine veröffentlichten Relay-Listen. Mit **Relay-Listen erneut veröffentlichen** kannst du sie erneut veröffentlichen. **Relays zum Abrufen von Ereignissen** dienen zum Öffnen verlinkter Nostr-Ereignisse und sind von deinen Chat-Relays getrennt. Siehe [Relays](/docs/settings/relays).

Auf dieser Seite findest du auch **Linkvorschauen**, **Vertrauenswürdige Websites**, **Standortkarten**, **Standorte öffnen in**, **Ereignisse öffnen in** und **Git-Patches öffnen in**. Siehe [Datenschutzeinstellungen](/docs/using/privacy/linux).

Aktiviere unter **SOCKS5-Proxy** die Option **SOCKS5-Proxy verwenden**, gib eine numerische IP-Adresse und einen Port ein, wähle **Speichern** und starte White Noise neu. **Benutzername und Passwort verwenden** speichert die Zugangsdaten in deinem Tresor. Relay-Namen werden über den Proxy aufgelöst. Die Prüfung von Medienservern verwendet weiterhin das lokale DNS. Externe Browser und andere Apps verwenden diese Einstellung nicht. Unter Windows gilt das auch für Update-Prüfungen. Unter Linux prüft das AppImage nicht auf Updates, solange ein Proxy eingerichtet ist.

<a id="general--startup"></a>
<a id="advanced-ai-agents-and-about"></a>

## Erweitert

- **Audit-Protokolle** zeichnet Gruppen-Audit-Protokolle auf diesem Gerät auf und ist zunächst aus. Siehe [Diagnose](/docs/settings/linux/diagnostics).
- Unter **Grafik** findest du **Renderer**. Falls das Fenster falsch dargestellt wird, probiere OpenGL oder CPU und starte White Noise neu.
- **Start** enthält **Beim Anmelden starten**, **Minimiert im Tray starten**, **In den Tray schließen** und **Letzten Chat beim Start wiederherstellen**. Der minimierte Start gilt ab dem nächsten Start. Mit **In den Tray schließen** läuft White Noise nach dem Schließen des Fensters im Infobereich weiter.
- Unter **KI-Agenten** findest du Prompts zum Einrichten von Agenten-Connectors. Prüfe einen Prompt, bevor du ihn in einen Agenten einfügst, den du selbst betreibst und dem du vertraust. Er enthält den öffentlichen npub des aktiven Kontos, nicht seinen geheimen Schlüssel. White Noise installiert den Connector nicht für dich.
- Unter **Entwickler** blendet **Entwicklermodus** die Bereiche **Debug** und **KP-Inspektor** ein. Für gewöhnliche Chats brauchst du ihn nicht.

Unter Windows fügt **Beim Anmelden starten** einen Eintrag `WhiteNoise` zu den Autostart-Programmen deines Benutzerkontos hinzu. Wenn du den portablen Ordner verschiebst, schalte die Einstellung aus und wieder ein, damit sie auf den neuen Ort verweist.

## Hilfe & Info

- Unter **Support** öffnet **Support kontaktieren** einen privaten Chat mit dem White-Noise-Support. **Tastenkürzel** zeigt die Kürzel an.
- **Problemlösung** verlinkt auf Hilfe zu häufigen Problemen.
- App-Version und **Updates**. Unter Windows und im AppImage zeigt **Updates** den Update-Status sowie **Jetzt prüfen**. Beim AppImage gibt es außerdem **Updates automatisch herunterladen**. Die anderen Linux-Pakete zeigen keine Bedienelemente für Updates. Siehe [White Noise aktuell halten](/docs/get-started/install/linux#keep-white-noise-up-to-date).
