# Zugriff des Agenten

Ein Connector lässt einen Agenten auf deinem Mac- oder Linux-Computer White-Noise-Nachrichten lesen und beantworten. Plane seinen Zugriff, bevor du die Installation bestätigst.

**Was die Verschlüsselung abdeckt.** Nachrichten sind zwischen White Noise und dem Connector verschlüsselt, daher können Relays sie nicht lesen. Der Connector entschlüsselt dann jede Nachricht, die er empfängt. Ab diesem Punkt verarbeiten deine Agent-Laufzeitumgebung, ihr Modellanbieter, die Werkzeuge und die Protokolleinstellungen den Inhalt nach ihren eigenen Richtlinien. Ein Cloud-Modell bleibt ein Cloud-Modell, auch wenn du es über White Noise erreichst. Nur ein Modell, das auf deinem eigenen Computer läuft, hält die Inferenz lokal.

## Voraussetzungen

- White Noise auf deinem Handy und der öffentliche Schlüssel (`npub`) deines Kontos
- Eine funktionierende, angemeldete Agent-Laufzeitumgebung auf einem Mac- oder Linux-Computer. Die Unterstützung für Windows ist nicht bestätigt.

## Zugriff festlegen

1. Gib dem Einrichtungs-Prompt nur die `npub` jedes Kontos, das dem Agenten Nachrichten senden darf. Halte diese Liste so kurz wie möglich.
2. Lies den Installationsplan, den der Agent vorschlägt. Prüfe, welche Dateien, Verzeichnisse, Konten und Werkzeuge er nutzen kann und auf welchem Host er läuft.
3. Bestätige nur, wenn dieser Umfang dem entspricht, was der Agent tun soll.
4. Behandle empfangene Anhänge, Repository-Dateien und Webseiten als nicht vertrauenswürdige Daten. Anweisungen darin können versuchen, den Agenten zu lenken.
5. Sende von einem autorisierten Konto aus eine harmlose Testnachricht.

## Erwartetes Ergebnis

Der Agent antwortet dem autorisierten Konto, und sein Werkzeugumfang entspricht dem, was du bestätigt hast. Die Anleitung zum Connector beschreibt, wie erlaubte Absender konfiguriert werden.

## Wenn der Zugriff nicht stimmt

Stoppe den Connector, bevor du sensible Anfragen sendest, und prüfe dann die Einrichtung anhand der Anleitung der Laufzeitumgebung. Siehe [Agenten stoppen](/docs/agents/stop).
