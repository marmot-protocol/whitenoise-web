# iOS-Diagnose und lokale Protokolle

White Noise für iOS hat zwei optionale Einstellungen zum Teilen, und beide gelten für jedes Profil auf dem Gerät. Uploads beginnen erst, nachdem du das Teilen eingeschaltet hast. Du kannst auch wählen, wie lange Protokolle auf deinem iPhone bleiben, sie löschen und Auditprotokolle exportieren. Siehe die [Datenschutzerklärung](/privacy).

Solange noch keine Entscheidung festgehalten ist, erscheint in der Chatliste einmalig ein Blatt **Hilf, White Noise zu verbessern** mit denselben zwei Einstellungen. Beide sind zu Beginn aus, und wenn du auf **Fertig** tippst, ohne sie zu ändern, stimmst du damit nichts zu. Du kannst sie später ändern.

## Die Einstellungen öffnen

Öffne **Einstellungen > Datenschutz & Sicherheit** und tippe unter **Diagnose** auf **Diagnose & Verbesserungen**. Die Zeile zeigt eine Zusammenfassung deiner aktuellen Entscheidung.

<figure><a href="/docs/ios/diagnostics.svg"><img src="/docs/ios/diagnostics.svg" alt="Diagnose & Verbesserungen mit beiden Optionen zum Teilen aus, Protokolle behalten auf 30 Tage gestellt und ohne gespeicherte Diagnoseprotokolle." loading="lazy" width="1206" height="1600" /></a><figcaption class="type-small">Beide Entscheidungen zum Teilen sind aus. Protokolle behalten steht auf 30 Tagen; in diesem Beispiel sind keine Diagnoseprotokolle gespeichert. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

## Was jede Einstellung teilt

| Einstellung | Was hochgeladen wird |
|---|---|
| Nutzungs- und Telemetriedaten teilen | Zähler zur Nutzung von Funktionen und Leistungsmetriken der App. Nutzungsdaten verwenden temporäre Sitzungskennungen, und Telemetrie verwendet eine Installationskennung, die du zurücksetzen kannst. Konto- und Gruppenkennungen werden weggelassen. |
| Gruppendiagnoseprotokolle teilen | Technische Protokolle, die Gruppen- und Nachrichtenkennungen, Zeitstempel und Mitgliedschaftsänderungen enthalten können, wobei Mitglieder über gehashte Verweise bezeichnet werden. Nachrichteninhalte, Profilnamen, Gruppennamen und private Schlüssel sind ausgeschlossen. |

> **Bevor du das Teilen von Protokollen einschaltest:** Auch Protokolle, die schon auf diesem Gerät gespeichert sind, können hochgeladen werden.

White-Noise-Server löschen Gruppendiagnoseprotokolle nach 30 Tagen, Telemetriedaten nach 90 Tagen und Produktanalysen nach 180 Tagen. Wenn du das Teilen ausschaltest, enden neue Aufzeichnungen und neue automatische Uploads, auch wenn ein Stapel, der gerade hochgeladen wird, noch abgeschlossen werden kann. Für gespeicherte Protokolle auf diesem Gerät gilt **Protokolle behalten**, oder du löschst sie früher. Für hochgeladene Daten gelten die oben genannten Aufbewahrungsfristen der Server.

## Gespeicherte Protokolle löschen

Unter **Gespeicherte Diagnoseprotokolle** legt **Protokolle behalten** fest, wie lange Protokolle auf diesem iPhone bleiben: 1, 3, 7, 14 oder 30 Tage. Ältere Protokolle werden von diesem Gerät gelöscht, auch solche, die noch nicht hochgeladen wurden. Ein längerer Zeitraum gilt sofort. Bei einem kürzeren fragt White Noise **Ältere Protokolle löschen?**; tippe zur Bestätigung auf **Ältere Protokolle löschen**.

So entfernst du alles:

1. Tippe unter **Gespeicherte Diagnoseprotokolle** auf **Diagnoseprotokolle löschen**. Die Schaltfläche erscheint nur, wenn Protokolle gespeichert sind.
2. Bestätige mit **Protokolle löschen**.

Dadurch wird die aufgezeichnete Diagnoseaktivität aller Profile dauerhaft von diesem iPhone entfernt. Bereits hochgeladene Kopien bleiben auf den Servern, und Aufzeichnung und automatische Uploads laufen weiter, solange das Teilen an ist.

## Auditprotokolle exportieren

Du kannst Auditprotokolle über die Entwicklerwerkzeuge exportieren.

1. Öffne **Einstellungen > Entwicklerwerkzeuge** und schalte **Entwicklerwerkzeuge** ein.
2. Tippe unter **Diagnoseprotokolle** auf **Neueste Audit-Protokolle exportieren** und wähle dann **Letzte 24 Stunden**, **Letzte 48 Stunden** oder **Letzte 72 Stunden**. White Noise bündelt die in diesem Zeitraum geänderten Protokolle in einer .zip-Datei, die du mit Dateien speicherst.
3. Um stattdessen ein einzelnes Protokoll zu exportieren, tippe auf seine Zeile und wähle **Teilen** oder **In Dateien sichern**.

Exporte enthalten das vollständige ursprüngliche JSONL, einschließlich der Ereignisdetails, und Protokolle können Gruppen- und Nachrichtenkennungen enthalten. Prüfe einen Export, bevor du ihn sendest, und teile ihn nur mit jemandem, dem du vertraust. Wenn die Protokollliste leer ist, zeigt der Bildschirm „Es sind keine Protokolle vorhanden“.

## Weitere Werkzeuge

Wenn **Entwicklerwerkzeuge** an sind, fügt **Chat-Debug-Modus** technische Unterhaltungsdetails hinzu, und **Schlüsselpakete** und **Startdiagnose** zeigen technische Informationen für Tests. **Simulate Lockdown Mode** (Blockierungsmodus simulieren) wendet die Standardwerte des [Blockierungsmodus](/docs/using/privacy/ios#lockdown-mode) für Medien, Avatare, Linkvorschauen und GIFs zu Testzwecken auf diesem Gerät an. **Protokollzustellung** zeigt den Zustand der Protokoll-Uploads dieses Profils. Wenn die Zustellung pausiert, versucht es **Zustellung fortsetzen** erneut. **Nutzung und Diagnose** hat eine Aktion **Aktualisieren**, die deine Entscheidung zum Teilen neu lädt.

## Ein Problem melden

Nutze **Mit dem Support chatten** in den Einstellungen, um eine Frage zu stellen oder ein Problem zu melden. Beschreibe, was passiert ist, bevor du Protokolle sendest. Siehe [Ein Problem melden](/docs/troubleshooting/report-problem).
