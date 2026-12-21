# Dein Konto sichern und wiederherstellen

Sichere jede Identität, bevor du ein Konto oder einen Tresor löschst, White Noise deinstallierst oder den Computer wechselst. Das Tresor-Passwort, der Export einer Identität und ein Einstellungsbackup schützen unterschiedliche Daten.

Die Anleitung folgt der Version `v2026.11.27-build.2` (siehe [Kompatibilität](/docs/compatibility#linux-and-windows)) und gilt für Windows und Linux. Die Screenshots zeigen die Linux-App in Version `v2026.10.6-build.1` mit Testdaten im Offlinebetrieb. Der Nachrichtenaustausch zwischen verschiedenen Clients und die vollständige Wiederherstellung wurden nicht geprüft.

## Was die einzelnen Backups abdecken

### Export einer lokalen Identität

Mit dem geheimen Schlüssel eines lokalen Kontos, als nsec oder verschlüsseltem `ncryptsec`-Export, kannst du dich mit derselben Nostr-Identität anmelden. Der Schlüssel stellt weder den Nachrichtenverlauf dieses Geräts noch den MLS-Zustand der Gruppen, wartende Nachrichten oder den Medien-Cache wieder her.

### Backup beim Remote-Signer

Das eigene Backup des Remote-Signers schützt die von diesem Signer verwaltete Identität, entsprechend seinem Wiederherstellungsverfahren. Es stellt den gerätelokalen Unterhaltungsstatus von White Noise nicht wieder her.

<a id="storage-settings-backup"></a>

### Einstellungsbackup

Das Einstellungsbackup `.wnbk` enthält:

- Einstellungen und Entwürfe.
- Private Spitznamen und Blockierstatus.
- IDs ausgeblendeter Nachrichten.
- Eigene Emojis und Benutzerdesigns.

Es stellt keine geheimen Kontoschlüssel, keinen MLS-Zustand, keinen Nachrichtenverlauf, keine Offline-Sendewarteschlange und keine privaten Kontaktnotizen oder Kontaktfotos wieder her. Auch tresorgebundene Medien-, Sticker- und GIF-Speicher werden nicht wiederhergestellt. Behalte die ursprüngliche Installation, wenn du nur eine `.wnbk`-Datei gesichert hast.

### Tresor-Passwort

Dein Tresor-Passwort entsperrt den verschlüsselten Tresor dieses Geräts. Ohne den Tresor und die zugehörigen App-Daten lässt sich damit nichts wiederherstellen.

Ein Schlüssel kann deine Identität wiederherstellen, auch wenn deine Unterhaltungen verloren sind. Behalte das alte Gerät und seine App-Daten, bis du weißt, was wiederhergestellt wurde. Die Anleitungen beschreiben kein überprüftes Verfahren zum Übertragen des gesamten Zustands oder Wiederherstellen von Unterhaltungen auf anderen Plattformen. Wenn der lokale Gruppenzustand verloren ist, bitte einen Gruppenadmin um eine neue Einladung. Rechne nicht damit, dass der frühere Verlauf zurückkommt.

## Vor der Deinstallation oder Neuinstallation unter Windows

> **Vor der Deinstallation oder einem erneuten Start von Setup unter Windows:** Beide Vorgänge löschen den Gerätetresor, die lokalen Kontoschlüssel, die Chats und die Einstellungen auf diesem Computer. Windows behandelt den Installationsordner `%LOCALAPPDATA%\WhiteNoise` und den Datenordner `%LOCALAPPDATA%\whitenoise` als denselben Ordner. Beide Vorgänge leeren ihn. Das gilt auch, wenn du zuvor die portable ZIP-Datei verwendet hast. Exportiere zuerst die Identität jedes lokalen Kontos und bei Bedarf ein Einstellungsbackup. Speichere sie außerhalb dieses Ordners.

Verwende für Updates unter Windows die integrierte Update-Funktion, wie unter [White Noise aktuell halten](/docs/get-started/install/linux#keep-white-noise-up-to-date) beschrieben. Setup erneut auszuführen ist kein Update.

## Lokale Identität exportieren

> **Vor dem Export:** Wer deinen nsec hat, kann in deinem Namen handeln. Dasselbe gilt für alle, die einen verschlüsselten Schlüsselexport und das zugehörige Passwort haben. Nutze einen vertrauenswürdigen Speicherort und bewahre das Passwort getrennt vom Export auf.

1. Wechsle zu dem Konto, das du sichern möchtest.
2. Öffne **Einstellungen > Konto & Geräte**.
3. Suche unter **Gerätetresor** nach **Verschlüsselten Schlüssel exportieren (ncryptsec)** und wähle **Exportieren**.
4. Gib unter **Deinen Schlüssel sichern** in **PASSWORT** und **PASSWORT BESTÄTIGEN** ein eigenes Passwort für diesen Export ein. Es darf vom Passwort des Gerätetresors abweichen.
5. Wähle **Schlüssel exportieren**.
6. Nutze **Datei speichern** oder **Kopieren**, um den entstandenen verschlüsselten Schlüssel zu sichern, und schließe den Dialog dann mit **Fertig**.

Prüfe, ob dein gewähltes Ziel den vollständigen Wert gespeichert hat. Wiederhole das für jedes lokale Konto; der Export des aktiven Kontos sichert die anderen nicht.

Unter **Sicherheitsaktionen** bietet **Geheimen Schlüssel anzeigen (nsec)** zuerst **Anzeigen**, dann **Anzeigen bestätigen** und anschließend **Anzeigen** oder **Ausblenden** sowie **Kopieren**. Nutze das nur, wenn du den geheimen Schlüssel im Klartext brauchst. Übernimm ihn direkt in einen vertrauenswürdigen Passwortmanager. Vermeide Screenshots, Chatnachrichten und Online-Schlüsselkonverter.

<figure><a href="/docs/linux/security.svg"><img src="/docs/linux/security.svg" alt="Tresor-Passwort ändern, verschlüsselten Schlüssel exportieren und privaten Schlüssel anzeigen in einer früheren Version, ohne eingeblendeten Schlüssel." loading="lazy" width="1036" height="457" /></a><figcaption class="type-small">Schlüsseleinstellungen in einer früheren Version. Die aktuelle Version zeigt sie unter Einstellungen > Konto &amp; Geräte (umbenannt in Geheimen Schlüssel anzeigen (nsec)). Auf dem Bild ist kein geheimer Schlüssel zu sehen. Wähle das Bild zum Vergrößern aus.</figcaption></figure>

### Verschlüsselten Identitätsexport importieren

Das Anmeldeformular **Geheimen Schlüssel importieren (nsec)** hat kein Passwortfeld zum Entschlüsseln eines NIP-49-Exports im Format `ncryptsec`. **Einstellungssicherung importieren** öffnet ausschließlich Einstellungsbackups im Format `.wnbk`.

Bevor du das ursprüngliche Konto oder seine App-Daten löschst, prüfe, ob du den NIP-49-Export mit einer vertrauenswürdigen lokalen Methode entschlüsseln und den richtigen nsec wiederherstellen kannst. Behalte die ursprüngliche Installation, bis die Wiederherstellung bestätigt ist. Lade weder den Schlüssel noch das Passwort auf eine Website hoch.

Um dich mit einem wiederhergestellten nsec anzumelden, folge [White Noise installieren und einrichten](/docs/get-started/install/linux). Dadurch meldest du dich bei der Identität an, nicht bei einer wiederhergestellten Kopie der alten Nachrichtendatenbank.

### Konten mit Remote-Signer

White Noise kann den geheimen Identitätsschlüssel eines Remote-Signers weder anzeigen noch exportieren. Sichere ihn im Signer selbst. Halte die Wiederherstellungsanleitung des Signers bereit und verbinde ihn bei Bedarf erneut mit **Mit einem bunker-Link verbinden** oder **Mit einem Remote-Signer koppeln**. Ein Einstellungsbackup sichert den Signer nicht. Durch erneutes Verbinden des Signers wird kein Nachrichtenverlauf wiederhergestellt.

## Ein weiteres Gerät verknüpfen

Behalte deinen ursprünglichen Computer und das Identitätsbackup, bis auf dem neuen Computer die benötigten Chats zu sehen sind. Das Verknüpfen wurde für diese Anleitungen nicht getestet. In manchen Chats muss ein Admin verknüpfte Geräte erlauben. Ältere Nachrichten können mit Verzögerung ankommen.

1. Melde dich auf beiden Computern mit demselben Konto an. Öffne auf dem neuen Computer **Einstellungen > Konto & Geräte > Verknüpfte Geräte**, wähle **Mit einem anderen Gerät verknüpfen** und dann **Verknüpfung starten**.
2. Öffne auf dem Computer mit deinen Chats die Anfrage über **Deine Geräte**. Falls sie noch fehlt, wähle **Neues Gerät hinzufügen** und dann **Jetzt prüfen**.
3. Vergleiche die sieben nummerierten Emojis auf beiden Computern. Wähle **Die Codes stimmen überein** nur, wenn alle Emojis in derselben Reihenfolge übereinstimmen.
4. Auf dem Computer mit deinen Chats sind **Zu allen Chats hinzufügen** und **Chatverlauf übertragen** standardmäßig an. Prüfe beide Optionen, bevor du die Verknüpfung genehmigst. Wähle auf dem neuen Computer **Chats öffnen**, um die verfügbaren Chats zu sehen.

## Einstellungsbackup erstellen

1. Öffne **Einstellungen > Datenschutz & Speicher**.
2. Suche unter **Verschlüsselte Sicherungen** nach **Lokale Daten sichern** und wähle **Backup erstellen...**.
3. Wähle ein Passwort für das Backup, gib es erneut ein und wähle **Backup erstellen**.
4. Schließe den Speichern-Dialog ab. Der Standarddateiname ist `whitenoise-backup.wnbk`.

Die App meldet **Backup erstellt.**, nachdem die Datei geschrieben wurde, und aktualisiert **Letztes Backup**. Wenn du das Speichern abbrichst, wird kein Backup gespeichert. Bewahre dieses Passwort auf: Weder das Tresor-Passwort noch ein Passwort für einen Identitätsschlüssel öffnet die Datei, es sei denn, du hast bewusst denselben Wert verwendet.

## Einstellungsbackup importieren

> **Vor dem Import:** Das Backup ersetzt die Einstellungen, Entwürfe, benutzerdefinierten Emojis und Themes auf diesem Gerät. Sichere zuerst alles, was du aus der Zielinstallation behalten möchtest. Der Import führt keine Konten zusammen und stellt weder Schlüssel noch Unterhaltungen wieder her.

1. Öffne **Einstellungen > Datenschutz & Speicher**.
2. Wähle unter **Backup importieren** zuerst **Importieren...**, dann **Import bestätigen**.
3. Wähle die `.wnbk`-Datei aus.
4. Gib das Passwort ein, das beim Erstellen dieser Datei gewählt wurde, und wähle **Backup importieren**.
5. Achte auf die Meldung **Backup importiert: … Dateien wiederhergestellt.** und prüfe die Einstellungen, die du brauchst.

Auf dem Kontobildschirm gibt es für dasselbe Format auch **Einstellungssicherung importieren**. Wenn sich die Datei nicht öffnen lässt, prüfe, ob du die richtige Datei und das richtige Passwort gewählt hast. Nach einem erfolgreichen Import zeigt die App die Anzahl der Dateien an. Prüfe danach, ob alle gewünschten Einstellungen wieder da sind.

## Passwortverlust, Abmelden und Kontoentfernung

Wenn du das Tresor-Passwort kennst, kannst du es unter **Einstellungen > Konto & Geräte > Gerätetresor** ändern. Wähle **Ändern...** neben **Tresor-Passwort ändern**, gib das aktuelle und das neue Passwort ein, bestätige das neue Passwort und wähle **Passwort ändern**. Passwörter für bereits exportierte Schlüssel oder `.wnbk`-Dateien bleiben gleich.

> **Vor dem Abmelden:** Beim Abmelden werden die privaten Kontaktnotizen und Kontaktfotos dieses Kontos von diesem Gerät gelöscht.

**Abmelden** in deinem Profil lässt die Schlüssel und Chats des Kontos im Gerätetresor. Du kannst dich dadurch ohne den geheimen Schlüssel wieder anmelden. Wenn du einen Remote-Signer verwendest, musst du ihn zur erneuten Anmeldung wieder verbinden.

> **Vor dem Löschen eines Kontos:** Mit **Abmelden und löschen** in deinem Profil werden die Schlüssel und Chats dieses Kontos unwiderruflich von diesem Gerät gelöscht. Ohne verknüpfte Geräte versucht dieses Gerät zuerst, seine Chats zu verlassen. Verknüpfte Geräte behalten ihre eigenen Chats. Sichere vorher die Identität. Ein Schlüssel-Backup stellt die Unterhaltungen dieses Geräts nicht wieder her.

Beim Löschen fragt die App **Abmelden und dein Profil löschen?**. Bestätige mit **Abmelden und löschen**. Wähle **Abmelden**, wenn du die Chats des Kontos auf dem Gerät behalten willst.

> **Vor dem Löschen eines Tresors:** Wenn du den Tresor am Passwortbildschirm löschst, werden die Daten zurückgesetzt. Das Passwort lässt sich dadurch nicht wiederherstellen. Der Vorgang löscht alle Konten im Tresor auf diesem Computer, samt Zugang zu diesen Konten, wartenden Nachrichten, zwischengespeicherten Medien und gespeicherten Stickern und GIFs. Ein Backup im Format `.wnbk` ersetzt diese Daten nicht. Andere Geräte, öffentliche Profile und Gruppenmitgliedschaften bleiben unverändert.

Wenn du das Passwort vergisst, erklärt **Passwort vergessen?** deine Möglichkeiten. **Löschung lokaler Daten prüfen** listet auf, was beim Löschen des Tresors entfernt wird. **Tresor behalten** lässt ihn bestehen, **Tresor löschen** entfernt ihn. Lösche den Tresor nicht, um ein falsches Passwort zu beheben. Bewahre die vorhandenen App-Daten auf und prüfe deine separaten Identitäts- oder Signer-Backups, bevor du etwas zurücksetzt. Hilfe beim Beschreiben des Problems findest du unter [Zugriffsprobleme](/docs/troubleshooting/access).
