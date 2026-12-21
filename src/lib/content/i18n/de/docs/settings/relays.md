# Relays

Über Relays veröffentlicht dein Profil Informationen, empfängt Chat-Einladungen und stellt Nachrichten zu. Jedes Profil hat eigene Relay-Einstellungen. Die Apps anderer Personen lesen deine veröffentlichten Relay-Listen, um herauszufinden, wo sie dich erreichen können. Wenn diese Listen fehlen, können Leute dich möglicherweise nicht einladen.

## Relay-Rollen

| Rolle | Android-Bezeichnung | iOS-Bezeichnung | Zweck |
|---|---|---|---|
| Posten | Wo ich poste (Profil) | Konto-Relays | Veröffentlicht dein Profil und deine Verbindungsinformationen. Änderungen werden als deine NIP-65-Relay-Liste veröffentlicht. |
| Empfangen | Wo ich empfange (Posteingang) | Posteingangs-Relays | Hierhin schicken dir andere Chat- und Gruppeneinladungen. Änderungen werden als deine Posteingangs-Relay-Liste veröffentlicht. |

Die unten beschriebenen Relay-Einstellungen für Android und iOS erfordern wss://-URLs. Zu den Relay-Einstellungen unter Windows und Linux siehe [Einstellungen unter Linux und Windows](/docs/settings/linux). Für macOS siehe [macOS-Einstellungen](/docs/settings/macos#relays).

## Android

<figure><a href="/docs/android/relays.svg"><img src="/docs/android/relays.svg" alt="Bildschirm Relays mit hervorgehobenen veröffentlichten Listen Wo ich poste und Wo ich empfange, fünf Profil-Relays und Relay hinzufügen." loading="lazy" width="1080" height="2160" /></a><figcaption class="type-small">Relay-Listen zeigt, ob Wo ich poste und Wo ich empfange veröffentlicht sind. Profil-Relays listet jedes Relay auf, das dieses Profil verwendet. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

Öffne **Einstellungen > Profil > Netzwerk-Relays**. **Relay-Listen** zeigt, ob deine Listen veröffentlicht sind, und **Profil-Relays** listet jedes Relay auf, das dieses Profil verwendet. Tippe auf ein Relay, um den Bildschirm **Relais** zu öffnen. Er zeigt die Adresse des Relays und unter **Verwenden für** seine Rollen.

### Ein Relay hinzufügen

1. Tippe auf **Relay hinzufügen**.
2. Gib eine eindeutige URL ein, die mit wss:// beginnt.
3. Wähle unter **Verwenden für** mindestens eine Rolle und speichere dann.

### Ein Relay entfernen

Öffne das Relay, tippe auf **Relay entfernen?** und bestätige. Dieses Profil verwendet das Relay nicht mehr, und bestehende Chats behalten ihre Relays. Wenn es das einzige Relay für eine Rolle ist, ist **Relay entfernen?** nicht verfügbar, und der Bildschirm bittet dich, zuerst ein weiteres Relay für diese Rolle hinzuzufügen.

### Relay-Listen

Der Status lautet „Veröffentlicht“, „Fehlt“ oder „Status nicht verfügbar“. **Veröffentlichte Listen aktualisieren** prüft den Status erneut. **Fehlende Listen veröffentlichen** veröffentlicht fehlende Listen, damit andere wissen, wo sie dich erreichen können. Falls die Veröffentlichung fehlschlägt, bleiben deine Relay-Einstellungen erhalten.

Ein Relay, das mit **Braucht Aufmerksamkeit** markiert ist, wurde mit einer Adresse importiert, die keine sichere wss://-Adresse ist oder die sich nicht verwenden lässt. Seine Rollenzuweisungen blieben beim Import erhalten. Füge einen sicheren Ersatz hinzu oder entferne das importierte Relay.

Ein importiertes .onion-Relay wird mit **Braucht Tor** markiert. White Noise verbindet sich nicht über Tor und überspringt dieses Relay. Wenn du die Listen hier bearbeitest, werden sie ohne dieses Relay erneut veröffentlicht.

### Zustellung von Einladungen

**Zustellung von Einladungen** prüft die Relays in deiner Liste **Wo ich empfange**. **Posteingangs-Relays prüfen** fragt jedes Relay nach deinen Einladungen, so wie es jemand tun würde, der dir eine Einladung sendet. Dabei ändert sich nichts. Bei jedem Relay steht anschließend **Posteingang bestätigt**, **Posteingang nicht bestätigt** oder **Posteingang abgelehnt**.

Wenn Einladungen dich möglicherweise nicht erreichen, erscheint eine Warnung wie **Nur ein Posteingangs-Relay** oder **Einige Posteingangs-Relays verweigern deinen Posteingang**. **Ersatz-Posteingangs-Relay hinzufügen**, **Posteingangs-Relay hinzufügen** und **Aus der Posteingangsliste entfernen** helfen dir, die Posteingangsliste zu korrigieren. Bis zur Bestätigung wird nichts veröffentlicht. Wenn ein Relay, das du aus der Posteingangsliste entfernst, auch unter **Wo ich poste** steht, bleibt es dort.

### Standardwerte wiederherstellen

> **Warnung:** **Standard-Relays wiederherstellen** ersetzt die Relay-Liste und die Rollenzuweisungen dieses Profils durch die Standardwerte, und deine eigenen Relays werden entfernt.

### Support-Chat

Für **Mit dem White-Noise-Team chatten** unter **Einstellungen > Hilfe & Support** braucht das Profil ein veröffentlichtes Empfangs-Relay. Wenn auf dem Support-Bildschirm **Profil-Relays benötigen Aufmerksamkeit** steht, tippe auf **Relays öffnen**.

## iOS

Das Bild zeigt einen früheren lokalen Build im iOS-Simulator, keine App-Store-Binärdatei. Siehe [Details zur iPhone-Aufnahme](/docs/compatibility#iphone).

<figure><a href="/docs/ios/relays.svg"><img src="/docs/ios/relays.svg" alt="iOS-Bildschirm Relais mit Konto-Relays und Posteingangs-Relays samt Schaltflächen „Relais hinzufügen“." loading="lazy" width="1206" height="2120" /></a><figcaption class="type-small">Konto-Relays und Posteingangs-Relays haben getrennte Listen. Das sind die Beispieladressen dieses synthetischen Profils, keine garantierten Standardwerte. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

Öffne **Einstellungen > Relais**. Ist die Liste leer, steht dort „Keine Relais veröffentlicht“.

1. Tippe in **Konto-Relays** oder **Posteingangs-Relays** auf **Relais hinzufügen**.
2. Gib eine Relay-URL ein, die mit wss:// beginnt, und tippe dann auf **Hinzufügen**.

Um ein Relay zu entfernen, wische es nach links und lösche es, oder tippe auf **Bearbeiten** und nutze die Steuerelemente zum Löschen. Jede Liste muss mindestens ein Relay behalten. Deshalb zeigt White Noise **Behalten Sie mindestens ein Relais.**, wenn du versuchst, das letzte zu entfernen.

**Veröffentlichte Relay-Listen** enthält die aufklappbaren Zeilen **NIP-65** und **Posteingang** mit den in der jeweiligen Liste veröffentlichten Relays und ihrer Anzahl. In der Fußzeile steht **Alle Relay-Listen sind veröffentlicht.**, oder sie nennt die fehlenden Listen und bittet dich, ein Relay hinzuzufügen, um sie zu veröffentlichen. Wenn der Bildschirm nicht geladen werden kann, tippe auf **Erneut versuchen**.

Wenn du dich anmeldest, prüft White Noise die Relay-Listen dieses Profils und kann Änderungen vorschlagen, bevor du fortfährst. Bei einem Relay, das zum Entfernen vorgeschlagen wird, kann ein Grund wie „Dieses Relay ist kostenpflichtig.“, „Dieses Relay verlangt eine Anmeldung, die White Noise nicht geben kann.“ oder „Dieses Relay ist nicht mehr in Betrieb.“ stehen. Wenn die Prüfung unvollständig war, erscheint beim Speichern des Vorschlags die Frage **Ohne vollständige Prüfung speichern?**. **Trotzdem speichern** veröffentlicht die Änderung, und fehlerhafte Relays darin könnten verhindern, dass andere dich finden oder deinen Posteingang erreichen. Wenn ein Relay die Prüfung begrenzt, warte einen Moment und versuche es erneut.

## Einladungsschlüssel

Einladungsschlüssel, auch Schlüsselpakete genannt, werden auf Relays veröffentlicht, damit andere dich zu Gruppen hinzufügen können. Siehe [Identität und Schlüssel](/docs/settings/identity) sowie Gruppen für [Android](/docs/using/groups/android), [iOS](/docs/using/groups/ios), [macOS](/docs/using/groups/macos) oder [Windows und Linux](/docs/using/groups/linux).
