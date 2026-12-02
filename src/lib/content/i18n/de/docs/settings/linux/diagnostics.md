# Linux-Diagnose und lokale Protokolle

Linux hat einen Schalter zum Teilen von Diagnosedaten und eine separate Aufzeichnung von Audit-Protokollen. Beide sind aus, bis du sie aktivierst. Das Einschalten des einen ist nicht dasselbe wie das Einschalten des anderen.

Der Text folgt dem [geprüften Linux-Quellstand](/docs/compatibility#linux). Die Screenshots zeigen `v2026.10.6-build.1` mit synthetischen Offline-Daten. Bedienelemente können abweichen; clientübergreifende Nachrichten und die vollständige Wiederherstellung wurden nicht verifiziert. Die Steuerung und die Angaben zur Aufbewahrung unter Linux unterscheiden sich von den Anleitungen für Android und iOS.

## Nutzung und Diagnose teilen

Öffne **Einstellungen > Erweitert > Datenschutz** und suche dann **Nutzung und Diagnose teilen**.

Wenn es aktiviert ist, teilt es aggregierte Leistungsmessungen und Relay-Diagnosedaten. Der Hinweis listet auf:

- Eine zufällige Installationskennung, die verwendet wird, bis du das Teilen ausschaltest.
- App- und Gerätedetails, einschließlich App-Version und Informationen zum Betriebssystem.
- Relay-Bezeichnungen.

Der Collector erhält außerdem deine IP-Adresse. Nachrichteninhalte sowie Konto- und Gruppenkennungen sind aus diesem Diagnosestrom ausgeschlossen. Der Export von Nutzungsereignissen ist im geprüften Quellstand nicht konfiguriert; der Name des Schalters sollte nicht als Versprechen gelesen werden, dass jede Art von Produktanalyse erhoben wird.

Der standardmäßige Metrik-Collector ist `https://otlp.ipf.dev/v1/metrics`. Eine eigene Konfiguration `observability.toml` kann das Ziel ändern. Seine Aufbewahrungsrichtlinie wird vom geprüften Linux-Quellstand nicht verifiziert, daher begründen die Aufbewahrungsfristen aus den Handy-Anleitungen keine Aufbewahrungsgarantie für Linux.

Schalte die Option aus, um künftige Diagnose-Uploads zu stoppen. Bereits gesendete Daten lassen sich nicht zurückrufen. Wenn die Änderung der Einstellung fehlschlägt, zeigt die App **Die Diagnosefreigabe konnte nicht geändert werden. Bitte versuche es erneut.** Betrachte eine fehlgeschlagene Änderung nicht als Bestätigung, dass das Teilen aktiviert ist.

## Audit-Protokolle aufzeichnen und ansehen

Öffne **Einstellungen > Erweitert > Audit-Protokolle**. Schalte **Audit-Protokolle** nur ein, wenn du Gruppendiagnoseaktivität aufzeichnen musst. Die Seite beschreibt Kennungen als gehasht; Hashing allein macht ein Protokoll nicht sicher genug, um es zu veröffentlichen.

Wähle **Aktualisieren**, um **Audit-Protokolldateien** neu zu laden. Jede Zeile zeigt einen Dateinamen, die Größe und, wenn verfügbar, die Änderungszeit. Ist die Liste leer, steht dort **Keine Audit-Protokolldateien.**

Die Seite bietet einen Schalter zum Aufzeichnen und das Löschen von Dateien, nicht die Steuerung **Neueste Audit-Protokolle exportieren** oder **Gruppendiagnoseprotokolle teilen** vom Handy. Das Ausschalten des Teilens von Metriken schaltet diese Aufzeichnung nicht aus.

Der Client konfiguriert außerdem einen Audit-Tracker-Dienst unter `https://goggles.ipf.dev/api/v1/audit-logs/`, sofern nichts überschrieben wird. Die geprüfte Oberfläche belegt weder das Upload-Verhalten noch die Aufbewahrungsrichtlinie dieses Dienstes. Gehe nicht davon aus, dass eine lokale Protokollliste bedeutet, dass Protokolle nie übertragen werden können, und wende die Ausschlüsse von Kennungen des Metrikstroms nicht auf Audit-Protokolle an.

<figure><a href="/docs/linux/audit-logs.svg"><img src="/docs/linux/audit-logs.svg" alt="Reiter Audit-Protokolle mit ausgeschalteter Aufzeichnung, Aktualisieren und einer leeren Liste von Protokolldateien." loading="lazy" width="1036" height="340" /></a><figcaption class="type-small">Die Audit-Aufzeichnung ist vom Teilen von Diagnosedaten getrennt. Dieses isolierte Konto hat keine aufgezeichneten Audit-Dateien. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

## Ein Protokoll löschen

> **Vor dem Löschen:** Das Löschen entfernt die ausgewählte lokale Datei dauerhaft. Behalte sie, wenn der Support sie braucht. Das Löschen einer lokalen Datei ruft keine Kopie zurück, die bereits anderswo geteilt wurde.

1. Wähle in **Audit-Protokolldateien** neben der Datei **Löschen**.
2. Prüfe den Dateinamen noch einmal und wähle dann **Löschen bestätigen**.
3. Lies die anschließende Statusmeldung. Wenn die Datei gerade aufgezeichnet wurde, beginnt White Noise eine neue Datei, und die Aufzeichnung geht weiter.

Schalte auch **Audit-Protokolle** aus, wenn die Aufzeichnung enden soll. Die Dateiliste lässt sich dann aktualisieren, ohne die Aufzeichnung erneut zu aktivieren.

## Einen hilfreichen Problembericht zusammenstellen

Beginne mit der App-Version unter **Einstellungen > Über**, deinem Paketformat (AppImage, Flatpak oder Tarball), der Linux-Distribution und einer kurzen Beschreibung dessen, was du getan hast. Gib den Fehlertext an und ob das Konto einen lokalen Schlüssel oder einen Remote-Signer verwendet. Notiere bei Verbindungsproblemen die Zahl der verbundenen Relays unter **Netzwerk & Relays**.

**Erweitert > Entwickler > Entwicklermodus** fügt **Debug** und Werkzeuge zur Prüfung von Schlüsselpaketen hinzu. Technische Bildschirme können Konto- und Gruppeninformationen offenlegen. Prüfe Screenshots und Protokolle vor dem Senden; nimm niemals einen nsec, ein Tresor-Passwort, ein Kopplungsgeheimnis des Signers oder ein Backup-Passwort auf.

In diesen Anleitungen gibt es kein durchgängig geprüftes Verfahren zum Export von Protokollen unter Linux. Frage den Support, welche Datei er braucht und wie du sie sendest, bevor du Dateien aus den Ordnern der App kopierst. Siehe [Ein Problem melden](/docs/troubleshooting/report-problem) und die [Datenschutzerklärung](/privacy).
