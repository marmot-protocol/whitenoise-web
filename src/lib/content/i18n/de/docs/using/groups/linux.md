# Gruppen

So erstellst und verwaltest du Gruppenchats in White Noise für Windows und Linux.

Die Anleitung folgt der Version `v2026.11.27-build.2` (siehe [Kompatibilität](/docs/compatibility#linux-and-windows)) und gilt für Windows und Linux. Die Screenshots zeigen die Linux-App in Version `v2026.10.6-build.1` mit Testdaten im Offlinebetrieb. Der Nachrichtenaustausch zwischen verschiedenen Clients und die vollständige Wiederherstellung wurden nicht geprüft.

## Gruppe erstellen

1. Öffne in Chats **Neuer Chat** und wähle dann **Neue Gruppe**.
2. Gib einen **Gruppenname** ein.
3. Wähle für das optionale Gruppenfoto **Bild wählen** oder **Aus Emoji erstellen**. Mit **Entfernen** löschst du ein Foto, das du bei der Einrichtung ausgewählt hast.
4. Suche unter **Mitglieder** nach Kontakten oder füge einen oder mehrere öffentliche Schlüssel ein und wähle **Hinzufügen**. Wähle bei einer Nostr-Adresse **Nachschlagen** und prüfe die gefundene Person.
5. Bei Bedarf kannst du eine **Beschreibung** ergänzen und unter **Selbstlöschende Nachrichten** eine Frist wählen.
6. Wähle **Gruppe erstellen**.

**Gruppe erstellen** bleibt deaktiviert, bis die Gruppe einen Namen und mindestens ein weiteres Mitglied hat. Nach dem Erstellen kannst du über **Mitglieder** weitere Personen einladen.

## Einladung annehmen

Öffne die ausstehende Unterhaltung und prüfe, wer dich eingeladen hat, bevor du auf **Annehmen** klickst. Um sie abzulehnen, klicke auf **Ablehnen** und bestätige. Beim Ablehnen wird der Chat aus deiner Liste entfernt; für einen späteren Beitritt brauchst du eine neue Einladung.

## Gruppeneinstellungen oder Mitglieder öffnen

Klicke auf den Namen der Unterhaltung, auf den Avatar oder auf die Schaltfläche für Einstellungen im Kopfbereich, um **Gruppeneinstellungen** zu öffnen. Die separate Schaltfläche **Mitglieder** öffnet die Mitgliederliste. **Group relays** (Gruppen-Relays) in den Gruppeneinstellungen zeigt die Relays der Gruppe.

Mitglieder sehen den Namen, die Beschreibung, das Foto und den Timer für selbstlöschende Nachrichten. Nur Admins sehen die Einstellungen zum Bearbeiten der Gruppendetails und zum Verwalten von Mitgliedern und Adminrechten.

<figure><a href="/docs/linux/group-settings.svg"><img src="/docs/linux/group-settings.svg" alt="Einstellungen der fiktiven Gruppe Acorn expedition mit Foto, Beschreibung und der Schaltfläche Umbenennen." loading="lazy" width="700" height="610" /></a><figcaption class="type-small">Gruppeneinstellungen einer früheren Version für eine fiktive Gruppe mit einem Mitglied. Die Zustellung von Einladungen wurde nicht getestet. Wähle das Bild zum Vergrößern aus.</figcaption></figure>

## Gruppendetails bearbeiten

Öffne als Admin die Gruppeneinstellungen:

- Gib einen neuen **Gruppenname** ein und klicke auf **Umbenennen**.
- Klicke neben der Beschreibung auf **Bearbeiten**, ändere sie und klicke dann auf **Speichern**. Mit **Abbrechen** bleibt die aktuelle Beschreibung erhalten.
- Klicke auf **Foto ändern** und dann auf **Aus Datei** oder **Aus Emoji**.

Diese Änderungen werden mit der Gruppe geteilt. Wenn ein Foto nicht dekodiert werden kann, versuche es mit einem PNG oder JPEG.

**Bilder suchen** ist eine weitere Option für das Foto. Die Bildsuche im Web kontaktiert einen externen Suchdienst und Bildhoster; nutze eine lokale Datei, wenn du diese Anfragen nicht möchtest.

## Mitglieder einladen und verwalten

1. Öffne **Mitglieder**.
2. Gib als Admin unter **Mitglied hinzufügen** einen `npub`, einen öffentlichen Schlüssel in Hex, `name@domain` oder eine `.bit`-Adresse ein.
3. Nutze **Nachschlagen**, wenn es verlangt wird, und dann **Einladen**.

Öffne bei einem bestehenden Mitglied sein Menü **...**. Admins können **Ernennen**, **Zurückstufen** oder **Entfernen** wählen und dann die Bestätigung prüfen. Durch das Ernennen erhält die Person die Berechtigung, Mitglieder hinzuzufügen und zu entfernen und Gruppendetails zu ändern. Beim Zurückstufen bleibt die Person als normales Mitglied in der Gruppe.

> Wenn du ein Mitglied entfernst, verliert es den Zugriff auf neue Gruppennachrichten. Nachrichten, Dateien, Exporte oder Screenshots, die es bereits aufbewahrt hat, können dadurch nicht gelöscht werden.

In deiner eigenen Admin-Zeile entfernt **Zurücktreten** deine Adminrechte, während du in der Gruppe bleibst. Ein anderer Admin muss dir diese Rechte wieder gewähren.

Mitglieder können **Spitzname** in der Zeile einer anderen Person auch ohne Adminrechte nutzen. Gib den Spitznamen ein und drücke die Eingabetaste. Das ändert eine lokale Bezeichnung, nicht den öffentlichen Namen der Person und nicht die Mitgliedschaft in der Gruppe.

## Verschwindende Nachrichten einstellen

> Wenn du den Timer änderst, betrifft das sowohl bereits im Chat vorhandene als auch neue Nachrichten. Er gilt für alle. Ein Timer kann Kopien nicht entfernen, die jemand gespeichert, exportiert, weitergeleitet oder per Screenshot festgehalten hat.

Öffne als Admin die Gruppeneinstellungen und wähle unter **Selbstlöschende Nachrichten** eine der Optionen **Aus**, **1h**, **1d**, **1w** oder **4w**. Prüfe die Rückfrage und klicke auf **Change timer** (Timer ändern), um die Änderung anzuwenden. Personen ohne Adminrechte sehen den aktuellen Timer ohne Bedienelemente zum Ändern.

## Gruppe stummschalten, archivieren oder verlassen

Um eine Unterhaltung stummzuschalten, klicke in der Chatliste mit der rechten Maustaste auf ihre Zeile und wähle **Stummschalten**. **Stummschaltung aufheben** schaltet die Benachrichtigungen wieder ein. Das ist getrennt von den globalen [Benachrichtigungseinstellungen](/docs/using/notifications/linux).

**Archivieren** im selben Menü blendet die Unterhaltung in der Hauptchatliste aus, ohne dass du sie verlässt. Die Suche in allen Chats kann weiterhin lokal gespeicherte Nachrichten aus archivierten Chats finden.

> Wenn du die Gruppe verlässt, erhältst du keine neuen Nachrichten mehr. Für einen erneuten Beitritt brauchst du eine neue Einladung. Wenn eine andere Person die Gruppe verwalten muss, ernenne sie, bevor du die Gruppe verlässt oder zurücktrittst.

Öffne die Gruppeneinstellungen, klicke auf **Gruppe verlassen**, lies **Diese Gruppe verlassen?** und bestätige mit **Verlassen**.

> **Vor dem Löschen einer Gruppe:** Wenn du das letzte Mitglied bist, steht in den Gruppeneinstellungen **Gruppe löschen** statt **Gruppe verlassen**. Beim Löschen verschwinden die Unterhaltung und ihre Nachrichten unwiderruflich von diesem Gerät. Exportiere vorher, was du behalten möchtest.

Zum Löschen wähle **Gruppe löschen**, lies **Diese Gruppe löschen?** und wähle **Löschen**.

## Transkript speichern

In den Gruppeneinstellungen kannst du **Chat exportieren** und dann **HTML** oder **Markdown** wählen. Beide Optionen erzeugen lesbare Dateien aus dem geladenen Verlauf. Das Konto lässt sich damit nicht wiederherstellen. Lies die Warnung und die Schritte zum Export unter [Nachrichten](/docs/using/messages/linux#export-a-conversation).

## Siehe auch

- [Nachrichten](/docs/using/messages/linux)
- [Kontakte](/docs/using/contacts/linux)
- [Benachrichtigungen](/docs/using/notifications/linux)
