# Benachrichtigungen

Lege fest, was Benachrichtigungen anzeigen, wie White Noise sie im Hintergrund empfängt und welche Töne sie verwenden. Öffne **Einstellungen** und dann **Benachrichtigungen**. Der Bildschirm enthält die Auswahl **Benachrichtigungsvorschau** und drei Links: **Töne & Vibration**, **Zustellung & Akku** und **Android-Benachrichtigungseinstellungen**.

## Benachrichtigungen erlauben

1. Tippe auf **Benachrichtigungen erlauben**.
2. Akzeptiere die Berechtigungsabfrage von Android.

Wenn du ablehnst, zeigt White Noise **Benachrichtigungsberechtigung verweigert**. Der Bildschirm zeigt dann **Benachrichtigungen sind aus**. Tippe darauf, um die Android-Einstellungen zu öffnen, schalte Benachrichtigungen für White Noise ein und kehre dann zurück.

<figure><a href="/docs/android/notifications.svg"><img src="/docs/android/notifications.svg" alt="Benachrichtigungseinstellungen mit den umrandeten Auswahlmöglichkeiten „Name und Nachricht“, „Nur Name“ und „Ausgeblendet“." loading="lazy" width="1080" height="1730" /></a><figcaption class="type-small">Die Benachrichtigungsvorschau legt fest, ob Hinweise Namen und Nachrichtentext enthalten. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

## Festlegen, was Benachrichtigungen anzeigen

Wähle unter **Benachrichtigungsvorschau** eine Option:

- **Name und Nachricht** zeigt den Absender und den Nachrichtentext.
- **Nur Name** zeigt den Absender und die Unterhaltung und blendet den Nachrichtentext und Reaktions-Emojis aus.
- **Ausgeblendet** zeigt den App-Namen White Noise und die allgemeine Zeile **Neue Benachrichtigung**.

Solange du eine Gruppeneinladung nicht angenommen hast, benachrichtigt dich nur die Einladung. Sie lautet **Einladung zu** mit dem Gruppennamen oder, wenn die Gruppe keinen Namen hat, **Öffnen Sie White Noise, um die Einladung anzuzeigen**. Wer dich eingeladen hat, nennt sie nie. Nachrichten, Reaktionen und Adminänderungen in dieser Gruppe bleiben stumm, bis du die Einladung annimmst.

Die Vorschau-Auswahl gilt für jedes Konto auf diesem Gerät. Wenn das Speichern fehlschlägt, erscheint eine Zeile **Erneut versuchen** mit dem Hinweis **Änderungen können nach einem Neustart verloren gehen.** Tippe auf **Erneut versuchen**, bis sie verschwindet. Halte eine Benachrichtigungseinstellung gedrückt, um eine kurze Erklärung dazu zu sehen.

## Bilder in Benachrichtigungen

Bei **Name und Nachricht** oder **Nur Name** kann eine Benachrichtigung das Bild des Kontakts oder der Gruppe zeigen. Gibt es keines, wird stattdessen ein Buchstaben-Abzeichen angezeigt. Eine Fotonachricht lautet bei „Name und Nachricht“ „hat ein Foto gesendet“ und bei „Nur Name“ **Neue Nachricht**. Bei **Ausgeblendet** zeigt eine Benachrichtigung nur den Namen White Noise und **Neue Benachrichtigung**.

## Zustellungsmethode wählen

Öffne **Zustellung & Akku**. Wähle unter **Zustellung** eine Option:

- **Push-Benachrichtigungen** nutzt Google-Server (Firebase Cloud Messaging), um White Noise kurz aufzuwecken, das dann sicher nach Nachrichten sucht.
- **Benachrichtigungen** (lokale Benachrichtigungen) hält eine dauerhafte Verbindung, solange Benachrichtigungen eingeschaltet sind, und erstellt sie auf diesem Gerät.

Push ist nicht immer verfügbar. Der Bildschirm zeigt dann den Grund: **Nicht verfügbar: Dieser Build hat keinen Push-Server konfiguriert.**, **Erfordert kompatible Google Play-Dienste.** oder **Nicht verfügbar: Firebase ist nicht konfiguriert oder konnte nicht starten.** Nutze in diesen Fällen lokale Benachrichtigungen (**Benachrichtigungen**). Die Zeile **Zustellung & Akku** auf dem Hauptbildschirm zeigt die aktive Methode als **Push** oder **Lokal** an.

## Android-Steuerung prüfen

Unter **Android-Steuerung** zeigt **Zustellung & Akku**:

- **Benachrichtigungsberechtigung**: **Erlaubt** oder **Blockiert**. Hinweise erscheinen nur, solange sie erlaubt ist.
- **Akkuoptimierung**: **Optimiert**, **Uneingeschränkt**, **Eingeschränkt** oder **Nicht verfügbar**. Die Akkuoptimierung kann die Zustellung in beiden Modi verzögern.

Tippe auf einen Eintrag, um die passenden Android-Einstellungen zu öffnen. Wenn White Noise **Benachrichtigungseinstellungen konnten nicht geöffnet werden** meldet, öffne die Android-Einstellungen und suche White Noise selbst. Die Werte werden aktualisiert, wenn du zurückkehrst.

## Töne und Vibration

Öffne **Töne & Vibration**. Android legt Ton, Vibration und Wichtigkeit für jede Benachrichtigungskategorie fest; tippe daher auf eine Kategorie, um ihre Android-Einstellungen zu öffnen. Die Kategorien sind Direktnachrichten, Gruppennachrichten, Erwähnungen, Reaktionen, Einladungen, Änderungen der Gruppenmitgliedschaft, Agentenaktivität, App-Updates und Benachrichtigungsübersicht. Android lässt dich außerdem einen Ton für eine einzelne Unterhaltung oder Person festlegen.

Unter **White Noise-Klänge** findest du:

- **White Noise Ding** und **White Noise Pulse**: Tippe auf einen, um ihn zu hören, und tippe erneut, um ihn zu stoppen. Die Vorschau folgt der Benachrichtigungslautstärke sowie „Lautlos“ und „Nicht stören“ und ändert nichts an deinen Benachrichtigungen.
- **Zu Android-Klängen hinzufügen** fügt beide Töne zur Klangauswahl von Android hinzu. Öffne dann eine Kategorie und wähle **Ton**. Manche Geräte listen sie unter „Meine Töne“. Das Hinzufügen ändert nichts an deinen Benachrichtigungen. Unterhaltungen und Personen mit eigenem Ton behalten ihn.

### Leise bei Podcasts

**Leise bei Podcasts** ist standardmäßig aus, und White Noise behält eine Auswahl, die du bereits getroffen hast. Wenn du es einschaltest, kommen Nachrichten lautlos an, während ein Podcast oder Hörbuch läuft, damit es nicht unterbrochen wird. Erwähnungen lösen weiterhin einen Hinweis aus.

## Siehe auch

- [Medien und Downloads unter Android](/docs/using/media/android)
- [Benachrichtigungen unter iOS](/docs/using/notifications/ios)
