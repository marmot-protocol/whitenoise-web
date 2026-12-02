# Routing des Agenten

Bevor du einen Agenten bittest, Dateien zu ändern oder für dich zu handeln, vergewissere dich, wohin deine Nachrichten gehen. Ein falsches Projektverzeichnis oder ein falsches Konto kann Arbeit an den falschen Ort schicken.

## Voraussetzungen

- Ein Connector, der installiert und für dein Konto bestätigt ist
- Der öffentliche Schlüssel des Agenten, hinzugefügt über „Neue Nachricht“ in White Noise

## Route prüfen

1. Öffne die Unterhaltung mit dem Agenten von dem Konto aus, das du bei der Einrichtung autorisiert hast.
2. Wähle den Arbeitsort. Bei Codex sendest du eine Nachricht mit dem Verzeichnispfad, etwa `/path/to/project`. Bei Claude Code wählst du ein vertrauenswürdiges Projektverzeichnis in deinem Home-Ordner. Bei OpenCode wählst du das Projektverzeichnis, das OpenCode verwenden soll. Andere Laufzeitumgebungen folgen ihrer eigenen Anleitung.
3. Sende eine harmlose Testanfrage, auf die der Agent antworten muss, etwa die Frage, welche Laufzeitumgebung und welches Verzeichnis er verwendet. Die Einrichtung für Claude Code verlangt eine reine Textnachricht zum Testen.
4. Vergleiche die Antwort mit deinen Erwartungen: Laufzeitumgebung, Computer, Unterhaltung und Projekt.
5. Wiederhole die Prüfung, nachdem du Verzeichnis, Unterhaltung, Konto oder Connector-Einstellungen geändert hast.

## Erwartetes Ergebnis

Der Agent antwortet in derselben Unterhaltung und nennt die Laufzeitumgebung und das Projekt, die du gewählt hast.

## Wenn die Route falsch ist

- Sende keine Aufgabenanfragen mehr, bis die Route stimmt.
- Halte jede Unterhaltung und jedes Projekt getrennt. Die Umgebung einer anderen Gruppe als Notlösung wiederzuverwenden, kann die Dateien oder den Kontext dieser Gruppe den falschen Personen zugänglich machen.
- Prüfe die Einrichtung erneut anhand der Anleitung der Laufzeitumgebung im MDK-Repository.
- Wenn Antworten nie ankommen, folge [Agenten wiederherstellen](/docs/agents/recovery).
