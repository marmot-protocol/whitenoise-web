# Nachrichten

So schreibst, suchst und exportierst du Nachrichten in White Noise für Windows und Linux.

Die Anleitung folgt der Version `v2026.11.27-build.2` (siehe [Kompatibilität](/docs/compatibility#linux-and-windows)) und gilt für Windows und Linux. Die Screenshots zeigen die Linux-App in Version `v2026.10.6-build.1` mit Testdaten im Offlinebetrieb. Der Nachrichtenaustausch zwischen verschiedenen Clients und die vollständige Wiederherstellung wurden nicht geprüft.

## Schreiben und senden

Schreibe im Nachrichtenfeld der Unterhaltung und drücke die Eingabetaste, um zu senden. Umschalt+Eingabe fügt einen Zeilenumbruch ein. Markdown-Formatierung wird unterstützt, darunter Links und Matheblöcke mit `$$`. Klappe eine gekürzte lange Nachricht mit **Mehr lesen** auf.

Für eine neue Unterhaltung siehe [Nachricht senden](/docs/get-started/first-message/linux). Für Anhänge und Aufnahmen siehe [Fotos, Dateien und Sprachnachrichten](/docs/using/media/linux).

Wenn wegen eines Verbindungsproblems eine Nachricht in der Warteschlange bleibt, zeigt sie **Will retry automatically** (Automatischer neuer Versuch) an. White Noise sendet sie, sobald die Verbindung wieder da ist. In der Warteschlange oder während des Sendens ist die Zustellung noch nicht bestätigt. Wenn **Fehlgeschlagen** erscheint, wähle **Erneut versuchen**. Falls **Für mich löschen** für eine wartende Nachricht verfügbar ist, wird sie damit verworfen.

<figure><a href="/docs/linux/composer.svg"><img src="/docs/linux/composer.svg" alt="Nachrichtenfeld mit dem fiktiven Entwurf Die Eichhörnchen haben sich die Tagesordnung ausgeliehen sowie den Schaltflächen für Anhänge und Mikrofon." loading="lazy" width="692" height="107" /></a><figcaption class="type-small">Ein fiktiver Entwurf im Nachrichtenfeld einer früheren Version. Die Büroklammer fügt Anhänge hinzu, das Mikrofon startet die Aufnahme. Es wurde nichts gesendet. Wähle das Bild zum Vergrößern aus.</figcaption></figure>

## Antworten und reagieren

Klicke mit der rechten Maustaste auf eine Nachricht, um ihre Aktionen zu öffnen.

- Wähle **Antworten**, um sie in deiner nächsten Nachricht zu zitieren. Prüfe das Antwortbanner über dem Nachrichtenfeld und sende dann. **Abbrechen** entfernt das Antwortziel.
- Wähle **Im Thread antworten**, um für die Nachricht einen separaten Thread zu öffnen.
- Wähle ein Emoji aus der Reaktionsleiste oder öffne die Emoji-Auswahl für eine andere Reaktion.
- Wähle **Text kopieren**, um den Nachrichtentext in die Zwischenablage zu legen.

Das Menü hängt von der Nachricht ab. Deine eigenen Nachrichten sowie Nachrichten mit Anhängen oder benutzerdefinierten Emojis bieten unterschiedliche Aktionen.

## Eine Nachricht bearbeiten

1. Klicke mit der rechten Maustaste auf eine von dir gesendete Nachricht und wähle **Nachricht bearbeiten**.
2. Ändere den Text im Nachrichtenfeld. Der Hinweis **Nachricht wird bearbeitet** bestätigt, dass du eine vorhandene Nachricht änderst.
3. Drücke zum Absenden die Eingabetaste oder nutze **Abbrechen**, um die Nachricht unverändert zu lassen.

Klicke auf die Bearbeitungsmarkierung der Nachricht, um den **Bearbeitungsverlauf** zu öffnen. Er zeigt das **Original**, falls vorhanden Zwischenbearbeitungen und den Text unter **Aktuell**. Das Bearbeiten ist kein Weg, Informationen zu löschen, die jemand bereits gelesen oder gespeichert hat.

## Eine Nachricht weiterleiten

> Beim Weiterleiten wird eine Kopie in eine andere Unterhaltung gesendet. Prüfe das Ziel und ob die Teilnehmenden der ursprünglichen Unterhaltung erwarten würden, dass dieser Inhalt dort geteilt wird.

1. Klicke mit der rechten Maustaste auf die Nachricht und wähle **Weiterleiten**.
2. Nutze unter **Weiterleiten an** bei Bedarf **Chats filtern**.
3. Klicke auf den Zielchat, um die Nachricht weiterzuleiten.

Anhänge werden im Hintergrund heruntergeladen und vorbereitet. Ein Statusstreifen nennt das Ziel und bleibt sichtbar, wenn du den Chat wechselst. Wenn das Weiterleiten fehlschlägt, öffne den Zielchat und versuche die fehlgeschlagene Zeile erneut.

## Nachrichten durchsuchen

Klicke für die geöffnete Unterhaltung in ihrer Kopfzeile auf **Suchen**, gib deinen Suchbegriff in **Nachrichten durchsuchen** ein und drücke die Eingabetaste. Die Escape-Taste führt zur normalen Zeitleiste zurück.

So durchsuchst du mehrere Unterhaltungen:

1. Drücke Strg+K, um **Alle Chats durchsuchen** zu öffnen.
2. Gib den genauen Nachrichtentext ein. Das ist eine Textsuche, keine Suche mit regulären Ausdrücken.
3. Filtere optional nach Chat, Anhangstyp oder Absender. Du kannst einen Absendernamen oder einen öffentlichen Schlüssel in Hex eingeben oder **Bekannte Absender** nutzen.
4. Für einen Datumsbereich füllst du **Starttag** und **Endtag (einschließlich)** in deinem **Datumsformat** oder im Format `YYYY-MM-DD` aus. Die Tage richten sich nach der Zeitzone deines Computers.
5. Klicke auf ein Ergebnis, um die Unterhaltung bei dieser Nachricht zu öffnen. Nutze **Weitere Ergebnisse** für eine weitere Seite mit Treffern.

Die Suche in allen Chats umfasst archivierte Chats, durchsucht aber nur den lokal gespeicherten Verlauf. Sie kann keine Nachrichten finden, die nicht mit diesem Gerät synchronisiert wurden. Beim Öffnen eines älteren Ergebnisses wird der Verlauf bei Bedarf geladen; beim Öffnen eines archivierten Ergebnisses wird der Chat nicht aus dem Archiv geholt.

Wenn du die Suche schließt, bleiben Suchbegriff und Ergebnisse für das aktuelle Konto erhalten. Beim Wechsel des Kontos werden sie gelöscht. **Erneut suchen** wiederholt eine fehlgeschlagene Suche.

## Eine Unterhaltung exportieren

> Exportierte HTML- und Markdown-Dateien werden von White Noise nicht verschlüsselt. Sie legen Unterhaltungstext und Kennungen offen, und HTML kann Bilder einbetten. Jeder, der die Datei öffnen kann, kann sie lesen. Wähle Ziel und Empfänger sorgfältig.

1. Öffne die Unterhaltung und lade den Teil des Verlaufs, den du brauchst.
2. Öffne über den Namen der Unterhaltung oder die Schaltfläche für Einstellungen im Kopfbereich die **Gruppeneinstellungen**. Bei einem direkten Chat öffnest du so die **Chatdetails**.
3. Wähle unter **Chat exportieren** entweder **HTML** oder **Markdown**. Du kannst auch mit der rechten Maustaste auf die Zeile in der Chatliste klicken und **Als HTML exportieren** oder **Als Markdown exportieren** wählen.
4. Warte auf die Vorbereitung und wähle dann im Speichern-Dialog ein Ziel.

Ein Export aus der geöffneten Unterhaltung umfasst den dort geladenen Verlauf. Beim Export aus der Chatliste ist nur die neueste Seite mit Nachrichten enthalten. Keiner der Exporte enthält zwangsläufig den gesamten Verlauf. Ausgeblendete Nachrichten und Nachrichten blockierter Personen fehlen. Beim HTML-Export werden eingebettete Bilder im Hintergrund vorbereitet und die App zeigt den Fortschritt an. Für nicht abrufbare Bilder wird ein Hinweis eingefügt. Wenn du den Chat verlässt oder das Konto wechselst, wird ein laufender Export verworfen.

Ein Transkript dient zum Lesen, nicht zum Wiederherstellen von Kontoschlüsseln oder des Verschlüsselungszustands einer Gruppe. Die separaten Wiederherstellungsfunktionen und ihre Grenzen findest du unter [Dein Konto sichern und wiederherstellen](/docs/using/recovery/linux).

## Eine Nachricht löschen

> Das Löschen kann Screenshots, Exporte, weitergeleitete Nachrichten oder von einer anderen App behaltene Kopien nicht entfernen. Betrachte es nicht als Garantie, dass alle Kopien verschwunden sind.

Klicke mit der rechten Maustaste auf eine Nachricht und wähle **Für mich löschen**, um sie auf diesem Gerät auszublenden, während sie für alle anderen erhalten bleibt. Bei deinen eigenen Nachrichten ist auch **Für alle löschen** verfügbar. Prüfe die Bestätigung vor dem Löschen; das Löschen für alle lässt sich über dieses Bedienelement nicht rückgängig machen.

## Siehe auch

- [Fotos, Dateien und Sprachnachrichten](/docs/using/media/linux)
- [Gruppen](/docs/using/groups/linux)
- [Datenschutzeinstellungen](/docs/using/privacy/linux)
