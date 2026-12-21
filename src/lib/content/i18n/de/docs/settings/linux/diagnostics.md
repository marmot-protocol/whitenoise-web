# Diagnose und lokale Protokolle unter Linux und Windows

<a id="linux-diagnostics-and-local-logs"></a>

White Noise hat unter Linux und Windows getrennte Einstellungen für das Teilen von Diagnosedaten und die Aufzeichnung von Audit-Protokollen. Beide sind zunächst deaktiviert und lassen sich unabhängig voneinander einschalten.

Die Anleitung folgt der Version `v2026.11.27-build.2` (siehe [Kompatibilität](/docs/compatibility#linux-and-windows)) und gilt für Windows und Linux. Die Screenshots zeigen die Linux-App in Version `v2026.10.6-build.1` mit Testdaten im Offlinebetrieb. Der Nachrichtenaustausch zwischen verschiedenen Clients und die vollständige Wiederherstellung wurden nicht geprüft. Die Einstellungen und Angaben zur Aufbewahrung unterscheiden sich von den Anleitungen für Android und iOS.

## Nutzung und Diagnose teilen

Öffne **Einstellungen > Datenschutz & Speicher** und suche unter **Nutzungsberichte** nach **Nutzung und Diagnose teilen**.

Wenn es aktiviert ist, teilt es aggregierte Leistungsmessungen und Relay-Diagnosedaten. Der Hinweis listet auf:

- Eine zufällige Installationskennung, die verwendet wird, bis du das Teilen ausschaltest.
- App- und Gerätedetails, einschließlich App-Version und Informationen zum Betriebssystem.
- Relay-Bezeichnungen.

Der Empfänger der Metriken erhält außerdem deine IP-Adresse. Nachrichteninhalte sowie Konto- und Gruppenkennungen sind von diesem Diagnosedatenstrom ausgeschlossen. In dieser Version ist der Export von Nutzungsereignissen nicht eingerichtet. Der Name der Einstellung besagt nicht, dass die App jede Art von Nutzungsanalyse erfasst.

Der voreingestellte Empfänger für Metriken ist `https://otlp.ipf.dev/v1/metrics`. Eine angepasste `observability.toml` kann das Ziel ändern. Laut App ist die Aufbewahrungsrichtlinie nicht überprüft. Die in den Mobilanleitungen angegebenen Aufbewahrungsfristen gelten daher nicht als Zusage für die Desktop-App.

Schalte die Option aus, um künftige Diagnose-Uploads zu stoppen. Bereits gesendete Daten lassen sich nicht zurückrufen. Wenn die Änderung der Einstellung fehlschlägt, zeigt die App **Die Diagnosefreigabe konnte nicht geändert werden. Bitte versuche es erneut.** Betrachte eine fehlgeschlagene Änderung nicht als Bestätigung, dass das Teilen aktiviert ist.

## Audit-Protokolle aufzeichnen und ansehen

Öffne **Einstellungen > Erweitert** und suche nach **Audit-Protokolle**. Aktiviere **Audit-Protokolle** nur, wenn du Diagnoseaktivitäten von Gruppen aufzeichnen musst. Laut App werden Kennungen gehasht. Hashes allein machen ein Protokoll nicht sicher genug für eine Veröffentlichung.

Wähle **Aktualisieren**, um **Audit-Protokolldateien** neu zu laden. Jede Zeile zeigt einen Dateinamen, die Größe und, wenn verfügbar, die Änderungszeit. Ist die Liste leer, steht dort **Keine Audit-Protokolldateien.**

Die Seite bietet einen Schalter zum Aufzeichnen und das Löschen von Dateien, nicht die mobilen Bedienelemente **Neueste Audit-Protokolle exportieren** oder **Gruppendiagnoseprotokolle teilen**. Das Ausschalten des Teilens von Metriken schaltet diese Aufzeichnung nicht aus.

Sofern die Konfiguration kein anderes Ziel vorgibt, verwendet der Client `https://otlp.whitenoise.chat/v1/logs` als Empfänger für Audit-Protokolle. Aus der App-Oberfläche geht weder hervor, wie Uploads an diesen Dienst ablaufen, noch wie lange er Daten aufbewahrt. Schließe aus einer lokalen Protokollliste nicht, dass Protokolle nie übertragen werden können, und übertrage die Ausschlüsse von Kennungen aus dem Metrik-Datenstrom nicht auf Audit-Protokolle.

<figure><a href="/docs/linux/audit-logs.svg"><img src="/docs/linux/audit-logs.svg" alt="Einstellungen für Audit-Protokolle in einer früheren Version mit ausgeschalteter Aufzeichnung, Aktualisieren und leerer Protokollliste." loading="lazy" width="1036" height="340" /></a><figcaption class="type-small">Aus einer früheren Version (v2026.10.6-build.1), in der Erweitert noch Tabs verwendete. In der aktuellen Version liegen Audit-Protokolle direkt unter Einstellungen > Erweitert. Das Aufzeichnen von Audit-Protokollen ist vom Teilen der Diagnosedaten getrennt, und für dieses isolierte Konto wurden keine Audit-Dateien aufgezeichnet. Wähle das Bild zum Vergrößern aus.</figcaption></figure>

## Ein Protokoll löschen

> **Vor dem Löschen:** Das Löschen entfernt die ausgewählte lokale Datei dauerhaft. Behalte sie, wenn der Support sie braucht. Das Löschen einer lokalen Datei ruft keine Kopie zurück, die bereits anderswo geteilt wurde.

1. Wähle in **Audit-Protokolldateien** neben der Datei **Löschen**.
2. Prüfe den Dateinamen noch einmal und wähle dann **Löschen bestätigen**.
3. Lies die anschließende Statusmeldung. Wenn die Datei gerade aufgezeichnet wurde, beginnt White Noise eine neue Datei, und die Aufzeichnung geht weiter.

Schalte auch **Audit-Protokolle** aus, wenn die Aufzeichnung enden soll. Die Dateiliste lässt sich dann aktualisieren, ohne die Aufzeichnung erneut zu aktivieren.

## Einen hilfreichen Problembericht zusammenstellen

Nenne zuerst die App-Version unter **Einstellungen > Hilfe & Info**, dein Paket (Windows-Installationsprogramm oder portable ZIP-Datei, AppImage, Flatpak oder Tarball), deine Windows-Version oder Linux-Distribution und eine kurze Beschreibung dessen, was du getan hast. Füge den Fehlertext hinzu und sag, ob das Konto einen lokalen Schlüssel oder einen Remote-Signer verwendet. Notiere bei Verbindungsproblemen die Anzahl verbundener Relays unter **Einstellungen > Verbindung > Relay-Status**.

**Einstellungen > Erweitert > Entwicklermodus** blendet **Debug** und den **KP-Inspektor** ein. Technische Anzeigen können Konto- und Gruppeninformationen preisgeben. Prüfe Screenshots und Protokolle, bevor du sie sendest, und füge niemals nsec, Tresor-Passwort, Kopplungsgeheimnis eines Signers oder Backup-Passwort bei.

Diese Anleitungen beschreiben keinen überprüften Protokollexport. Frag den Support, welche Datei er braucht und wie du sie senden sollst, bevor du Dateien aus den App-Ordnern kopierst. Siehe [Ein Problem melden](/docs/troubleshooting/report-problem) und die [Datenschutzerklärung](/privacy).
