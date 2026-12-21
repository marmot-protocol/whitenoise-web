# Nachricht senden

Ihr braucht beide White Noise oder einen anderen kompatiblen Marmot-Client mit verbundenem Konto und veröffentlichten Einladungsschlüsseln. Ein öffentlicher Nostr-Schlüssel, der mit `npub` beginnt, identifiziert die Person; ein Nostr-Profil allein bedeutet nicht, dass sie bereit ist, verschlüsselte Chat-Einladungen zu empfangen.

Die Anleitung folgt der Version `v2026.11.27-build.2` (siehe [Kompatibilität](/docs/compatibility#linux-and-windows)) und gilt für Windows und Linux. Die Screenshots zeigen die Linux-App in Version `v2026.10.6-build.1` mit Testdaten im Offlinebetrieb. Der Nachrichtenaustausch zwischen verschiedenen Clients und die vollständige Wiederherstellung wurden nicht geprüft.

## Einrichtung prüfen

Bis du deinen ersten Chat startest, zeigt die Seite Chats eine kurze Checkliste. Prüfe zuerst **Mit Relays verbinden** und **Veröffentliche dein Schlüsselpaket**. Mit **Jetzt prüfen** versuchst du erneut, die Relays zu verbinden. Mit **Nach einem Schlüsselpaket suchen** prüfst du, ob bereits ein Paket veröffentlicht ist. Falls nicht, wähle **Veröffentlichen**. Nach der Veröffentlichung steht in der Zeile **Schlüsselpaket veröffentlicht**.

Lass einen Remote-Signer geöffnet und genehmige Anfragen dort, wenn dein Konto einen verwendet. Ein getrennter Signer kann Vorgänge verzögern, selbst wenn die Relays verbunden sind.

<a id="start-with-a-nostr-address-instead"></a>

## Direkten Chat starten

1. Wähle **Neuer Chat** auf der Seite Chats oder in der Checkliste.
2. Gib unter **Nach Name oder Nostr-Adresse suchen oder öffentlichen Schlüssel einfügen...** den Namen eines Kontakts oder eine Nostr-Adresse wie `name@example.com` ein oder füge den `npub` ein.
3. Wähle die Person aus. Nach Eingabe eines Schlüssels oder einer gefundenen Adresse erscheint **Chat starten** oder **Chat öffnen**, wenn du bereits mit der Person chattest. White Noise erstellt und öffnet die Unterhaltung.

Wenn in der Suche **Dieser Schlüssel enthält einen Tippfehler.** erscheint, vergleiche jedes Zeichen mit dem Originalschlüssel. Du kannst auch die Kontaktseite der Person öffnen und **Chat starten** wählen. Wie du Kontakte speicherst, steht unter [Kontakte](/docs/using/contacts/linux).

Bestätige einen öffentlichen Schlüssel über einen Kanal, dem du vertraust, bevor du damit einen Chat startest. Jeder kann ein Profil mit einem vertrauten Namen und Bild veröffentlichen.

## Stattdessen eine Gruppe starten

1. Wähle in **Neuer Chat** die Option **Neue Gruppe**.
2. Gib im Feld **Gruppenname** einen Namen ein. Ein Foto, eine **Beschreibung** und **Selbstlöschende Nachrichten** sind optional.
3. Suche unter **Mitglieder** nach Kontakten oder füge einen oder mehrere öffentliche Schlüssel ein und wähle **Hinzufügen**. Wähle bei einer Nostr-Adresse **Nachschlagen** und prüfe die gefundene Person.
4. Wähle **Gruppe erstellen**.

Zur Gruppe muss außer dir mindestens eine weitere Person gehören. Siehe [Gruppen](/docs/using/groups/linux) zur Verwaltung.

Wenn die Gruppe nicht erstellt werden kann, weil der Person ein Einladungsschlüssel fehlt, bitte sie, ihren kompatiblen Client zu öffnen, die Verbindung zu den Relays herzustellen und ein Schlüsselpaket zu veröffentlichen.

## Erste Nachricht senden

1. Öffne die Unterhaltung. Ein leerer Chat zeigt **Noch keine Nachrichten**.
2. Schreibe in **Nachricht senden...**.
3. Drücke **Enter** zum Senden. Mit **Shift+Enter** beginnst du eine neue Zeile.

Erwartetes Ergebnis: Dein Text erscheint in der Unterhaltung. Die lokale Anzeige bestätigt nicht, dass die andere Person den Text erhalten oder gelesen hat. Offline geschriebene Nachrichten bleiben in der Sendewarteschlange dieses Geräts, bis es sich wieder verbindet. Wenn du den Tresor löschst oder das Konto entfernst, werden wartende Nachrichten verworfen und das Verbindungsproblem bleibt bestehen.

Wenn **Du kannst Personen, die du blockiert hast, keine Nachrichten senden.** erscheint, prüfe die Identität und wähle **Blockierung aufheben** nur, wenn du wieder direkt mit der Person chatten möchtest. Bewahre bei anderen Fehlern die Fehlerdetails auf und lies [Zustellprobleme](/docs/troubleshooting/delivery) und [Diagnose](/docs/settings/linux/diagnostics).

<figure><a href="/docs/linux/composer.svg"><img src="/docs/linux/composer.svg" alt="Nachrichtenfeld mit dem fiktiven Entwurf Die Eichhörnchen haben sich die Tagesordnung ausgeliehen sowie den Schaltflächen für Anhänge und Mikrofon." loading="lazy" width="692" height="107" /></a><figcaption class="type-small">Ein fiktiver Entwurf im Nachrichtenfeld einer früheren Version. Die Büroklammer fügt Anhänge hinzu, das Mikrofon startet die Aufnahme. Es wurde nichts gesendet. Wähle das Bild zum Vergrößern aus.</figcaption></figure>

## Auf eine Einladung antworten

Bei einer offenen Einladung steht **Du wurdest zu diesem Chat eingeladen.** oder **Du wurdest in diese Gruppe eingeladen.** Wähle **Annehmen**, um beizutreten, oder **Ablehnen**, um die Einladung auszuschlagen. Beim Ablehnen verschwindet der Chat aus deiner Liste. Um später beizutreten, brauchst du eine neue Einladung. Lies die Einladung vor dem Annehmen. Lehne Einladungen im Chat ab, ohne dafür das Konto zu entfernen.

Um deine eigene Adresse zu teilen, öffne **Einstellungen > Konto & Geräte** und wähle **Kopieren** neben **Öffentlicher Schlüssel (npub)**. Teile den npub und halte deinen geheimen `nsec`-Schlüssel und dein Backup-Passwort geheim.
