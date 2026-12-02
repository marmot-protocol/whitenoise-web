# Dein Profil

Bearbeite dein öffentliches Nostr-Profil und wähle, welches Konto du in White Noise für Linux verwendest.

Der Text folgt dem [geprüften Linux-Quellcode](/docs/compatibility#linux). Die Screenshots zeigen `v2026.10.6-build.1` mit synthetischen Offline-Daten. Bedienelemente können abweichen; der Nachrichtenaustausch zwischen verschiedenen Apps und die vollständige Wiederherstellung wurden nicht überprüft.

> Deine Profilangaben und dein Bild sind öffentlich. Ein Profilbild wird öffentlich zu Blossom hochgeladen und nicht als verschlüsselter Chat-Anhang gesendet. Veröffentliche nur Informationen, die andere sehen sollen.

## Deine Angaben bearbeiten

1. Öffne **Dein Profil** in der Navigationsleiste.
2. Prüfe, welches Konto in der Kontoliste mit **AKTIV** markiert ist.
3. Klicke auf **Profil bearbeiten**.
4. Fülle **ANZEIGENAME** aus und optional **ÜBER DICH**, **NIP-05** (`name@example.com`) und **LIGHTNING** (`you@wallet.com`). Zum Veröffentlichen ist ein Anzeigename erforderlich.
5. Klicke auf **Änderungen veröffentlichen** oder drücke Enter.

Wechsle mit Tab zwischen den Feldern. **Abbrechen** oder Escape beendet die Textbearbeitung, ohne den Entwurf zu veröffentlichen.

<figure><a href="/docs/linux/profile.svg"><img src="/docs/linux/profile.svg" alt="Fiktives Profil „Tame Badger“ mit „Profil bearbeiten“ und einem QR-Code des öffentlichen Schlüssels." loading="lazy" width="1050" height="758" /></a><figcaption class="type-small">Profil bearbeiten und Teilen des öffentlichen Schlüssels bei einem fiktiven Offline-Konto. Das Bild zeigt nicht, wie ein Profil veröffentlicht wird. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

## Dein Bild ändern

Klicke beim Bearbeiten deines Profils auf **Bild ändern** oder auf den Profil-Avatar und wähle dann ein Bild von deinem Computer. Die App lädt das Bild getrennt vom Textformular hoch und veröffentlicht es; das Abbrechen der Textbearbeitung macht diesen Upload nicht rückgängig. Warte, bis der Vorgang **Bild wird hochgeladen** abgeschlossen ist.

Wenn die Datei nicht gelesen oder dekodiert werden kann, wähle ein anderes Bild. Kopien eines bereits veröffentlichten Bildes können auf anderen Servern bleiben, auch nachdem du es geändert hast.

## Deinen öffentlichen Schlüssel teilen

Klicke in der Karte **IDENTITÄT** des Profils neben `npub` auf **Kopieren** oder lass jemanden den angezeigten QR-Code scannen. Der öffentliche Schlüssel identifiziert dieses Konto, auch wenn du seinen Namen oder sein Bild änderst.

Teile die öffentliche `npub`, nicht einen privaten `nsec`. Zu den Einstellungen für private Schlüssel siehe [Linux-Einstellungen](/docs/settings/linux).

## Konten wechseln

Klicke in der Kontoliste des Profils auf ein anderes Konto. Du kannst auch auf den Avatar in der linken Leiste klicken, um den Kontowechsler **Konten** zu öffnen und dort ein Konto auszuwählen.

Konten mit lokalem Schlüssel und Konten mit Remote-Signer lassen sich parallel nutzen. Verbundene Konten empfangen weiterhin im Hintergrund Nachrichten. Die App öffnet normalerweise das Konto, das du zuletzt benutzt hast; wenn dieses Konto einen Remote-Signer nutzt, startet sie mit einem lokalen Konto, während sich der Signer neu verbindet.

Prüfe das aktive Konto, bevor du ein Profil bearbeitest oder eine Nachricht sendest. Beim Wechseln des Kontos werden Suchbegriff und Ergebnisse der chatübergreifenden Suche gelöscht.

## Weiteres Konto hinzufügen

1. Klicke in der Kontoliste des Profils oder im Kontowechsler auf **Konto hinzufügen**.
2. Wähle **Ich habe einen nsec**, **Neuen Schlüssel erzeugen**, **Mit einem bunker-Link verbinden** oder **Mit einem Remote-Signer koppeln**.
3. Schließe den Anmeldeablauf ab. Lass einen Remote-Signer geöffnet und genehmige dort die Verbindung und die angeforderten Signaturen.

Die [Linux-Einrichtungsanleitung](/docs/get-started/install/linux) behandelt die Kontoerstellung und die Anmeldung. Der private Schlüssel eines Remote-Signers bleibt in diesem Signer und kann in White Noise weder angezeigt noch exportiert werden.

## Abmelden oder Konto entfernen

**Abmelden** auf der Profilseite lässt die Schlüssel eines lokalen Kontos im Tresor dieses Geräts. Bei einem Remote-Signer wird die gespeicherte Signer-Sitzung entfernt und eine Remote-Abmeldung versucht; halte den Signer bereit, damit du dich erneut verbinden kannst. Lies die Bestätigung, bevor du fortfährst.

> **Konto entfernen** ist etwas anderes: Der Papierkorb-Button löscht die Schlüssel und Chats dieses Kontos von diesem Gerät. Das lässt sich nicht rückgängig machen. Andere Gruppenmitglieder sehen das Konto weiterhin als Mitglied; durch das Entfernen verlässt es seine Gruppen nicht. Lies [Dein Konto sichern und wiederherstellen](/docs/using/recovery/linux), bevor du etwas entfernst, das du behalten willst.

Um ein Konto zu entfernen, klicke in der Kontoliste oder im Kontowechsler auf seinen Papierkorb-Button und bestätige dann mit **Entfernen**.

## Siehe auch

- [Kontakte](/docs/using/contacts/linux)
- [Linux-Einstellungen](/docs/settings/linux)
- [Dein Konto sichern und wiederherstellen](/docs/using/recovery/linux)
