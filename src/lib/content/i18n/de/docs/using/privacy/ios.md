# Datenschutz- und Sicherheitseinstellungen

Die meisten dieser Einstellungen findest du in den Einstellungen unter **Datenschutz & Sicherheit**.

## App-Sicherheit

- **Vertrauliche Inhalte ausblenden** blendet App-Inhalte im App-Umschalter aus und solange iOS eine Bildschirmaufnahme oder -freigabe erkennt. Normale Screenshots sind weiterhin möglich.
- **Face ID erforderlich**, **Touch ID erforderlich**, **Optic ID erforderlich** oder **Code erforderlich** sperrt White Noise, wenn du es verlässt. Der Schalter nennt die Methode, die dein iPhone bietet; als Ausweichmöglichkeit dient dein iPhone-Code. Richte zuerst einen iPhone-Code ein, sonst ist der Schalter nicht verfügbar.
- **Automatische Sperre** erscheint, sobald die Sperre eingeschaltet ist, und legt fest, wann White Noise sich sperrt. Die verfügbaren Zeiten findest du unter [iOS-Einstellungen](/docs/settings/ios#privacy--security).

<figure><a href="/docs/ios/privacy.svg"><img src="/docs/ios/privacy.svg" alt="Datenschutz &amp; Sicherheit mit den Schaltern für App-Sicherheit, den Steuerungen unter Media &amp; External Content, Blockierte Nutzer und Diagnose." loading="lazy" width="1206" height="2340" /></a><figcaption class="type-small">Datenschutz &amp; Sicherheit steuert App-Sicherheit, Media &amp; External Content, Blockierte Nutzer und Diagnose. In diesem Beispiel sind weder „Vertrauliche Inhalte ausblenden“ noch die App-Sperre aktiviert. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

## Medien und externe Inhalte

Wenn ein Bild, eine Link-Vorschau oder ein GIF vom Server einer anderen Person geladen wird, kann das diesem Server deine IP-Adresse verraten. Unter **Datenschutz & Sicherheit > Media & External Content** (Medien & externe Inhalte) legst du fest, wer automatisches Laden auslösen kann:

| Zeile | Was sie steuert |
|---|---|
| Chat Avatars (Chat-Avatare) | Profilfotos und wann Profil- und Gruppenbilder ohne Antippen erscheinen. Blockierte Profile und nicht angenommene Einladungen bleiben ausgeblendet. |
| Chat Attachments (Chat-Anhänge) | Für wessen Fotos, Audio, Videos und Dateien deine Einstellungen für **Automatischer Download** unter **Data & Storage** (Daten & Speicher) gelten. |
| Link Previews (Link-Vorschauen) | Wessen Link-Vorschauen in Chats automatisch geladen werden. Eine Vorschau teilt deine IP-Adresse mit der verlinkten Website und dem Bild-Host. |
| Remote GIFs (externe GIFs) | Wessen GIFs automatisch geladen werden. Das Laden eines GIFs teilt deine IP-Adresse und das angeforderte GIF mit GIPHY. |

Jede Zeile bietet **Aus** (zum manuellen Laden antippen), **Contacts** (Kontakte: Personen, denen du folgst, und angenommene Einzelchats) oder **Accepted Chats** (angenommene Chats: Kontakte sowie alle angenommenen Chats und Gruppen). Ausstehende Einladungen warten immer auf ein Antippen. Eine Änderung gilt sofort. **Reset to Defaults** (Auf Standard zurücksetzen) erscheint, nachdem du eine Zeile geändert hast, und stellt alle vier wieder her. Wenn du die ältere Einstellung für Link-Vorschauen oder externe GIFs ein- oder ausgeschaltet hattest, wird diese Wahl als **Accepted Chats** oder **Aus** übernommen.

## Blockierungsmodus

Wenn der iOS-Blockierungsmodus an ist, setzt White Noise die Standardwerte aller vier Zeilen auf **Aus** und zeigt darüber das Banner **Lockdown Mode Is On** (Blockierungsmodus ist aktiv). Zeilen, die du nicht geändert hast, laden Bilder, Anhänge, Link-Vorschauen und GIFs dann nur, wenn du sie antippst. Ohne Blockierungsmodus ist der Standard **Accepted Chats**.

Eine Zeile, die du selbst eingestellt hast, behält deine Wahl, egal ob der Blockierungsmodus an oder aus ist. Das Einschalten des Blockierungsmodus macht also keine Wahl rückgängig, die du vorher getroffen hast. Solange der Blockierungsmodus an ist, heißt die Schaltfläche zum Zurücksetzen **Reset to Lockdown Mode Defaults** (Auf Standards des Blockierungsmodus zurücksetzen). Auch **Data & Storage** weist darauf hin, dass automatische Downloads standardmäßig aus sind, solange der Blockierungsmodus an ist.

## Verknüpfte Geräte

Jedes mit deinem Profil verknüpfte Gerät kann in deinem Namen Nachrichten lesen und senden. Bestätige eine Verknüpfung nur, wenn du sie gestartet hast und das neue Gerät bei dir ist. White Noise kontaktiert dich nie, um dich zu bitten, ein Gerät zu verknüpfen oder Emojis zu vergleichen. Wenn **Möglicherweise hat jemand anderes deinen privaten Schlüssel** in der Chatliste oder unter **Einstellungen > Geräte** erscheint, prüfe dort **Zu prüfende Anmeldungen**. Siehe [Geräte](/docs/settings/ios#devices).

## Diagnose

Öffne **Diagnose & Verbesserungen**, um zu wählen, was du teilst, festzulegen, wie lange Protokolle aufbewahrt werden, oder Diagnoseprotokolle auf diesem Gerät zu löschen. Solange keine Auswahl gespeichert ist, erscheint in der Chatliste das Fenster **Hilf, White Noise zu verbessern**. Beide Optionen sind zunächst aus, und wenn du auf **Fertig** tippst, ohne sie zu ändern, stimmst du nichts zu. Siehe [iOS-Diagnose und lokale Protokolle](/docs/settings/ios/diagnostics).

## Blockierte Nutzer

Durch Blockieren werden die Nachrichten einer Person ausgeblendet, und du kannst ihr in direkten Chats nichts mehr senden. Der bestehende Verlauf bleibt erhalten. **Blockierte Nutzer** zeigt nur Initialen; beim Öffnen werden also keine Profilbilder blockierter Personen geladen.

1. Öffne **Blockierte Nutzer** unter **Datenschutz & Sicherheit**.
2. Wische über die Zeile der Person und tippe auf **Entsperren**.
3. Bestätige **Blockierung dieses Nutzers aufheben?** mit **Nutzer entsperren**.

Erwartetes Ergebnis: Ihre Nachrichten erscheinen wieder, und du kannst ihr schreiben.

## Benachrichtigungen und Link-Vorschauen

- Unter **Benachrichtigungen** nutzt **Native Push** ein allgemeines Aufwecksignal, um nach neuen Nachrichten zu suchen. Nachrichtendetails bleiben auf diesem iPhone. Ist nur **Lokale Benachrichtigungen** eingeschaltet, kommen Benachrichtigungen unter Umständen erst an, wenn White Noise aktiv ist.
- Link-Vorschauen zeigen den Titel und das Bild eines Links. Beim Laden einer Vorschau erfahren die verlinkte Website und die Seite, auf der ihr Bild liegt, deine IP-Adresse. Wessen Vorschauen geladen werden, legst du unter **Datenschutz & Sicherheit > Media & External Content** fest; siehe [Medien und externe Inhalte](#media-and-external-content).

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
