# Fotos, Dateien und Sprachnachrichten

So sendest und öffnest du Anhänge und Sprachnachrichten in White Noise für Windows und Linux.

Die Anleitung folgt der Version `v2026.11.27-build.2` (siehe [Kompatibilität](/docs/compatibility#linux-and-windows)) und gilt für Windows und Linux, sofern nicht anders angegeben. Die Screenshots zeigen die Linux-App in Version `v2026.10.6-build.1` mit Testdaten im Offlinebetrieb. Der Nachrichtenaustausch zwischen verschiedenen Clients und die vollständige Wiederherstellung wurden nicht geprüft.

## Fotos oder Dateien senden

1. Öffne die Unterhaltung und klicke im Nachrichtenfeld auf die Büroklammer.
2. Wähle in der Dateiauswahl eine oder mehrere Dateien aus.
3. Prüfe die vorbereiteten Anhänge über dem Nachrichtenfeld. Klicke auf das Entfernen-Symbol eines Anhangs, wenn du die falsche Datei gewählt hast.
4. Drücke zum Senden die Eingabetaste. Du kannst Anhänge senden, ohne Text hinzuzufügen.

Du kannst auch ein kopiertes Bild oder kopierte Dateien mit Strg+V ins Nachrichtenfeld einfügen. Unterstützte Bilder und Dateien aus der Zwischenablage werden als Anhang hinzugefügt.

Chat-Anhänge nutzen den verschlüsselten Medienpfad von Marmot. Profilbilder sind anders: Sie werden für alle sichtbar veröffentlicht. Siehe [Dein Profil](/docs/using/profiles/linux).

<figure><a href="/docs/linux/composer.svg"><img src="/docs/linux/composer.svg" alt="Nachrichtenfeld mit dem fiktiven Entwurf Die Eichhörnchen haben sich die Tagesordnung ausgeliehen sowie den Schaltflächen für Anhänge und Mikrofon." loading="lazy" width="692" height="107" /></a><figcaption class="type-small">Ein fiktiver Entwurf im Nachrichtenfeld einer früheren Version. Die Büroklammer fügt Anhänge hinzu, das Mikrofon startet die Aufnahme. Es wurde nichts gesendet. Wähle das Bild zum Vergrößern aus.</figcaption></figure>

## Sprachnachricht aufnehmen

Die Mikrofontaste startet die Aufnahme mit dem Standard-Eingabegerät deines Systems. In der Desktop-App reicht ein Klick. In der mobilen App hältst du die Taste gedrückt.

1. Klicke im Nachrichtenfeld auf das Mikrofon.
2. Warte, bis **Mikrofon wird gestartet…** durch den Timer **Aufnahme** ersetzt wird. Achte beim Sprechen auf den Timer und den Eingangspegel.
3. Klicke auf **Senden** oder drücke die Eingabetaste, um die Aufnahme zu beenden und als WAV-Anhang zu senden.
4. Um sie stattdessen zu verwerfen, klicke auf **Abbrechen** oder drücke die Escape-Taste.

**Senden** sendet die Aufnahme sofort, ohne Vorschau im Entwurf. Wenn White Noise das Mikrofon nicht öffnen kann, prüfe das Eingabegerät und den Mikrofonzugriff in den Systemeinstellungen und versuche es erneut. Prüfe unter Windows, ob die Option **Let desktop apps access your microphone** (Mikrofonzugriff für Desktop-Apps) in den Windows-Einstellungen unter **Datenschutz und Sicherheit > Mikrofon** (**Datenschutz > Mikrofon** unter Windows 10) aktiviert ist.

## Anhänge abspielen und in der Vorschau ansehen

Bilder können als Alben erscheinen, während Video und Audio in der Unterhaltung Wiedergabesteuerungen haben. Öffne einen Anhang, um seine Vorschau zu nutzen. Unterstützte Vorschauen sind unter anderem PDFs, Archive, Quelldateien mit Syntaxhervorhebung sowie STL-, OBJ-, FBX- und GLB-Modelle.

PDF-Kacheln und -Vorschauen bieten **Vollbild**. Es füllt das App-Fenster, nicht den Desktop. Nutze die Seitensteuerung, um im Dokument zu blättern; mit **Vollbild verlassen** kehrst du zur Vorschau zurück, und mit der Escape-Taste schließt du sie.

GLB-Vorschauen zeigen statische Szenen, die du drehen, vergrößern und mit einem Inspektor untersuchen kannst. Animationen und einige komprimierte oder fortgeschrittene Modellfunktionen werden nicht unterstützt. Die Vorschau lädt keine externen Ressourcen des Modells. Die Originaldatei kann Funktionen enthalten, die in der Vorschau fehlen.

Ein nicht unterstützter Dateityp kann trotzdem gespeichert werden. Eine Vorschau ist keine Garantie dafür, dass eine Datei in einem anderen Programm sicher ausgeführt werden kann.

Unter Linux laufen webxdc-Apps (`.xdc`) in einem separaten Betrachter. Unter Windows erscheinen sie als Kacheln und werden nicht ausgeführt. Andere Anhänge funktionieren wie unter Linux.

## Datei außerhalb von White Noise speichern

> Ein gespeicherter Anhang ist eine lesbare Kopie außerhalb des verschlüsselten Speichers des Chats. Andere Programme und alle mit Zugriff auf das Ziel können sie möglicherweise lesen. Verschwindende Nachrichten und späteres Löschen entfernen diese Kopie nicht.

Klicke in der Vorschau eines Anhangs auf **Speichern** oder klicke mit der rechten Maustaste auf die Nachricht und wähle **Speichern**, gefolgt vom Dateinamen des Anhangs. Wähle im Speichern-Dialog ein Ziel.

Das Bedienelement **Dateien** in der Chat-Kopfzeile öffnet den Dateibrowser der Unterhaltung. Auch die Gruppeneinstellungen zeigen geteilte Medien. Diese Ansichten helfen dir, einen Anhang zu finden, ohne die Unterhaltung manuell durchsuchen zu müssen.

## Audio transkribieren oder einen Entwurf diktieren

1. Öffne **Einstellungen > Sprache & Sprachausgabe** und suche nach **Sprache zu Text**.
2. Schalte die Funktion ein und wähle ein **Transkriptionsmodell** zum Herunterladen aus. Warte, bis es verfügbar ist.
3. Nutze bei einem Audio-Anhang **Transkribieren**, um Sprache lokal in Text umzuwandeln.

M4A-Anhänge nutzen die Audiokarte und ihr Bedienelement Transkribieren, auch Dateien, die eine andere App als `video/mp4` kennzeichnet. Für Modell-Downloads ist eine Netzwerkverbindung nötig; die Spracherkennung selbst läuft auf deinem Gerät.

Wenn die Umwandlung von Sprache in Text aktiv ist, erscheint **Diktieren** im Nachrichtenfeld. Die Funktion schreibt das Gesprochene als Entwurf und sendet nichts von selbst. Prüfe den Text vor dem Senden. Wenn du deine Stimme senden möchtest, verwende stattdessen die Mikrofonaufnahme wie oben beschrieben.

## Bildlinks und Datenschutz

> Automatische Linkvorschauen kontaktieren externe Hosts, die deine IP-Adresse sehen können. Ein Link zu einem Bild ist nicht dasselbe wie ein verschlüsselter Anhang, der über den Chat gesendet wird.

Direkte Links zu JPG-, PNG-, GIF- und WebP-Bildern können Bildvorschauen in der Unterhaltung anzeigen. Schalte **Linkvorschauen** unter **Einstellungen > Verbindung** aus, damit keine weiteren automatischen Vorschauen abgerufen werden. Chat-Anhänge werden weiterhin geladen.

Karten-Links können auch Standortkarten anzeigen. Die erste Karte fragt nach, bevor sie Kartendaten lädt. Lies diese Abfrage, bevor du externe Anfragen erlaubst. Wenn du eine Standortkarte erhältst, wird nichts über deinen eigenen Standort weitergegeben. Um selbst einen Standort zu senden, wähle im Nachrichtenfeld **Standort senden** unter **Weitere Werkzeuge**. Siehe [Datenschutzeinstellungen](/docs/using/privacy/linux#locations).

## Wenn eine Datei nicht ankommt oder sich nicht öffnen lässt

Klicke auf ein nicht geladenes Bild oder auf den Hinweis zum Wiederholen des Mediendownloads, um es erneut herunterzuladen. Bei einer ausgehenden Nachricht mit **Fehlgeschlagen** wähle **Erneut versuchen**. Prüfe die Verbindung und lies die Statusmeldung, bevor du eine weitere Kopie sendest.

Siehe bei wiederkehrenden Downloadproblemen [Diagnose und lokale Protokolle](/docs/settings/linux/diagnostics). Lass private Anhänge und entschlüsselte Nachrichtentexte aus öffentlichen Fehlerberichten weg.

## Siehe auch

- [Nachrichten](/docs/using/messages/linux)
- [Datenschutzeinstellungen](/docs/using/privacy/linux)
- [Einstellungen unter Linux und Windows](/docs/settings/linux)
