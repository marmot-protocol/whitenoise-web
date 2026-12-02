# Nachricht senden

Ihr braucht beide White Noise oder einen anderen kompatiblen Marmot-Client mit verbundenem Konto und veröffentlichten Einladungsschlüsseln. Ein öffentlicher Nostr-Schlüssel, der mit `npub` beginnt, identifiziert die Person; ein Nostr-Profil allein bedeutet nicht, dass sie bereit ist, verschlüsselte Chat-Einladungen zu empfangen.

Der Text folgt dem [geprüften Linux-Quellcode](/docs/compatibility#linux). Die Screenshots zeigen `v2026.10.6-build.1` mit synthetischen Offline-Daten. Bedienelemente können abweichen; der Nachrichtenaustausch zwischen verschiedenen Apps und die vollständige Wiederherstellung wurden nicht überprüft.

## Einrichtung prüfen

Wenn unter Chats **Erste Schritte** angezeigt wird, prüfe zuerst **Mit Relays verbinden** und **Veröffentliche dein Schlüsselpaket**. Mit **Jetzt prüfen** aktualisierst du eine wartende Prüfung; wähle danach bei Bedarf **Veröffentlichen**. Ist das Schlüsselpaket veröffentlicht, zeigt die Zeile **Schlüsselpaket veröffentlicht**.

Lass einen Remote-Signer geöffnet und genehmige Anfragen dort, wenn dein Konto einen verwendet. Ein getrennter Signer kann Vorgänge verzögern, selbst wenn die Relays verbunden sind.

## Direkten Chat starten

1. Wähle **Neuer Chat** in Chats oder in der Checkliste **Erste Schritte**.
2. Suche mit **Kontakte durchsuchen...** einen gespeicherten Kontakt.
3. Wähle den Kontakt aus. White Noise erstellt die Unterhaltung und öffnet sie.

Du kannst auch die Kontaktseite einer Person öffnen und **Chat starten** wählen. Siehe [Kontakte](/docs/using/contacts/linux), falls die Person nicht in deiner Kontaktliste steht.

## Stattdessen mit einer Nostr-Adresse beginnen

Die Kontaktsuche im neuen Chat ist eine Kontaktauswahl, nicht der Bildschirm zur Adresseingabe wie auf dem Handy. So erstellst du eine Gruppe mit jemandem, der nicht als Kontakt gespeichert ist:

1. Wähle in **Neuer Chat** die Option **Neue Gruppe**.
2. Gib unter **Gruppenname** einen Namen ein. Ein Foto ist optional.
3. Füge unter **First member** (Erstes Mitglied) die npub der Person ein oder suche einen Kontakt und wähle ihn aus.
4. Wähle **Create group** (Gruppe erstellen). Wenn du eine Adresse eingibst, die erst aufgelöst werden muss, heißt die Schaltfläche eventuell zuerst **Nachschlagen**; prüfe die aufgelöste Person, bevor du die Gruppe erstellst.

Eine Gruppe braucht neben dir ein erstes Mitglied. Dadurch entsteht eine Gruppe, keine besondere Suche für einen direkten Chat. Zur Verwaltung siehe [Gruppen](/docs/using/groups/linux).

Wenn das Erstellen fehlschlägt, weil die Person keinen Einladungsschlüssel hat, bitte sie, ihren kompatiblen Client zu öffnen, sich mit Relays zu verbinden und ein Schlüsselpaket zu veröffentlichen. Bestätige ihren öffentlichen Schlüssel über einen Kanal, dem du vertraust, bevor du es erneut versuchst.

## Erste Nachricht senden

1. Öffne die Unterhaltung. Ein leerer Chat zeigt **Noch keine Nachrichten** und fordert dich auf, die erste Nachricht zu senden.
2. Schreibe in **Nachricht senden...**.
3. Drücke **Enter** zum Senden. Mit **Shift+Enter** beginnst du eine neue Zeile.

Erwartetes Ergebnis: Dein Text erscheint in der Unterhaltung. Ein lokales Sendeergebnis beweist nicht, dass die andere Person die Nachricht erhalten oder gelesen hat. Offline geschriebene Nachrichten landen in der Sendewarteschlange des Geräts und warten dort auf die erneute Verbindung; lösche nicht den Tresor und entferne nicht das Konto, um ein Verbindungsproblem zu beheben.

Wenn die Meldung **Du kannst Personen, die du blockiert hast, keine Nachrichten senden.** erscheint, prüfe die Identität der Person und wähle **Blockierung aufheben** nur, wenn du wieder direkt mit ihr schreiben möchtest. Bei anderen Fehlern bewahre die Fehlerdetails auf und lies [Probleme bei der Zustellung](/docs/troubleshooting/delivery) und [Linux-Diagnose und lokale Protokolle](/docs/settings/linux/diagnostics).

<figure><a href="/docs/linux/composer.svg"><img src="/docs/linux/composer.svg" alt="Das Eingabefeld enthält den fiktiven Entwurf „Die Eichhörnchen haben die Tagesordnung der Besprechung ausgeliehen“, mit Bedienelementen für Anhang und Mikrofon." loading="lazy" width="692" height="107" /></a><figcaption class="type-small">Ein fiktiver Entwurf im echten Eingabefeld. Die Büroklammer fügt Anhänge hinzu; das Mikrofon startet die Aufnahme. Es wurde nichts gesendet. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

## Auf eine Einladung antworten

Eine ausstehende Unterhaltung zeigt **Du wurdest in diese Gruppe eingeladen.** Wähle **Annehmen**, um beizutreten, oder **Ablehnen**, um sie abzulehnen. Lies die Einladung, bevor du sie annimmst; entferne nicht dein Konto, um sie abzulehnen.

Um deine eigene Adresse zu teilen, öffne **Einstellungen > Schlüssel & Identität > Identität** und nutze dann **Kopieren** neben **Öffentlicher Schlüssel (npub)**. Teile die npub, niemals deinen privaten `nsec`-Schlüssel oder ein Backup-Passwort.
