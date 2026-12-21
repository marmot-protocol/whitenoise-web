# Kompatibilität

Diese Seite listet die Release- und Quellstände auf, gegen die diese Anleitungen geprüft wurden. Andere Anleitungen verweisen hierher, damit die Versionsangaben an einer Stelle stehen. Downloads für iPhone, Android und Mac findest du unter [Download](/download). Für Linux-Pakete und die Mac-App gibt es außerdem Einrichtungsanleitungen: [Linux](/docs/get-started/install/linux) und [macOS](/docs/get-started/install/macos).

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

### Linux

Pakete sind für x86-64 verfügbar, für ARM64 gibt es einen portablen Tarball. [GitHub Releases](https://github.com/marmot-protocol/whitenoise-linux/releases) bietet AppImage, Flatpak und portable Tarballs an. Portable Tarballs erfordern glibc 2.39 oder neuer.

- Neuestes öffentliches Release: `v2026.10.6-build.1`.
- Geprüfter Quellstand: `7d961e3526b534bd7283e5d409677806c5c64f2c`.
- Quelle der Screenshots: veröffentlichter Build `acbc3bb812c4676b550b0b42451c8ec2fcc64ec8`.
- Belege: Der portable x86-64-Tarball wurde per Prüfsumme kontrolliert, gestartet und mit dem Dummy-Videotreiber von SDL durchgeklickt, mit synthetischen Konten und deaktiviertem Netzwerk. Die Screenshots geben die gerenderten Pixel der App unverändert wieder; die Bildunterschriften unterscheiden Entwürfe von gesendeten Nachrichten.
- Fehlende Prüfungen: Installation von AppImage und Flatpak, Remote-Signer, vollständige Wiederherstellung, Integration der Desktop-Benachrichtigungen und clientübergreifende Zustellung. Die Screenshots belegen nicht, welche neueren Bedienelemente aus dem Quellstand im Release enthalten sind.

Die Steuerung für neue Chats unterscheidet sich zwischen diesen Ständen. Der veröffentlichte Build öffnet ein Formular für Adresse und Gruppenname und erlaubt eine Gruppe ohne weiteres Mitglied. Der geprüfte Quellstand verwendet eine Kontaktauswahl, gefolgt von **Neue Gruppe**, und verlangt ein erstes Mitglied. Die Anleitungen beschreiben den geprüften Quellstand; Screenshots stehen neben Bedienelementen, die im aufgenommenen Release vorhanden sind.

### macOS

Du brauchst einen Mac mit Apple-Chip und macOS 15.6 oder neuer. Lade das mit einer Developer-ID notarisierte Disk-Image (`White-Noise-macOS-arm64.dmg`) über [Download](/download) oder [GitHub Releases](https://github.com/marmot-protocol/whitenoise-mac/releases/latest) herunter oder baue die App aus dem [Quellcode-Repository](https://github.com/marmot-protocol/whitenoise-mac); siehe [White Noise installieren und einrichten](/docs/get-started/install/macos).

- Release: `v2026.12.21`, Build 34, Commit `8b8a10744f2c1e4993c4151e5f4efcf75f2d984c`, geprüft am 21. Dezember 2026. Direkte DMG-Builds enthalten automatische Updates über Sparkle 2 (**White Noise > Nach Updates suchen …**).
- Screenshots: sechzehn englischsprachige Aufnahmen aus einem unveränderten lokalen Debug-Build von `v2026.12.21` (Build 34) unter macOS 27.2.1, mit synthetischen Profilen und einer fiktiven Gruppe mit zwei Mitgliedern bei deaktiviertem Teilen von Diagnosedaten. Die isolierten Entwicklungsdaten wurden nach der Aufnahme entfernt.
- Fehlende Prüfungen: Ende-zu-Ende-Zustellung zwischen getrennten Geräten, Aktionen aus Desktop-Benachrichtigungen, Geräteverknüpfung und Wiederherstellung.

### Computer für den Agent-Connector

Die aktuelle Einrichtungsanleitung auf der Website nennt Mac und Linux. Ob Windows unterstützt wird, ist unbekannt.

## Was das bedeutet

- Die Anleitungen für iOS und Android beruhen auf den oben genannten geprüften Quellständen. Die iOS-Screenshots stammen aus zwei getrennt gekennzeichneten lokalen Builds. Wenn ein Bedienelement abweicht, vergleiche deine App-Version mit dem Stand ihrer Plattform und aktualisiere die App, sobald ein neueres Release verfügbar ist.
- Die macOS-Anleitungen beruhen auf dem oben genannten geprüften Release. Wenn ein Bedienelement abweicht, vergleiche deine App-Version mit dem macOS-Stand und wähle **White Noise > Nach Updates suchen …** (oder installiere das neueste DMG von GitHub Releases).
- Die Linux-Anleitungen beruhen auf dem oben genannten geprüften Quellstand, der neuere Bedienelemente enthalten kann als das öffentliche Release. Die Linux-App verwendet einen passwortverschlüsselten Tresor und hat ein eigenes Backup-Verfahren; die Anleitungen zur Wiederherstellung auf dem Handy gelten nicht für diesen Tresor.
- Die Screenshots von Geräten verwenden synthetische Testdaten und zeigen, wie du dich durch die App bewegst. Die Nachrichtenzustellung zwischen echten Geräten lag außerhalb ihres Umfangs. Zusätzliche App-Illustrationen verwenden die im Android-Projekt eingecheckten UI-Referenzbilder im geprüften Quellstand. Sie veranschaulichen Bedienelemente, ohne zu behaupten, dass diese Funktionen auf einem Gerät gelaufen sind.
- Die Anleitungen wurden gegen diese Quellen geprüft und wurden bei keinem Release durchgängig von Anfang bis Ende getestet.
- Gemischte App-Versionen und gemischte Clients wurden weiterhin nicht als Ganzes zusammen getestet.
- Auf iPhone, Android und Linux ist die Geräteverknüpfung noch in Entwicklung. Eine zweite Installation synchronisiert deinen Verlauf nicht. Im geprüften Mac-Quellstand kannst du Geräte verknüpfen, wenn in den Einstellungen **Geräte** erscheint. Siehe [Diesen Mac mit einem anderen Gerät verknüpfen](/docs/using/recovery/macos#link-this-mac-to-another-device).
- Agent-Connectors laufen auf deinem Mac oder Linux-Computer, getrennt von der Handy-App.

Den festgelegten MDK-Quellstand, die Rust-Toolchain und das Ergebnis des gezielten Tests findest du unter [Build-Schnellstart](/docs/build/quickstart).

## Deine Version finden

Öffne auf dem iPhone Einstellungen, dann Allgemein, dann iPhone-Speicher, und wähle White Noise aus, um die installierte Version zu sehen. Öffne auf Android **Einstellungen > Hilfe & Support > Hilfe > Über und Lizenzen**. **Version** und **Build-Nummer** zeigen, was installiert ist. Vergleiche sie mit den Release-Namen auf GitHub Releases, zum Beispiel `android-v2026.11.17`. Auch die System-App-Details von Android zu White Noise zeigen die Version an.

Öffne unter Linux **Einstellungen > Über** und vergleiche die Version mit dem Linux-GitHub-Release-Tag.

Öffne unter macOS die Einstellungen. Version und Build stehen unten in der Seitenleiste hinter **White Noise ·**.

## Ein Problem melden

Gib beim Melden eines Problems deine Plattform und OS-Version sowie deine App-Version und den Build an. Entferne vorher Angaben anderer Personen aus Screenshots. Folge dann der Anleitung [Ein Problem melden](/docs/troubleshooting/report-problem).
