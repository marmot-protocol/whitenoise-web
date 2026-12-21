# Dein Profil

Dein Profil enthält deinen Namen, deine verifizierte Nostr-Adresse und eine kurze Bio. Andere sehen diese Angaben, wenn sie dich finden oder mit dir chatten; behandle sie also als öffentlich.

<figure><a href="/docs/ios/profile.svg"><img src="/docs/ios/profile.svg" alt="Profil von Emerald Flounder mit „Name“, leerer „Verifizierte Nostr-Adresse“ und leerem „Über“." loading="lazy" width="1206" height="2100" /></a><figcaption class="type-small">Der Bildschirm „Profil“ zeigt deine öffentlichen Angaben. Dieses Beispiel verwendet einen fiktiven Namen. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

## Deine Angaben bearbeiten

1. Öffne **Profil** und tippe auf **Bearbeiten**.
2. Aktualisiere **Name**, **Verifizierte Nostr-Adresse** (eine Adresse wie name@example.com) und **Über**.
3. Tippe auf **Fertig**, um deine Änderungen zu speichern, oder auf **Abbrechen**, um sie zu verwerfen.

<figure><a href="/docs/ios/edit-profile.svg"><img src="/docs/ios/edit-profile.svg" alt="Bearbeitbares Profilformular mit „Abbrechen“, „Fertig“, „Foto hinzufügen“ und dem Hinweis auf das öffentliche Profil." loading="lazy" width="1206" height="2340" /></a><figcaption class="type-small">Bearbeite deine öffentlichen Angaben und wähle dann „Fertig“ zum Speichern oder „Abbrechen“ zum Verwerfen. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

Erwartetes Ergebnis: Der Bildschirm „Profil“ zeigt deine aktualisierten Angaben. Wenn White Noise **Dein Profil konnte nicht gespeichert werden** meldet, prüfe deine Verbindung und tippe auf **Erneut versuchen**. Wenn es **Dein Profil konnte nicht geladen werden** meldet, tippe auf **Erneut versuchen**, um es erneut zu laden.

## Dein Profil teilen

1. Tippe in den **Einstellungen** oben auf die Profilkarte (dein Bild und dein Name, mit einem QR-Symbol), um **Teilen & Verbinden** zu öffnen.
2. Wechsle mit der Auswahl **Modus** zwischen **Teilen** und **Verbinden**. Unter **Teilen** erscheint dein QR-Code mit der Beschriftung **Scannen, um sich zu verbinden.**
3. Tippe oben rechts auf den Button **Profil teilen** und wähle dann **Profil-URL teilen** oder **Profilbild teilen**.

<figure><a href="/docs/ios/share-profile.svg"><img src="/docs/ios/share-profile.svg" alt="Reiter „Teilen“ mit dem öffentlichen npub des synthetischen Profils und dem QR-Code „Scannen, um sich zu verbinden“." loading="lazy" width="1206" height="2340" /></a><figcaption class="type-small">Zeige deinen öffentlichen Profil-QR-Code, um dich zu verbinden. Die abgebildete Identität ist nur ein Beispiel. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

Eine Fortschrittsanzeige erscheint, während White Noise das Profilbild vorbereitet. Wenn das Teilen fehlschlägt, bittet dich White Noise, es erneut zu versuchen.

## Profile wechseln oder hinzufügen

Öffne die **Einstellungen**. Die Zeile zur Profilverwaltung unter der Profilkarte hängt davon ab, wie viele weitere Profile auf diesem Gerät angemeldet sind:

- Ist nur dein aktuelles Profil angemeldet, steht in der Zeile **Profil hinzufügen**. Tippe darauf, um ein weiteres Profil hinzuzufügen.
- Sind ein oder mehrere weitere Profile angemeldet, zeigt die Zeile deren Bilder, und dort steht **Profil wechseln**. Tippe darauf und wähle dann ein angemeldetes Profil oder tippe auf **Profil hinzufügen**.

## Abmelden

1. Tippe in den **Einstellungen** auf **Abmelden**.
2. Lass **Lokale Daten löschen** ausgeschaltet und tippe auf **Abmelden**.

Erwartetes Ergebnis: Du bist abgemeldet, und dieses Profil und seine Chats bleiben auf diesem Gerät. Wenn andere Profile angemeldet sind, wähle eines aus, um fortzufahren, oder tippe auf **Profil hinzufügen**. Wenn du später auf dem Begrüßungsbildschirm **Anmelden** öffnest, erscheint dieses Profil unter **Bereit zum Anmelden**. Der Button **Anmelden** dort verlangt weiterhin den privaten Schlüssel des Profils. Tippe auf **Mit einem anderen Konto anmelden**, um einen anderen Schlüssel zu verwenden.

Um auch die Chats, Medien und den geheimen Schlüssel dieses Profils von diesem Gerät zu löschen, schalte **Lokale Daten löschen** ein, gib den Profilnamen unter **Profilname** ein und tippe auf **Abmelden und Daten löschen**. Ohne weitere verknüpfte Geräte verlässt du deine Gruppen und brauchst neue Einladungen, um wieder beizutreten. Wenn dieses Profil weitere verknüpfte Geräte hat, behalten sie die Chats, in denen sie sind, und schließen das Entfernen dieses Geräts daraus ab; du verlässt nur die übrigen Chats. Das Verlassen von Chats kann bis zu einer Minute dauern. Deine anderen verknüpften Geräte brauchen etwa 30 Sekunden, um dieses Gerät aus ihren Chats zu entfernen. Lass White Noise geöffnet, bis die Bereinigung abgeschlossen ist. Wenn ein Teil der Bereinigung fehlschlägt, listet **Bereinigungsdetails** auf, was entfernt wurde und was möglicherweise noch vorhanden ist.

## Profil löschen

> **Warnung:** **Profil löschen** meldet dich ab und entfernt dauerhaft die Chats, Medien, Entwürfe, den geheimen Schlüssel und die lokalen Einstellungen dieses Profils von diesem Gerät. Wenn du dich erneut mit einem gespeicherten geheimen Schlüssel anmeldest, bleibt dieselbe Nostr-Identität erhalten, aber gelöschte Chats und Medien werden nicht wiederhergestellt, und du brauchst neue Einladungen, um Gruppen wieder beizutreten. Nachrichten und Profilangaben, die bei anderen Personen oder auf unabhängigen Relays liegen, können erhalten bleiben.

1. Sichere deinen privaten Schlüssel und bestätige, dass das Backup gespeichert ist. Folge bei einem verschlüsselten Backup [Import eines verschlüsselten Backups](/docs/settings/identity#encrypted-backup-import) und bestätige, dass du deinen Schlüssel wiederherstellen kannst, bevor du etwas löschst.
2. Öffne die **Einstellungen** und tippe auf **Profil löschen**.
3. Lies die Zusammenfassung dessen, was gelöscht wird.
4. Gib unter **Profilname** den Profilnamen genau wie angezeigt ein.
5. Tippe auf **Profil löschen** und lass White Noise geöffnet. Das Verlassen von Chats kann bis zu einer Minute dauern. Deine anderen verknüpften Geräte brauchen etwa 30 Sekunden, um dieses Gerät aus ihren Chats zu entfernen.

Erwartetes Ergebnis: Das Profil wurde von diesem Gerät entfernt. Wenn die Bereinigung unvollständig ist, zeigt **Bereinigungsdetails**, was möglicherweise noch vorhanden ist.

Um alle App-Daten zu löschen, gibt es unter **Datenschutz & Sicherheit** die Option **App-Daten löschen**. Sie meldet jedes Profil ab und entfernt dauerhaft alle White-Noise-Daten von diesem iPhone.

Mehr zu Schlüsseln, zum Abmelden und zum Löschen von Daten findest du unter [Identitätseinstellungen](/docs/settings/identity).

## Siehe auch

- [Identitätseinstellungen](/docs/settings/identity)
- [Kontakte unter iOS](/docs/using/contacts/ios)
- [Dein Profil unter Android](/docs/using/profiles/android)
