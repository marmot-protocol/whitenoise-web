# Nachricht senden

Beide Personen brauchen White Noise oder einen anderen kompatiblen Marmot-Client, eingerichtet und verbunden. Ein öffentlicher Nostr-Schlüssel (eine Adresse, die mit `npub` beginnt) identifiziert die Person. Ihre App muss außerdem Einladungsschlüssel veröffentlichen, damit du einen Chat starten kannst. Wenn das nicht klappt, siehe [Einladungen](/docs/troubleshooting/invitations).

Der Text folgt dem [geprüften macOS-Quellcode](/docs/compatibility#macos).

## Chat starten

1. Wähle **Datei > Neuer Chat…** oder drücke Befehlstaste-N. Du kannst auch über der Chatliste auf die Taste **Neuer Chat** klicken.
2. Gib in **Name oder npub** einen Namen ein oder füge eine Nostr-Adresse (etwa name@example.com), einen npub oder einen Profil-Link ein.
3. Wähle die Person aus. Personen, denen du folgst, erscheinen unter **Kontakte**; andere, die White Noise findet, unter **Personen**.

Während White Noise die Person sucht, zeigt der Bereich **Dein Netzwerk wird durchsucht...**. Wenn **Keine Treffer** erscheint, prüfe die Adresse mit der Person. Wenn **Die Suche konnte nicht abgeschlossen werden.** erscheint, prüfe deine Verbindung und klicke auf **Erneut versuchen**.

Wenn du mit dieser Person schon einen Chat hast, zeigt White Noise **Gespräche mit** und ihren Namen. Wähle ein Gespräch, um es fortzusetzen, oder klicke auf **Neues Gespräch beginnen**.

<figure><a href="/docs/macos/new-chat.svg"><img src="/docs/macos/new-chat.svg" alt="Suchbereich „Neuer Chat“ in White Noise für macOS mit einem Kontaktergebnis für ein synthetisches Profil." loading="lazy" width="1040" height="700" /></a><figcaption class="type-small">Füge in „Neuer Chat“ einen npub ein oder gib einen Namen ein, um jemanden zu finden. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

## Erste Nachricht senden

1. Schreibe in das Feld **Nachricht** unten in der Unterhaltung.
2. Drücke den Zeilenschalter, um zu senden. Drücke Umschalt-Zeilenschalter, wenn du stattdessen eine neue Zeile beginnen willst.

**Erwartetes Ergebnis:** Dein Text erscheint im Chat. Sein Status zeigt nur den Fortschritt auf diesem Mac; die Empfängerin oder der Empfänger kann noch offline sein oder die Nachricht noch nicht gelesen haben.

<figure><a href="/docs/macos/conversation.svg"><img src="/docs/macos/conversation.svg" alt="White Noise für macOS mit einer synthetischen Gruppenunterhaltung, fiktiven Nachrichten und der Eingabeleiste." loading="lazy" width="1040" height="700" /></a><figcaption class="type-small">Eine synthetische Gruppenunterhaltung mit gesendeten Nachrichten und der Eingabeleiste. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

Wenn bei einer Nachricht **Nicht geliefert** steht, klicke auf **Erneut versuchen**. Wenn Nachrichten wiederholt fehlschlagen, siehe [Nachrichtenzustellung](/docs/troubleshooting/delivery).

Wenn die Unterhaltung **Du hast diese Person blockiert** zeigt, kannst du dort nichts senden, bis du die Blockierung aufhebst. Siehe [Kontakte](/docs/using/contacts/macos#block-someone).

## Jemand Neues einladen

Wenn die gewählte Person White Noise noch nicht nutzt, weist ein Hinweis darauf hin und bietet **Einladen** an. Klicke darauf und wähle, wie du eine Einladung zum Herunterladen der App teilen willst.

## Einladung annehmen oder ablehnen

Wenn dich jemand einlädt, erscheint der Chat in deiner Liste mit dem Vermerk **Einladung ausstehend**, und in der Unterhaltung steht **Jemand hat dich zu einem sicheren Chat eingeladen.** Klicke auf **Annehmen**, um beizutreten, oder auf **Ablehnen**, um die Einladung abzulehnen. Wenn du ablehnst, wird der Chat aus deiner Chatliste entfernt. Um nur Einladungen zu sehen, wähle im Filter der Chatliste **Einladungen**.

Weitere Hilfe findest du unter [Einladungen](/docs/troubleshooting/invitations).
