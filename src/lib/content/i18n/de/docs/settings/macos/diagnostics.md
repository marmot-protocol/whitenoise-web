# macOS-Diagnose und lokale Protokolle

White Noise für macOS hat zwei optionale Freigabeeinstellungen, und beide gelten für jedes Konto auf diesem Mac. Hochgeladen wird erst, nachdem du eine Freigabe eingeschaltet hast. Du kannst außerdem festlegen, wie lange Protokolle auf deinem Mac bleiben, sie löschen und Audit-Logs exportieren. Siehe die [Datenschutzerklärung](/privacy).

Der Text folgt dem [geprüften macOS-Quellcode](/docs/compatibility#macos).

Wenn du Chats zum ersten Mal erreichst, bietet ein Fenster **Hilf, White Noise zu verbessern** dieselben zwei Einstellungen an. Beide sind anfangs aus, und wenn du es schließt, ohne eine einzuschalten, werden beide als aus gespeichert. Du kannst sie später ändern.

<figure><a href="/docs/macos/diagnostics-consent.svg"><img src="/docs/macos/diagnostics-consent.svg" alt="Fenster „Hilf, White Noise zu verbessern“ in White Noise für macOS mit beiden ausgeschalteten optionalen Freigabeschaltern." loading="lazy" width="1040" height="700" /></a><figcaption class="type-small">Das beim ersten Start gezeigte Fenster „Hilf, White Noise zu verbessern“, in dem beide Freigabeoptionen standardmäßig aus sind. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

## Die Einstellungen öffnen

Öffne die Einstellungen und dann **Datenschutz & Sicherheit**. Die Freigabeeinstellungen stehen unter **Diagnose & Verbesserungen**.

## Was jede Einstellung teilt

| Einstellung | Was hochgeladen wird |
|---|---|
| Nutzungs- und Telemetriedaten teilen | Zählungen der Funktionsnutzung und Leistungsmesswerte der App. Nutzungsdaten verwenden temporäre Sitzungskennungen, Telemetrie eine Installationskennung, die sich zurücksetzen lässt. Keines von beiden enthält Konto- oder Gruppenkennungen. |
| Gruppendiagnoseprotokolle teilen | Technische Protokolle mit Gruppen- und Nachrichtenkennungen, Zeitstempeln und Mitgliedschaftsänderungen, wobei Mitglieder nur über gehashte Verweise identifiziert werden. Sie enthalten nie Nachrichteninhalte, Profilnamen, Gruppennamen oder private Schlüssel. |

> **Bevor du das Teilen von Protokollen einschaltest:** Protokolle, die schon auf diesem Mac gespeichert sind, können ebenfalls hochgeladen werden.

Wenn das Teilen der Nutzung eingeschaltet ist, zeigen **Nutzung** und **Telemetrie**, ob sie senden können, zum Beispiel **Bereit zum Teilen** oder **Nicht konfiguriert**.

Die White-Noise-Server löschen Gruppendiagnoseprotokolle nach 30 Tagen, Telemetrie nach 90 Tagen und Produktanalysen nach 180 Tagen. Wenn du das Teilen ausschaltest, werden keine neuen Daten mehr aufgezeichnet und nicht mehr automatisch hochgeladen; ein Paket, das gerade hochgeladen wird, kann aber noch fertig werden. Daten, die schon auf diesem Mac oder auf den Servern gespeichert sind, werden dadurch nicht gelöscht.

## Gespeicherte Protokolle

**Gespeicherte Diagnoseprotokolle** zeigt, wie viel **Auf diesem Mac** gespeichert ist, oder **Keine Protokolle auf diesem Mac gespeichert**.

- **Jetzt hochladen** sendet gespeicherte Protokolle, ohne auf den nächsten automatischen Upload zu warten.
- **Protokolle löschen…** öffnet **Diagnoseprotokolle löschen?**. Klicke auf **Protokolle löschen**, um alle aufgezeichneten Diagnoseaktivitäten dauerhaft von diesem Mac zu entfernen. Deine Freigabeeinstellung bleibt gleich, und bereits hochgeladene Kopien bleiben auf den Servern.

Unter **Aufbewahrung der Protokolle** legt **Protokolle aufbewahren für** fest, wie viele Tage Protokolle auf diesem Mac bleiben, und **Speicherlimit pro Konto** begrenzt, wie viel Platz sie belegen. Ältere Protokolle werden automatisch gelöscht. Wird das Speicherlimit überschritten, werden zuerst die ältesten Protokolle gelöscht, die schon gesendet wurden oder nirgendwohin gesendet werden können; Protokolle, die auf das Senden warten, bleiben bis zur Altersgrenze erhalten.

## Audit-Logs exportieren

1. Öffne die Einstellungen, dann **Entwicklerwerkzeuge**, und schalte **Entwicklermodus** ein.
2. Klicke unter **Audit-Log-Dateien** neben einer Datei auf **Exportieren…** und wähle, wo sie gespeichert werden soll.

Protokolle können Gruppen- und Nachrichtenkennungen enthalten. Prüfe einen Export, bevor du ihn sendest, und teile ihn nur mit jemandem, dem du vertraust.

## Weitere Werkzeuge

Bei eingeschaltetem **Entwicklermodus** zeigt **Entwicklerwerkzeuge** außerdem, wo White Noise seine Daten auf diesem Mac ablegt, mit **Im Finder anzeigen**, sowie Seiten für **Schlüsselpakete** und **Gruppen in Quarantäne**. **Schlüsselpakete** zeigt die aktiven Schlüsselpakete unter **Aktuell auf diesem Mac**, **Weitere KeyPackages auf Relays** (gekennzeichnet als **Quantensicher** oder **Klassisch**) und **Relay-Ereignisverlauf** mit **Aktualisieren**, um deine Relays abzufragen. Eine Gruppe kommt in Quarantäne, wenn White Noise ihren gespeicherten Verschlüsselungszustand auf diesem Mac nicht sicher laden kann. **Wiederherstellung erneut versuchen** versucht es noch einmal, ohne Verlauf zu löschen oder der Gruppe neu beizutreten.

## Ein Problem melden

Öffne in den Einstellungen **Unterstützung** und klicke auf **Chat starten** oder **Chat öffnen**, um eine Frage zu stellen oder ein Problem zu melden. Beschreibe, was passiert ist, bevor du Protokolle sendest. Siehe [Ein Problem melden](/docs/troubleshooting/report-problem).
