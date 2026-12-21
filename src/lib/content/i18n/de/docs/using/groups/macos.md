# Gruppen

Eine Gruppe ist ein verschlüsselter Chat mit mehreren Mitgliedern. Alle Personen, die du hinzufügst, müssen White Noise oder einen anderen kompatiblen Marmot-Client bereits nutzen.

Der Text folgt dem [geprüften macOS-Quellcode](/docs/compatibility#macos).

## Gruppe erstellen

1. Wähle **Datei > Neuer Chat…** oder drücke Befehlstaste-N. Klicke dann auf **Neue Gruppe**.
2. Wähle die Mitglieder aus und klicke auf **Fortfahren**.
3. Gib unter **Gruppe einrichten** einen Namen in **Gruppenname (erforderlich)** ein. Du kannst auch **Verschwindende Nachrichten** einstellen.
4. Klicke auf **Erstellen**.

Wenn eine der ausgewählten Personen White Noise noch nicht nutzt, weist die App darauf hin, dass sie nicht zur Gruppe hinzugefügt wird, und bietet **Einladen** an. Lade die Person ein. Sobald sie die App eingerichtet hat, kannst du sie hinzufügen.

Die Gruppe öffnet sich und White Noise sendet Einladungen an die ausgewählten Personen.

<figure><a href="/docs/macos/new-group.svg"><img src="/docs/macos/new-group.svg" alt="Bereich „Gruppe einrichten“ in White Noise für macOS mit Gruppenname, Auswahl für „Verschwindende Nachrichten“, gewähltem Mitglied und dem Button „Erstellen“." loading="lazy" width="1040" height="700" /></a><figcaption class="type-small">„Gruppe einrichten“ mit Gruppenname, Timer für verschwindende Nachrichten und einem ausgewählten synthetischen Mitglied. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

## Gruppeninfo öffnen

Wähle die Gruppe und dann **Darstellung > Infofenster einblenden** oder drücke ctrl-Befehlstaste-I. Du kannst auch **Gespräch > Chatinfos anzeigen** wählen. Das Infofenster zeigt den Gruppennamen und die Beschreibung, Schnellaktionen, Mitglieder und den Status.

Diese Schnellaktionen stehen zur Verfügung.

- Mit **Stummschalten** legst du fest, wie lange die Gruppe stumm bleibt.
- **Selbstlöschend** stellt einen Timer für neue Nachrichten ein. Wähle **Aus**, eine feste Dauer oder **Eigene …**. Wenn jemand vom Senden einer Nachricht bis zum Ablauf ihres Timers durchgehend offline ist, kann die Person die Nachricht verpassen.
- **Archivieren** blendet die Gruppe in der Liste der aktiven Chats aus. Über den Filter **Archiviert** findest du sie wieder.
- **Bearbeiten** erscheint, wenn du die Gruppendetails ändern darfst.

<figure><a href="/docs/macos/group-info.svg"><img src="/docs/macos/group-info.svg" alt="Gruppeninfo-Fenster in White Noise für macOS mit Schnellaktionen, Status „Quantensicher“, „Geteilte Medien anzeigen“, „Mitglieder“ und „Meldungen“." loading="lazy" width="1040" height="700" /></a><figcaption class="type-small">Die Gruppeninfo zeigt Schnellaktionen, Verschlüsselungsstatus, „Geteilte Medien anzeigen“, „Mitglieder“ und „Meldungen“. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

## Namen, Beschreibung oder Bild ändern

1. Klicke in der Gruppeninfo auf **Bearbeiten**.
2. Unter **Gruppeninfo bearbeiten** kannst du den Namen im Feld **Gruppenname**, den Text im Feld **Beschreibung** oder das Bild ändern.
3. Klicke auf **Speichern**.

Alle Gruppenmitglieder sehen diesen Namen und diese Beschreibung. Um die Beschreibung zu entfernen, lass das Feld leer.

## Mitglieder verwalten

- Um Personen hinzuzufügen, klicke unter **Mitglieder** auf **Mitglieder hinzufügen…**. Wähle sie über **Name oder npub** aus und klicke auf **Einladen**.
- In einer großen Gruppe findest du eine Person über **Mitglieder suchen**. Über **Alle … Mitglieder anzeigen** öffnest du die vollständige Liste.
- Klicke auf ein Mitglied, um dessen Info zu öffnen. Admins sehen dort auch **Zum Admin machen**, **Admin entfernen** und **Aus Gruppe entfernen…**.

## Admin-Rolle abgeben oder Gruppe verlassen

Mit **Admin-Rolle abgeben…** bleibst du in der Gruppe. Wenn du wieder Admin werden willst, muss dir ein anderer Admin die Rolle zuweisen. Mache vorher ein anderes Mitglied zum Admin.

Mit **Gruppe verlassen…** empfängt dieses Konto keine weiteren Nachrichten aus der Gruppe. Wenn du der einzige Admin bist, fordert White Noise dich mit **Neuen Admin auswählen** auf, einen Nachfolger auszuwählen. Klicke dann auf **Zum Admin machen und verlassen**. Nach dem Verlassen kannst du den Verlauf weiter lesen, aber keine neuen Nachrichten mehr senden.

## Gruppe beenden

> **Warnung:** **Gruppe beenden…** entfernt alle Mitglieder und löst die Gruppe dauerhaft auf. Niemand kann danach neue Nachrichten senden. Du kannst das nicht rückgängig machen.

Admins finden **Gruppe beenden…** unten in der Gruppeninfo.

## Gruppe von diesem Mac entfernen

Sobald eine Gruppe beendet ist, kannst du in der Gruppeninfo **Von diesem Gerät entfernen…** wählen, um ihren lokalen Verlauf von diesem Mac zu löschen.

Admins sehen außerdem **Lokale Gruppe löschen…**. Das löscht den Verlauf und den Zustand der Gruppe auf diesem Mac. Du bleibst Mitglied und die Gruppe bleibt für alle anderen bestehen. Auf diesem Mac brauchst du eine neue Einladung, um ihr wieder beizutreten.

## Meldungen

Wenn jemand eine Nachricht in einer Gruppe meldet, wird die Meldung in der Gruppe geteilt und ihre Mitglieder können sie lesen. Siehe [Nachrichten](/docs/using/messages/macos#report-a-message). Admins prüfen Meldungen unter **Meldungen** in der Gruppeninfo. **Meldung verwerfen** entfernt eine Meldung aus der Liste.

## Weitere Informationen

- [Nachrichten](/docs/using/messages/macos)
- [Kontakte](/docs/using/contacts/macos)
- [Probleme mit Einladungen](/docs/troubleshooting/invitations)
