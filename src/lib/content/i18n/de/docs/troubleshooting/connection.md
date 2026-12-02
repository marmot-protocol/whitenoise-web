# Verbindung

**Ergebnis:** White Noise erreicht wieder Relays, sodass Nachrichten gesendet werden und ankommen.

Die meisten Verbindungsprobleme liegen am Netzwerk des Geräts, an einem VPN oder Proxy oder an einem nicht erreichbaren Relay. Die folgenden Schritte prüfen jeden dieser Punkte. Die Verschlüsselung schützt deine Nachrichten in jedem Netzwerk, aber Relay-Betreiber können weiterhin Verbindungsdetails wie deine IP-Adresse sehen.

## Diagnose

1. Prüfe, ob das Gerät Internetzugang hat, indem du eine andere App ausprobierst.
2. Wechsle das Netzwerk, zum Beispiel von WLAN zu mobilen Daten, um zu sehen, ob ein Netzwerk Relays blockiert.
3. Wenn du ein VPN oder einen Proxy nutzt, teste die Verbindung mit eingeschaltetem und mit ausgeschaltetem VPN bzw. Proxy, aber nur dort, wo das für dich sicher ist. Manche VPNs blockieren Relay-Verbindungen, und manche Netzwerke funktionieren nur über ein VPN.
4. Sieh dir die [Relay-Einstellungen](/docs/settings/relays) an, wenn Einladungen fehlschlagen. Änderungen an **Wo ich poste** und **Wo ich empfange** helfen anderen, dich zu erreichen, während bestehende Unterhaltungen ihre aktuellen Relays behalten. Allein die Änderung deiner Kontoliste leitet eine bestehende Gruppe nicht um.
5. Wenn du ein eigenes kompatibles Nostr-Relay betreibst, hast du die Kontrolle über diesen Server. Kopien auf anderen Relays bleiben außerhalb deiner Kontrolle.
6. Stelle bei einem Agenten sicher, dass der Computer, auf dem der Connector läuft, Netzwerkzugriff hat und dass der Connector läuft.

## Erwartetes Ergebnis

Sobald die Verbindung wieder steht, prüfe ausstehende Nachrichten und sende alle als fehlgeschlagen markierten erneut. Lass dir die Zustellung vom Empfänger bestätigen; siehe [Zustellungsprobleme](/docs/troubleshooting/delivery).

## Eskalation

Gib in deiner Meldung die Version, die Plattform, die Art des Netzwerks und die beteiligten Relays an, außerdem, ob ein VPN aktiv war. Relay-Adressen können Informationen über dich preisgeben, also teile sie nur dort, wo du dich damit wohlfühlst.
