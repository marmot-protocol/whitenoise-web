# Android-Diagnose und lokale Protokolle

White Noise für Android hat zwei optionale Schalter zum Teilen, und beide gelten für jedes Profil auf dem Gerät. Uploads beginnen erst, nachdem du das Teilen eingeschaltet hast. Du kannst die auf dem Gerät gespeicherten Diagnoseprotokolle jederzeit ansehen, exportieren oder löschen. Siehe die [Datenschutzerklärung](/privacy).

## Die Einstellungen öffnen

1. Öffne **Einstellungen > Datenschutz & Sicherheit**.
2. Tippe auf **Diagnose & Verbesserungen**. Der Wert der Zeile zeigt An, Nutzung, Protokolle oder Aus. Der Bildschirm öffnet sich mit **Nutzungs- und Telemetriedaten teilen** und **Gruppendiagnoseprotokolle teilen**, dann **Übermittlung von Auditprotokollen** und **Gespeicherte Diagnoseprotokolle**.

Wenn **Einstellungen konnten nicht geladen oder gespeichert werden.** erscheint, tippe auf **Erneut versuchen**. Wenn **Die Nutzungsfreigabe umfasst jetzt Funktionsaktivität. Prüfe sie und wähle erneut.** erscheint, lies die Angaben zur Freigabe und triff deine Wahl erneut.

## Wann White Noise zum ersten Mal fragt

Nach einer Neuinstallation zeichnet White Noise Diagnoseprotokolle nur auf diesem Gerät auf. Sie werden noch nicht hochgeladen. Sobald du einen Chat hast oder die App etwa fünf Minuten verwendet hast, zeigt die Chatliste **Hilf uns, Fehler schneller zu beheben** an.

- **Ansehen & teilen** öffnet **Hilf, White Noise zu verbessern** mit **Nutzung teilen** und **Diagnoseprotokolle teilen**. Unter **Details** siehst du jeweils, welche Daten geteilt werden. Wenn du **Diagnoseprotokolle teilen** aktivierst, können auch dafür vorgesehene Protokolle hochgeladen werden, die bereits auf dem Gerät liegen. Jede Option gilt sofort und ohne weitere Abfrage.
- **Nein danke** lässt beide Optionen ausgeschaltet und löscht die seit der Einrichtung gespeicherten Protokolle.

Wenn du das Fenster ohne Freigabe schließt oder 24 Stunden nicht antwortest, endet die Aufzeichnung ebenfalls und diese Protokolle werden gelöscht. Nutzungsdaten werden erst erfasst, wenn du das Teilen aktivierst.

## Nutzungs- und Telemetriedaten teilen

**Nutzungs- und Telemetriedaten teilen** teilt die Nutzung von Funktionen und die Leistung für alle Profile auf diesem Gerät. Die Daten enthalten eine temporäre Sitzungs-ID und eine Installations-ID, die du zurücksetzen kannst, und lassen Konto- und Gruppen-IDs weg.

## Gruppendiagnoseprotokolle teilen

Wenn du das einschaltest, zeichnet White Noise Gruppendiagnoseprotokolle für jedes Profil auf diesem Gerät auf und lädt sie zum Audit-Collector von White Noise hoch, der von der Internet Privacy Foundation betrieben wird.

> **Bevor du das einschaltest:** Auch Protokolle, die schon auf diesem Gerät gespeichert sind, können hochgeladen werden. Protokolle können Gruppen- und Nachrichten-IDs, Relay-Adressen, Zeitstempel, pseudonyme Kontoverweise, eine Installations-ID, dein Gerätemodell und die App-Version enthalten, wobei Mitglieder über gehashte Verweise bezeichnet werden. Nachrichteninhalte, Profilnamen, Gruppennamen und private Schlüssel sind ausgeschlossen.

1. Schalte **Gruppendiagnoseprotokolle teilen** ein.
2. Lies die Bestätigung und tippe dann auf **Automatisches Teilen aktivieren**, oder tippe auf **Abbrechen**, um das Teilen ausgeschaltet zu lassen.

Wenn sich die Details des Teilens ändern, zeigt die App **Die Freigabedetails haben sich geändert. Prüfe sie, bevor du Protokolle wieder aktivierst.**

## Aufbewahrung und Teilen ausschalten

White-Noise-Server löschen Gruppendiagnoseprotokolle nach 30 Tagen, Telemetriedaten nach 90 Tagen und Produktanalysen nach 180 Tagen. Wenn du das Teilen ausschaltest, enden neue Aufzeichnungen und neue Uploads, auch wenn ein bereits laufender Upload noch abgeschlossen werden kann. Protokolle auf diesem Gerät bleiben, bis du sie löschst, und hochgeladene Kopien folgen den oben genannten Aufbewahrungsfristen.

## Statusmeldungen

| Status | Bedeutung |
|---|---|
| Bereit zum Teilen | Das Teilen ist konfiguriert. |
| Zustimmung erforderlich | Zuerst ist eine Berechtigung nötig. |
| Nicht konfiguriert, In dieser Version nicht verfügbar | Das Teilen ist in diesem Build deaktiviert. |
| Konfiguration abgelehnt | Die Konfiguration wurde abgelehnt. |
| Nicht geladen | Der Status wurde noch nicht geladen. |
| Einstellungen konnten nicht geladen oder gespeichert werden. | Tippe auf **Erneut versuchen**. |

## Übermittlung von Auditprotokollen

<figure><a href="/docs/android/audit-delivery.svg"><img src="/docs/android/audit-delivery.svg" alt="Übermittlung von Auditprotokollen pausiert nach einer HTTP-403-Antwort, letzte erfolgreiche Prüfung Nie, 8,2 kB warten auf den Upload, mit Übermittlung fortsetzen und Aktualisieren." loading="lazy" width="360" height="325" /></a><figcaption class="type-small">Die Übermittlung von Auditprotokollen zeigt, ob Uploads pausiert sind, die letzte erfolgreiche Prüfung und wie viel wartet. Übermittlung fortsetzen startet pausierte Uploads neu. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

**Übermittlung von Auditprotokollen** zeigt, ob Gruppenprotokolle beim Collector ankommen: Aus, Nicht konfiguriert, Aktiv, Automatischer Neuversuch, Pausiert, Status nicht verfügbar oder Wird geladen. Sie fügt den HTTP-Code hinzu, wenn es einen gibt.

- **Letzte erfolgreiche Prüfung** zeigt Datum und Uhrzeit oder **Nie**. Sie ist ausgeblendet, solange die Übermittlung auf Aus oder Nicht konfiguriert steht.
- **Wartet auf Upload** zeigt, wie viel gespeicherte Daten noch warten, falls welche vorhanden sind.
- **Übermittlung fortsetzen** erscheint nur, solange die Übermittlung auf Pausiert steht. Wenn es fehlschlägt, zeigt die App **Übermittlung konnte nicht fortgesetzt werden**.
- **Aktualisieren** prüft den Status erneut, es sei denn, die Übermittlung steht auf Aus.

**Auditprotokolle aufbewahren für** legt fest, wie lange dieses Gerät Auditprotokolle behält: 1, 3, 7, 14 oder 30 Tage oder den bereits gespeicherten Wert. Die Einstellung wirkt unabhängig davon, ob das Teilen an ist. Ein kürzerer Zeitraum löscht ältere Protokolle auf diesem Gerät dauerhaft, auch solche, die noch auf den Upload warten, deshalb fragt die App mit **Ältere Auditprotokolle löschen?** nach, und du bestätigst mit **Ältere Protokolle löschen**.

## Gespeicherte Protokolle exportieren

Um nur einige Dateien zu exportieren, tippe auf **Auditdateien auswählen**, wähle die Dateien aus und tippe auf **Exportieren**. Wenn nichts zu exportieren ist, sagt die App **Keine Diagnoseprotokolle zum Exportieren vorhanden**.

So exportierst du alles:

1. Tippe unter **Gespeicherte Diagnoseprotokolle** auf **Diagnoseprotokolle exportieren**.
2. Lies die Warnung, dass Protokolle technische Kennungen und Aktivitätsdetails enthalten, und tippe dann auf **Weiter**.
3. Wähle **Auf Gerät speichern** oder **Teilen**.

Die Protokolle werden in eine einzige .zip-Datei gepackt. Teile sie nur mit jemandem, dem du vertraust. Wenn das Vorbereiten oder Speichern fehlschlägt, zeigt die App einen Fehler, und du kannst es erneut versuchen.

## Gespeicherte Protokolle löschen

1. Tippe auf **Diagnoseprotokolle löschen**.
2. Bestätige mit **Protokolle löschen**.

Der Dialog **Diagnoseprotokolle löschen?** warnt, dass dadurch die Diagnoseprotokolle für jedes Profil dauerhaft von diesem Gerät gelöscht werden. Deine Einstellungen zum Teilen bleiben unverändert, und bereits hochgeladene Kopien bleiben auf den Servern.

## Entwickler-Diagnose

Schalte den **Entwicklermodus** unter **Einstellungen > Hilfe & Support > Entwicklertools** ein und öffne dann **Diagnose**. Das Menü **Aktionen** enthält **Zustand und Leistung** (Relay Health, Laufzeit und Leistungsprotokolle), **An mich selbst senden** und **Löschen**, und der Bildschirm listet Ereignisse auf. **An mich selbst senden** führt einen Zustellungstest durch. Er erstellt eine temporäre Gruppe, sendet dort eine Testnachricht und archiviert sie.

**Leistungsprotokolle** sammeln datenschutzfreundliche Zeitmessungsereignisse auf diesem Gerät für begrenzte Zeit und enden nach 30 Minuten oder wenn White Noise neu startet. **Leistungsprotokolle kopieren** kopiert die Ereignisse der aktuellen oder letzten Sitzung, und diese Sitzung ist auch in deinem nächsten Export gespeicherter Protokolle enthalten.

## Ein Problem melden

**Einstellungen > Hilfe & Support > Hilfe > Fehler melden** öffnet einen Prüfungsbildschirm mit dem Hinweis, dass nichts angehängt ist, und dann ein leeres öffentliches GitHub-Formular. Alles, was du dort hinzufügst, wird öffentlich. Wenn du Protokolle anhängen möchtest, exportiere sie zuerst und entferne Angaben, die du privat halten möchtest. Alternativ kannst du unter **Hilfe & Support** auf **Mit dem White-Noise-Team chatten** und dann unter **Hilfe von White Noise** auf **Chat starten** tippen. Der Eintrag erscheint nur bei aktivem Profil, das zuerst ein Empfangs-Relay veröffentlichen muss. Siehe [Problem melden](/docs/troubleshooting/report-problem).
