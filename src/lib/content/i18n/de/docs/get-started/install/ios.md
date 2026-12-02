# White Noise installieren und einrichten

White Noise für iOS läuft ab iOS 18. Nach der Installation kannst du ein neues Profil erstellen oder dich mit einer vorhandenen Nostr-Identität anmelden.

## App herunterladen

1. Gehe zu [Download](/download) und folge der dort aufgeführten iOS-Option.
2. Öffne White Noise. Beim ersten Start enthält der Begrüßungsbildschirm Links zu den Nutzungsbedingungen und zur Richtlinie zur akzeptablen Nutzung. Lies sie und tippe dann auf **Zustimmen & Fortfahren**, um sie zu akzeptieren.

**Erwartetes Ergebnis:** Der Begrüßungsbildschirm zeigt **Registrieren** und **Anmelden**.

<figure><a href="/docs/ios/welcome.svg"><img src="/docs/ios/welcome.svg" alt="Willkommen bei White Noise mit „Zustimmen & Fortfahren“." loading="lazy" width="1206" height="1620" /></a><figcaption class="type-small">Lies die verlinkten Bedingungen, bevor du „Zustimmen & Fortfahren“ wählst. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

## Neues Profil erstellen

**Bevor du dich registrierst: Dein Profil ist öffentlich.** Alle können deinen Namen und dein Foto zusammen mit deiner Bio sehen, auch Personen, die andere Apps im selben Netzwerk nutzen. Fotos können online bleiben, auch nachdem du sie entfernt hast. Erwäge daher einen Spitznamen und ein Bild, das du ohne Bedenken teilen kannst.

1. Tippe auf dem Begrüßungsbildschirm auf **Registrieren**, um das Profilformular zu öffnen.
2. Behalte den vorgeschlagenen Namen unter **Name** bei oder gib einen eigenen ein. Ein Text unter **Über** und ein Foto sind optional.
3. Tippe auf **Registrieren**, um dein Profil zu erstellen.

<figure><a href="/docs/ios/sign-up.svg"><img src="/docs/ios/sign-up.svg" alt="Registrierungsformular mit dem fiktiven Namen Emerald Flounder und einem leeren Feld „Über“." loading="lazy" width="1206" height="2340" /></a><figcaption class="type-small">Ein Spitzname genügt. Der Button „Registrieren“ setzt einen Namen voraus. Dein Name, dein Foto und deine Bio sind öffentlich. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

Wenn das Speichern deines Registrierungsfortschritts fehlschlägt, gib Speicherplatz auf deinem Gerät frei und versuche es erneut. Wenn das Wiederherstellen einer unfertigen Registrierung fehlschlägt, tippe auf **Erneut versuchen** oder **Entwurf verwerfen**. Beim Verwerfen wird nur das gespeicherte Registrierungsformular von diesem Gerät entfernt; deine Konten sowie alles, was bereits hochgeladen oder veröffentlicht wurde, bleiben erhalten.

## Mit einer vorhandenen Identität anmelden

Für ein verschlüsseltes Backup folge zuerst [Import eines verschlüsselten Backups](/docs/settings/identity#encrypted-backup-import).

Dein öffentlicher Schlüssel (npub) ist die Adresse, die du mit anderen teilst, und mit deinem privaten Schlüssel (nsec) meldest du dich an. Halte deinen nsec geheim, denn jeder, der ihn hat, kann in deinem Namen handeln.

**Bevor du eine Relay-Liste genehmigst:** Beim Speichern wird sie als deine öffentliche Relay-Liste veröffentlicht. Sie ersetzt die vorherige Liste und entfernt alle Einträge, die du weglässt; prüfe also jede Adresse, bevor du sie genehmigst.

1. Tippe auf dem Begrüßungsbildschirm auf **Anmelden**, um das Formular für den privaten Schlüssel zu öffnen.
2. Gib unter **Privater Schlüssel** deinen Schlüssel ein, der mit nsec beginnt. Du kannst auch einen QR-Code scannen, der ihn enthält.
3. Tippe auf **Anmelden** und warte, während White Noise dein Konto vorbereitet.

<figure><a href="/docs/ios/sign-in.svg"><img src="/docs/ios/sign-in.svg" alt="Anmeldeblatt mit einem leeren Feld für den privaten Schlüssel und einem Bedienelement zum Scannen eines QR-Codes." loading="lazy" width="1158" height="780" /></a><figcaption class="type-small">Das Feld für den privaten Schlüssel ist in diesem Beispiel leer. Teile niemals einen Screenshot, der deinen privaten Schlüssel enthält. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

Nach der Anmeldung prüft eine Checkliste **Alles fürs Chatten vorbereiten** dein Profil, die Personen, denen du folgst, Relays, den Nachrichteneingang, Chats auf diesem Gerät und sichere Nachrichten. Tippe bei jedem Punkt, der deine Aufmerksamkeit braucht, auf **Prüfen und fortfahren** und kontrolliere jeden Vorschlag, bevor du ihn genehmigst. Wenn alles bereit ist, tippe auf **Chats öffnen**.

**Dein Profil.** Wenn White Noise kein Profil findet oder eines, das du prüfen sollst, zeigt es ein Formular **Dein Profil** an. Tippe auf **Speichern**, um es zu veröffentlichen, oder auf **Nicht jetzt**, um es zu überspringen. Wenn der Schritt fehlschlägt, tippe auf **Erneut versuchen**. Wenn es nicht weitergeht, erscheint hier auch **Anmeldung abbrechen**.

**Relais.** Posteingangs-Relays erhalten Einladungen zu neuen Chats und Gruppen. Wenn White Noise keine brauchbare Relay-Liste findet, bietet es Standard-Relays an oder die Suche in einem Relay, das du mit diesem Profil verwendet hast. Die Suche liest nur von diesem Relay. Wenn du **Durch Standard-Relays ersetzen** wählst, musst du das zuerst bestätigen. Wenn du bereits eine Liste von Posteingangs-Relays hast, ersetzen die Standard-Relays sie, und Relays, die du weglässt, erhalten deine Einladungen nicht mehr. Du prüfst die Änderung, bevor etwas veröffentlicht wird.

**Chats auf diesem Gerät.** Jede Anmeldung hat ihren eigenen Chatverlauf. Chats in einer anderen App oder auf einem anderen Gerät bleiben dort und erscheinen hier nicht. Wenn jemand einen neuen Chat mit dir beginnt, kann er in jeder der beiden Apps ankommen. Tippe auf **Fortfahren**, um das zu akzeptieren, oder auf **Trotzdem fortfahren**, wenn White Noise Nachrichtenschlüssel aus einer anderen App gefunden hat oder die Prüfung nicht möglich war.

Die Einrichtung kann an einigen Stellen anhalten:

- **Ein Schritt muss noch einmal geprüft werden:** Tippe auf **Erneut prüfen**, um die Prüfungen zu wiederholen, oder auf **Prüfen und fortfahren**, um den angezeigten Punkt zu beheben.
- **Die Einrichtung bricht mit einem Fehler ab:** Tippe auf **Erneut versuchen**.
- **Diese Anmeldung kann nicht fortgesetzt werden:** Tippe auf **Anmeldung abbrechen** und bestätige dann. Danach meldest du dich erneut an; bereits veröffentlichte Änderungen bleiben erhalten.
- **Dein Schlüssel wird abgelehnt:** Prüfe ihn auf fehlende oder überzählige Zeichen.
- **Ein gescannter Code enthält etwas anderes als einen privaten Schlüssel:** Tippe auf **Erneut versuchen** und scanne den richtigen Code.

## Unfertige Einrichtung wiederherstellen

White Noise bietet zwei Wiederherstellungsoptionen. Beide reparieren nur die Einrichtung, und frühere Unterhaltungsverläufe werden mit keiner von beiden wiederhergestellt.

- **Identität wiederherstellen** erscheint, wenn eine frühere Anmeldung abgebrochen ist, bevor die Einrichtung abgeschlossen war. Die unvollständige Einrichtung wird von diesem Gerät entfernt und die Anmeldung dann erneut versucht. Ein Schlüsselpaket aus dem fehlgeschlagenen Versuch kann auf Relays veröffentlicht bleiben.
- **Einrichtung wiederherstellen** erscheint auf dem Bildschirm **Anmeldung wiederherstellen**, wenn White Noise die gespeicherte Anmeldeeinrichtung eines Profils nicht wiederherstellen kann. Diese Option meldet das Profil ab und setzt seine Einrichtung zurück; du musst dich also selbst mit dem privaten Schlüssel erneut anmelden. Auf Relays ändert sich nichts. Auf demselben Bildschirm gibt es **Profil von diesem Gerät entfernen**, wodurch der gespeicherte Schlüssel und die lokalen Chats dieses Profils gelöscht werden.

Nachdem du dich normal abgemeldet hast, listet der Begrüßungsablauf das Profil unter **Bereit zum Anmelden** auf. Der Button **Anmelden** dort fragt weiterhin nach dem privaten Schlüssel des Profils. Tippe auf **Mit einem anderen Konto anmelden**, um einen anderen Schlüssel zu verwenden.

Weitere Hilfe findest du unter [Zugriffsprobleme](/docs/troubleshooting/access); wenn das Problem bestehen bleibt, folge [Problem melden](/docs/troubleshooting/report-problem). Sobald die Einrichtung abgeschlossen ist, geht es weiter mit [Nachricht senden](/docs/get-started/first-message/ios).
