# Dein Konto sichern und wiederherstellen

Mit deinem privaten Schlüssel meldest du dich wieder bei diesem Profil an, und nur du besitzt ihn. White Noise kann ihn nicht für dich wiederherstellen; sichere ihn daher, bevor du dich abmeldest, ein Konto löschst oder das Telefon wechselst.

## Was ein Schlüssel-Backup wiederherstellt

Ein Backup des privaten Schlüssels stellt deine Identität wieder her: dein Profil und die Möglichkeit, dich als du selbst anzumelden. Der Nachrichtenverlauf und der Gruppenverschlüsselungsstatus (MLS) liegen auf dem Gerät, auf dem sie entstanden sind, und sind nicht im Backup enthalten. Wenn du nur mit deinem Schlüssel auf ein neues Telefon umziehst, zieht deine Identität mit, und deine Unterhaltungen bleiben auf dem alten Gerät. Um von einem neuen Gerät aus Gruppen wieder beizutreten, bitte die Mitglieder, dich erneut einzuladen.

Wenn du auf dem alten Telefon noch angemeldet bist, verknüpfe stattdessen das neue Telefon. Melde dich auf dem neuen Telefon an, wähle **Dieses Gerät verknüpfen** und bestätige die Emojis auf dem alten Telefon. Deine Geräte fügen dann das neue Telefon zu den Chats hinzu, denen dieses Konto schon angehört. Siehe [Verknüpfte Geräte](/docs/using/devices/android). Wenn [Verlaufssicherungen](/docs/settings/android#history-backups) aktiviert sind, kannst du mit separaten Wiederherstellungswörtern auch frühere Nachrichten in Chats wiederherstellen, denen das neue Telefon beigetreten ist.

## Import eines verschlüsselten Backups

White Noise exportiert Identitäts-Backups als NIP-49-`ncryptsec1`-Zeichenfolgen, die mit deiner Passphrase geschützt sind. Die aktuellen Anmeldebildschirme verlangen einen entschlüsselten privaten Schlüssel, der in diesen Anleitungen als `nsec` bezeichnet wird. Bevor du eine Identität oder ihre App-Daten löschst, lass das vorhandene Profil auf seinem Gerät angemeldet und halte das `ncryptsec1`-Backup und seine Passphrase bereit. Frage die Verantwortlichen der Laufzeitumgebung oder der App nach einer vertrauenswürdigen Methode, NIP-49 lokal zu entschlüsseln, und bestätige, dass sie deinen `nsec` liefert, bevor du etwas entfernst. Bewahre den Schlüssel und die Passphrase nur auf Geräten auf, denen du vertraust; vermeide Online-Konverter und Web-Uploads.

## Deinen privaten Schlüssel sichern

<figure><a href="/docs/android/backup-dialog.svg"><img src="/docs/android/backup-dialog.svg" alt="Dialog „Verschlüsselter privater Schlüssel“ mit leeren Feldern für Passwort und Bestätigung." loading="lazy" width="360" height="416" /></a><figcaption class="type-small">Verwende ein langes, einmaliges Passwort und bestätige es, bevor du deinen verschlüsselten privaten Schlüssel exportierst. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

Alle Aktionen mit dem privaten Schlüssel unter **Profilschlüssel**, also Anzeigen, Kopieren und beide Exportarten, verlangen zuerst die Bildschirmsperre oder eine biometrische Bestätigung. Dabei steht **Bestätige deine Identität für den Zugriff auf deinen privaten Schlüssel**. Falls dein Telefon keine Bildschirmsperre hat, zeigt die App **Richten Sie zuerst in den Android-Einstellungen eine Bildschirmsperre ein.** an.

Wenn du das Profil mit **Registrieren** auf diesem Telefon erstellt hast, zeigt die Chatliste **Speichere deinen privaten Schlüssel** an, sobald du einen Chat hast. **Schlüssel speichern** öffnet **Profilschlüssel**. **Nicht jetzt** blendet den Hinweis dauerhaft aus. Er verschwindet auch, nachdem du den Schlüssel kopiert oder exportiert hast.

1. Gehe zu **Einstellungen** > **Profil** > **Profilschlüssel**.
2. Tippe unter **Exportieren** auf **Verschlüsselten privaten Schlüssel exportieren**.
3. Gib ein **Passwort** ein und wiederhole es in **Passwort bestätigen**. Wähle ein langes, einmaliges Passwort; die Anzeige **Stärke** bewertet es von **Zu kurz** bis **Starke Passphrase**. Du brauchst dieses Passwort, um die Datei zu öffnen.
4. Tippe auf **Exportieren**, um das Backup in einer Datei deiner Wahl zu speichern, oder auf **Backup anzeigen**, um es zuerst anzusehen.
5. Schließe das Speichern am gewählten Dateiort ab.

Erwartetes Ergebnis: eine verschlüsselte Backup-Datei am gewählten Ort. Das Backup ist erst vorhanden, wenn es dort tatsächlich gespeichert wurde; prüfe also, ob es dort liegt. Bewahre das Passwort getrennt vom Backup auf, denn du brauchst beides zum Wiederherstellen.

**Backup anzeigen** öffnet **Ihr verschlüsseltes Backup** mit **Kopieren** und **Exportieren**. Die Vorschau wird nach 30 Sekunden oder beim Verlassen des Bildschirms ausgeblendet. Ein kopiertes Backup wird nach etwa einer Minute aus der Zwischenablage gelöscht.

### Rohen privaten Schlüssel kopieren oder exportieren

Wer deinen privaten Schlüssel hat, kontrolliert dein Profil, und der Schlüssel lässt sich weder wiederherstellen noch zurücksetzen. Nutze das verschlüsselte Backup oder bewahre den rohen Schlüssel nur in einem vertrauenswürdigen Passwortmanager auf.

- **Privaten Schlüssel anzeigen** zeigt den Schlüssel auf diesem Bildschirm an, ohne ihn zu kopieren oder zu teilen. Der Schlüssel wird nach 30 Sekunden oder beim Verlassen des Bildschirms wieder ausgeblendet.
- **Privaten Schlüssel kopieren** kopiert ihn als vertraulich markiert in die Zwischenablage. White Noise löscht ihn nach etwa 60 Sekunden, auch wenn du den Bildschirm verlässt. Das Löschen entfällt, wenn du in der Zwischenzeit etwas anderes kopierst. Android löscht sie möglicherweise etwas verspätet; füge den Schlüssel daher sofort ein und verlasse dich nicht auf den Timer.
- **nsec exportieren** öffnet **Bewahre deinen privaten Schlüssel sicher auf**. Wähle **Teilen**, um den Klartext-Schlüssel an eine App deiner Wahl zu senden, oder **nsec exportieren**, um ihn als Klartextdatei ohne Passwort zu speichern. Beim Teilen wird der Schlüssel der gewählten App offengelegt.

Du kannst denselben privaten Schlüssel nutzen, um dich bei anderen Nostr-Apps als dieselbe Identität mit demselben öffentlichen Schlüssel anzumelden. Gib ihn nur Apps, denen du zutraust, ihn zu verwahren, oder bewahre ihn in einer Signer-App wie Amber auf, die für andere Apps signiert, ohne ihnen den Schlüssel zu geben.

Wenn unter **Profilschlüssel** der Hinweis **Mit Amber angemeldet** steht, verwahrt Amber den privaten Schlüssel des Profils. Verwalte Backups in Amber. Steht dort **Mit einer Remote-App eingeloggt**, verwahrt deine Signier-App den Schlüssel und genehmigt jede Aktion. Sichere den Schlüssel in dieser App.

### Wenn ein Export abbricht

- **Export abgelaufen**: Kehre zu **Profilschlüssel** zurück und beginne erneut. Es wurden keine Schlüsseldaten geschrieben.
- **Datei konnte nicht gespeichert werden**: Wähle einen anderen Ort und versuche es erneut.
- **Teilen konnte nicht geöffnet werden**: Wähle eine andere App oder speichere den Schlüssel stattdessen in einer Datei.

## Abmelden

Sichere zuerst deinen privaten Schlüssel, falls du das noch nicht getan hast. Tippe in **Einstellungen** oder unter **Profilschlüssel** im Abschnitt **Kontositzung** auf **Abmelden**. Beim Abmelden bleiben die lokalen Kontodaten auf dem Gerät, einschließlich Gruppen, Nachrichtenverlauf und Textentwürfen, sowie die gespeicherten Anmeldedaten. Solange du abgemeldet bist, erhältst du keine Benachrichtigungen für dieses Konto. Temporäre Daten werden entfernt. Ungesendete Sprachnachrichten werden gelöscht. Melde dich über die Kontoauswahl wieder an, um zurückzukehren.

Das Abmeldefenster hat einen Schalter **Einladungsschlüssel von Relays entfernen**, der zunächst eingeschaltet ist. Solange er eingeschaltet ist, entfernt das Abmelden deine veröffentlichten Einladungsschlüssel von Relays, sodass dich niemand zu neuen Gruppen einladen kann, bis du dich wieder anmeldest. Schalte ihn aus, wenn sie veröffentlicht bleiben sollen.

Ein Hinweis, dass einige Einladungsschlüssel noch auf Relays liegen könnten, bedeutet: Die Abmeldung ist abgeschlossen, die Bereinigung der Relays aber nicht.

## Abmelden und löschen

> **Warnung:** **Abmelden & löschen** löscht dauerhaft die Nachrichten und Gruppenverschlüsselungsdaten dieses Kontos, entfernt seinen Anmeldeschlüssel von diesem Gerät und entfernt seine veröffentlichten Einladungsschlüssel von Relays. Du kannst dich später mit demselben Schlüssel wieder anmelden. Frühere Gruppen, Nachrichten und Medien sind von diesem Gerät endgültig weg, und für den erneuten Beitritt zu Gruppen brauchst du neue Einladungen.

1. Sichere zuerst deinen privaten Schlüssel und bestätige, dass das Backup gespeichert ist.
2. Tippe unter **Kontositzung** auf **Abmelden & löschen** und sieh dir **Was gelöscht wird** an.
3. Tippe auf **Abmelden & löschen**, um fortzufahren.
4. Gib im Feld **Bestätigung** WIPE ein und tippe dann auf **Löschen**.

Erwartetes Ergebnis: Die Anzeige zeigt erst, wie die App Gruppen verlässt und Einladungsschlüssel entfernt, dann, wie sie lokale Daten löscht. Am Ende steht **Konto von diesem Gerät gelöscht**. Das kann bis zu einer Minute dauern. Lass White Noise bis zum Abschluss geöffnet.

Wenn etwas nicht abgeschlossen wurde, zeigt die App **Löschen mit … Problemen abgeschlossen** und die Anzahl der Probleme an. In der Liste kann auch stehen, dass deine anderen Geräte das Entfernen aus einigen Chats beenden müssen oder dass sie nicht gebeten werden konnten, dieses Gerät abzumelden. In diesem Fall führen sie es möglicherweise noch auf, bis du es von einem der anderen Geräte entfernst.

Wenn das Ergebnis **Lokale Daten nur unvollständig gelöscht** oder **Konto konnte nicht gelöscht werden** zeigt, lies die Ergebnisliste und notiere, was sie meldet, bevor du auf **Schließen** tippst. Nutze eine Wiederherstellungsaktion nur, wenn die App ausdrücklich eine anbietet. Wende dich dann mit diesen Angaben an den Support. Verzichte auf eine Neuinstallation, das Leeren des App-Speichers oder einen neuen Löschversuch, bis der Support dazu rät, denn wiederholte zerstörerische Schritte können es erschweren, den verbleibenden Zustand zu klären.

## Siehe auch

- [Datenschutz- und Sicherheitseinstellungen](/docs/using/privacy/android)
