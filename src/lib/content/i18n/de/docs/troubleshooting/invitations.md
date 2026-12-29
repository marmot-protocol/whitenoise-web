# Einladungen

**Ergebnis:** Beide Personen sehen die Unterhaltung und können Nachrichten austauschen.

**Voraussetzungen:** White Noise ist bei dir und der Person installiert, der du schreiben möchtest. Außerdem brauchst du ihren öffentlichen Schlüssel oder Profillink; ihr QR-Code funktioniert ebenfalls.

Deinen öffentlichen Schlüssel kannst du bedenkenlos teilen. Halte deinen privaten Schlüssel geheim, auch in Gesprächen über die Fehlersuche.

## Diagnose

1. Prüfe, wem du schreibst. Vergleiche den eingegebenen `npub` über einen Kanal, dem du vertraust, mit dem Schlüssel im Profil der anderen Person. Ein einziges abweichendes Zeichen verweist auf ein anderes Konto. Unter iOS bedeutet **This invitation is paused until you confirm.** (Diese Einladung ist pausiert, bis du bestätigst.) oder **Inviting this contact is paused until you confirm.** (Das Einladen dieses Kontakts ist pausiert, bis du bestätigst.), dass der quantensichere Sicherheitsschlüssel des Kontakts fehlt oder sich geändert hat. Frag zuerst direkt bei der Person nach, bevor du bestätigst; siehe [Warnungen zu Sicherheitsschlüsseln](/docs/using/groups/ios#security-key-warnings).
2. Bitte dein Gegenüber, White Noise zu öffnen und ein paar Minuten verbunden zu bleiben. Ein Konto muss zuerst das Schlüsselmaterial veröffentlichen, das andere brauchen, um es einzuladen.
3. Prüfe die Relays. Alle in einer Unterhaltung brauchen einen gemeinsamen Weg, um Nachrichten auszutauschen. Wenn einer von euch eine eigene Relay-Liste nutzt, stelle sicher, dass ihr beide mindestens ein gemeinsames Relay erreichen könnt.
4. Prüfe die Einladungslisten beider Personen, bevor du eine weitere Unterhaltung beginnst. Nutze die Option für einen erneuten Versuch, falls White Noise eine anbietet. Unter Android zeigt eine empfangene Einladung **Annehmen** und **Ablehnen** oder **Einladung ausstehend**. Wenn dort **Einladung konnte nicht geprüft werden** steht, tippe auf **Erneut versuchen**. Wenn du neu beginnst, kann eine doppelte Unterhaltung entstehen.
5. Füge bei einem Agenten den öffentlichen Schlüssel des Agenten unter Neue Nachricht hinzu. Sende eine kurze Testnachricht von dem Konto, das du bei der Einrichtung autorisiert hast. Wenn der Agent stumm bleibt, prüfe, ob der Connector läuft und ob dein Konto auf seiner Liste erlaubter Absender steht.
6. In Gruppen mit mindestens 1.000 Mitgliedern warnt Android, dass weitere Einladungen möglicherweise nicht zuverlässig zugestellt werden. Prüfe, ob das neue Mitglied die Gruppe sieht, bevor du dich darauf verlässt.
7. Wenn du aus einer Gruppe entfernt wurdest, bitte einen Admin, dich erneut hinzuzufügen. Nachrichten, die gesendet wurden, während du nicht Mitglied warst, bleiben für dich unerreichbar.

## Erwartetes Ergebnis

Die Unterhaltung erscheint bei beiden Personen, und eine Testnachricht kommt an.

## Eskalation

Notiere die App-Version und die Plattform. Füge den Zeitpunkt der Einladung und alle Fehlermeldungen hinzu. Schwärze Schlüssel und Namen von Kontakten und folge dann [Ein Problem melden](/docs/troubleshooting/report-problem).
