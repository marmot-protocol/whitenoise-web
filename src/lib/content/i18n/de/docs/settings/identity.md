# Identität, Schlüssel und Abmelden

Dein Profil wird durch ein Schlüsselpaar identifiziert. Teile deinen **öffentlichen Schlüssel**, damit Leute dich finden und sich mit dir verbinden können. Wer deinen **privaten Schlüssel** hat, kann dein Profil nutzen, und White Noise kann ihn nicht für dich wiederherstellen.

Die folgenden Verfahren gelten für Android und iOS. Unter Windows und Linux nutze [Konto sichern und wiederherstellen](/docs/using/recovery/linux) für Tresor-Passwörter, Identitätsschlüssel und die Grenzen des Backups sowie [Dein Profil](/docs/using/profiles/linux) zum Abmelden oder Löschen eines Kontos. Nutze das Backup-Verfahren für Handys nicht, um einen Windows- oder Linux-Tresor wiederherzustellen. Unter macOS nutze [Konto sichern und wiederherstellen](/docs/using/recovery/macos) und [Dein Profil](/docs/using/profiles/macos#sign-out).

> **Wichtig:** Dein privater Schlüssel stellt nur deine Identität wieder her. Nach einem Löschen sind frühere Gruppen, Nachrichten und Medien auf diesem Gerät weg, auch wenn du dich mit demselben Schlüssel erneut anmeldest, und du brauchst neue Einladungen, um den Gruppen wieder beizutreten. Siehe Wiederherstellung für [Android](/docs/using/recovery/android) oder [iOS](/docs/using/recovery/ios).

## Import eines verschlüsselten Backups

White Noise exportiert Identitäts-Backups als NIP-49-Zeichenketten `ncryptsec1`, die durch deine Passphrase geschützt sind. Die aktuellen Anmeldebildschirme verlangen einen entschlüsselten privaten Schlüssel, der in diesen Anleitungen als `nsec` erscheint. Bevor du eine Identität oder ihre App-Daten löschst, lass das bestehende Profil auf seinem Gerät angemeldet und halte das `ncryptsec1`-Backup und seine Passphrase bereit. Frage die Maintainer der Laufzeitumgebung oder der App nach einer vertrauenswürdigen Methode, NIP-49 lokal zu entschlüsseln, und vergewissere dich, dass sie deinen `nsec` liefert, bevor du irgendetwas entfernst. Bewahre Schlüssel und Passphrase auf Geräten auf, denen du vertraust; meide Online-Konverter und Web-Uploads.

## Einladungsschlüssel

Einladungsschlüssel, auch Schlüsselpakete genannt, werden auf deinen Relays veröffentlicht, damit andere dich zu Gruppen hinzufügen können. Du brauchst mindestens einen veröffentlichten Einladungsschlüssel, um neue Gruppeneinladungen zu erhalten. Schalte unter iOS zuerst **Entwicklerwerkzeuge** ein, öffne dann **Entwicklerwerkzeuge > Schlüsselpakete** und tippe auf **Neues Schlüsselpaket veröffentlichen**. Öffne unter Android **Einstellungen** > **Hilfe & Support** > **Entwicklertools** > **Schlüsselpaket-Verwaltung** und nutze **Neues Schlüsselpaket veröffentlichen**; **Schlüsselpakete aktualisieren** veröffentlicht das aktuelle Schlüsselpaket erneut, ohne es zu ersetzen, und **Schlüsselpaket löschen** veröffentlicht ein Löschereignis und entfernt dieses Paket aus dem lokalen Cache. Android führt Schlüsselpakete unter **Dieses Gerät** und **Weitere Schlüsselpakete** auf. Jedes Paket ist als **Veröffentlicht** oder **Nicht veröffentlicht** und als **Quantensicher** oder **Klassisch** gekennzeichnet. Wenn auf diesem Gerät ein quantensicheres Schlüsselpaket veröffentlicht ist, zeigt die Profilzeile oben in den Android-**Einstellungen** den Hinweis **Bereit für Quantensicherheit**. Unter macOS zeigt **Entwicklerwerkzeuge > Schlüsselpakete** aktive Plätze und den Relay-Ereignisverlauf an und ermöglicht es dir, über **Aktualisieren** von den Relays abzurufen. Siehe Gruppen für [Android](/docs/using/groups/android), [iOS](/docs/using/groups/ios) oder [macOS](/docs/using/groups/macos).

## Android: Profilschlüssel

Öffne **Einstellungen** > **Profil** > **Profilschlüssel**. Die Kopfzeile zeigt, ob das Profil **Lokale Signierung** oder **Externer Signierer** verwendet. Sie zeigt auch, ob die Kontositzung läuft, zusammen mit dem Verbindungsstatus.

- **Öffentlicher Schlüssel**: **Öffentlichen Schlüssel kopieren** kopiert deinen öffentlichen Schlüssel.
- **Privater Schlüssel** (nur bei lokaler Signierung): **Privaten Schlüssel anzeigen** zeigt den Schlüssel an, ohne ihn zu kopieren, und **Privaten Schlüssel kopieren** kopiert ihn. Beim Anzeigen oder Exportieren des privaten Schlüssels fragt die App nach deiner Geräte-Bildschirmsperre oder biometrischen Bestätigung, sofern eine eingerichtet ist. White Noise löscht diese Kopie nach etwa 60 Sekunden aus der Zwischenablage, es sei denn, du kopierst vorher etwas anderes, und Android kann das Löschen verspätet ausführen.
- Wenn du dich mit Amber oder einer externen Signier-App angemeldet hast, verwahrt diese Signier-App den privaten Schlüssel, also verwalte Backups dort.

### Den privaten Schlüssel exportieren

1. Tippe auf dem Bildschirm **Profilschlüssel** unter **Exportieren** auf **Verschlüsselten privaten Schlüssel exportieren**.
2. Gib zweimal ein langes, einmaliges Passwort ein. Die App zeigt seine Stärke, und du brauchst dieses Passwort, um die verschlüsselte Datei zu öffnen.
3. Tippe auf **Exportieren**, um eine Datei zu speichern, oder auf **Backup anzeigen**, um es zu kopieren oder zu exportieren. Die Vorschau wird nach 30 Sekunden oder beim Verlassen des Bildschirms ausgeblendet.

**nsec exportieren** öffnet **Bewahre deinen privaten Schlüssel sicher auf**, wo du den Rohschlüssel als ungeschützte Klartextdatei teilst oder speicherst. Dabei wird der Schlüssel gegenüber der App offengelegt, die du auswählst. Ein verschlüsseltes Backup oder ein vertrauenswürdiger Passwortmanager ist sicherer. Wenn der Export abläuft, kehre zu den Profilschlüsseln zurück und beginne von vorn; es wurden keine Schlüsseldaten geschrieben. Siehe [Konto sichern und wiederherstellen](/docs/using/recovery/android).

### Abmelden

**Abmelden** steht unten in den **Einstellungen** und unter **Kontositzung** in den Profilschlüsseln.


- **Bleibt auf diesem Gerät:** Deine Gruppen, dein Nachrichtenverlauf und deine Textentwürfe bleiben erhalten. Ungesendete Sprachnachrichten werden gelöscht. Das Profil bleibt auf diesem Gerät verfügbar, sodass du dich über die Kontoauswahl wieder anmelden kannst.
- **Was sich ändert:** Benachrichtigungen für dieses Konto enden, und temporäre App-Daten werden gelöscht.
- **Einladungsschlüssel von Relays entfernen**: Standardmäßig an. Versucht, sie zu entfernen, damit du keine neuen Gruppeneinladungen erhältst, während du abgemeldet bist. Schalte es aus, um sie veröffentlicht zu lassen.

Wenn die App sagt, dass einige Einladungsschlüssel möglicherweise noch auf Relays liegen, bist du abgemeldet, aber diese Schlüssel sind möglicherweise weiterhin veröffentlicht.

### Abmelden und löschen

> **Warnung:** Dadurch werden die Nachrichten und Gruppenverschlüsselungsdaten dieses Kontos dauerhaft gelöscht und sein Anmeldeschlüssel wird von diesem Gerät entfernt. Seine veröffentlichten Einladungsschlüssel werden ebenfalls von Relays entfernt. Du kannst dich mit demselben Schlüssel wieder anmelden, aber frühere Gruppen, Nachrichten und Medien sind von diesem Gerät weg. Sichere zuerst deinen privaten Schlüssel.

1. Tippe in **Profilschlüssel** unter **Kontositzung** auf **Abmelden & löschen**, sobald du deinen privaten Schlüssel zuverlässig gesichert hast.
2. Gib WIPE in das Bestätigungsfeld ein und tippe dann auf **Löschen**.
3. Die App verlässt deine Gruppen und entfernt deine Einladungsschlüssel. Danach löscht sie die lokalen Daten und meldet, wie viele Gruppen verlassen und wie viele Schlüssel entfernt wurden.

Wenn das Ergebnis **Lokale Daten nur unvollständig gelöscht** lautet, können noch Daten auf dem Gerät verbleiben.

Um alle Profile und alle White-Noise-Daten auf einem Android-Gerät auf einmal zu entfernen, siehe [Alle App-Daten löschen](/docs/settings/android#erase-all-app-data).

## iOS: Profilschlüssel

Öffne **Einstellungen > Profilschlüssel**. **Öffentlicher Schlüssel** zeigt nur deinen npub, mit einer Schaltfläche zum Kopieren. Unter **Privater Schlüssel** fragen **Privaten Schlüssel anzeigen** und **Privaten Schlüssel kopieren** jeweils nach einer Bestätigung und zeigen dann den Klartextschlüssel an oder kopieren ihn. Damit wird der Schlüssel dauerhaft als unsicher gehandhabt markiert.

Unter **Privaten Schlüssel sichern**:

- **Mit Passwort sichern** öffnet das Blatt **Verschlüsselter privater Schlüssel**. Gib ein **Passwort** mit mindestens 12 Zeichen ein und wiederhole es unter **Passwort bestätigen**. Tippe dann auf **Exportieren**, um ein ncryptsec1-Backup zu teilen. Du brauchst dieses Passwort, um das Backup zu öffnen, und White Noise speichert es nie. Eine Anzeige bewertet das Passwort als grobe Orientierung mit **Schwach**, **Mittel** oder **Stark**. **Exportieren** bleibt nicht verfügbar, bis das Passwort lang genug ist und beide Felder übereinstimmen.
- **Ohne Passwort sichern** fragt **Ohne Passwort exportieren?**. Tippe auf **Schlüssel exportieren**, um den Klartextschlüssel zu teilen; er wird dann dauerhaft als unsicher gehandhabt markiert.

## iOS: Abmelden und Profil löschen

Beide Aktionen stehen unten auf dem Hauptbildschirm der Einstellungen und gelten für das aktive Profil.

- **Abmelden** öffnet ein Blatt. Wenn **Lokale Daten löschen** aus ist, bleiben dieses Profil und seine lokalen Daten auf diesem Gerät, und seine Schaltfläche **Anmelden** in der Liste **Bereit zum Anmelden** auf dem Willkommensbildschirm verlangt weiterhin seinen privaten Schlüssel. **Mit einem anderen Konto anmelden** verwendet einen anderen Schlüssel. Wenn **Lokale Daten löschen** an ist, werden die Chats, Medien und der geheime Schlüssel dieses Profils von diesem Gerät gelöscht. Wenn du [verknüpfte Geräte](/docs/settings/ios#devices) hast, behalten sie die Chats, in denen sie sind, und schließen das Entfernen dieses Geräts daraus ab; alle anderen Chats verlässt du. Ohne verknüpfte Geräte verlässt du deine Gruppen. Gib den Profilnamen ein und tippe dann auf **Abmelden und Daten löschen**.
- **Profil löschen** ist das iOS-Gegenstück zu **Abmelden & löschen** unter Android. Es meldet dich ab und entfernt die Chats, Medien, Entwürfe, den geheimen Schlüssel und die lokalen Einstellungen dieses Profils dauerhaft von diesem Gerät. Wenn du [verknüpfte Geräte](/docs/settings/ios#devices) hast, behalten sie die Chats, in denen sie sind, und schließen das Entfernen dieses Geräts daraus ab; alle anderen Chats verlässt du. Ohne verknüpfte Geräte verlässt du deine Gruppen. Deine anderen Profile bleiben unberührt. Gib den Profilnamen genau ein, um zu bestätigen. Wenn es fehlschlägt, zeigt der Bildschirm „Profil konnte nicht gelöscht werden“.

Das Verlassen von Chats kann bis zu einer Minute dauern, also lass White Noise geöffnet, bis es fertig ist. Mit verknüpften Geräten schließen deine anderen Geräte das Entfernen dieses Geräts in etwa 30 Sekunden ab. Wenn **Bereinigungsdetails** erscheint, wurde ein Teil der Bereinigung nicht abgeschlossen, und der Bildschirm listet auf, was entfernt wurde und was verbleiben kann. Wenn deine anderen Geräte nicht erreichbar waren, führen sie dieses Gerät möglicherweise weiter auf, bis du es auf einem von ihnen entfernst.

Ein anderes deiner Geräte kann die Verknüpfung mit diesem Gerät aufheben; dieses Gerät bekommt dann keine Nachrichten des Profils mehr. Siehe [Geräte](/docs/settings/ios#devices). Wenn du dich auf diesem Gerät erneut bei diesem Profil anmeldest, fragt die App **Nicht mehr verknüpftes Profil entfernen?**. **Entfernen und anmelden** löscht die Kopie der Chats des Profils auf diesem Gerät und meldet dich erneut an; danach kannst du dieses Gerät neu verknüpfen.

> **Warnung:** Wenn du dich nach dem Löschen eines Profils oder seiner lokalen Daten mit demselben Schlüssel wieder anmeldest, bleibt deine Identität erhalten, aber frühere Gruppen, Nachrichten oder Medien werden auf diesem Gerät nicht wiederhergestellt. Ohne ein anderes verknüpftes Gerät, das diese Chats noch hat, brauchst du neue Gruppeneinladungen. Verschlüsselte Nachrichten, die bereits an andere Mitglieder zugestellt wurden, und Kopien auf unabhängigen Relays bleiben, wo sie sind.

> **Warnung:** Sichere den privaten Schlüssel jedes Profils und bestätige für jedes verschlüsselte Backup eine funktionierende lokale Wiederherstellungsmethode, bevor du alle App-Daten löschst.

**App-Daten löschen** unter Datenschutz & Sicherheit entfernt jedes Profil und alle lokalen Daten vom iPhone. Siehe [iOS-Einstellungen](/docs/settings/ios).
