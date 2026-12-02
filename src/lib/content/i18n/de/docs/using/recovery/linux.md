# Dein Konto sichern und wiederherstellen

Sichere jede Identität, bevor du ein Konto entfernst, einen Tresor löschst oder auf einen anderen Computer umziehst. Dein Tresor-Passwort, ein Identitätsexport und das Linux-Einstellungsbackup schützen jeweils unterschiedliche Dinge.

Der Text folgt dem [geprüften Linux-Quellcode](/docs/compatibility#linux). Die Screenshots zeigen `v2026.10.6-build.1` mit synthetischen Offline-Daten. Bedienelemente können abweichen; der Nachrichtenaustausch zwischen verschiedenen Apps und die vollständige Wiederherstellung wurden nicht überprüft.

## Was die einzelnen Backups abdecken

### Export einer lokalen Identität

Mit dem privaten Schlüssel eines lokalen Kontos, als nsec oder verschlüsselter `ncryptsec`-Export, meldest du dich als dieselbe Nostr-Identität an. Er stellt weder den Nachrichtenverlauf dieses Geräts noch den MLS-Gruppenstatus, wartende Sendungen oder den Medien-Cache wieder her.

### Backup beim Remote-Signer

Das eigene Backup des Remote-Signers schützt die von diesem Signer verwaltete Identität, entsprechend seinem Wiederherstellungsverfahren. Es stellt den gerätelokalen Unterhaltungsstatus von White Noise nicht wieder her.

### Einstellungsbackup unter „Speicher“

Das `.wnbk`-Backup unter **Speicher** enthält:

- Einstellungen und Entwürfe.
- Private Spitznamen und Blockierstatus.
- IDs ausgeblendeter Nachrichten.
- Eigene Emojis und Benutzerdesigns.

Es stellt keine privaten Kontoschlüssel, keinen MLS-Status, keinen Nachrichtenverlauf, keine Offline-Sendewarteschlange und keine an den Tresor gebundenen Speicher für Medien, Sticker und GIFs wieder her.

Die Zeile unter **Speicher** heißt **Alles sichern**, erstellt aber nur ein Einstellungsbackup, kein Backup des ganzen Tresors oder des Kontos. Lösche die ursprüngliche Installation nicht, nachdem du nur eine `.wnbk`-Datei gespeichert hast.

### Tresor-Passwort

Dein Tresor-Passwort entsperrt den verschlüsselten Tresor dieses Geräts. Ohne den Tresor und die zugehörigen App-Daten lässt sich damit nichts wiederherstellen.

Ein Schlüssel kann deine Identität wiederherstellen, ohne deine Unterhaltungen wiederherzustellen. Behalte das alte Gerät und seine App-Daten, bis du weißt, was wiederhergestellt wurde. Diese Anleitungen bieten keine verifizierte Migration des vollständigen Zustands und keine plattformübergreifende Wiederherstellung von Unterhaltungen. Wenn der lokale Gruppenstatus verloren ist, frage bei der Gruppenadministration nach einer neuen Einladung, statt davon auszugehen, dass der alte Verlauf zurückkehrt.

## Lokale Identität exportieren

> **Vor dem Export:** Wer deinen nsec hat, kann in deinem Namen handeln. Dasselbe gilt für alle, die einen verschlüsselten Schlüsselexport und das zugehörige Passwort haben. Nutze einen vertrauenswürdigen Speicherort und bewahre das Passwort getrennt vom Export auf.

1. Wechsle zu dem Konto, das du sichern möchtest.
2. Öffne **Einstellungen > Schlüssel & Identität > Sicherheit**.
3. Wähle unter **Verschlüsselten Schlüssel exportieren (ncryptsec)** die Option **Exportieren** und dann **Bestätigen**.
4. Gib ein einmaliges Passwort für diesen Export ein. Es muss nicht das Passwort des Gerätetresors sein.
5. Wähle **Schlüssel exportieren**.
6. Nutze **Datei speichern** oder **Kopieren**, um den entstandenen verschlüsselten Schlüssel zu sichern, und schließe den Dialog dann mit **Fertig**.

Prüfe, ob dein gewähltes Ziel den vollständigen Wert gespeichert hat. Wiederhole das für jedes lokale Konto; der Export des aktiven Kontos sichert die anderen nicht.

**Privaten Schlüssel anzeigen (nsec)** bietet **Anzeigen**, dann **Anzeigen bestätigen**, gefolgt von **Anzeigen/Ausblenden** und **Kopieren**. Nutze das nur, wenn du den rohen privaten Schlüssel brauchst, und gib ihn direkt in einen vertrauenswürdigen Passwortmanager ein. Vermeide Screenshots, Chat-Nachrichten und Online-Schlüsselkonverter.

<figure><a href="/docs/linux/security.svg"><img src="/docs/linux/security.svg" alt="Bedienelemente „Tresor-Passwort ändern“, „Verschlüsselten Schlüssel exportieren“ und „Privaten Schlüssel anzeigen“, ohne dass ein Schlüssel angezeigt wird." loading="lazy" width="1036" height="457" /></a><figcaption class="type-small">Exportiere eine verschlüsselte Identität getrennt vom Einstellungsbackup. Es wird kein privater Schlüssel angezeigt. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

### Verschlüsselten Identitätsexport importieren

Das Anmeldeformular **Ich habe einen nsec** unter Linux hat kein Passwortfeld zum Entschlüsseln eines NIP-49-`ncryptsec`-Exports. **Backup importieren** ist für `.wnbk`-Einstellungsbackups gedacht, nicht für verschlüsselte Identitätsschlüssel.

Bevor du das ursprüngliche Konto oder seine App-Daten löschst, besorge dir eine vertrauenswürdige lokale Methode zum Entschlüsseln des NIP-49-Exports und bestätige, dass du den richtigen nsec wiederherstellen kannst. Frage die Verantwortlichen der Laufzeitumgebung oder der App, wenn du Hilfe bei der Wahl dieser Methode brauchst. Behalte die ursprüngliche Installation, bis die Wiederherstellung bestätigt ist; lade den Schlüssel und das Passwort nicht auf eine Website hoch.

Um dich mit einem wiederhergestellten nsec anzumelden, folge [White Noise installieren und einrichten](/docs/get-started/install/linux). Dadurch meldest du dich bei der Identität an, nicht bei einer wiederhergestellten Kopie der alten Nachrichtendatenbank.

### Konten mit Remote-Signer

Linux kann den privaten Identitätsschlüssel eines Remote-Signers weder anzeigen noch exportieren. Sichere ihn im Signer selbst. Halte seine Wiederherstellungsanleitung bereit und verbinde dich bei Bedarf erneut mit **Mit einem bunker-Link verbinden** oder **Mit einem Remote-Signer koppeln**. Ein Einstellungsbackup ist kein Signer-Backup, und das erneute Verbinden eines Signers ist keine Wiederherstellung des Nachrichtenverlaufs.

## Einstellungsbackup erstellen

1. Öffne **Einstellungen > Speicher**.
2. Wähle unter **Alles sichern** die Option **Backup erstellen...**.
3. Wähle ein Passwort für das Backup und dann **Backup erstellen**.
4. Schließe den Speichern-Dialog ab. Der Standarddateiname ist `whitenoise-backup.wnbk`.

Die App meldet **Backup erstellt.**, nachdem die Datei geschrieben wurde, und aktualisiert **Letztes Backup**. Wenn du das Speichern abbrichst, wird kein Backup gespeichert. Bewahre dieses Passwort auf: Weder das Tresor-Passwort noch ein Passwort für einen Identitätsschlüssel öffnet die Datei, es sei denn, du hast bewusst denselben Wert verwendet.

## Einstellungsbackup importieren

> **Vor dem Import:** Das Backup ersetzt enthaltene Einstellungen und Dateien, darunter Entwürfe und lokale Präferenzen. Sichere vorher alles, was du in der Installation, in die du importierst, noch brauchst. Es führt keine Konten zusammen und stellt keine Schlüssel und Unterhaltungen wieder her.

1. Öffne **Einstellungen > Speicher**.
2. Wähle **Importieren...** und dann **Import bestätigen**.
3. Wähle die `.wnbk`-Datei aus.
4. Gib das Passwort ein, das beim Erstellen dieser Datei gewählt wurde, und wähle **Backup importieren**.
5. Achte auf die Meldung **Backup importiert: … Dateien wiederhergestellt.** und prüfe die Einstellungen, die du brauchst.

Der Anmeldebildschirm bietet für dasselbe Einstellungsformat ebenfalls **Backup importieren** an. Wenn die Datei nicht geöffnet werden kann, prüfe, ob du die richtige Datei und das richtige Passwort gewählt hast. Ein erfolgreicher Import meldet nur, wie viele Dateien wiederhergestellt wurden; das belegt nicht, dass jede gewünschte Einstellung zurück ist.

## Passwortverlust, Abmelden und Kontoentfernung

Ein bekanntes Tresor-Passwort kannst du unter **Schlüssel & Identität > Sicherheit > Tresor-Passwort ändern** ändern. Gib das aktuelle Passwort, ein neues Passwort und dessen Bestätigung ein und wähle dann **Passwort ändern**. Das ändert keine Passwörter früher exportierter Schlüssel oder `.wnbk`-Dateien.

**Abmelden** in deinem Profil lässt die Schlüssel dieses Kontos im Gerätetresor, sodass du dich über den Kontobildschirm wieder anmelden kannst. Bei einem Remote-Signer wird die gespeicherte Signer-Sitzung entfernt und eine Remote-Abmeldung versucht; halte den Signer für eine spätere Verbindung bereit.

> **Vor dem Entfernen eines Kontos:** Die Papierkorb-Aktion in der Zeile eines Kontos löscht dessen Schlüssel und lokale Chats dauerhaft von diesem Gerät. Sie teilt den Gruppen nicht mit, dass das Konto sie verlassen hat. Sichere zuerst die Identität; ein Schlüssel-Backup macht den Verlust des lokalen Unterhaltungsstatus nicht rückgängig.

Die Papierkorb-Aktion des Kontos öffnet **Dieses Konto entfernen?**; mit **Entfernen** bestätigst du. Nutze stattdessen **Abmelden**, wenn du die lokalen Daten des Kontos behalten möchtest.

> **Vor dem Löschen eines Tresors:** **Delete this vault** (Diesen Tresor löschen) an der Passwortabfrage ist ein zerstörerisches Zurücksetzen, keine Passwortwiederherstellung. Es entfernt den Tresor und die daran gebundene Warteschlange, den Medien-Cache, Sticker und gespeicherte GIF-Daten. Ein `.wnbk`-Backup ersetzt diese Geheimnisse nicht. Es gibt keine Passwortwiederherstellung, die sie erhält.

Nutze **Bestätigen: diesen Tresor löschen** nicht, um Probleme mit einem falschen Passwort zu lösen. Wenn du das Passwort verloren hast, bewahre die vorhandenen App-Daten auf und prüfe deine separaten Identitäts- oder Signer-Backups, bevor du etwas zurücksetzt. Hilfe beim Beschreiben des Problems findest du unter [Zugriffsprobleme](/docs/troubleshooting/access).
