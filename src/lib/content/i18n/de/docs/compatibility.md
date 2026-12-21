# Kompatibilität

Hier stehen die Versionen und Quellcode-Stände, anhand derer wir diese Anleitungen geprüft haben. Die anderen Anleitungen verweisen auf diese Seite, damit die Versionsangaben an einem Ort stehen. Pakete für iPhone, Android, Windows und Linux findest du unter [Download](/download).

## Prüfstände der Plattformen

### iPhone

Erfordert iOS 18 oder neuer. Du bekommst die App im App Store; siehe [Download](/download).

- App-Store-Release: Version 2026.11.16, veröffentlicht am 18. November 2026. Der App-Store-Eintrag zeigt keine Build-Nummer an. Das neueste Tag für 2026.11.16 ist Build 52, `v2026.11.16-build.52`.
- Geprüfter Quellstand: Version 2026.11.16, Build 52, Commit `c2ee45e980f71f175abba1948022163a9bc11cf1`, geprüft am 17. November 2026. Nach dem Tag für Build 52 kommen eine Korrektur für das Scrollen in angepinnten Unterhaltungen und Testanpassungen hinzu; nichts davon ändert die Anleitungen.
- Bilder aus dem aktuellen Build: Der Nachrichteneditor, eigene Emojis, Sticker, die Diktier-Steuerung, Darstellung, Datennutzung und die Diagnose stammen aus einem unveränderten lokalen Debug-Production-Build dieses Quellstands. Sie zeigen ein synthetisches Profil und eine fiktive Gruppe mit einem Mitglied, keine privaten Unterhaltungen.
- Frühere Bilder: Andere ausgewählte Bildschirme stammen aus Version 2026.11.10 (48), Quellstand `9e8e60372b2cbedfd77062342b9bc6c3821b55a7`. Das ältere Bild zu **Download-Speicher** ist als historisch gekennzeichnet: Dieser Bildschirm wurde aus dem geprüften Quellstand entfernt. Jede Aufnahme behält ihren eigenen Quellstand und Build im Bildverzeichnis.
- Aufnahmeumgebung: iPhone 17, iOS-27.2-Simulator, am 17. November 2026. Das sind weder App-Store-Binärdateien noch Aufnahmen von einem echten iPhone. Zum Diktieren per Gedrückthalten brauchst du iOS 26 oder neuer und ein unterstütztes Sprachmodell; die App selbst unterstützt weiterhin iOS 18.
- Fehlende Prüfungen: Live-Sprachtranskription, Tests auf echten Geräten und mit dem App-Store-Build, geräteübergreifende Nachrichtenzustellung, Push-Benachrichtigungen, Wiederherstellung und Moderation. Benachrichtigungen und das Teilen von Diagnosedaten waren während der Aufnahme ausgeschaltet. Das synthetische Profil und die Gruppe mit einem Mitglied befinden sich weiterhin in der lokalen Production-App; ob sie aufgeräumt wurden, ist nicht geprüft. Die bereits vorhandene Staging-App blieb unangetastet. Die noch fehlende Bildabdeckung wird in [issue14](https://github.com/marmot-protocol/whitenoise-web/issues/14) verfolgt.

### Android

Erfordert Android 11 oder neuer. Du bekommst die App bei Zapstore (empfohlen), Google Play oder GitHub; siehe [Download](/download).

- Release: `android-v2026.11.17`, Build 27, Quellstand `045fd9be34aa05de3347a9337622c6a671a8a703`.
- Belege: Quellcode-Prüfung des Releases. Englischsprachige Geräte-Screenshots aus dem CI-Vorschau-Build von [Pull Request 3879](https://github.com/marmot-protocol/whitenoise-android/pull/3879), Quellstand `f2e491ccc2350fcc2e5fb0a0fda0d0c70e9a2221`, Android SDK 37, synthetische Testdaten, auf einem Gerät durchgeklickt. Diesem älteren Build fehlen gegenüber dem Release vier Änderungen an Medien und am Laden von Bildern, die Schnellzugriffe in der Chat-Kopfzeile, der PDF- und HTML-Reader und eine Korrektur der Mitgliederseite. Keine davon ändert die gezeigten Bildschirme.
- Fehlende Prüfungen: vollständige Zustellungstests.

Die übersetzten Android-Geräteansichten stammen aus dem CI-Vorschaubuild von [PR 4289](https://github.com/marmot-protocol/whitenoise-android/pull/4289) mit synthetischen Testdaten.

<a id="linux"></a>

### Linux und Windows

Die Desktop-App läuft unter Windows 10 oder neuer und unter Linux. Auf [GitHub Releases](https://github.com/marmot-protocol/whitenoise-linux/releases) findest du ein Windows-Installationsprogramm und eine portable ZIP-Datei für x86-64, ein AppImage und ein Flatpak für x86-64 sowie portable Tarballs für x86-64 und ARM64. Die portablen Tarballs brauchen glibc 2.39 oder neuer. Siehe [White Noise installieren und einrichten](/docs/get-started/install/linux).

- Neueste stabile Version: `v2026.11.27-build.2`, veröffentlicht am 27. November 2026. (Eine neuere Vorabversion, `v2026.11.28-build.1`, ist ebenfalls auf GitHub Releases veröffentlicht und liefert ausgewählte lokalisierte Aufnahmen.)
- Geprüfter Quellcode: Release-Commit `084ac37092f613167f255546fb26e331540aeb98`.
- Quelle der Screenshots: frühere Version `v2026.10.6-build.1`, Build `acbc3bb812c4676b550b0b42451c8ec2fcc64ec8`. Wir haben die Prüfsumme des portablen x86-64-Tarballs geprüft, die App mit dem Dummy-Videotreiber von SDL gestartet und mit Testkonten ohne Netzwerkverbindung bedient. Die Bildunterschriften beschreiben, was in der aktuellen Version anders aussieht.
- Grundlage für Windows: die Paketliste der Version und `SHA256SUMS.txt`, der Dateikopf des nicht codesignierten Installationsprogramms und die Dateiliste der portablen ZIP-Datei. Die Angaben zum Installationsort, Datenordner, zu Updates und zur Deinstallation stammen aus dem Quellcode der App und ihres Updateprogramms Velopack 1.2.158.
- Ausstehende Prüfungen: Ausführung beider Windows-Pakete, AppImage- und Flatpak-Installation, Remote-Signer, verknüpfte Geräte, vollständige Wiederherstellung, Desktop-Benachrichtigungen und Nachrichtenzustellung zwischen verschiedenen Clients.

### Computer für den Agent-Connector

Die aktuelle Einrichtungsanleitung auf der Website nennt Mac und Linux. Ob Windows unterstützt wird, ist unbekannt.

## Was das bedeutet

- Die Anleitungen für iOS und Android beruhen auf den oben genannten geprüften Quellständen. Die iOS-Screenshots stammen aus zwei getrennt gekennzeichneten lokalen Builds. Wenn ein Bedienelement abweicht, vergleiche deine App-Version mit dem Stand ihrer Plattform und aktualisiere die App, sobald ein neueres Release verfügbar ist.
- Die Anleitungen für Linux und Windows folgen der neuesten stabilen Version. Die Desktop-App verwendet einen passwortgeschützten, verschlüsselten Tresor und hat ein eigenes Backup-Verfahren. Die Wiederherstellungsanleitungen für Mobilgeräte gelten für diesen Tresor nicht.
- Die Screenshots von Geräten verwenden synthetische Testdaten und zeigen, wie du dich durch die App bewegst. Die Nachrichtenzustellung zwischen echten Geräten lag außerhalb ihres Umfangs. Zusätzliche App-Illustrationen verwenden die im Android-Projekt eingecheckten UI-Referenzbilder im geprüften Quellstand. Sie veranschaulichen Bedienelemente, ohne zu behaupten, dass diese Funktionen auf einem Gerät gelaufen sind.
- Die Anleitungen wurden gegen diese Quellen geprüft und wurden bei keinem Release durchgängig von Anfang bis Ende getestet.
- Gemischte App-Versionen und gemischte Clients wurden weiterhin nicht als Ganzes zusammen getestet.
- Verknüpfte Geräte sind neu in der App für Linux und Windows und wurden für diese Anleitungen noch nicht getestet. Ohne Verknüpfung synchronisiert eine zweite Installation deinen Verlauf nicht.
- Agent-Connectors laufen auf deinem Mac oder Linux-Computer, getrennt von der Handy-App.

Den festgelegten MDK-Quellstand, die Rust-Toolchain und das Ergebnis des gezielten Tests findest du unter [Build-Schnellstart](/docs/build/quickstart).

## Deine Version finden

Öffne auf dem iPhone Einstellungen, dann Allgemein, dann iPhone-Speicher, und wähle White Noise aus, um die installierte Version zu sehen. Öffne auf Android **Einstellungen > Hilfe & Support > Hilfe > Über und Lizenzen**. **Version** und **Build-Nummer** zeigen, was installiert ist. Vergleiche sie mit den Release-Namen auf GitHub Releases, zum Beispiel `android-v2026.11.17`. Auch die System-App-Details von Android zu White Noise zeigen die Version an.

Öffne unter Windows und Linux **Einstellungen > Hilfe & Info** und vergleiche die Versionsnummer mit dem GitHub-Release-Tag der Desktop-App.

## Ein Problem melden

Gib beim Melden eines Problems deine Plattform und OS-Version sowie deine App-Version und den Build an. Entferne vorher Angaben anderer Personen aus Screenshots. Folge dann der Anleitung [Ein Problem melden](/docs/troubleshooting/report-problem).
