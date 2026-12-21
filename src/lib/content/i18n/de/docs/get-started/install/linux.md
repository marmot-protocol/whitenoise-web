# White Noise installieren und einrichten

White Noise läuft unter Windows und Linux als dieselbe Desktop-App. Für Windows gibt es ein Installationsprogramm und eine portable ZIP-Datei. Für Linux gibt es ein AppImage und ein Flatpak-Bundle für x86-64 sowie portable Tarballs für x86-64 und ARM64. Wähle das Paket für dein System, erstelle einen passwortgeschützten Geräte-Tresor und füge ein Nostr-Konto hinzu.

Die Anleitung folgt der Version `v2026.11.27-build.2` (siehe [Kompatibilität](/docs/compatibility#linux-and-windows)). Die Screenshots zeigen die Linux-App in Version `v2026.10.6-build.1` mit Testdaten im Offlinebetrieb. Einige Bildschirme sehen mittlerweile anders aus. Die Windows-Pakete wurden für diese Anleitung nicht ausgeführt. Der Nachrichtenaustausch zwischen verschiedenen Clients und die vollständige Wiederherstellung wurden nicht geprüft.

## App herunterladen

Öffne die [aktuelle GitHub-Version](https://github.com/marmot-protocol/whitenoise-linux/releases/latest) des Projekts. Lade nur das Paket für dein System herunter.

Zur Version gehört die Datei `SHA256SUMS.txt`. Vergleiche zur Prüfung den SHA-256-Hash des Downloads mit dem passenden Eintrag in der Datei.

### Windows

White Noise braucht Windows 10 oder neuer auf einem 64-Bit-PC mit x86-64-Prozessor. Für ARM-Prozessoren gibt es kein Windows-Paket.

> **Vor der Deinstallation oder einem erneuten Start von Setup:** Bei der Deinstallation von White Noise werden der Geräte-Tresor, die lokalen Kontoschlüssel, die Chats und die Einstellungen auf diesem Computer gelöscht. Dieselben Daten werden auch gelöscht, wenn du in Setup bestätigst, eine Installation zu ersetzen. Das gilt auch, wenn du vorher die portable ZIP-Datei verwendet hast. Windows behandelt den Installationsordner `%LOCALAPPDATA%\WhiteNoise` und den Datenordner `%LOCALAPPDATA%\whitenoise` als denselben Ordner. [Exportiere zuerst die verschlüsselte Identität jedes lokalen Kontos](/docs/using/recovery/linux#export-a-local-identity) und bei Bedarf [ein Einstellungsbackup](/docs/using/recovery/linux#create-a-settings-backup). Speichere sie außerhalb dieses Ordners. Verwende für Updates die integrierte Update-Funktion von White Noise.

Wähle eines der Pakete.

- [`WhiteNoise-win-Setup.exe`](https://github.com/marmot-protocol/whitenoise-linux/releases/latest/download/WhiteNoise-win-Setup.exe) installiert White Noise für dein Windows-Benutzerkonto. Dafür sind keine Administratorrechte nötig. Das Installationsprogramm legt Verknüpfungen auf dem Desktop und im Startmenü sowie einen Eintrag in der Liste der installierten Apps an und öffnet dann White Noise.
- [`WhiteNoise-win-Portable.zip`](https://github.com/marmot-protocol/whitenoise-linux/releases/latest/download/WhiteNoise-win-Portable.zip) läuft ohne Installation. Entpacke das gesamte Archiv in einen Ordner, in den du schreiben kannst, lass die Dateien zusammen und starte dann `White Noise.exe` direkt im entpackten Ordner.

Die Windows-Pakete sind nicht codesigniert. Microsoft Defender SmartScreen kann beim Öffnen **Der Computer wurde durch Windows geschützt** und einen unbekannten Herausgeber anzeigen. Lade die Pakete nur aus einem GitHub-Release des Projekts herunter. Prüfe die Datei in PowerShell mit `Get-FileHash .\WhiteNoise-win-Setup.exe` (oder dem Namen der ZIP-Datei) und vergleiche den Hash mit `SHA256SUMS.txt`. Wähle dann **Weitere Informationen** und **Trotzdem ausführen**.

Beide Pakete speichern deine Daten unter `%LOCALAPPDATA%\whitenoise`. Dazu gehören der Geräte-Tresor, lokale Kontoschlüssel, Nachrichten, Medien und Einstellungen. Auch bei der portablen ZIP-Datei liegen die Daten nicht neben der App. **Einstellungen > Datenschutz & Speicher > Datenordner** zeigt den verwendeten Ordner.

Wenn du die Backups erstellt hast, kannst du White Noise aus der Liste der installierten Apps von Windows deinstallieren. Bei der portablen ZIP-Datei löschst du den entpackten Ordner. Deine Daten bleiben in `%LOCALAPPDATA%\whitenoise`, bis du sie löschst.

### AppImage

Das AppImage gibt es nur für x86-64. Es enthält seine Bibliotheken, Schriften und Emojis. Für japanischen und koreanischen Text muss die Systemschrift Noto Sans CJK installiert sein. Installiere unter Arch `noto-fonts-cjk` oder unter Debian und Ubuntu `fonts-noto-cjk`.

Mache das AppImage im Ordner mit deinem Download ausführbar und starte es. Die folgenden Befehle mit Platzhalter setzen voraus, dass es in diesem Ordner nur einen passenden Download gibt:

```sh
chmod +x WhiteNoise-*-x86_64.AppImage
./WhiteNoise-*-x86_64.AppImage
```

Lass das AppImage in einem Ordner, in den nur dein Benutzerkonto schreiben kann, damit es sich selbst aktualisieren kann.

### Flatpak

Das Flatpak gibt es nur für x86-64 und verwendet die GNOME-50-Laufzeitumgebung. Du kannst es auf zwei Arten installieren.

- Über [Orchard](https://github.com/Letdown2491/orchard) ab Version 0.3. Orchard installiert White Noise aus seinem Katalog, prüft vor der Installation die signierte Version und hält die App aktuell. Den Herausgeberschlüssel zum Vergleichen findest du in `orchard.txt` im White-Noise-Repository.
- Über das eigenständige Bundle der Version. Dieses Bundle aktualisiert sich nicht selbst. Installiere es für dein Benutzerkonto und starte es dann.

```sh
flatpak install --user WhiteNoise-*-x86_64.flatpak
flatpak run dev.ipf.whitenoise
```

Flatpak speichert die App-Daten unter `~/.var/app/dev.ipf.whitenoise/`. Die Einstellung **Beim Anmelden starten** wirkt außerhalb der Sandbox.

### Portabler Tarball

Der portable Tarball benötigt glibc 2.39 oder neuer. Lade die Datei mit der Endung `-linux-amd64.tar.gz` für x86-64 oder `-linux-arm64.tar.gz` für ARM64 herunter. Verwende unter ARM64 den dafür vorgesehenen Tarball. Das AppImage und das Flatpak sind für x86-64. Die Version enthält kein Linux-Paket für 32-Bit-Systeme und garantiert keine Kompatibilität mit musl oder Alpine.

Entpacke das gesamte Archiv mit deinem Archivmanager und lass die Dateien zusammen. Öffne den entpackten Ordner und starte das Skript `whitenoise` auf der obersten Ebene. Starte keine interne Binärdatei, nachdem du sie von den mitgelieferten Ressourcen getrennt hast.

„Portabel“ beschreibt das Paket. Die Kontodaten können an einem anderen Ort als die ausführbare Datei liegen. **Einstellungen > Datenschutz & Speicher > Datenordner** zeigt den Datenordner der App.

## White Noise aktuell halten

Wie White Noise Updates erhält, hängt vom Paket ab.

- **Windows-Installationsprogramm und portable ZIP-Datei:** White Noise prüft beim Start und alle sechs Stunden die GitHub-Releases des Projekts und lädt eine neuere stabile Version im Hintergrund herunter. Anschließend erscheint **White Noise *Version* ist bereit zur Installation.** Wähle **Jetzt neu starten** oder **Später**, um das Update beim nächsten Start von White Noise anzuwenden. **Einstellungen > Hilfe & Info > Updates** zeigt den Update-Status an und bietet **Jetzt prüfen**. Bei der Update-Prüfung verbindet sich die App direkt mit GitHub und umgeht ihren SOCKS5-Proxy.
- **AppImage:** Öffne **Einstellungen > Hilfe & Info > Updates** und wähle **Jetzt prüfen**. Aktiviere **Updates automatisch herunterladen**, um beim Start und alle sechs Stunden nach Updates zu suchen. Die Option ist zunächst aus. Updates müssen mit demselben Schlüssel wie das verwendete AppImage signiert sein. Wenn ein Update bereitsteht, wähle **Jetzt neu starten**. Solange ein SOCKS5-Proxy eingerichtet ist, sind Update-Prüfungen deaktiviert. Lade die neue Version dann selbst herunter.
- **Flatpak:** Orchard installiert Updates. Wenn du das eigenständige Bundle verwendest, installiere das Bundle der nächsten Version selbst.
- **Portabler Tarball:** Lade jede neue Version selbst herunter und entpacke sie.

Wenn du Setup unter Windows für ein Update erneut ausführst, werden deine Daten gelöscht. Lies die Warnung unter [Windows](#windows).

## Geräte-Tresor erstellen

> **Bevor du fortfährst:** White Noise kann dieses Passwort nicht zurücksetzen, um den vorhandenen Tresor zu entsperren. Bewahre das Passwort sicher auf. Wenn du es vergisst, kannst du auf diesem Gerät erst weiterarbeiten, nachdem du den Tresor gelöscht hast. Dabei gehen seine Schlüssel, Chats und wartenden Nachrichten verloren. Ein Einstellungsbackup hilft dabei nicht.

1. Öffne White Noise. Bei einer neuen Installation steht **Schütze zuerst deine gespeicherten Schlüssel.** Wähle **Weiter**.
2. Gib unter **Wähle ein Passwort für den Tresor** ein einzigartiges Passwort ein und wähle **Weiter**.
3. Gib es unter **Bestätige dein Passwort** erneut ein und wähle **Tresor erstellen**.

Die Passwortprüfung läuft offline und verlangt keine bestimmte Mischung von Zeichenarten. Wenn die Prüfung das Passwort als schwach einstuft, wähle ein längeres, etwa eine Folge aus Wörtern ohne Zusammenhang oder ein Passwort aus einem Passwortmanager. Mit **Dieses Passwort trotzdem verwenden** behältst du das schwache Passwort.

Bei jedem späteren Start fragt die App nach dem Passwort, bevor sie den Tresor öffnet. Das Tresor-Passwort ist unabhängig von deinem geheimen Nostr-Schlüssel und von Passwörtern für exportierte Backups.

<figure><a href="/docs/linux/vault-setup.svg"><img src="/docs/linux/vault-setup.svg" alt="Einrichtung des Tresor-Passworts in einer früheren Version mit zwei leeren Passwortfeldern." loading="lazy" width="990" height="625" /></a><figcaption class="type-small">Tresor-Einrichtung in einer früheren Version, die beide Passwortfelder zusammen zeigte. Die aktuelle Version fragt zuerst nach dem Passwort und dann nach der Bestätigung. Einige Einstellungsdateien sind unverschlüsselt. Siehe den <a href="/docs/using/privacy/linux#understand-what-is-stored-locally">Datenschutz-Leitfaden</a>. Wähle das Bild zum Vergrößern aus.</figcaption></figure>

## Konto hinzufügen

Nach dem Erstellen des Tresors fragt White Noise nach einem Konto.

- **Konto erstellen** legt eine neue Nostr-Identität an, unabhängig von deinen bisherigen Konten. White Noise zeigt dann **Prüfe dein öffentliches Profil** mit einem vorgeschlagenen Namen und Bild. Ändere bei Bedarf den Namen im Feld **ANZEIGENAME** und wähle **Erstellen und veröffentlichen**. Dein Name und ein Link zu deinem Bild werden an öffentliche Nostr-Relays gesendet. Das Bild selbst wird auf den öffentlichen Bildserver hochgeladen, der auf dem Bildschirm steht. Deine Chats werden nicht veröffentlicht. Du kannst dein Profil später unter [Dein Profil](/docs/using/profiles/linux) bearbeiten.
- **Vorhandenes Konto verwenden** öffnet die Anmeldemöglichkeiten.
  - **Geheimen Schlüssel importieren (nsec)** speichert einen vorhandenen geheimen Schlüssel im Tresor dieses Geräts. Füge den Wert `nsec1...` ein und wähle **Weiter**. Ein `npub` ist öffentlich und eignet sich nicht zur Anmeldung.
  - **Mit einem bunker-Link verbinden** akzeptiert einen `bunker://`-Link deines NIP-46-Remote-Signers. Wähle **Weiter**, lass den Signer geöffnet und genehmige seine Anfragen dort.
  - **Mit einem Remote-Signer koppeln** fragt nach einem Relay für den Signer, etwa `wss://...`. Wähle **Kopplungslink erstellen** und scanne den angezeigten Code mit deinem Signer oder nutze **Kopplungslink kopieren**, um den `nostrconnect://`-Link zu kopieren. Genehmige die Verbindung und die angeforderten Signaturen im Signer.

Bei einem lokalen Konto bleibt der geheime Schlüssel im verschlüsselten Tresor dieses Geräts. Bei einem Konto mit Remote-Signer bleibt der geheime Schlüssel der Identität im Signer. White Noise speichert seine Client-Sitzungsschlüssel und gerätelokalen Schlüssel im Tresor. Dieses Gerät kann den Schlüssel eines Remote-Signers weder anzeigen noch exportieren. Bewahre eine separate Sicherung in diesem Signer auf.

**Einstellungssicherung importieren** auf dem Kontobildschirm stellt nur Einstellungen wieder her. Konten, geheime Schlüssel und Chats werden nicht wiederhergestellt. Wie du eine verschlüsselte `ncryptsec`-Sicherung einer Identität verwendest, steht unter [Dein Konto sichern und wiederherstellen](/docs/using/recovery/linux). Lies die Anleitung, bevor du deine alte Installation entfernst.

Wenn die Anmeldung fehlschlägt, lies die Fehlermeldung. Wähle **Fehler kopieren**, falls du Hilfe brauchst. Bei Remote-Verbindungen erscheinen gegebenenfalls **Genehmigungslink des Signers prüfen** oder **Verbindung abbrechen**. Erstelle zur Wiederherstellung deiner bestehenden Identität kein neues Konto.

<figure><a href="/docs/linux/sign-in.svg"><img src="/docs/linux/sign-in.svg" alt="Anmeldemöglichkeiten für lokale Schlüssel und Remote-Signer in einer früheren Version." loading="lazy" width="990" height="548" /></a><figcaption class="type-small">Anmeldung in einer früheren Version, die alle Methoden auf einem Bildschirm aufführte. In der aktuellen Version wählst du zuerst Konto erstellen oder Vorhandenes Konto verwenden. Wähle das Bild zum Vergrößern aus.</figcaption></figure>

## Verbindung abschließen

Bis du deinen ersten Chat startest, zeigt die Seite Chats drei Prüfschritte zur Relay-Verbindung, zum Schlüsselpaket und zum ersten Chat. Wähle **Jetzt prüfen**, wenn die Relays noch nicht verbunden sind, **Nach einem Schlüsselpaket suchen**, um ein vorhandenes Paket zu finden, und **Veröffentlichen**, falls keines veröffentlicht ist. Schlüsselpakete ermöglichen anderen, dich in verschlüsselte Chats einzuladen.

Bevor du das Gerät wechselst oder ein Konto entfernst, [sichere seine Identität](/docs/using/recovery/linux). Folge dann [Nachricht senden](/docs/get-started/first-message/linux).
