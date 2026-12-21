# White Noise installieren und einrichten

White Noise für macOS läuft auf einem Mac mit Apple-Chip und macOS 15.6 oder neuer. Erstelle ein neues Profil oder melde dich mit einer Nostr-Identität an, die du bereits hast.

Der Text folgt dem [geprüften macOS-Quellcode](/docs/compatibility#macos). Die Screenshots zeigen einen lokalen Build von `v2026.12.21` (Build 34) mit synthetischen Profilen.

## App beziehen

1. Lade das notarisierte Disk-Image (`White-Noise-macOS-arm64.dmg`) von [Download](/download) oder [GitHub Releases](https://github.com/marmot-protocol/whitenoise-mac/releases/latest) herunter.
2. Öffne die `.dmg`-Datei und ziehe **White Noise** in deinen Ordner **Programme**.
3. Öffne **White Noise** aus **Programme**. Direkte DMG-Builds suchen automatisch nach Updates, und du kannst manuell über **White Noise > Nach Updates suchen …** danach suchen.

Wenn du die App stattdessen selbst bauen möchtest, folge der [Build-Anleitung auf GitHub](https://github.com/marmot-protocol/whitenoise-mac/blob/master/README.md#building-and-running). Du brauchst Xcode mit der Swift-6-Toolchain und beim ersten Build eine Netzwerkverbindung.

> **Bevor du aus dem Quellcode baust:** Wenn du das Projekt aus Xcode startest, erstellt Xcode die Entwicklungs-App **White Noise Dev**. Sie speichert ihre Daten getrennt von der regulären White-Noise-App, sodass Profile und Chats, die du in einer erstellst, nicht in der anderen erscheinen. Wenn du die Anmeldung mit einer echten Identität testest, sichere vorher ihren privaten Schlüssel.

**Erwartetes Ergebnis:** White Noise öffnet sich mit einem Willkommensbildschirm mit **Anmelden** und **Registrieren**.

<figure><a href="/docs/macos/welcome.svg"><img src="/docs/macos/welcome.svg" alt="Willkommensbildschirm von White Noise für macOS mit den Buttons „Anmelden“ und „Registrieren“." loading="lazy" width="480" height="680" /></a><figcaption class="type-small">Der macOS-Willkommensbildschirm mit „Anmelden“ und „Registrieren“. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

## Neues Profil erstellen

**Dein Profil ist öffentlich.** Jeder kann deinen Namen, dein Foto und **Über** sehen, auch Personen, die andere Apps im selben Netzwerk nutzen. Du kannst einen Spitznamen als Namen verwenden. Fotos können online bleiben, auch nachdem du sie aus deinem Profil entfernt hast.

1. Klicke auf dem Willkommensbildschirm auf **Registrieren**.
2. Gib unter **Erstelle dein Profil** im Feld **Name** deinen Namen ein. **Über** und ein Foto sind optional.
3. Um ein Foto hinzuzufügen, klicke auf **Foto hinzufügen** und wähle dann **Datei auswählen…** oder **Bild im Web finden…**. Die Websuche sendet deine Suchbegriffe an Openverse, und das gewählte Bild wird vor der Verwendung auf einen öffentlichen Medienserver kopiert.
4. Klicke auf **Profil erstellen**.

Wenn du abbrichst, bevor du fertig bist, fragt White Noise **Dieses Profil verwerfen?** Klicke auf **Verwerfen**, um deine Eingaben zu verwerfen, oder auf **Abbrechen**, um das Profil weiter zu bearbeiten.

<figure><a href="/docs/macos/sign-up.svg"><img src="/docs/macos/sign-up.svg" alt="Bildschirm „Erstelle dein Profil“ in White Noise für macOS mit „Name“, „Über“, „Foto hinzufügen“, dem Hinweis zur öffentlichen Sichtbarkeit und „Profil erstellen“." loading="lazy" width="480" height="680" /></a><figcaption class="type-small">„Erstelle dein Profil“ mit einem synthetischen Namen und Über-Text. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

## Mit einem privaten Schlüssel anmelden

Dein öffentlicher Schlüssel (`npub`) ist die Adresse, die du mit anderen teilst. Mit deinem privaten Schlüssel (`nsec`) meldest du dich an. Jeder, der deinen `nsec` hat, kann dein Profil nutzen, und White Noise kann einen verlorenen nicht wiederherstellen.

1. Klicke auf dem Willkommensbildschirm auf **Anmelden**.
2. Füge deinen Schlüssel in **Privater Schlüssel** ein. Er beginnt mit `nsec`.
3. Klicke auf **Anmelden**.

Wenn White Noise **Dieser private Schlüssel ist ungültig. Überprüfe ihn und versuche es erneut.** meldet, prüfe, ob du den ganzen Schlüssel kopiert hast. Der Anmeldebildschirm akzeptiert einen `nsec`, kein verschlüsseltes `ncryptsec1`-Backup; siehe [Import eines verschlüsselten Backups](/docs/settings/identity#encrypted-backup-import).

<figure><a href="/docs/macos/sign-in.svg"><img src="/docs/macos/sign-in.svg" alt="Bildschirm „Anmelden“ in White Noise für macOS mit einem leeren Feld „Privater Schlüssel“ und dem Button „Remote-Signer verwenden“." loading="lazy" width="480" height="680" /></a><figcaption class="type-small">„Anmelden“ akzeptiert einen privaten nsec-Schlüssel oder wechselt zu „Remote-Signer verwenden“. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

## Mit einem Remote-Signer anmelden

Mit einem Remote-Signer bleibt dein privater Schlüssel in deiner Signer-App, und White Noise bittet sie um Signaturen. Du brauchst einen NIP-46-Bunker-Link vom Signer.

1. Klicke auf dem Bildschirm **Anmelden** auf **Remote-Signer verwenden**.
2. Füge den Link in **Bunker-Link** ein. Er beginnt mit `bunker://`. Klicke auf **Fortfahren**.
3. Prüfe unter **Diesen Signer erlauben** die Berechtigungen, die White Noise anfragt. Es wird nichts verbunden, bevor du sie genehmigst. Klicke auf **Genehmigen und verbinden**.
4. Genehmige die Verbindungsanfrage in deiner Signer-App. Wenn **Signer-Genehmigung erforderlich** erscheint, klicke auf **Genehmigungsseite öffnen**, schließe den Vorgang in deinem Browser ab und klicke dann auf **Ich bin fertig**.

## Einrichtung abschließen

Nach der Anmeldung arbeitet White Noise eine Checkliste ab: **Dein Profil**, **Gefolgte Personen**, **Deine Relays**, **Nachrichteneingang**, **Chats auf diesem Mac** und **Sichere Nachrichten**. Jeder Punkt zeigt **Wartet**, **Wird geprüft …**, **Fertig** oder **Übersprungen**. Punkte mit **Prüfen oder überspringen** oder **Zum Fortfahren beheben** brauchen deine Aufmerksamkeit; klicke auf **Prüfen und fortfahren**, um sie zu sehen.

**Bevor du eine Relay-Liste speicherst:** Beim Speichern wird sie als deine öffentliche Relay-Liste veröffentlicht und ersetzt die vorherige; Einträge, die du weglässt, werden entfernt. Prüfe jede Adresse, bevor du sie genehmigst.

- **Dein Profil**: Wenn White Noise kein Profil findet, fragt es nach einem. Klicke auf **Speichern**, um es zu veröffentlichen, oder auf **Nicht jetzt**, um den Schritt zu überspringen.
- **Deine Relays** und **Nachrichteneingang**: Posteingangs-Relays empfangen Einladungen zu neuen Chats und Gruppen. Wenn keine nutzbare Relay-Liste gefunden wird, wähle **Standard-Relays verwenden** oder **Meine Relays finden**, um ein Relay zu durchsuchen, das du mit diesem Profil schon genutzt hast. Die Suche veröffentlicht nichts. Lese- und Schreibrollen werden pro Relay festgelegt; behalte mindestens ein Schreib-Relay. Klicke auf **Änderungen prüfen**, um die Liste vor dem Veröffentlichen zu kontrollieren.
- **Chats auf diesem Mac**: Die Anmeldung allein stellt deine bestehenden Chats und Nachrichten nicht wieder her. Wenn du ein anderes Gerät nutzt, behalte dort App und Daten, bis du deine Chats hier geprüft hast. Um Chats von einem anderen Gerät zu übernehmen, siehe [Diesen Mac mit einem anderen Gerät verknüpfen](/docs/using/recovery/macos#link-this-mac-to-another-device).
- **Sichere Nachrichten** muss bereit sein, bevor du Chats öffnen kannst.

Wenn die Checkliste **Du kannst jetzt chatten** anzeigt, klicke auf **Chats öffnen**. Wenn ein Schritt fehlschlägt, klicke auf **Erneut versuchen**. Wenn die Einrichtung eine gespeicherte Anmeldesitzung nicht wiederherstellen kann, nutze **Anmeldung wiederherstellen** wie unter [Mit deinem Schlüssel anmelden](/docs/using/recovery/macos#sign-in-with-your-key) beschrieben. Zum Beenden klicke auf **Anmeldung abbrechen**; das Profil ist dann auf diesem Mac nicht angemeldet, und bereits daran vorgenommene Änderungen bleiben erhalten.

## Festlegen, was du teilst

Wenn du Chats zum ersten Mal erreichst, bietet ein Fenster **Hilf, White Noise zu verbessern** zwei Freigabeoptionen an. Beide sind anfangs aus, und wenn du das Fenster schließt, ohne eine einzuschalten, wird gespeichert, dass du abgelehnt hast. Siehe [macOS-Diagnose und lokale Protokolle](/docs/settings/macos/diagnostics).

Bevor du die App entfernst oder auf einen anderen Mac wechselst, [sichere deinen privaten Schlüssel](/docs/using/recovery/macos). Folge dann [Nachricht senden](/docs/get-started/first-message/macos).
