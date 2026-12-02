# Datenschutz- und Sicherheitseinstellungen

Diese Einstellungen begrenzen, was andere Personen und Apps auf deinem Telefon sehen können. Öffne die Einstellungen und dann **Datenschutz & Sicherheit**.

## Geräteschutz

<figure><a href="/docs/android/privacy.svg"><img src="/docs/android/privacy.svg" alt="Einstellungen für Datenschutz &amp; Sicherheit mit Geräteschutz, blockierten Personen und Standard für verschwindende Nachrichten." loading="lazy" width="1080" height="1870" /></a><figcaption class="type-small">Der Geräteschutz umfasst Bildschirmsicherheit, die Inkognito-Tastatur und die Geräteauthentifizierung, die zuerst eine Bildschirmsperre braucht. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

- **Bildschirmsicherheit** blockiert Screenshots und blendet White Noise in der Vorschau der zuletzt verwendeten Apps von Android aus. Schalte sie aus, wenn du Screenshots erlauben möchtest. Das ist eine Geräteeinstellung.
- **Inkognito-Tastatur** bittet deine Tastatur, nichts aus dem zu lernen, was du in White Noise tippst. Tastaturen können diese Bitte ignorieren; betrachte die Funktion daher als Versuch ohne Garantie.
- **Geräteauthentifizierung verlangen** fragt nach der Bildschirmsperre deines Geräts, wenn du zu White Noise zurückkehrst, nachdem die Zeit unter **Automatisch sperren** verstrichen ist.
- **Automatisch sperren** legt fest, wie lange White Noise im Hintergrund bleiben kann, bevor es erneut fragt: **Sofort**, **Nach 1 Minute**, **Nach 5 Minuten** oder **Nach 15 Minuten**; die Option erscheint, sobald die Geräteauthentifizierung eingeschaltet ist.

### Geräteauthentifizierung einschalten

1. Suche unter **Geräteschutz** den Eintrag **Geräteauthentifizierung verlangen**.
2. Wenn dort **Richte zuerst eine Bildschirmsperre ein.** steht, tippe auf **Android-Sicherheitseinstellungen öffnen**, richte eine Bildschirmsperre ein und kehre zu White Noise zurück.
3. Schalte die Einstellung ein und wähle dann eine passende Dauer unter **Automatisch sperren**.

Erwartetes Ergebnis: Wenn du länger als die Zeit für „Automatisch sperren“ weg warst, fragt White Noise bei der Rückkehr nach deiner Bildschirmsperre. Ein schneller Wechsel innerhalb dieser Zeit öffnet die App möglicherweise ohne Abfrage.

## Blockierte Personen

Durch Blockieren kann dir eine Person nicht mehr direkt schreiben. Gemeinsame Gruppen funktionieren weiter, und der Gruppenverlauf bleibt auf diesem Gerät.

1. Tippe unter **Blockierte Personen** auf **Blockierte Personen**.
2. Tippe auf eine Person und dann auf **Blockierung aufheben**.

Manchmal speichert White Noise deine Anfrage, bevor es sie bestätigen kann; wenn du dieselbe Aktion wiederholst, wird sie abgeschlossen. Wenn die Blockierliste nicht verfügbar ist, versuche es später erneut. Eine fehlgeschlagene Änderung kann wiederholt werden.

## Standard für verschwindende Nachrichten

Unter **Nachrichtenschutz** legt **Standard für verschwindende Nachrichten** fest, wie lange Nachrichten in Chats und Gruppen bleiben, die dieses Profil beginnt. Es gilt nur für neue Unterhaltungen, und du kannst die Einstellung später für jede Unterhaltung ändern.

> **Warnung:** Verschwindende Nachrichten begrenzen, wie lange Nachrichten in White Noise bleiben. Empfangende können trotzdem Kopien behalten, zum Beispiel durch Screenshots oder eine andere Kamera, und was bereits gespeichert wurde, bleibt vom Ablauf unberührt.

## Diagnose

Das Teilen bleibt aus, bis du es selbst einschaltest. Öffne **Datenschutz & Sicherheit** und tippe unter der Überschrift **Diagnose** auf **Diagnose & Verbesserungen**. Die Zusammenfassung in der Zeile zeigt An, Nutzung, Protokolle oder Aus. Beide Schalter gelten für alle Profile auf diesem Gerät.

- **Nutzungs- und Telemetriedaten teilen** teilt Daten zur Nutzung von Funktionen und zur App-Leistung, zusammen mit einer temporären Sitzungs-ID und einer Installations-ID, die du zurücksetzen kannst. Konto- oder Gruppen-IDs sind nie enthalten.
- **Gruppendiagnoseprotokolle teilen** lädt technische Protokolle zu Gruppen in den Audit-Collector von White Noise hoch, der von der Internet Privacy Foundation betrieben wird. Wenn du es einschaltest, werden möglicherweise auch bereits auf diesem Gerät gespeicherte Protokolle hochgeladen. Protokolle können Gruppen- und Nachrichten-IDs, Relay-Adressen, Zeitstempel, pseudonyme Kontoverweise, eine Installations-ID, das Gerätemodell und die App-Version enthalten. Nachrichteninhalte oder private Schlüssel sind nie enthalten.

Die Server löschen Gruppenprotokolle nach 30 Tagen, Telemetriedaten nach 90 Tagen und Analysedaten nach 180 Tagen.

Wenn du einen Schalter ausschaltest, werden keine neuen Daten mehr aufgezeichnet oder hochgeladen; ein bereits laufender Upload kann aber noch abgeschlossen werden. Bereits auf diesem Gerät oder auf den Servern vorhandene Protokolle werden nicht gelöscht. Um die Kopien auf diesem Gerät zu entfernen, tippe unter **Gespeicherte Diagnoseprotokolle** auf **Diagnoseprotokolle löschen** und bestätige dann mit **Protokolle löschen**. Dadurch werden die Diagnoseprotokolle aller Profile dauerhaft vom Gerät gelöscht; deine Auswahl zum Teilen bleibt unverändert.

Die Auswahl, die du bei der Einrichtung triffst, wird ohne Bestätigungsfenster gespeichert. Siehe [White Noise unter Android installieren](/docs/get-started/install/android).

## Siehe auch

- [Dein Konto sichern und wiederherstellen](/docs/using/recovery/android)
