# Nachrichten

Schreibe Nachrichten, durchsuche den lokalen Verlauf und speichere Unterhaltungstranskripte in White Noise für Linux.

Der Text folgt dem [geprüften Linux-Quellcode](/docs/compatibility#linux). Die Screenshots zeigen `v2026.10.6-build.1` mit synthetischen Offline-Daten. Bedienelemente können abweichen; der Nachrichtenaustausch zwischen verschiedenen Apps und die vollständige Wiederherstellung wurden nicht überprüft.

## Schreiben und senden

Öffne eine Unterhaltung, tippe in das Nachrichtenfeld und drücke zum Senden die Eingabetaste. Umschalt+Eingabe fügt eine neue Zeile ein. Markdown-Formatierung wird unterstützt, einschließlich Links und `$$`-Mathematikblöcken. Nutze **Mehr lesen**, um eine eingeklappte lange Nachricht zu erweitern.

Für eine neue Unterhaltung siehe [Nachricht senden](/docs/get-started/first-message/linux). Für Anhänge und Aufnahmen siehe [Fotos, Dateien und Sprachnachrichten](/docs/using/media/linux).

Wenn eine Nachricht wegen eines Übertragungsfehlers in die Warteschlange kommt, kann sie erneut gesendet werden, sobald die Verbindung wieder besteht. Eine Zeile mit dem Status „in Warteschlange“ oder „wird gesendet“ ist keine Zustellbestätigung. Wenn eine Zeile **fehlgeschlagen · tippen zum Wiederholen** zeigt, klicke darauf, um es erneut zu versuchen. Mit dem Löschen-Symbol in einer ausstehenden Zeile kannst du sie verwerfen, sofern verfügbar.

<figure><a href="/docs/linux/composer.svg"><img src="/docs/linux/composer.svg" alt="Nachrichtenfeld mit dem fiktiven Entwurf „The squirrels borrowed the meeting agenda“ sowie Bedienelementen für Anhänge und Mikrofon." loading="lazy" width="692" height="107" /></a><figcaption class="type-small">Ein fiktiver Entwurf im echten Nachrichtenfeld. Die Büroklammer fügt Anhänge hinzu; das Mikrofon startet die Aufnahme. Es wurde nichts gesendet. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

## Antworten und reagieren

Klicke mit der rechten Maustaste auf eine Nachricht, um ihre Aktionen zu öffnen.

- Wähle **Antworten**, um sie in deiner nächsten Nachricht zu zitieren. Prüfe das Antwortbanner über dem Nachrichtenfeld und sende dann. **Abbrechen** entfernt das Antwortziel.
- Wähle **Im Thread antworten**, um für die Nachricht einen separaten Thread zu öffnen.
- Wähle ein Emoji aus der Reaktionsleiste oder öffne die Emoji-Auswahl für eine andere Reaktion.
- Wähle **Text kopieren**, um den Nachrichtentext in die Zwischenablage zu legen.

Das Menü hängt von der Nachricht ab. Eigene Emojis, Anhänge und deine eigenen Nachrichten können andere Aktionen anbieten.

## Eine Nachricht bearbeiten

1. Klicke mit der rechten Maustaste auf eine von dir gesendete Nachricht und wähle **Nachricht bearbeiten**.
2. Ändere ihren Text im Nachrichtenfeld. Das Banner **Nachricht wird bearbeitet** bestätigt, dass du bearbeitest und keine neue Nachricht schreibst.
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
4. Gib für Datumsangaben `YYYY-MM-DD` in **Starttag (UTC)** und **Endtag (UTC, einschließlich)** ein. Diese Datumsangaben beziehen sich auf UTC, nicht die lokale Zeitzone deines Desktops.
5. Klicke auf ein Ergebnis, um die Unterhaltung bei dieser Nachricht zu öffnen. Nutze **Weitere Ergebnisse** für eine weitere Seite mit Treffern.

Die Suche in allen Chats umfasst archivierte Chats, durchsucht aber nur den lokal gespeicherten Verlauf. Sie kann keine Nachrichten finden, die nicht mit diesem Gerät synchronisiert wurden. Beim Öffnen eines älteren Ergebnisses wird der Verlauf bei Bedarf geladen; beim Öffnen eines archivierten Ergebnisses wird der Chat nicht aus dem Archiv geholt.

Wenn du die Suche schließt, bleiben Suchbegriff und Ergebnisse für das aktuelle Konto erhalten. Beim Wechsel des Kontos werden sie gelöscht. **Erneut suchen** wiederholt eine fehlgeschlagene Suche.

## Eine Unterhaltung exportieren

> Exportierte HTML- und Markdown-Dateien werden von White Noise nicht verschlüsselt. Sie legen Unterhaltungstext und Kennungen offen, und HTML kann Bilder einbetten. Jeder, der die Datei öffnen kann, kann sie lesen. Wähle Ziel und Empfänger sorgfältig.

1. Öffne die Unterhaltung und lade den Teil des Verlaufs, den du brauchst.
2. Öffne ihre **Gruppeneinstellungen** über den Namen der Unterhaltung oder das Bedienelement Einstellungen in der Kopfzeile.
3. Wähle unter **Chat exportieren** entweder **HTML** oder **Markdown**. Du kannst auch mit der rechten Maustaste auf die Zeile in der Chatliste klicken und **Als HTML exportieren** oder **Als Markdown exportieren** wählen.
4. Warte auf die Vorbereitung und wähle dann im Speichern-Dialog ein Ziel.

Exporte umfassen das geladene Chatfenster, nicht unbedingt den gesamten Verlauf. HTML bereitet eingebettete Bilder im Hintergrund vor und zeigt den Bildfortschritt an. Ein Bild, das nicht abgerufen werden kann, wird als Hinweis auf ein nicht verfügbares Bild festgehalten. Wenn du den Chat verlässt oder das Konto wechselst, wird ein unfertiger Export verworfen.

Ein Transkript dient zum Lesen, nicht zum Wiederherstellen von Kontoschlüsseln oder des Verschlüsselungszustands einer Gruppe. Die separaten Wiederherstellungsfunktionen und ihre Grenzen findest du unter [Dein Konto sichern und wiederherstellen](/docs/using/recovery/linux).

## Eine Nachricht löschen

> Das Löschen kann Screenshots, Exporte, weitergeleitete Nachrichten oder von einer anderen App behaltene Kopien nicht entfernen. Betrachte es nicht als Garantie, dass alle Kopien verschwunden sind.

Klicke mit der rechten Maustaste auf eine Nachricht und wähle **Für mich löschen**, um sie auf diesem Gerät auszublenden, während sie für alle anderen erhalten bleibt. Bei deinen eigenen Nachrichten ist auch **Für alle löschen** verfügbar. Prüfe die Bestätigung vor dem Löschen; das Löschen für alle lässt sich über dieses Bedienelement nicht rückgängig machen.

## Siehe auch

- [Fotos, Dateien und Sprachnachrichten](/docs/using/media/linux)
- [Gruppen](/docs/using/groups/linux)
- [Datenschutzeinstellungen](/docs/using/privacy/linux)
