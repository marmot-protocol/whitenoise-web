# Gruppen

Erstelle eine Gruppe, prüfe Einladungen und verwalte Mitglieder in White Noise für Linux.

Der Text folgt dem [geprüften Linux-Quellcode](/docs/compatibility#linux). Die Screenshots zeigen `v2026.10.6-build.1` mit synthetischen Offline-Daten. Bedienelemente können abweichen; der Nachrichtenaustausch zwischen verschiedenen Apps und die vollständige Wiederherstellung wurden nicht überprüft.

## Gruppe erstellen

1. Öffne in Chats **Neuer Chat** und wähle dann **Neue Gruppe**.
2. Gib einen **Gruppenname** ein.
3. Klicke optional auf **Bild wählen** oder **Aus Emoji erstellen**, um ein Gruppenfoto festzulegen. **Entfernen** löscht ein Foto, das du bei der Einrichtung ausgewählt hast.
4. Suche unter **First member** (Erstes Mitglied) in deinen Kontakten und wähle jemanden aus, oder füge eine Nostr-Adresse ein.
5. Wenn für eine Adresse **Nachschlagen** erscheint, schließe die Suche ab und klicke dann auf **Create group** (Gruppe erstellen).

Unter Linux ist ein erstes Mitglied erforderlich; mit diesem Ablauf kannst du keine leere Gruppe erstellen. Nach dem Erstellen kannst du über Mitglieder weitere Personen einladen.

## Einladung annehmen

Öffne die ausstehende Unterhaltung und prüfe, wer dich eingeladen hat, bevor du auf **Annehmen** klickst. Um sie abzulehnen, klicke auf **Ablehnen** und bestätige. Beim Ablehnen wird der Chat aus deiner Liste entfernt; für einen späteren Beitritt brauchst du eine neue Einladung.

## Gruppeneinstellungen oder Mitglieder öffnen

Klicke auf den Namen oder Avatar der Unterhaltung oder auf das Bedienelement **Einstellungen** in der Kopfzeile, um **Gruppeneinstellungen** zu öffnen. Das separate Bedienelement **Mitglieder** öffnet die Mitgliederliste.

Mitglieder können Name, Beschreibung, Foto und den Timer für verschwindende Nachrichten der Gruppe sehen. Nur Admins sehen Bedienelemente zum Ändern der Gruppendetails, zum Einladen von Personen und zum Verwalten von Adminrechten.

<figure><a href="/docs/linux/group-settings.svg"><img src="/docs/linux/group-settings.svg" alt="Gruppeneinstellungen der fiktiven Gruppe Acorn expedition mit Foto, Beschreibung und dem Bedienelement Umbenennen." loading="lazy" width="700" height="610" /></a><figcaption class="type-small">Öffne die Gruppeneinstellungen, um eine Gruppe zu bearbeiten, die du verwaltest. Die Aufnahme zeigt eine fiktive Gruppe mit einem Mitglied; die Zustellung von Einladungen wurde nicht getestet. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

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

## Stummschalten, archivieren oder verlassen

Um eine Unterhaltung stummzuschalten, klicke in der Chatliste mit der rechten Maustaste auf ihre Zeile und wähle **Stummschalten**. **Stummschaltung aufheben** schaltet die Benachrichtigungen wieder ein. Das ist getrennt von den globalen [Benachrichtigungseinstellungen](/docs/using/notifications/linux).

**Archivieren** im selben Menü blendet die Unterhaltung in der Hauptchatliste aus, ohne dass du sie verlässt. Die Suche in allen Chats kann weiterhin lokal gespeicherte Nachrichten aus archivierten Chats finden.

> Wenn du die Gruppe verlässt, erhältst du keine neuen Nachrichten mehr. Für einen erneuten Beitritt brauchst du eine neue Einladung. Wenn eine andere Person die Gruppe verwalten muss, ernenne sie, bevor du die Gruppe verlässt oder zurücktrittst.

Öffne die Gruppeneinstellungen, klicke auf **Gruppe verlassen** und bestätige mit **Verlassen**.

## Transkript speichern

Die Gruppeneinstellungen enthalten **Chat exportieren** mit den Optionen **HTML** und **Markdown**. Damit entstehen lesbare Dateien aus dem geladenen Chatfenster, keine wiederherstellbare Kontosicherung. Lies die Warnung und die Schritte zum Export unter [Nachrichten](/docs/using/messages/linux#export-a-conversation).

## Siehe auch

- [Nachrichten](/docs/using/messages/linux)
- [Kontakte](/docs/using/contacts/linux)
- [Benachrichtigungen](/docs/using/notifications/linux)
