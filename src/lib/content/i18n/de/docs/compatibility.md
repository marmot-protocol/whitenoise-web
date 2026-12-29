# Kompatibilität

Hier stehen die Versionen und Quellcode-Stände, anhand derer wir diese Anleitungen geprüft haben. Die anderen Anleitungen verweisen auf diese Seite, damit die Versionsangaben an einem Ort stehen. Pakete für iPhone, Android, Mac, Windows und Linux findest du unter [Download](/download).

## Prüfstände der Plattformen

### iPhone

Erfordert iOS 18 oder neuer. Du bekommst die App im App Store; siehe [Download](/download).

- App-Store-Release: Am 20. Dezember 2026 bot der App Store Version 2026.11.16 an, veröffentlicht am 18. November 2026. Der App-Store-Eintrag zeigt keine Build-Nummer an.
- Geprüfter Quellstand: Version 2026.12.18, Build 61, Commit `0d165f0a4243c55a2b9b3594cb31cea6380441cc` auf dem iOS-Branch `master`, geprüft am 20. Dezember 2026. Das ist der Build, der für das nächste App-Store-Release getestet wird. Er bringt verknüpfte Geräte, den Status der quantensicheren Verschlüsselung, Agent-Sitzungen in Chats und weitere Bedienelemente, die in Version 2026.11.16 fehlen. Wenn deine App 2026.11.16 anzeigt, beschreiben manche Schritte Bedienelemente, die du noch nicht hast.
- Bilder des aktuellen Builds: Willkommen, Anmelden, Chats, Einstellungen, Geräte, Erscheinungsbild, Datenschutz & Sicherheit, Data & Storage, Speicher verwalten, KI-Agenten, Neue Umfrage, Gruppeninfo, Gruppen-Relays und Gruppenmoderation wurden am 21. Dezember 2026 aus einem unveränderten lokalen Debug-Production-Build des geprüften Quellstands, Version 2026.12.18 (61), Commit `0d165f0a4243c55a2b9b3594cb31cea6380441cc`, aufgenommen. Sie zeigen ein synthetisches Profil und eine fiktive Gruppe mit einem Mitglied, keine privaten Unterhaltungen.
- Frühere Bilder: Der Nachrichteneditor, eigene Emojis, Sticker, die Diktier-Steuerung und die Diagnose stammen aus Version 2026.11.16 (52), Quellstand `c2ee45e980f71f175abba1948022163a9bc11cf1`. Andere ausgewählte Bildschirme stammen aus Version 2026.11.10 (48), Quellstand `9e8e60372b2cbedfd77062342b9bc6c3821b55a7`. Das ältere Bild zu **Download-Speicher** ist als historisch gekennzeichnet: Dieser Bildschirm wurde aus dem geprüften Quellstand entfernt. Jede Aufnahme behält ihren eigenen Quellstand und Build im Bildverzeichnis.
- Aufnahmeumgebung: iPhone 17, iOS-27.2-Simulator (17. November und 21. Dezember 2026). Das sind weder App-Store-Binärdateien noch Aufnahmen von einem echten iPhone. Zum Diktieren per Gedrückthalten und für **Transkribieren** bei Sprachnachrichten brauchst du iOS 26 oder neuer und ein unterstütztes Sprachmodell; die App selbst unterstützt weiterhin iOS 18.
- Fehlende Prüfungen: Live-Sprachtranskription, Tests auf echten Geräten und mit dem App-Store-Build, das Verknüpfen von Geräten, Upgrades auf quantensichere Verschlüsselung, geräteübergreifende Nachrichtenzustellung, Push-Benachrichtigungen, Wiederherstellung und Moderation. Benachrichtigungen und das Teilen von Diagnosedaten waren während der Aufnahme ausgeschaltet. Das synthetische Profil und die Gruppe mit einem Mitglied befinden sich weiterhin in der lokalen Production-App; ob sie aufgeräumt wurden, ist nicht geprüft. Die bereits vorhandene Staging-App blieb unangetastet. Die noch fehlende Bildabdeckung wird in [issue14](https://github.com/marmot-protocol/whitenoise-web/issues/14) verfolgt.

### Android

Erfordert Android 11 oder neuer. Du bekommst die App bei Zapstore (empfohlen), Google Play oder GitHub; siehe [Download](/download).

- Neuestes öffentliches Release: `android-v2026.11.17`.
- Geprüfter Quellcode: Version 2026.12.18, Build 31, Commit `a9e483251263dc3d31e32530527958b93eb4e98f`. Bedienelemente, die aus dem geprüften Quellcode dokumentiert sind, können bis zur Veröffentlichung von 2026.12.18 neuer sein als das neueste öffentliche Release.
- Nachweis: Prüfung des Quellcodes. Die englischen Geräte-Screenshots stammen aus dem CI-Vorschau-Build von [Pull Request 3879](https://github.com/marmot-protocol/whitenoise-android/pull/3879), Quellcode `f2e491ccc2350fcc2e5fb0a0fda0d0c70e9a2221`, Android SDK 37. Dafür wurde die App mit synthetischen Testdaten auf einem Gerät bedient. Der Build stammt aus der Zeit vor Version 2026.11.17. Einige Bildschirme haben sich seither geändert. Weicht ein Screenshot von der App ab, folgt der Anleitungstext dem geprüften Quellcode.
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

### macOS

Du brauchst einen Mac mit Apple-Chip und macOS 15.6 oder neuer. Lade das mit einer Developer-ID notarisierte Disk-Image (`White-Noise-macOS-arm64.dmg`) über [Download](/download) oder [GitHub Releases](https://github.com/marmot-protocol/whitenoise-mac/releases/latest) herunter oder baue die App aus dem [Quellcode-Repository](https://github.com/marmot-protocol/whitenoise-mac); siehe [White Noise installieren und einrichten](/docs/get-started/install/macos).

- Release: `v2026.12.21`, Build 34, Commit `8b8a10744f2c1e4993c4151e5f4efcf75f2d984c`, geprüft am 21. Dezember 2026. Direkte DMG-Builds enthalten automatische Updates über Sparkle 2 (**White Noise > Nach Updates suchen …**).
- Screenshots: sechzehn englischsprachige Aufnahmen aus einem unveränderten lokalen Debug-Build von `v2026.12.21` (Build 34) unter macOS 27.2.1, mit synthetischen Profilen und einer fiktiven Gruppe mit zwei Mitgliedern bei deaktiviertem Teilen von Diagnosedaten. Die isolierten Entwicklungsdaten wurden nach der Aufnahme entfernt.
- Fehlende Prüfungen: Ende-zu-Ende-Zustellung zwischen getrennten Geräten, Aktionen aus Desktop-Benachrichtigungen, Geräteverknüpfung und Wiederherstellung.

### Computer für den Agent-Connector

Die aktuelle Einrichtungsanleitung auf der Website nennt Mac und Linux. Ob Windows unterstützt wird, ist unbekannt.

## Was das bedeutet

- Die Anleitungen für iOS und Android beruhen auf den oben genannten geprüften Quellständen. Der geprüfte iOS-Quellstand ist neuer als die Version im App Store. Die iOS-Screenshots stammen aus drei getrennt gekennzeichneten lokalen Builds, darunter vierzehn Aufnahmen aus dem geprüften Build 2026.12.18 (61). Wenn ein Bedienelement abweicht, vergleiche deine App-Version mit dem Stand ihrer Plattform und aktualisiere die App, sobald ein neueres Release verfügbar ist.
- Die macOS-Anleitungen beruhen auf dem oben genannten geprüften Release. Wenn ein Bedienelement abweicht, vergleiche deine App-Version mit dem macOS-Stand und wähle **White Noise > Nach Updates suchen …** (oder installiere das neueste DMG von GitHub Releases).
- Die Anleitungen für Linux und Windows folgen der neuesten stabilen Version. Die Desktop-App verwendet einen passwortgeschützten, verschlüsselten Tresor und hat ein eigenes Backup-Verfahren. Die Wiederherstellungsanleitungen für Mobilgeräte gelten für diesen Tresor nicht.
- Die Geräte-Screenshots verwenden synthetische Testdaten und zeigen die Navigation in der App. Die Zustellung zwischen echten Geräten war nicht Teil der Prüfung. Weitere App-Abbildungen stammen aus den im Android-Projekt hinterlegten UI-Referenzbildern der Version 2026.11.17. Sie zeigen Bedienelemente, ohne die Funktion auf einem Gerät nachzuweisen. Die Android-Illustrationen der Ansichten „Unterhaltungen“ und „Registrieren“ sind Renderings von Version 2026.12.21, die fiktive Chats und einen zufällig generierten Namen zeigen.
- Die Anleitungen wurden gegen diese Quellen geprüft und wurden bei keinem Release durchgängig von Anfang bis Ende getestet.
- Gemischte App-Versionen und gemischte Clients wurden weiterhin nicht als Ganzes zusammen getestet.
- Unter Android, im geprüften iOS-Quellstand und unter macOS kannst du Geräte verknüpfen, um auf allen dasselbe Konto zu verwenden; in kompatiblen Chats können deine Geräte beitreten und frühere Nachrichten teilen (siehe [Verknüpfte Geräte](/docs/using/devices/android) unter Android, [Geräte](/docs/settings/ios#devices) unter iOS und [Diesen Mac mit einem anderen Gerät verknüpfen](/docs/using/recovery/macos#link-this-mac-to-another-device) unter macOS). Verknüpfte Geräte sind auch in der App für Linux und Windows neu und wurden für diese Anleitungen noch nicht getestet; ohne Verknüpfung synchronisiert eine zweite Installation deinen Verlauf nicht.
- Agent-Connectors laufen auf deinem Mac oder Linux-Computer, getrennt von der Handy-App.

Den festgelegten MDK-Quellstand, die Rust-Toolchain und das Ergebnis des gezielten Tests findest du unter [Build-Schnellstart](/docs/build/quickstart).

## Deine Version finden

Öffne auf dem iPhone Einstellungen, dann Allgemein, dann iPhone-Speicher, und wähle White Noise aus, um die installierte Version zu sehen. Öffne auf Android **Einstellungen > Hilfe & Support > Hilfe > Über und Lizenzen**. **Version** und **Build-Nummer** zeigen, was installiert ist. Vergleiche sie mit den Release-Namen auf GitHub Releases, zum Beispiel `android-v2026.11.17`. Auch die System-App-Details von Android zu White Noise zeigen die Version an.

Öffne unter Windows und Linux **Einstellungen > Hilfe & Info** und vergleiche die Versionsnummer mit dem GitHub-Release-Tag der Desktop-App.

Öffne unter macOS die Einstellungen. Version und Build stehen unten in der Seitenleiste hinter **White Noise ·**.

## Ein Problem melden

Gib beim Melden eines Problems deine Plattform und OS-Version sowie deine App-Version und den Build an. Entferne vorher Angaben anderer Personen aus Screenshots. Folge dann der Anleitung [Ein Problem melden](/docs/troubleshooting/report-problem).
