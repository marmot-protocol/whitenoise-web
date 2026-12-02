# Datenschutz- und Sicherheitseinstellungen

Die meisten dieser Einstellungen findest du in den Einstellungen unter **Datenschutz & Sicherheit**.

## App-Sicherheit

- **Vertrauliche Inhalte ausblenden** blendet App-Inhalte im App-Umschalter aus und solange iOS eine Bildschirmaufnahme oder -freigabe erkennt. Normale Screenshots sind weiterhin möglich.
- **Face ID erforderlich**, **Touch ID erforderlich**, **Optic ID erforderlich** oder **Code erforderlich** sperrt White Noise, wenn du es verlässt. Der Schalter nennt die Methode, die dein iPhone bietet; als Ausweichmöglichkeit dient dein iPhone-Code. Richte zuerst einen iPhone-Code ein, sonst ist der Schalter nicht verfügbar.
- **Automatische Sperre** erscheint, sobald die Sperre eingeschaltet ist, und legt fest, wann White Noise sich sperrt. Die verfügbaren Zeiten findest du unter [iOS-Einstellungen](/docs/settings/ios#privacy--security).

<figure><a href="/docs/ios/privacy.svg"><img src="/docs/ios/privacy.svg" alt="Datenschutz & Sicherheit mit ausgeschalteten Optionen „Vertrauliche Inhalte ausblenden“ und „Face ID erforderlich“, dazu Diagnose und „App-Daten löschen“." loading="lazy" width="1206" height="2160" /></a><figcaption class="type-small">In diesem Beispiel sind weder „Vertrauliche Inhalte ausblenden“ noch die App-Sperre aktiviert. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

## Diagnose

Öffne **Diagnose & Verbesserungen**, um zu wählen, was du teilst, festzulegen, wie lange Protokolle aufbewahrt werden, oder Diagnoseprotokolle auf diesem Gerät zu löschen. Solange keine Auswahl gespeichert ist, erscheint in der Chatliste das Fenster **Hilf, White Noise zu verbessern**. Beide Optionen sind zunächst aus, und wenn du auf **Fertig** tippst, ohne sie zu ändern, stimmst du nichts zu. Siehe [iOS-Diagnose und lokale Protokolle](/docs/settings/ios/diagnostics).

## Blockierte Nutzer

Durch Blockieren werden die Nachrichten einer Person ausgeblendet, und du kannst ihr in direkten Chats nichts mehr senden. Der bestehende Verlauf bleibt erhalten.

1. Öffne **Blockierte Nutzer** unter **Datenschutz & Sicherheit**.
2. Wische über die Zeile der Person und tippe auf **Entsperren**.
3. Bestätige **Blockierung dieses Nutzers aufheben?** mit **Nutzer entsperren**.

Erwartetes Ergebnis: Ihre Nachrichten erscheinen wieder, und du kannst ihr schreiben.

## Benachrichtigungen und Link-Vorschauen

- Unter **Benachrichtigungen** nutzt **Native Push** ein allgemeines Aufwecksignal, um nach neuen Nachrichten zu suchen. Nachrichtendetails bleiben auf diesem iPhone. Ist nur **Lokale Benachrichtigungen** eingeschaltet, kommen Benachrichtigungen unter Umständen erst an, wenn White Noise aktiv ist.
- Unter **Erscheinungsbild** zeigen Link-Vorschauen den Titel und das Bild eines Links. Beim Laden einer Vorschau erfahren die verlinkte Website und die Seite, auf der ihr Bild liegt, deine IP-Adresse.

## Dein Profil ist öffentlich

Alle können deinen Namen, dein Foto und deine Bio sehen, auch Personen, die andere Apps im selben Netzwerk nutzen. Ein Spitzname ist völlig in Ordnung. Fotos können online bleiben, nachdem du sie entfernt hast.

## App-Daten löschen

> **Warnung:** „App-Daten löschen“ meldet jedes Profil ab und entfernt dauerhaft alle White-Noise-Daten von diesem iPhone, darunter Chats, Medien, Entwürfe, Schlüssel und Einstellungen. Das lässt sich nicht rückgängig machen. Sichere zuerst den privaten Schlüssel jedes Profils und vergewissere dich, dass jedes Backup gespeichert ist. Die aktuellen Anmeldebildschirme verlangen einen entschlüsselten privaten Schlüssel, der in diesen Anleitungen als `nsec` bezeichnet wird. Folge vor dem Löschen [Import eines verschlüsselten Backups](/docs/settings/identity#encrypted-backup-import) und vergewissere dich, dass eine vertrauenswürdige lokale Entschlüsselungsmethode den `nsec` jedes Profils liefert, während das vorhandene Profil angemeldet bleibt. Halte jedes verschlüsselte Backup und seine Passphrase bereit.

1. Tippe unter **Datenschutz & Sicherheit** bei **Gerätedaten** auf **App-Daten löschen**.
2. Gib die drei angezeigten Wörter genau wie geschrieben ein.
3. Bestätige.

Wenn du „Das Löschen wurde nicht abgeschlossen. Einige Daten sind möglicherweise noch vorhanden.“ siehst, lass diese Meldung geöffnet und notiere ihre Details. Wenn der Bildschirm eine Aktion zum Wiederholen oder Wiederherstellen anbietet, nutze diese. Wende dich andernfalls mit den Details an den Support, bevor du andere Schritte unternimmst, etwa die App zu löschen.

## Siehe auch

- [Dein Konto sichern und wiederherstellen](/docs/using/recovery/ios)
