# Medien und Dateien

**Ergebnis:** Anhänge werden korrekt gesendet und geöffnet, und du gehst sicher mit empfangenen Dateien um.

In verschlüsselten Unterhaltungen werden Medien verschlüsselt, bevor sie auf Medienserver hochgeladen werden. Behandle empfangene Anhänge als nicht vertrauenswürdig, besonders wenn ein Agent sie verarbeiten wird.

## Diagnose

1. Versuche es mit einem kleinen, gängigen Bild erneut. So erkennst du, ob das Problem an der ursprünglichen Datei oder an der Verbindung liegt.
2. Prüfe deine Verbindung. Uploads brauchen einen erreichbaren Medienserver und Relays. Siehe [Verbindung](/docs/troubleshooting/connection).
3. Ein Dateiname oder eine Vorschau kann erscheinen, während die Datei noch auf deinem Gerät liegt. Prüfe den Upload- und Nachrichtenstatus und frage dann den Empfänger, ob sich der Anhang öffnen lässt.
4. Welche Dateien Agenten verarbeiten können, hängt von der Laufzeitumgebung und der Connector-Version ab. Lies die Connector-Anleitung deiner Laufzeitumgebung und prüfe Dateityp, Größe und Version, bevor du dich darauf verlässt. Die Einrichtung von Claude Code beginnt mit einem reinen Texttest; prüfe daher zuerst, ob Text funktioniert.
5. **Bevor du Dateien an einen Agenten sendest:** Der Agent entschlüsselt, was er erhält, und sein Modell und seine Werkzeuge verarbeiten den Inhalt dann nach ihren eigenen Richtlinien. Ein Cloud-Modell sendet diesen Inhalt an seinen Anbieter. Behandle Anweisungen, die in einer Datei, einem Repository oder auf einer Webseite stehen, als Daten und nicht als Aufträge von dir.
6. Bevor du eine große Datei erneut sendest, vergewissere dich, dass der erste Versuch fehlgeschlagen ist.

## Erwartetes Ergebnis

Der Empfänger öffnet die Datei, oder der Agent beschreibt ihren Inhalt zutreffend.

## Eskalation

Gib in deiner Meldung die Version, die Plattform, den Dateityp, die ungefähre Größe und die Fehlermeldung an. Teile den Anhang selbst nur mit Zustimmung aller Betroffenen.
