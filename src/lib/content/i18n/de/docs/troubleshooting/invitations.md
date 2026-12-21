# Einladungen

**Ergebnis:** Beide Personen sehen die Unterhaltung und können Nachrichten austauschen.

**Voraussetzungen:** White Noise ist bei beiden Personen installiert. Außerdem brauchst du den öffentlichen Schlüssel oder den Profillink der anderen Person; ihr QR-Code funktioniert ebenfalls.

Deinen öffentlichen Schlüssel kannst du bedenkenlos teilen. Halte deinen privaten Schlüssel geheim, auch in Gesprächen über die Fehlersuche.

## Diagnose

1. Prüfe die Identität. Vergleiche den eingegebenen `npub` mit dem, der im Profil der anderen Person angezeigt wird, über einen Kanal, dem du vertraust. Ein einziges verändertes Zeichen deutet auf ein anderes Konto hin. Unter iOS bedeutet **This invitation is paused until you confirm.** (Diese Einladung ist pausiert, bis du bestätigst.) oder **Inviting this contact is paused until you confirm.** (Das Einladen dieses Kontakts ist pausiert, bis du bestätigst.), dass der quantensichere Sicherheitsschlüssel des Kontakts fehlt oder sich geändert hat. Kläre das mit der Person, bevor du bestätigst; siehe [Warnungen zu Sicherheitsschlüsseln](/docs/using/groups/ios#security-key-warnings).
2. Bitte den Empfänger, White Noise zu öffnen und ein paar Minuten verbunden zu bleiben. Ein Konto muss das Schlüsselmaterial veröffentlichen, das andere brauchen, bevor es jemand einladen kann.
3. Prüfe die Relays. Alle in einer Unterhaltung brauchen einen gemeinsamen Weg, um Nachrichten auszutauschen. Wenn einer von euch eine eigene Relay-Liste nutzt, stelle sicher, dass ihr beide mindestens ein gemeinsames Relay erreichen könnt.
4. Prüfe die Einladungslisten beider Personen, bevor du eine weitere Unterhaltung beginnst. Nutze die Option für einen erneuten Versuch, falls White Noise eine anbietet. Unter Android zeigt eine empfangene Einladung **Annehmen** und **Ablehnen** oder **Einladung ausstehend**. Wenn dort **Einladung konnte nicht geprüft werden** steht, tippe auf **Erneut versuchen**. Wenn du neu beginnst, kann eine doppelte Unterhaltung entstehen.
5. Füge bei einem Agenten den öffentlichen Schlüssel des Agenten unter Neue Nachricht hinzu. Sende eine kurze Testnachricht von dem Konto, das du bei der Einrichtung autorisiert hast. Wenn der Agent stumm bleibt, prüfe, ob der Connector läuft und ob dein Konto auf seiner Liste erlaubter Absender steht.
6. In Gruppen mit 150 oder mehr Mitgliedern warnt Android, dass zusätzliche Einladungen möglicherweise nicht zuverlässig zugestellt werden. Prüfe, ob das neue Mitglied die Gruppe sieht, bevor du dich darauf verlässt.
7. Wenn du aus einer Gruppe entfernt wurdest, bitte einen Admin, dich erneut hinzuzufügen. Nachrichten, die gesendet wurden, während du nicht Mitglied warst, bleiben für dich unerreichbar.

## Erwartetes Ergebnis

Die Unterhaltung erscheint bei beiden Personen, und eine Testnachricht kommt an.

## Eskalation

Notiere die App-Version und die Plattform. Füge den Zeitpunkt der Einladung und alle Fehlermeldungen hinzu. Schwärze Schlüssel und Namen von Kontakten und folge dann [Ein Problem melden](/docs/troubleshooting/report-problem).
