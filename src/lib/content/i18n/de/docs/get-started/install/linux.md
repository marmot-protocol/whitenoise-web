# White Noise installieren und einrichten

White Noise für Linux gibt es als x86-64-AppImage und Flatpak-Bundle sowie als portable Tarballs für x86-64 und ARM64. Wähle das Paket für deinen Prozessor, erstelle dann einen passwortgeschützten Geräte-Tresor und füge ein Nostr-Konto hinzu.

Der Text folgt dem [geprüften Linux-Quellcode](/docs/compatibility#linux). Die Screenshots zeigen `v2026.10.6-build.1` mit synthetischen Offline-Daten. Bedienelemente können abweichen; der Nachrichtenaustausch zwischen verschiedenen Apps und die vollständige Wiederherstellung wurden nicht überprüft.

## App herunterladen

Öffne die [GitHub-Releases](https://github.com/marmot-protocol/whitenoise-linux/releases) des Projekts. Lade nur ein Paket herunter, nicht alle drei Formate.

Unter ARM64 verwendest du den ARM64-Tarball, kein x86-64-AppImage und kein Flatpak. Die geprüften Release-Anleitungen bieten kein 32-Bit-Linux-Paket und keine Kompatibilitätsgarantie für musl/Alpine.

### AppImage

Das AppImage gibt es nur für x86-64 und enthält seine Bibliotheken, Schriften und Emojis. Für japanischen Text muss die Schrift Noto Sans CJK im System installiert sein: Installiere `noto-fonts-cjk` unter Arch oder `fonts-noto-cjk` unter Debian und Ubuntu.

Mache das AppImage im Ordner mit deinem Download ausführbar und starte es. Die folgenden Befehle mit Platzhalter setzen voraus, dass es in diesem Ordner nur einen passenden Download gibt:

```sh
chmod +x WhiteNoise-*-x86_64.AppImage
./WhiteNoise-*-x86_64.AppImage
```

### Flatpak

Das Flatpak-Bundle gibt es nur für x86-64. Es setzt Flatpak mit der vom Bundle verwendeten GNOME-50-Laufzeitumgebung voraus.

Installiere das heruntergeladene Bundle für dein Benutzerkonto und starte es dann:

```sh
flatpak install --user WhiteNoise-*-x86_64.flatpak
flatpak run dev.ipf.whitenoise
```

Flatpak speichert die App-Daten unter `~/.var/app/dev.ipf.whitenoise/`. Die Einstellung **Beim Anmelden starten** wirkt außerhalb der Sandbox.

### Portabler Tarball

Der portable Tarball setzt glibc 2.39 oder neuer voraus. Lade `WhiteNoise-<version>-linux-amd64.tar.gz` für x86-64 oder `WhiteNoise-<version>-linux-arm64.tar.gz` für ARM64 herunter.

Entpacke das gesamte Archiv mit deinem Archivmanager und lass die Dateien zusammen. Öffne den entpackten Ordner und starte das Skript `whitenoise` auf der obersten Ebene. Starte keine interne Binärdatei, nachdem du sie von den mitgelieferten Ressourcen getrennt hast.

„Portabel“ bezieht sich auf das Paket und ist kein Versprechen, dass die Kontodaten neben der ausführbaren Datei bleiben. **Einstellungen > Speicher > Speicherort** zeigt das Datenverzeichnis der App.

## Geräte-Tresor erstellen

> **Bevor du fortfährst:** Es gibt keine Möglichkeit, das Tresor-Passwort zurückzusetzen, ohne deine Geheimnisse zu verlieren. Bewahre das Passwort an einem sicheren Ort auf. Wenn du es verlierst, kannst du die Schlüssel und verschlüsselten Daten dieses Geräts möglicherweise nicht mehr nutzen, selbst wenn du noch ein Einstellungsbackup hast.

1. Öffne White Noise. Bei einer neuen Installation wirst du aufgefordert, ein Passwort zu wählen.
2. Gib in **Passwort** ein Passwort ein, das du nirgendwo sonst verwendest, und wiederhole es in **Passwort bestätigen**.
3. Wähle **Weiter**. Wenn die Stärkeprüfung es ablehnt, nimm voneinander unabhängige Wörter oder ein Passwort aus einem Passwortmanager.

Die Passwort-Stärkeprüfung läuft offline. Sie verlangt keine bestimmte Mischung von Zeichenklassen. Bei späteren Starts erscheint **Entsperren**; dafür brauchst du das Tresor-Passwort dieses Geräts. Das Passwort ist unabhängig von deinem privaten Nostr-Schlüssel und von jedem Passwort, das du für ein exportiertes Backup wählst.

<figure><a href="/docs/linux/vault-setup.svg"><img src="/docs/linux/vault-setup.svg" alt="Einrichtung des Tresor-Passworts mit zwei leeren Passwortfeldern." loading="lazy" width="990" height="625" /></a><figcaption class="type-small">Der Bildschirm zur Tresor-Einrichtung. Trotz seiner Formulierung ist nicht jede Einstellungsdatei verschlüsselt; siehe den <a href="/docs/using/privacy/linux#understand-what-is-stored-locally">Datenschutz-Leitfaden</a>. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

## Konto hinzufügen

Der Anmeldebildschirm bietet vier Möglichkeiten:

- **Neuen Schlüssel erzeugen** erstellt eine Nostr-Identität und veröffentlicht ein Starterprofil. Veröffentlichte Profilangaben und Profilbilder sind öffentlich. Bearbeite sie später unter [Dein Profil](/docs/using/profiles/linux).
- **Ich habe einen nsec** importiert einen vorhandenen privaten Schlüssel. Füge den Wert `nsec1...` ein und wähle **Weiter**. Ein `npub` ist öffentlich und kann dich nicht anmelden.
- **Mit einem bunker-Link verbinden** akzeptiert einen `bunker://`-Link, den dein NIP-46-Remote-Signer bereitstellt. Wähle **Weiter**, lass den Signer geöffnet und genehmige seine Anfragen dort.
- **Mit einem Remote-Signer koppeln** fragt nach einem Signer-Relay wie `wss://...`. Wähle **Kopplungslink erstellen** und scanne dann den angezeigten Code in deinem Signer oder nutze **Kopplungslink kopieren** für seinen `nostrconnect://`-Link. Genehmige die Verbindung und die angeforderten Signaturen im Signer.

Ein lokales Konto bewahrt seinen privaten Schlüssel im verschlüsselten Tresor dieses Geräts auf. Bei einem Konto mit Remote-Signer bleibt der private Schlüssel der Identität im Signer; White Noise speichert seine Client-Sitzungsschlüssel und gerätelokalen Schlüssel im Tresor. Anzeigen und Exportieren sind für den privaten Schlüssel eines Remote-Signers nicht verfügbar. Bewahre in diesem Signer ein separates Backup auf.

**Backup importieren** auf dem Anmeldebildschirm importiert das Linux-Einstellungsbackup, kein Konto- oder Nachrichtenverlaufs-Backup. Für ein verschlüsseltes `ncryptsec`-Identitätsbackup lies [Dein Konto sichern und wiederherstellen](/docs/using/recovery/linux), bevor du deine alte Installation entfernst.

Wenn die Anmeldung fehlschlägt, lies die Fehlermeldung und nutze **Fehler kopieren**, falls du Hilfe brauchst. Bei Remote-Verbindungen werden eventuell **Genehmigungslink des Signers prüfen** oder **Verbindung abbrechen** angeboten. Generiere keinen weiteren Schlüssel, um die Identität wiederherzustellen, die du bereits benutzt.

<figure><a href="/docs/linux/sign-in.svg"><img src="/docs/linux/sign-in.svg" alt="Linux-Anmeldemöglichkeiten für lokale Schlüssel und Remote-Signer." loading="lazy" width="990" height="548" /></a><figcaption class="type-small">Wähle nach dem Entsperren des Geräte-Tresors einen lokalen Schlüssel oder einen Remote-Signer. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

## Verbindung abschließen

Auf einer leeren Chats-Seite prüft **Erste Schritte** die Relay-Verbindung, dein veröffentlichtes Schlüsselpaket und deinen ersten Chat. Nutze **Jetzt prüfen** für eine wartende Prüfung und **Veröffentlichen**, wenn kein Schlüsselpaket veröffentlicht ist. Mit Schlüsselpaketen können andere dich einladen.

Bevor du das Gerät wechselst oder ein Konto entfernst, [sichere seine Identität](/docs/using/recovery/linux). Folge dann [Nachricht senden](/docs/get-started/first-message/linux).
