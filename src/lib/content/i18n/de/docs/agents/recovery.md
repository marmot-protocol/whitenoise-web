# Agenten wiederherstellen

Wenn ein Agent nicht mehr antwortet oder mitten in einer Aufgabe scheitert, ist vielleicht schon eine Aktion erfolgt. Finde heraus, was passiert ist, bevor du es erneut versuchst.

**Bevor du es erneut versuchst.** Wenn du eine Anfrage wiederholst, können sich auch ihre Auswirkungen wiederholen, etwa einen zweiten Commit, eine zweite Nachricht oder einen zweiten Kauf. Kläre zuerst das Ergebnis des ersten Versuchs.

## Diagnose

1. Speichere die genaue Anfrage, die du gesendet hast, die Uhrzeit und jede Fehlermeldung, die der Agent oder der Connector angezeigt hat.
2. Trenne den Status in White Noise von der Aktivität des Agenten. Eine gesendete Nachricht auf deinem Handy zeigt den lokalen Status, nicht dass der Connector sie empfangen hat.
3. Prüfe auf dem Computer, ob die Agent-Laufzeitumgebung läuft und noch angemeldet ist.
4. Wenn du Hermes oder OpenClaw nutzt, vergewissere dich, dass das Gateway nach der Installation oder nach Änderungen neu gestartet wurde, wie es die Anleitung vorgibt.
5. Prüfe externe Auswirkungen direkt: die Projektdateien, das Repository oder den Dienst, den der Agent genutzt hat.
6. Prüfe dein Netzwerk. Ein Relay, ein VPN oder ein Anbieter kann Datenverkehr blockieren oder verzögern.

## Sicher erneut versuchen

1. Notiere, was abgeschlossen wurde und was nicht.
2. Sende eine harmlose Testnachricht und warte auf eine Antwort. Siehe [Routing des Agenten](/docs/agents/routing).
3. Bitte nur um die verbleibenden Schritte und nenne, was bereits erledigt ist.

## Erwartetes Ergebnis

Der Agent beantwortet die Testnachricht, und die restliche Arbeit wird ohne Duplikate abgeschlossen.

## Eskalieren

Wenn der Connector weiterhin nicht funktioniert, folge der Fehlerbehebung in der Anleitung der Laufzeitumgebung im MDK-Repository. Vermeide es, als ersten Schritt neu zu installieren oder den Zustand zu löschen. Melde das Problem mit deinen gespeicherten Fehlermeldungen und ohne private Inhalte.
