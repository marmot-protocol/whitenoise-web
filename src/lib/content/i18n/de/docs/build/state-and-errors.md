# Zustand und Fehler

Ein Marmot-Client speichert lokalen Zustand, damit Unterhaltungen nach einem Neustart weitergehen können. Dieser Zustand enthält die MLS-Gruppendaten, die dein Client zum Entschlüsseln und Senden von Nachrichten braucht. Geh also sorgfältig damit um, wenn etwas schiefgeht.

## Was lokaler Zustand bedeutet

- Der Identitätsschlüssel identifiziert das Konto. Allein kann er weder den Nachrichtenverlauf noch den MLS-Gruppenzustand wiederherstellen.
- Den Speicher zu leeren oder neu zu installieren kann Unterhaltungen von diesem Gerät dauerhaft entfernen. Greif bei der Fehlersuche nicht als Erstes zu einem davon.
- Gruppenänderungen können in falscher Reihenfolge eintreffen. Verarbeite sie mit den Gruppen- und Nachrichtenoperationen der Bibliothek, damit dein Zustand mit dem der anderen Mitglieder übereinstimmt.

## Status getrennt verfolgen

Zeige den lokalen Sendestatus und den Empfängerstatus als zwei verschiedene Dinge an. Wenn ein Relay ein Event annimmt, zeigt das, dass dein Client es veröffentlicht hat. Es zeigt nicht, dass der Empfänger es erhalten, entschlüsselt oder gelesen hat. Push-Benachrichtigungen hängen von Betriebssystemberechtigungen und Hintergrundbedingungen ab und können deshalb ebenfalls nicht beweisen, dass etwas zugestellt wurde.

## Fehler diagnostizieren

1. Speichere, bevor du etwas änderst, die genaue Anfrage, den Fehlertext sowie Version und Commit der Bibliothek.
2. Finde heraus, welche Schicht versagt hat: Identität, Einladung, Gruppenverarbeitung, Speicherung oder Transport.
3. Prüfe bei Transportfehlern, ob die Relays erreichbar sind. Relays, VPNs und Netzwerkanbieter können Datenverkehr blockieren.
4. Wenn du nicht sicher bist, ob etwas das Netzwerk erreicht hat, etwa eine Nachricht oder eine Gruppenänderung, kläre das zuerst. Prüfe die Relays oder frag den Empfänger.
5. Versuche es erst erneut, wenn du weißt, dass der frühere Versuch gescheitert ist. Blindes doppeltes Senden kann wiederholte Nachrichten oder widersprüchliche Gruppenänderungen verursachen.

## Protokolle und Screenshots

Protokolle können Kennungen und Inhalte anderer Personen enthalten. Schwärze vor dem Teilen eines Protokolls öffentliche Schlüssel von Gesprächspartnern, Gruppen- und Nachrichtenkennungen sowie Nachrichtentext. Gib niemals private Schlüssel weiter.

## Eskalation

Wenn der Zustand weiterhin inkonsistent wirkt, eröffne mit den gespeicherten Angaben ein Issue im Repository der Bibliothek. Frag die Maintainer, bevor du lokale Daten löschst.
