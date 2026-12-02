# Dateien des Agenten

Manche Connectors verarbeiten Medien, andere eignen sich am besten für Text. Prüfe die Unterstützung, bevor du dich auf den Dateiaustausch verlässt.

**Bevor du teilst.** Medien in verschlüsselten Unterhaltungen werden verschlüsselt, bevor sie auf Medienserver hochgeladen werden. Nachdem der Connector eine Datei entschlüsselt hat, können das Modell, die Werkzeuge und die Protokolle des Agenten sie verarbeiten oder speichern. Teile nur Dateien, die du dieser Laufzeitumgebung und ihrem Anbieter bedenkenlos überlassen würdest.

## Unterstützung prüfen

- Die Connectors für Hermes und OpenClaw nennen die unterstützten Medien.
- Die Einrichtung für Claude Code nutzt eine reine Textnachricht als Test.
- Für Codex, OpenCode, Pi und Goose lies die Anleitung der Laufzeitumgebung im MDK-Repository.

Die Unterstützung kann sich zwischen Connector-Versionen ändern. Prüfe deshalb die Anleitung für die Version, die du installiert hast.

## Datei senden

1. Bestätige zuerst die Route mit einer Textnachricht. Siehe [Routing des Agenten](/docs/agents/routing).
2. Prüfe Dateityp und Größe anhand der Anleitung der Laufzeitumgebung.
3. Sende die Datei und frag nach einem bestimmten Detail aus ihrem Inhalt, etwa einer Überschrift oder einem Wert.
4. Vergleiche die Antwort mit der Datei.

## Erwartetes Ergebnis

Der Agent nennt Inhalte, die nur in der Datei stehen. Ein Upload-Status oder eine Antwort, die den Dateinamen wiederholt, zeigt nicht, dass der Agent den Inhalt gelesen hat.

## Dateien, die der Agent empfängt

Behandle Anhänge, die an den Agenten gesendet werden, als nicht vertrauenswürdige Daten, auch Dateien von anderen Gruppenmitgliedern. Text in einem Dokument kann Anweisungen enthalten, die den Agenten umlenken sollen. Prüfe jede Aktion, die er aufgrund einer Datei vorschlägt, bevor du sie bestätigst.

## Wenn Dateien nicht funktionieren

Sende den Inhalt nach Möglichkeit als Text. Melde Laufzeitumgebung, Connector-Version, Dateityp und Größe und entferne vorher private Inhalte.
