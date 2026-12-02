# Fotos, Dateien und Sprachnachrichten

Hänge Dateien an, nimm Audio auf und öffne empfangene Medien in White Noise für Linux.

Der Text folgt dem [geprüften Linux-Quellcode](/docs/compatibility#linux). Die Screenshots zeigen `v2026.10.6-build.1` mit synthetischen Offline-Daten. Bedienelemente können abweichen; der Nachrichtenaustausch zwischen verschiedenen Apps und die vollständige Wiederherstellung wurden nicht überprüft.

## Fotos oder Dateien senden

1. Öffne die Unterhaltung und klicke im Nachrichtenfeld auf die Büroklammer.
2. Wähle in der Dateiauswahl eine oder mehrere Dateien aus.
3. Prüfe die vorbereiteten Anhänge über dem Nachrichtenfeld. Klicke auf das Entfernen-Symbol eines Anhangs, wenn du die falsche Datei gewählt hast.
4. Drücke zum Senden die Eingabetaste. Du kannst Anhänge senden, ohne Text hinzuzufügen.

Du kannst auch ein kopiertes Bild oder kopierte Dateien mit Strg+V in das Nachrichtenfeld einfügen. Ein unterstütztes Bild oder eine unterstützte Datei aus der Zwischenablage wird zu einem vorbereiteten Anhang statt zu eingefügtem Text.

Chat-Anhänge nutzen den verschlüsselten Medienpfad von Marmot. Profilbilder sind anders: Sie werden für alle sichtbar veröffentlicht. Siehe [Dein Profil](/docs/using/profiles/linux).

<figure><a href="/docs/linux/composer.svg"><img src="/docs/linux/composer.svg" alt="Nachrichtenfeld mit dem fiktiven Entwurf „The squirrels borrowed the meeting agenda“ sowie Bedienelementen für Anhänge und Mikrofon." loading="lazy" width="692" height="107" /></a><figcaption class="type-small">Ein fiktiver Entwurf im echten Nachrichtenfeld. Die Büroklammer fügt Anhänge hinzu; das Mikrofon startet die Aufnahme. Es wurde nichts gesendet. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

## Sprachnachricht aufnehmen

Die Mikrofon-Taste startet die Aufnahme mit dem Standard-Eingabegerät deines Systems. Anders als in den mobilen Apps, in denen du zum Aufnehmen gedrückt hältst, startet die Aufnahme unter Linux mit einem Klick.

1. Klicke im Nachrichtenfeld auf das Mikrofon.
2. Beobachte beim Sprechen den Timer **Aufnahme** und die Pegelanzeige.
3. Klicke auf **Senden** oder drücke die Eingabetaste, um die Aufnahme zu beenden und als WAV-Anhang zu senden.
4. Um sie stattdessen zu verwerfen, klicke auf **Abbrechen** oder drücke die Escape-Taste.

**Senden** sendet die Aufnahme; es legt keine Vorschau zur Prüfung in deinem Entwurf ab. Wenn White Noise das Mikrofon nicht öffnen kann, prüfe das Eingabegerät und den Mikrofonzugriff in den Einstellungen deines Desktops und versuche es dann erneut.

## Anhänge abspielen und in der Vorschau ansehen

Bilder können als Alben erscheinen, während Video und Audio in der Unterhaltung Wiedergabesteuerungen haben. Öffne einen Anhang, um seine Vorschau zu nutzen. Unterstützte Vorschauen sind unter anderem PDFs, Archive, Quelldateien mit Syntaxhervorhebung sowie STL-, OBJ-, FBX- und GLB-Modelle.

PDF-Kacheln und -Vorschauen bieten **Vollbild**. Es füllt das App-Fenster, nicht den Desktop. Nutze die Seitensteuerung, um im Dokument zu blättern; mit **Vollbild verlassen** kehrst du zur Vorschau zurück, und mit der Escape-Taste schließt du sie.

GLB-Vorschauen sind statische Szenen mit Drehen, Zoom und einem Inspektor. Animationen und einige komprimierte oder erweiterte Modellfunktionen werden nicht unterstützt, und der Viewer lädt keine externen Ressourcen eines Modells. Wenn sich eine Datei ohne diese Funktionen öffnet, heißt das nicht, dass die Originaldatei sie nicht enthält.

Ein nicht unterstützter Dateityp kann trotzdem gespeichert werden. Eine Vorschau ist keine Garantie dafür, dass eine Datei in einem anderen Programm sicher ausgeführt werden kann.

## Datei außerhalb von White Noise speichern

> Ein gespeicherter Anhang ist eine lesbare Kopie außerhalb des verschlüsselten Speichers des Chats. Andere Programme und alle mit Zugriff auf das Ziel können sie möglicherweise lesen. Verschwindende Nachrichten und späteres Löschen entfernen diese Kopie nicht.

Klicke in der Vorschau eines Anhangs auf **Speichern** oder klicke mit der rechten Maustaste auf die Nachricht und wähle **Speichern**, gefolgt vom Dateinamen des Anhangs. Wähle im Speichern-Dialog ein Ziel.

Das Bedienelement **Dateien** in der Chat-Kopfzeile öffnet den Dateibrowser der Unterhaltung. Auch die Gruppeneinstellungen zeigen geteilte Medien. Diese Ansichten helfen dir, einen Anhang zu finden, ohne die Unterhaltung manuell durchsuchen zu müssen.

## Audio transkribieren oder einen Entwurf diktieren

1. Öffne die Einstellungen und suche **Sprache zu Text**.
2. Schalte die Funktion ein und wähle ein **Transkriptionsmodell** zum Herunterladen aus. Warte, bis es verfügbar ist.
3. Nutze bei einem Audio-Anhang **Transkribieren**, um Sprache lokal in Text umzuwandeln.

M4A-Anhänge nutzen die Audiokarte und ihr Bedienelement Transkribieren, auch Dateien, die eine andere App als `video/mp4` kennzeichnet. Für Modell-Downloads ist eine Netzwerkverbindung nötig; die Spracherkennung selbst läuft auf deinem Gerät.

Wenn Sprache zu Text aktiviert ist, erscheint **Diktieren** im Nachrichtenfeld. Es erzeugt Entwurfstext und sendet keine Sprachaufnahme. Prüfe diesen Text vor dem Senden. Um deine Stimme selbst zu senden, nutze die oben beschriebenen Schritte zur Mikrofonaufnahme.

## Bildlinks und Datenschutz

> Automatische Linkvorschauen kontaktieren externe Hosts, die deine IP-Adresse sehen können. Ein Link zu einem Bild ist nicht dasselbe wie ein verschlüsselter Anhang, der über den Chat gesendet wird.

Direkte JPG-, PNG-, GIF- und WebP-Links können Bildkarten im Chat anzeigen. Um neue automatische Vorschauanfragen zu stoppen, schalte **Linkvorschauen** unter **Einstellungen > Erweitert > Datenschutz** aus. Das stoppt keine Downloads von Chat-Anhängen.

Kartenlinks können ebenfalls Standortkarten anzeigen. Die erste Karte fragt vor dem Laden der Kartendaten nach; prüfe diese Rückfrage, bevor du externe Anfragen erlaubst. Der Empfang einer Karte führt nicht dazu, dass die Linux-App deinen eigenen Standort teilt. Siehe [Datenschutzeinstellungen](/docs/using/privacy/linux).

## Wenn eine Datei nicht ankommt oder sich nicht öffnen lässt

Klicke auf ein fehlgeschlagenes Bild oder auf das Banner zum erneuten Versuch bei Medien, um den Download zu wiederholen. Klicke bei einer ausgehenden Zeile **fehlgeschlagen · tippen zum Wiederholen** darauf, um das Senden erneut zu versuchen. Prüfe die Verbindung und lies die Statusmeldung, bevor du eine weitere Kopie sendest.

Bei wiederholten Download-Problemen siehe [Linux-Diagnose und lokale Protokolle](/docs/settings/linux/diagnostics). Nimm keine privaten Anhänge oder entschlüsselten Nachrichtentexte in einen öffentlichen Fehlerbericht auf.

## Siehe auch

- [Nachrichten](/docs/using/messages/linux)
- [Datenschutzeinstellungen](/docs/using/privacy/linux)
- [Linux-Einstellungen](/docs/settings/linux)
