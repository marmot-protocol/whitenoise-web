# Benachrichtigungen

Erlaube Hinweise, wähle, wie White Noise nach Nachrichten sucht, und lege fest, was in Benachrichtigungen erscheint. Öffne **Einstellungen** und dann **Benachrichtigungen**.

## Benachrichtigungen erlauben

Wenn iOS noch nicht gefragt hat, zeigt der Bildschirm **Erlaube Benachrichtigungen, um diese Optionen zu nutzen.** mit einem Button **Benachrichtigungen erlauben**.

1. Tippe auf **Benachrichtigungen erlauben**.
2. Akzeptiere die Berechtigungsabfrage von iOS.

Erwartetes Ergebnis: Die Benachrichtigungsoptionen werden verfügbar.

Wenn der Bildschirm **Benachrichtigungen sind aus** zeigt, tippe auf **Einstellungen öffnen**, schalte in den iOS-Einstellungen Benachrichtigungen für White Noise ein und kehre dann zurück.

<figure><a href="/docs/ios/notifications.svg"><img src="/docs/ios/notifications.svg" alt="„Benachrichtigungen sind aus“ mit „Einstellungen öffnen“ und abgeblendeten Optionen für die Benachrichtigungsvorschau." loading="lazy" width="1206" height="2340" /></a><figcaption class="type-small">Wenn iOS-Benachrichtigungen aus sind, erlaube sie über „Einstellungen öffnen“. Die Vorschauoptionen bleiben nicht verfügbar, bis lokale Benachrichtigungen zugestellt werden können. Dieses Bild zeigt keine Push-Zustellung. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

## Wählen, wie Nachrichten ankommen

Unter **Aktuelles Profil** hat jedes Profil seine eigenen Optionen:

- **Lokale Benachrichtigungen** zeigt Benachrichtigungen zu Nachrichten auf diesem iPhone an. Ist Native Push ausgeschaltet, kommen sie unter Umständen erst an, wenn White Noise aktiv ist.
- **Native Push** nutzt ein allgemeines Aufwecksignal, damit White Noise im Hintergrund nach neuen Nachrichten suchen kann, und hilft dabei, dass Benachrichtigungen auch ankommen, wenn White Noise geschlossen ist. Nachrichtendetails bleiben auf diesem iPhone.

Um benachrichtigt zu werden, während White Noise im Hintergrund ist, schalte beide Schalter ein. Wenn **Die Einrichtung nativer Push-Mitteilungen ist unvollständig.** erscheint, tippe darunter auf **Erneut versuchen**.

## Erwähnungen in stummgeschalteten Chats

Wenn **Erwähnungen in stummgeschalteten Chats** eingeschaltet ist, wirst du weiterhin benachrichtigt, wenn dich jemand in einem stummgeschalteten Chat erwähnt, auch in Chats, die auf **Nichts** gesetzt sind. Die Einstellung gilt für alle Profile auf diesem Gerät. Schalte sie aus, damit stummgeschaltete Chats völlig still bleiben.

## Vorschau auf dem Sperrbildschirm

Unter **Alle Profile auf diesem Gerät** gilt die **Benachrichtigungsvorschau** für jedes Profil. Wähle **Absender und Nachricht**, **Nur Absender** oder **Allgemein**; die Beispielzeile zeigt, was jeder Modus anzeigt. Wähle eine sparsamere Vorschau, wenn andere Personen dein Telefon sehen können. Eine Erwähnung in einer Vorschau zeigt den Namen der Person oder einen gekürzten npub, wenn der Name unbekannt ist.

Wenn die Verknüpfung dieses iPhones mit einem Profil aufgehoben wird, entfernt White Noise die Benachrichtigungen dieses Profils von diesem iPhone. Benachrichtigungen deiner anderen Profile bleiben erhalten.

Vorschau- und Erwähnungsoptionen bleiben nicht verfügbar, bis **Lokale Benachrichtigungen** eingeschaltet und iOS-Benachrichtigungen erlaubt sind.

## Entwicklerwerkzeuge

Nachdem du **Entwicklerwerkzeuge** unter **Einstellungen > Entwicklerwerkzeuge** eingeschaltet hast, zeigt der Benachrichtigungsbildschirm auch einen Bereich **Entwickler**. Er zeigt den Status von APNS-Token und Push-Server und bietet **APNS-Token anfordern**, **APNS-Token aktualisieren** und **Native Registrierung synchronisieren** zur Diagnose der Push-Registrierung. Die normale Einrichtung von Benachrichtigungen braucht nur die oben genannten Optionen.

## Wenn Benachrichtigungen verspätet ankommen oder fehlen

1. Vergewissere dich in den iOS-Einstellungen, dass Benachrichtigungen für White Noise erlaubt sind.
2. Prüfe, ob **Lokale Benachrichtigungen** für das aktuelle Profil eingeschaltet ist.
3. Schalte **Native Push** ein, damit Prüfungen im Hintergrund laufen können.
4. Öffne White Noise. Wartende Nachrichten kommen an, während die App aktiv ist.

## Siehe auch

- [Medien und Downloads unter iOS](/docs/using/media/ios)
- [Benachrichtigungen unter Android](/docs/using/notifications/android)
