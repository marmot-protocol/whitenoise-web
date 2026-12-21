# macOS-Einstellungen

Öffne **White Noise > Einstellungen …** oder drücke Befehlstaste-Komma. Die Einstellungen öffnen sich im Hauptfenster, ihre Seiten stehen in der Seitenleiste. Gib oben in der Seitenleiste bei **Suchen** den Namen einer Einstellung ein, um sie zu finden.

Der Text folgt dem [geprüften macOS-Quellcode](/docs/compatibility#macos).

Die erste Gruppe von Seiten betrifft dein Konto: **Profil**, **Profilschlüssel**, **Geräte**, **Benachrichtigungen**, **Erscheinungsbild**, **Datenschutz & Sicherheit**, **Datennutzung**, **Relays** und **KI-Agenten**. Die zweite betrifft die App: **Voreinstellungen**, **Unterstützung**, **Spenden** und **Entwicklerwerkzeuge**. **Geräte** erscheint nur, wenn das Verknüpfen von Geräten verfügbar ist. **Profil löschen** und **Abmelden…** stehen unten in der Seitenleiste, über der Version und der Build-Nummer.

## Kontoseiten

- **Profil** und **Profilschlüssel**: dein öffentliches Profil, dein npub und die Sicherung deines privaten Schlüssels. Siehe [Dein Profil](/docs/using/profiles/macos) und [Dein Konto sichern und wiederherstellen](/docs/using/recovery/macos).
- **Geräte**: Verknüpfe diesen Mac mit deinen anderen Geräten und prüfe Anmeldungen. Siehe [Diesen Mac mit einem anderen Gerät verknüpfen](/docs/using/recovery/macos#link-this-mac-to-another-device).
- **Benachrichtigungen**: siehe [Benachrichtigungen](/docs/using/notifications/macos).
- **Datenschutz & Sicherheit**: externe Inhalte, blockierte Nutzer, Diagnose und das Löschen von App-Daten. Siehe [Datenschutz- und Sicherheitseinstellungen](/docs/using/privacy/macos) und [macOS-Diagnose und lokale Protokolle](/docs/settings/macos/diagnostics).
- **Datennutzung**: Download-Ordner, Speichergrenzen und der Medien-Cache. Siehe [Medien und Downloads](/docs/using/media/macos#download-location-and-storage).

## Erscheinungsbild

- **Erscheinungsbild**: **System**, **Hell** oder **Dunkel**.
- **Sprache**: **System** folgt der Sprache deines Macs. Bei jeder anderen Auswahl wechselt White Noise sofort die Sprache.
- **Doppelklick-Reaktion**: das Emoji, das hinzugefügt wird, wenn du doppelt auf eine Nachricht klickst.

<figure><a href="/docs/macos/appearance.svg"><img src="/docs/macos/appearance.svg" alt="Einstellungen unter „Erscheinungsbild“ in White Noise für macOS mit Design, „Sprache“ und „Doppelklick-Reaktion“." loading="lazy" width="760" height="672" /></a><figcaption class="type-small">Unter „Erscheinungsbild“ legst du Design, App-Sprache und Doppelklick-Reaktion fest. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

## Voreinstellungen

**Start**

- **White Noise beim Anmelden starten** öffnet das White-Noise-Fenster, wenn du dich an deinem Mac anmeldest. Wenn macOS nach einer Genehmigung fragt, klicke auf **Einstellungen für Anmeldeobjekte öffnen** und erlaube White Noise dort.
- **Letzten ausgewählten Chat wiederherstellen** kehrt zu der Unterhaltung zurück, die du zuletzt geöffnet hattest, beim Start und wenn du das Profil wechselst.

**Schnellreaktionen** legt die Emojis fest, die in den Nachrichtenaktionen erscheinen. Klicke auf eine Reaktion, um sie zu ersetzen, oder klicke bei gedrückter ctrl-Taste darauf, um sie zu verschieben. **Standardwerte wiederherstellen** stellt die ursprüngliche Auswahl wieder her.

<figure><a href="/docs/macos/preferences.svg"><img src="/docs/macos/preferences.svg" alt="Einstellungen unter „Voreinstellungen“ in White Noise für macOS mit „Start“, „Schnellreaktionen“, „Übersetzung“ und „Diktat“." loading="lazy" width="760" height="672" /></a><figcaption class="type-small">„Voreinstellungen“ enthält „Start“, „Schnellreaktionen“, „Übersetzung“ und „Diktat“. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

### Übersetzung

Wähle unter **Voreinstellungen > Übersetzung** bei **Übersetzen in** eine Sprache. **Wie App-Sprache** folgt deiner Auswahl unter **Sprache**.

Um eine empfangene Nachricht zu übersetzen, wähle in ihrem Menü **Übersetzen**. Apple Translation übersetzt auf diesem Mac und lädt eine Sprache herunter, wenn sie zum ersten Mal gebraucht wird. Wenn Übersetzung auf deinem Mac nicht verfügbar ist, steht das in diesem Abschnitt.

### Diktat

Ab macOS 26 enthält **Voreinstellungen** auch **Diktat**. Schalte **Nachrichten diktieren** ein, klicke dann im Nachrichtenfeld auf die Wellenform-Taste und sprich. Deine Worte erscheinen im Feld, damit du sie vor dem Senden prüfen kannst. macOS wandelt deine Sprache auf diesem Mac in Text um und lädt sein Sprachmodell von Apple herunter; das Audio wird weder gespeichert noch gesendet. Wenn bei **Sprachmodell** **Herunterladen** steht, klicke zuerst darauf.

## Relays

Über Relays veröffentlicht dieses Konto sein Profil und empfängt Einladungen zu neuen Chats. Öffne **Relays**, um **Konto-Relays** und den Status jedes Relays zu sehen.

- **Relay hinzufügen …**: Gib eine **Relay-URL** ein, die mit `wss://` beginnt, und klicke dann auf **Hinzufügen**. Unverschlüsselte `ws://`-Adressen sind nur für Relays auf diesem Mac erlaubt.
- Klicke auf ein Relay, um seine **URL** und seinen **Status** zu sehen. Die Schalter unter **Verwenden für** wirken sofort. **Profil** veröffentlicht das Profil und die Relay-Liste dieses Kontos; **Posteingang** empfängt Einladungen zu neuen Chats und Gruppen.
- **Relay entfernen …** beendet die Nutzung des Relays für dieses Konto. Das einzige Relay für eine Rolle kannst du nicht entfernen; füge zuerst ein weiteres hinzu.

**Bevor du Standardwerte wiederherstellst:** **Standardwerte wiederherstellen …** ersetzt beide Relay-Listen dieses Kontos durch die Standardwerte, und Relays, die du hinzugefügt hast, werden entfernt.

Wie Relays funktionieren, erfährst du unter [Relays](/docs/settings/relays).

<figure><a href="/docs/macos/relays.svg"><img src="/docs/macos/relays.svg" alt="Einstellungen unter „Relays“ in White Noise für macOS mit „Konto-Relays“, Verbindungsstatus, „Standardwerte wiederherstellen“ und „Relay hinzufügen“." loading="lazy" width="760" height="672" /></a><figcaption class="type-small">„Relays“ zeigt „Konto-Relays“, Verbindungsstatus, „Standardwerte wiederherstellen“ und „Relay hinzufügen“. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

## KI-Agenten

Ein Agent läuft auf deinem eigenen Rechner oder Server als separates Konto, und du chattest mit ihm wie mit jedem Kontakt. Nutze nur einen Agenten, dem du vertraust.

Klicke unter **Konnektoren** auf **Anweisung ansehen**, um eine Einrichtungsanweisung zu lesen, dann auf **Anweisung kopieren**, und füge sie bei deinem Agenten ein. Die Anweisung enthält deinen npub, einen öffentlichen Schlüssel, aber nie deinen privaten Schlüssel. **Manuelle Einrichtung** bietet **Öffentlichen Schlüssel kopieren** und einen Link zur **Dokumentation der Agent-Konnektoren**.

## Support und Spenden

- **Unterstützung**: Um Hilfe zu bekommen oder einen Vorschlag zu machen, klicke unter **White Noise Support** auf **Chat starten**. Wenn du schon einen Support-Chat hast, heißt der Button **Chat öffnen**. **Weitere Hilfemöglichkeiten** verlinkt auf **Website** und **E-Mail an den Support**. Siehe [Ein Problem melden](/docs/troubleshooting/report-problem).
- **Spenden**: Wähle eine **Spendenmethode**, um ihre Adresse und ihren QR-Code zu sehen, oder klicke auf **Mit Kreditkarte spenden**.

## Entwicklerwerkzeuge

Schalte **Entwicklermodus** ein, um Werkzeuge zur Fehlersuche zu bekommen, darunter den Export von Audit-Logs und die Seiten **Schlüsselpakete** und **Gruppen in Quarantäne**. Siehe [macOS-Diagnose und lokale Protokolle](/docs/settings/macos/diagnostics#other-tools).

## Deine Version und Updates finden

Die Version steht unten in der Seitenleiste der Einstellungen, angezeigt als **White Noise ·** gefolgt von der Version und, in Klammern, der Build-Nummer. Gib beides an, wenn du ein Problem meldest.

Direkte DMG-Builds suchen automatisch über Sparkle 2 nach Updates und enthalten **White Noise > Nach Updates suchen …** im App-Menü. Selbst gebaute Versionen aus dem Quellcode enthalten diesen Menüeintrag nicht.
