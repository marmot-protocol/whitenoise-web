# Dein Profil

Dein Profil enthält deinen Namen, dein Foto, deine Nostr-Adresse und einen kurzen Über-Text. Andere sehen diese Angaben, wenn sie dich finden oder mit dir chatten, betrachte sie also als öffentlich. Jeder kann sie sehen, auch Personen, die andere Apps im selben Netzwerk nutzen, und Fotos können online bleiben, nachdem du sie entfernt hast.

Der Text folgt dem [geprüften macOS-Quellcode](/docs/compatibility#macos). Um die Einstellungen zu öffnen, wähle **White Noise > Einstellungen …** oder drücke Befehlstaste-Komma.

## Deine Angaben bearbeiten

1. Klicke in den Einstellungen auf **Profil**.
2. Ändere **Name**, **Über** und **Nostr-Adresse**. Eine Nostr-Adresse sieht aus wie name@example.com und ist optional. White Noise zeigt daneben **Verifiziert** oder **Nicht verifiziert**.
3. Um ein Bild festzulegen, klicke auf **Foto hinzufügen** oder **Foto ändern** und wähle dann **Datei auswählen…** oder **Bild im Web finden…**. Die Websuche sendet deine Suchbegriffe an Openverse.
4. Klicke auf **Speichern**. Mit **Abbrechen** verwirfst du deine Änderungen.

Erwartetes Ergebnis: Das Profil zeigt deine aktualisierten Angaben.

<figure><a href="/docs/macos/profile.svg"><img src="/docs/macos/profile.svg" alt="Einstellungen unter „Profil“ in White Noise für macOS mit der Seitenleiste der Einstellungen, Profilkarte sowie den Feldern „Name“, „Nostr-Adresse“ und „Über“." loading="lazy" width="760" height="672" /></a><figcaption class="type-small">Die Einstellungen unter „Profil“ mit „Name“, „Nostr-Adresse“, „Über“ und „Profil hinzufügen“ in der Seitenleiste. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

## Deinen öffentlichen Schlüssel teilen

Über deinen öffentlichen Schlüssel (npub) finden dich andere. Öffne in den Einstellungen **Profilschlüssel**. Klicke unter **Öffentlicher Schlüssel** auf **npub kopieren** oder auf **npub-QR-Code anzeigen**, um einen Code zu zeigen, den jemand scannen kann.

## Profile wechseln oder hinzufügen

White Noise kann auf diesem Mac mehrere Profile angemeldet halten. Jedes hat eigene Chats und Einstellungen.

- Klicke unten in der Chatliste auf deinen Namen. Das Fenster listet deine angemeldeten Profile auf; wähle eines, um zu wechseln, oder klicke auf **Profil hinzufügen…**, um dich bei einem weiteren anzumelden oder eines zu erstellen.
- In den Einstellungen bietet die Profilkarte oben in der Seitenleiste dieselben Möglichkeiten unter **Profil wechseln** oder **Profil hinzufügen…**.

## Abmelden

1. Klicke in den Einstellungen unten in der Seitenleiste auf **Abmelden…**.
2. Lass **Daten von diesem Mac löschen** ausgeschaltet und klicke auf **Abmelden**.

Erwartetes Ergebnis: Du bist abgemeldet. Das Konto und seine lokalen Daten bleiben auf diesem Mac, sodass du dich später mit deinem privaten Schlüssel wieder anmelden kannst.

> **Warnung:** Wenn du **Daten von diesem Mac löschen** einschaltest, werden dieses Konto und alle seine lokalen Daten von diesem Mac entfernt. Das lässt sich nicht rückgängig machen. Sichere zuerst deinen privaten Schlüssel und vergewissere dich, dass du ihn wiederherstellen kannst; siehe [Import eines verschlüsselten Backups](/docs/settings/identity#encrypted-backup-import).

Um beim Abmelden zu löschen, schalte **Daten von diesem Mac löschen** ein, gib den Profilnamen in **Profilname** ein und klicke dann auf **Abmelden und Daten löschen**. Wenn dieser Mac mit deinen anderen Geräten verknüpft ist, behalten sie die Chats, in denen sie sind, und schließen das Entfernen dieses Macs aus den Chats ab. Das kann etwa 30 Sekunden dauern.

## Profil löschen

> **Warnung:** Wenn du ein Profil löschst, werden die Chats, Medien und Entwürfe dieses Macs für das Profil sowie sein privater Schlüssel entfernt. Eine erneute Anmeldung stellt sie nicht wieder her. Wenn dieser Mac dein einziges Gerät für das Profil ist, verlässt du deine Gruppen und brauchst neue Einladungen, um wieder beizutreten; bleiben andere verknüpfte Geräte bestehen, behalten sie diese Chats und entfernen diesen Mac daraus. Nachrichten und Profilangaben, die andere Personen oder unabhängige Relays gespeichert haben, können erhalten bleiben.

1. Sichere deinen privaten Schlüssel und vergewissere dich, dass du eine nutzbare Kopie oder eine vertrauenswürdige lokale Entschlüsselungsmethode hast. Siehe [Dein Konto sichern und wiederherstellen](/docs/using/recovery/macos) und [Import eines verschlüsselten Backups](/docs/settings/identity#encrypted-backup-import).
2. Klicke in den Einstellungen in der Seitenleiste auf **Profil löschen** und dann auf **Profil löschen …**.
3. Lies die Liste dessen, was entfernt wird.
4. Gib den Profilnamen genau so ein, wie er angezeigt wird, und klicke dann auf **Profil löschen**.

Erwartetes Ergebnis: Das Profil ist von diesem Mac entfernt. Deine anderen Profile sind nicht betroffen.

Um alle Profile und alle White-Noise-Daten auf einmal zu entfernen, siehe **App-Daten löschen** unter [Datenschutz- und Sicherheitseinstellungen](/docs/using/privacy/macos#erase-app-data).

## Siehe auch

- [Identität, Schlüssel und Abmelden](/docs/settings/identity)
- [Kontakte](/docs/using/contacts/macos)
- [macOS-Einstellungen](/docs/settings/macos)
