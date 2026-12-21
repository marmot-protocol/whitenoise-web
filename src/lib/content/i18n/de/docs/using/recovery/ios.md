# Dein Konto sichern und wiederherstellen

Mit deinem privaten Schlüssel (nsec) kommst du wieder in dieses Profil. Sichere ihn, bevor du dich abmeldest, das Profil löschst oder auf ein anderes iPhone wechselst.

## Was ein Schlüssel-Backup wiederherstellt

Ein Backup des privaten Schlüssels stellt deine Identität wieder her: dein Profil und die Möglichkeit, dich als du selbst anzumelden. Der Nachrichtenverlauf und der Gruppenverschlüsselungsstatus (MLS) liegen auf dem Gerät, auf dem sie entstanden sind, und sind nicht im Backup enthalten. Wenn du nur mit deinem Schlüssel auf ein neues iPhone umziehst, zieht deine Identität mit, und deine Unterhaltungen bleiben auf dem alten Gerät. Solange auf dem alten Gerät White Noise noch bei diesem Profil angemeldet ist, kannst du [das neue iPhone](/docs/get-started/install/ios#link-this-iphone) damit verknüpfen, um Chats zu übertragen. Chats, die ein App-Update brauchen, werden aktiviert, sobald alle White Noise aktualisiert haben. Ohne verknüpftes Gerät bitte die Mitglieder, dich erneut einzuladen, um Gruppen wieder beizutreten.

<figure><a href="/docs/ios/devices.svg"><img src="/docs/ios/devices.svg" alt="Geräteeinstellungen mit Neues Gerät hinzufügen, Mit anderem Gerät verknüpfen, Zu prüfende Anmeldungen und Device Group Repair." loading="lazy" width="1206" height="2200" /></a><figcaption class="type-small">Einstellungen &gt; Geräte verwaltet verknüpfte Geräte und nicht erkannte Anmeldungen. Während der Aufnahme war kein Gerät verknüpft. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

## Import eines verschlüsselten Backups

White Noise exportiert Identitäts-Backups als NIP-49-`ncryptsec1`-Zeichenfolgen, die mit deiner Passphrase geschützt sind. Die aktuellen Anmeldebildschirme verlangen einen entschlüsselten privaten Schlüssel, der in diesen Anleitungen als `nsec` bezeichnet wird. Bevor du eine Identität oder ihre App-Daten löschst, lass das vorhandene Profil auf seinem Gerät angemeldet und halte das `ncryptsec1`-Backup und seine Passphrase bereit. Frage die Verantwortlichen der Laufzeitumgebung oder der App nach einer vertrauenswürdigen Methode, NIP-49 lokal zu entschlüsseln, und bestätige, dass sie deinen `nsec` liefert, bevor du etwas entfernst. Bewahre den Schlüssel und die Passphrase nur auf Geräten auf, denen du vertraust; vermeide Online-Konverter und Web-Uploads.

## Deinen privaten Schlüssel sichern

Öffne **Einstellungen > Profilschlüssel**. Wähle unter **Privaten Schlüssel sichern**, wie du sichern möchtest.

**Mit Passwort (empfohlen)**

1. Tippe auf **Mit Passwort sichern**.
2. Fülle im Fenster **Verschlüsselter privater Schlüssel** die Felder **Passwort** und **Passwort bestätigen** aus und tippe dann auf **Exportieren**.
3. Das Teilen-Menü öffnet sich mit deinem verschlüsselten Backup als ncryptsec1-Text. Wähle ein sicheres Ziel, etwa einen Passwortmanager, und schließe das Speichern dort ab.

Erwartetes Ergebnis: Der ncryptsec1-Text ist am gewählten Ort gespeichert. **Exportieren** übergibt den Text nur an das Teilen-Menü; öffne also das Ziel und prüfe, ob das Backup angekommen ist. White Noise speichert das Passwort nie. Es muss mindestens 12 Zeichen lang sein, und **Exportieren** bleibt deaktiviert, bis beide Felder übereinstimmen. Während du tippst, erscheint eine Anzeige mit **Schwach**, **Mittel** oder **Stark**; sie dient nur als grobe Orientierung. Bewahre das Passwort sicher und getrennt vom Backup auf, denn du brauchst beides zum Wiederherstellen.

**Ohne Passwort**

> **Warnung:** **Ohne Passwort sichern** zeigt deinen privaten Schlüssel im Klartext an und vermerkt dauerhaft, dass er unsicher behandelt wurde. Wer den exportierten Schlüssel hat, kann dein Profil nutzen. Nutze das Backup mit Passwort, es sei denn, du brauchst den rohen nsec.

Tippe auf **Ohne Passwort sichern** und bestätige dann **Ohne Passwort exportieren?** mit **Schlüssel exportieren**. Das Teilen-Menü öffnet sich mit deinem nsec.

Bei den Profilschlüsseln wird dein **Öffentlicher Schlüssel** als npub angezeigt. Teile ihn, damit andere dich finden und sich mit dir verbinden können. In der Zeile **Privater Schlüssel** findest du **Privaten Schlüssel anzeigen** und **Privaten Schlüssel kopieren**. Beide fragen zuerst nach einer Bestätigung, zeigen den Klartext-Schlüssel an und vermerken, dass er unsicher behandelt wurde; nutze sie also nur, wenn es nötig ist. Wenn ein Profil seinen privaten Schlüssel nicht exportieren kann, steht auf dem Bildschirm **Dieses Konto kann keinen privaten Schlüssel exportieren.**

## Mit deinem Schlüssel anmelden

1. Füge auf dem Bildschirm **Anmelden** deinen Schlüssel in **Privater Schlüssel** ein. Er beginnt mit nsec.
2. Tippe auf **Anmelden**.

Wenn die App den Schlüssel als ungültig meldet, prüfe, ob du den ganzen Schlüssel kopiert hast, und versuche es erneut.

### Wenn die Einrichtung unterbrochen wurde

Hier können zwei Wiederherstellungsaktionen erscheinen, und sie funktionieren unterschiedlich:

- **Identität wiederherstellen** betrifft einen Altfall: eine frühere Anmeldung, die abgebrochen ist, bevor die Einrichtung abgeschlossen war. Sie entfernt diese unvollständige lokale Einrichtung und versucht es erneut. Ein Schlüsselpaket aus dem fehlgeschlagenen Versuch kann auf Relays veröffentlicht bleiben.
- **Einrichtung wiederherstellen** erscheint auf dem Bildschirm **Anmeldung wiederherstellen**, wenn White Noise die gespeicherte Anmeldeeinrichtung eines Profils nicht wiederherstellen kann. Die Aktion meldet das Profil ab und setzt seine Einrichtung zurück. Daten auf Relays bleiben unverändert. Tippe dann für dieses Profil auf **Anmelden** und gib seinen privaten Schlüssel ein, um eine neue Einrichtung zu starten.

Auf dem Bildschirm **Anmeldung wiederherstellen** gibt es außerdem **Profil von diesem Gerät entfernen**. Dadurch werden der gespeicherte Schlüssel und die lokalen Chats dieses Profils gelöscht. Veröffentlichte Daten bleiben auf Relays; bewahre also deinen privaten Schlüssel auf, um dich später wieder anzumelden.

## Abmelden

Tippe in den Einstellungen auf **Abmelden**. Lass **Lokale Daten löschen** ausgeschaltet und tippe auf **Abmelden**, um dieses Profil und seine Chats auf diesem Gerät zu behalten. Danach erscheint das Profil unter **Bereit zum Anmelden**, und sein Button **Anmelden** fragt weiterhin nach dem privaten Schlüssel. Tippe auf **Mit einem anderen Konto anmelden**, um einen anderen Schlüssel zu verwenden. Wenn du **Lokale Daten löschen** einschaltest, werden stattdessen die Chats und Medien dieses Profils sowie sein geheimer Schlüssel von diesem Gerät gelöscht; sichere deinen Schlüssel also zuerst. Wenn dieses Profil weitere verknüpfte Geräte hat, behalten sie die Chats, in denen sie sind, und schließen das Entfernen dieses Geräts daraus ab; alle anderen Chats verlässt du. Das Verlassen von Chats kann bis zu einer Minute dauern. Deine anderen verknüpften Geräte brauchen etwa 30 Sekunden, um dieses Gerät aus ihren Chats zu entfernen. Lass White Noise geöffnet, bis die Bereinigung abgeschlossen ist. Wenn **Bereinigungsdetails** erscheint, ist ein Teil der Bereinigung fehlgeschlagen; dort steht, was möglicherweise noch vorhanden ist. Der Abschnitt **Deine anderen Geräte** sagt dort, ob deine anderen Geräte nicht erreichbar waren. Sie führen dieses Gerät dann möglicherweise weiter auf, bis du es auf einem von ihnen entfernst.

## Profil löschen

> **Warnung:** **Profil löschen** meldet dich ab und entfernt dauerhaft die Daten dieses Profils von diesem Gerät. Wenn du dich erneut mit einem gespeicherten geheimen Schlüssel anmeldest, bleibt nur dieselbe Nostr-Identität erhalten: Gelöschte Chats und Medien werden nicht wiederhergestellt, und du brauchst neue Einladungen, um Gruppen wieder beizutreten. Nachrichten und Profilangaben, die bei anderen Personen oder auf unabhängigen Relays liegen, können erhalten bleiben.

1. Sichere deinen privaten Schlüssel und bestätige, dass das Backup gespeichert ist.
2. Tippe in den Einstellungen auf **Profil löschen**.
3. Sieh dir die Zusammenfassung dessen an, was gelöscht wird.
4. Gib unter **Profilname** den Profilnamen genau wie angezeigt ein und tippe dann auf **Profil löschen**. Das kann bis zu einer Minute dauern; lass White Noise daher geöffnet.

Erwartetes Ergebnis: Das Profil ist abgemeldet, und seine lokalen Daten sind von diesem iPhone entfernt. Wenn **Bereinigungsdetails** erscheint, ist ein Teil der Bereinigung fehlgeschlagen; dort steht, was möglicherweise noch vorhanden ist.

Wenn dieses Profil weitere verknüpfte Geräte hat, sagt die Warnung das: Diese Geräte behalten die Chats, in denen sie sind, und schließen das Entfernen dieses Geräts daraus ab.

## Wenn ein anderes Gerät die Verknüpfung mit diesem aufhebt

Wenn ein anderes deiner Geräte dieses iPhone entfernt, zeigt White Noise **Gerät nicht mehr verknüpft**. Dieses iPhone ist dann von diesem Profil abgemeldet und bekommt seine Nachrichten nicht mehr. **Von diesem Gerät entfernen** löscht das Profil und seine Chats von diesem iPhone. Tippe darauf, um sie zu entfernen, oder auf **Später**, um die lokale Kopie vorerst zu behalten.

Wenn du dich später erneut mit demselben Schlüssel anmeldest, fragt White Noise **Nicht mehr verknüpftes Profil entfernen?** Beim Entfernen wird die Kopie der Chats des Profils auf diesem Gerät gelöscht. Tippe auf **Entfernen und anmelden**, um fortzufahren, und [verknüpfe dieses iPhone](/docs/get-started/install/ios#link-this-iphone) danach erneut, wenn du deine Chats hier haben möchtest. Tippe auf **Abbrechen**, um abzubrechen.

Um alle Profile und alle White-Noise-Daten auf einmal zu entfernen, nutze **App-Daten löschen**; die Option ist unter „Datenschutz- und Sicherheitseinstellungen“ beschrieben.

## Siehe auch

- [Datenschutz- und Sicherheitseinstellungen](/docs/using/privacy/ios)
