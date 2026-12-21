# Datenschutz- und Sicherheitseinstellungen

Die meisten dieser Optionen findest du in den Einstellungen unter **Datenschutz & Sicherheit**.

Der Text folgt dem [geprüften macOS-Quellcode](/docs/compatibility#macos).

## Dein Profil ist öffentlich

Jeder kann deinen Namen, dein Foto und **Über** sehen, auch Personen, die andere Apps im selben Netzwerk nutzen. Du kannst einen Spitznamen als Namen verwenden. Fotos können online bleiben, auch nachdem du sie aus deinem Profil entfernt hast.

## Diagnose

**Diagnose & Verbesserungen** enthält zwei Freigabeoptionen, **Nutzungs- und Telemetriedaten teilen** und **Gruppendiagnoseprotokolle teilen**. Sie gelten für alle Konten auf diesem Mac. Wenn du Chats zum ersten Mal erreichst, fragt ein Fenster **Hilf, White Noise zu verbessern** danach. Beide sind anfangs aus, und wenn du das Fenster schließt, ohne eine einzuschalten, werden beide als aus gespeichert. Siehe [macOS-Diagnose und lokale Protokolle](/docs/settings/macos/diagnostics).

## Externe Inhalte

Manche Inhalte werden von Servern außerhalb deiner Chats geladen, und beim Laden erfahren diese Server deine IP-Adresse. Unter **Externe Inhalte**:

- **Externe GIFs automatisch laden**: Wenn eingeschaltet, kann das Öffnen einer Unterhaltung GIPHY deine IP-Adresse und das angeforderte GIF verraten. Wenn ausgeschaltet, werden empfangene GIFs erst geladen, wenn du darauf klickst.
- **Sticker automatisch laden**: Wenn eingeschaltet, kann das Öffnen einer Unterhaltung dem Server eines Sticker-Pakets deine IP-Adresse und den angeforderten Sticker verraten. Wenn ausgeschaltet, werden Sticker aus Paketen, die du nicht installiert hast, erst geladen, wenn du darauf klickst.
- **Linkvorschauen anzeigen**: zeigt Titel und Bild von Links in Chats sowie die Nostr-Beiträge, auf die sie verweisen. Das Laden einer Vorschau verrät deine IP-Adresse an die verlinkte Website, an die Seiten, die ihre Bilder hosten, und an die Relays und Suchdienste, von denen ein Beitrag abgerufen wird. Abgerufene Vorschauen werden verschlüsselt auf diesem Mac zwischengespeichert und zusammen mit den Caches für geteilte Medien geleert, wenn du dich abmeldest, ein Konto trennst oder es entfernst.

Wenn du bei GIPHY nach einem GIF zum Senden suchst oder im Web nach einem Profilbild, wird deine Suche ebenfalls an diese Dienste gesendet.

<figure><a href="/docs/macos/privacy-security.svg"><img src="/docs/macos/privacy-security.svg" alt="Einstellungen unter „Datenschutz & Sicherheit“ in White Noise für macOS mit Schaltern für „Externe Inhalte“ und „Diagnose & Verbesserungen“." loading="lazy" width="760" height="672" /></a><figcaption class="type-small">Unter „Datenschutz &amp; Sicherheit“ steuerst du „Externe Inhalte“, „Diagnose &amp; Verbesserungen“ und gespeicherte Protokolle. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

## Blockierte Nutzer

Blockieren blendet die Nachrichten einer Person aus und verhindert in Direktchats, dass du ihr etwas sendest. Der bisherige Verlauf bleibt erhalten.

1. Öffne **Blockierte Nutzer** unter **Datenschutz & Sicherheit**.
2. Klicke neben der Person auf **Entsperren**.

Die Nachrichten dieser Person erscheinen wieder und du kannst ihr Nachrichten senden. Wie du jemanden blockierst, steht unter [Kontakte](/docs/using/contacts/macos#block-someone).

## App-Daten löschen

> **Warnung:** **App-Daten löschen…** meldet jedes Konto ab und entfernt alle White-Noise-Daten dauerhaft von diesem Mac, einschließlich Chats und Nachrichten. White Noise kehrt in den Zustand einer Neuinstallation zurück. Das lässt sich nicht rückgängig machen. Sichere zuerst den privaten Schlüssel jedes Profils und vergewissere dich vor dem Löschen, dass du eine funktionierende Kopie oder eine vertrauenswürdige lokale Entschlüsselungsmethode hast; siehe [Import eines verschlüsselten Backups](/docs/settings/identity#encrypted-backup-import).

1. Klicke in **Datenschutz & Sicherheit** unter **Gerätedaten** auf **App-Daten löschen…**.
2. Klicke unter **App-Daten löschen?** auf **App-Daten löschen**.

Um nur ein Profil zu entfernen, siehe [Dein Profil](/docs/using/profiles/macos#delete-a-profile).

## Siehe auch

- [Dein Konto sichern und wiederherstellen](/docs/using/recovery/macos)
- [Benachrichtigungen](/docs/using/notifications/macos)
- [macOS-Einstellungen](/docs/settings/macos)
