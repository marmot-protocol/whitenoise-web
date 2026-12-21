# Nachrichtenzustellung

**Ergebnis:** Du kannst eine Nachricht von deinem Gerät bis zum Empfänger verfolgen und die Stelle finden, an der sie hängen geblieben ist.

Der Status auf deinem Gerät zeigt nur den lokalen Sendefortschritt. Nur der Empfänger kann bestätigen, dass die Nachricht abgerufen und entschlüsselt wurde und ob er sie gelesen hat.

Unter Android zeigen deine eigenen Nachrichten **Wird gesendet …**, **Gesendet** oder **Fehlgeschlagen**, und eine Nachricht, bei der White Noise die Veröffentlichung nicht bestätigen konnte, zeigt **Zustellung nicht bestätigt**. **Empfangen** erscheint bei Nachrichten von anderen Personen: Es bedeutet, dass die Nachricht auf deinem Gerät angekommen und entschlüsselt worden ist. Es ist keine Quittung für die Nachrichten, die du sendest. **Nachrichtendetails** zeigt Status, Zeiten und Absender einer Nachricht.

## Diagnose

1. Prüfe den Status auf deinem Gerät. Eine Nachricht, die bei **Wird gesendet …** hängt, deutet meist auf ein Verbindungs- oder Relay-Problem hin, geh daher zuerst die Schritte unter [Verbindung](/docs/troubleshooting/connection) durch. Wenn unter iOS **Keines der Relays dieses Chats kann verwendet werden, daher wurde nichts gesendet.** erscheint, öffne die Infos des Chats und prüfe **Relais**.
2. Bei einer fehlgeschlagenen Nachricht steht **Fehlgeschlagene Nachricht verwerfen** zur Verfügung; damit entfernst du sie aus dem Chat. Frage sonst den Empfänger, ob sie angekommen ist, entweder in der Unterhaltung oder über einen anderen vertrauenswürdigen Kanal. Die Zustellung verzögert sich, solange ein Teilnehmer offline ist oder solange den Teilnehmern ein Relay fehlt, das alle erreichen können.
3. Finde vor dem erneuten Senden heraus, ob das Original angekommen ist, denn Duplikate belasten eine Gruppe und können einen Agenten dazu bringen, eine Aktion zu wiederholen. Bewahre den genauen Text der Nachricht zusammen mit ihrer Fehlermeldung auf.
4. Prüfe, ob der Empfänger noch Mitglied der Gruppe ist. Sobald eine Entfernung wirksam wird, kann das entfernte Mitglied neue Nachrichten nicht mehr entschlüsseln.
5. Sende bei einem Agenten einen harmlosen Test mit Rückantwort, etwa indem du ihn bittest, mit einem festgelegten Wort zu antworten. Prüfe, ob die Antwort von der erwarteten Laufzeitumgebung und dem erwarteten Konto kommt und dass sie zur erwarteten Gruppe und zum erwarteten Projekt passt. Gib jeder Umgebung eine eigene Gruppe.
6. Wenn eine Agentenaufgabe möglicherweise nur teilweise ausgeführt wurde, prüfe ihre externen Ergebnisse, bevor du sie bittest, es erneut zu versuchen. Sieh dir geänderte Dateien und Commits an, dazu alle Dienste, auf die die Aufgabe zugegriffen hat.

## Erwartetes Ergebnis

Der Empfänger bestätigt den Erhalt, oder du hast den Teilnehmer oder das Relay gefunden, bei dem die Verbindung scheitert.

## Eskalation

Notiere deine App-Version und Plattform. Füge Zeitstempel und Fehlermeldungen hinzu und folge dann [Ein Problem melden](/docs/troubleshooting/report-problem).

**Bevor du Protokolle teilst:** Gruppendiagnoseprotokolle sind optional und enthalten Gruppen- und Nachrichtenkennungen. Wenn du unter iOS, Android und macOS das Teilen von Protokollen einschaltest, werden infrage kommende Protokolle automatisch an die Internet Privacy Foundation hochgeladen. Unter Android und macOS heißt der Schalter **Gruppendiagnoseprotokolle teilen**. Er gilt für jedes Profil auf dem Gerät, und bereits gespeicherte Protokolle können ebenfalls hochgeladen werden. Bitte andere Teilnehmer um ihre Zustimmung, bevor du Protokolle oder Screenshots teilst, die Rückschlüsse auf sie zulassen.
