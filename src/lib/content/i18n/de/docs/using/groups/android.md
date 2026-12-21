# Gruppen

In Gruppen kannst du mit mehreren Personen gemeinsam chatten.

## Gruppe erstellen

1. Tippe auf **Neue Nachricht** und dann auf **Neue Gruppe**, um Mitglieder auszuwählen.
2. Suche Personen mit **Name, Nostr-Adresse oder npub**. Du kannst auch auf **Einfügen** oder **QR-Code scannen** tippen. Eine unbestätigte Adresse zeigt **Adresse nicht verifiziert**.
3. Prüfe **Ausgewählte Personen** und tippe auf **Weiter**. Um allein zu starten, tippe auf **Ohne weitere Mitglieder erstellen**.
4. Trage unter **Gruppe einrichten** den **Gruppenname**, optional eine **Beschreibung** und eine Einstellung für **Verschwindende Nachrichten** ein. Tippe auf **Foto hinzufügen**, um ein Bild zu wählen. Ein Foto oder GIF wird auf einen öffentlichen Bildserver hochgeladen, und jeder mit dem Link kann es ansehen; White Noise fragt vor dem Hochladen mit **Dieses Foto für die Gruppe verwenden?** nach deiner Bestätigung.
5. Tippe auf **Gruppe erstellen**.

Erwartetes Ergebnis: **Gruppe wird erstellt…** erscheint, danach **Chat erstellt**. Wenn die Einrichtung fehlschlägt, prüfe deine Verbindung und tippe auf **Erneut versuchen**. Um eine einzelne Person zu überspringen, die die Einrichtung aufhält, tippe auf **Diese Person entfernen und fortfahren**. Ein neuer Chat kann einen Moment brauchen, bis er in deiner Chatliste erscheint; warte kurz und tippe dann auf **Chat öffnen**.

<figure><a href="/docs/android/group-review.svg"><img src="/docs/android/group-review.svg" alt="Prüfung der Gruppeneinrichtung mit verschwindenden Nachrichten, Beispielmitgliedern und Gruppe erstellen." loading="lazy" width="360" height="480" /></a><figcaption class="type-small">Prüfe die Einstellung für verschwindende Nachrichten und die ausgewählten Mitglieder, bevor du Gruppe erstellen wählst. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

## Gruppendetails öffnen

Öffne die Unterhaltung und tippe auf die Kopfzeile. Die Gruppendetails zeigen **Gruppe · N Mitglieder** und Schnellaktionen für **Stummschalten** (nach dem Stummschalten **Stummschaltung aufheben**), **Selbstlöschend** und **Suchen**. Admins sehen außerdem Verwaltungsoptionen.

In den Gruppendetails steht außerdem **Quantensichere Verschlüsselung**, wenn der Chat diese verwendet. **Aktualisierung auf quantensicher…** bedeutet, dass White Noise auf den aktualisierten Chat wartet.

Tippe auf **Gruppen-Relays**, um die Relays anzuzeigen und zu kopieren, die für diesen Chat eingerichtet sind. Die Liste zeigt nicht, ob die einzelnen Relays gerade verbunden sind. Nur Admins können diese Relays ändern, und das Bearbeiten ist in White Noise noch nicht möglich.

<figure><a href="/docs/android/group-actions.svg"><img src="/docs/android/group-actions.svg" alt="Schnellaktionen der Gruppe zum Stummschalten, für verschwindende Nachrichten und zur Suche." loading="lazy" width="360" height="100" /></a><figcaption class="type-small">Stummschalten, Selbstlöschend und Suchen öffnen Einstellungen für diese Unterhaltung. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

## Gruppendetails bearbeiten

Nur Admins können diese Details bearbeiten, und alle Mitglieder sehen das Ergebnis.

> Ein Gruppenfoto wird auf einen öffentlichen Bildserver hochgeladen. Jeder mit dem Link kann es ansehen. Ein GIF wird vollständig und ohne Zuschneiden hochgeladen. Der Eintrag **Gruppenfoto** in den Gruppendetails zeigt an, ob das aktuelle Bild verschlüsselt ist (nur Gruppenmitglieder können es sehen) oder auf einem öffentlichen Bildserver liegt.

Die Websuche sendet deine Suchanfrage und deine IP-Adresse an DuckDuckGo und an Bildhoster.

1. Tippe in den Gruppendetails auf **Gruppenname und Beschreibung bearbeiten**.
2. Ändere unter **Gruppe bearbeiten** den **Gruppenname** oder die **Beschreibung (optional)**.
3. Tippe auf **Foto hinzufügen** oder **Foto ändern** und wähle ein Bild aus Fotos oder Dateien. Du kannst auch auf **Bild im Web suchen** tippen, wodurch deine Suche und deine IP-Adresse an DuckDuckGo und an die Bildhoster gesendet werden, oder auf **Aus Emojis erstellen** tippen und ein oder zwei Emojis auswählen. **Foto entfernen** löscht das aktuelle Bild.
4. Tippe auf **Gruppe speichern**.

Wenn ein Bild nicht hochgeladen werden kann, versuche es mit einem PNG oder JPEG.

## Mitglieder und Admins verwalten

> Entfernte Mitglieder verlieren den Zugriff auf den Chat und werden nicht benachrichtigt. Durch das Entfernen können Nachrichten, die sie bereits erhalten haben, nicht gelöscht werden.

- **Hinzufügen:** Tippe auf **Mitglieder hinzufügen** und wähle Personen aus. Eine Übersicht zeigt die Gruppe, die ausgewählten Personen und das Konto, mit dem du handelst. Tippe auf **Mitglied hinzufügen** oder **Mitglieder hinzufügen**, um die Einladungen zu senden, oder auf **Abbrechen**. Bei Gruppen mit mindestens 1.000 Mitgliedern warnt White Noise, dass weitere Einladungen möglicherweise nicht zuverlässig zugestellt werden. Du kannst dennoch fortfahren.
- **Entfernen:** Wähle bei einem Mitglied **Aus Gruppe entfernen** und bestätige.
- **Admin machen oder Adminrechte entziehen:** Wähle bei einem Mitglied **Adminrechte gewähren** oder **Adminrechte entziehen**.
- **Administration übertragen:** Tippe auf **Verwaltung übertragen** und wähle ein Mitglied. Du trittst sofort zurück.
- **Zurücktreten:** Tippe auf **Als Admin zurücktreten**. Ein anderer Admin kann dich später wieder einsetzen.

Die Zeilen zeigen **Admin** oder **Mitglied** und während einer Änderung **Mitglied wird aktualisiert…**. Der Chat zeigt **Einladung ausstehend** oder **Entfernung ausstehend**, bis der Vorgang abgeschlossen ist. Tippe auf **Erneut versuchen**, wenn Mitglieder nicht geladen werden können. Im Profil einer Person kannst du außerdem **Gemeinsame Gruppen** öffnen und auf **Zu einer Gruppe hinzufügen** oder **Zu einer anderen Gruppe hinzufügen** tippen.

Wenn einige Personen nicht hinzugefügt werden können, zeigt White Noise **Einige Personen wurden nicht hinzugefügt** und listet **Nicht hinzugefügte Personen** auf. Eine Person, die bereits Mitglied ist oder deren Signaturschlüssel mit dem eines bestehenden Mitglieds kollidiert, kann nicht erneut hinzugefügt werden.

### Warnungen vor einer Änderung

Bevor du Mitglieder hinzufügst, entfernst oder änderst, warnt White Noise dich möglicherweise zuerst. Lies die Warnung, denn wenn du fortfährst, sind einige Mitglieder möglicherweise nicht mehr synchron:

- **Dieser Chat ist möglicherweise nicht aktuell.** Warte, bis er wieder auf dem aktuellen Stand ist, oder tippe auf **Trotzdem fortfahren** oder **Trotzdem einladen**.
- **Ihre letzte Änderung wird noch zugestellt.** Tippe auf **Warten** oder fahre trotzdem fort.
- **Ein Relay hat Ihre letzte Änderung abgelehnt.** Mindestens eines der Relays der Gruppe hat sie endgültig abgelehnt. Mitglieder, die nur dieses Relay nutzen, erhalten sie möglicherweise nicht oder können der Gruppe nicht folgen, wenn du fortfährst. Warten behebt das nicht, und wenn du fortfährst, wird die Warnung in diesem Chat ausgeblendet.

Ein Banner **Gruppenänderung abgelehnt** kann auch erscheinen, nachdem ein Relay eine von dir vorgenommene Änderung abgelehnt hat.

## Einladungen zu einer Gruppe

Eine Einladung zeigt, wer dich eingeladen hat (**Zum Chat eingeladen von**) und, wenn du mehrere Profile hast, **Eingeladenes Konto** mit dem Profilnamen. Tippe auf **Annehmen**, um beizutreten, oder auf **Ablehnen**, um abzulehnen. **Einladung ausstehend** wird angezeigt, solange sie wartet. Wenn **Einladung konnte nicht geprüft werden** erscheint, tippe auf **Erneut versuchen**.

> Wenn dich die Einladung zum Admin macht, erscheint beim Ablehnen die Frage **Zurücktreten und ablehnen?** Die Mitglieder der Gruppe sehen, dass du zurückgetreten bist.

## Benachrichtigungen und verschwindende Nachrichten

Tippe auf **Töne & Benachrichtigungen**. Wähle unter **Benachrichtigung für** zwischen **Alle Nachrichten**, **Nur Erwähnungen** oder **Nichts** und lege auf Wunsch ein **Vibrationsmuster** fest. Um den Chat für eine Weile stummzuschalten, tippe auf **Stummschalten** und wähle eine Dauer oder **Benutzerdefinierte Zeit**. Direkte Erwähnungen können weiterhin benachrichtigen. Diese Einstellungen gelten für dieses Gerät.

> Admins legen den Timer für verschwindende Nachrichten für alle fest. Neue Nachrichten werden nach der gewählten Zeit endgültig gelöscht; bei ungelesenen beginnt die Zeit erst, wenn sie gelesen werden. Der Timer kann gespeicherte Kopien oder Screenshots nicht verhindern.

1. Tippe auf **Selbstlöschend**.
2. Wähle eine Voreinstellung oder **Benutzerdefinierte Zeit** und tippe dann auf **Speichern**. Um den Timer auszuschalten, wähle **Aus** und speichere.
3. Tippe zur Bestätigung auf **Timer einstellen**.

## Nachricht melden

Um eine Nachricht zu melden, wähle **Diese Nachricht melden**, wähle einen Grund wie **Spam oder Werbung**, **Beleidigende Sprache** oder **Etwas anderes**, füge optional eine Notiz hinzu und tippe auf **Meldung senden**.

> Deine Meldung geht an die Admins dieser Gruppe, verschlüsselt wie jede andere Nachricht. Sie sehen, wer sie gemeldet hat.

Admins sehen bei der Nachricht **Gemeldet von** und können auf **Meldung verwerfen** tippen. Du kannst außerdem **An White Noise senden** aktivieren, um eine zweite Kopie an das White-Noise-Team zu senden. Diese Kopie enthält deine Meldung und den öffentlichen Schlüssel des Absenders. Die Nachricht selbst wird nicht weitergegeben, und der Absender wird nicht benachrichtigt. Wenn der Chat offline ist, wird die Meldung gespeichert und gesendet, sobald der Chat wieder online ist.

## Transkript einer Unterhaltung exportieren

Du kannst eine Kopie einer Unterhaltung als JSON-Datei teilen oder speichern.

> **Warnung:** Die Transkriptdatei ist nicht verschlüsselt. Sie enthält den Nachrichteninhalt und die Kennungen der Unterhaltung als Klartext. Jeder, der die Datei erhält oder öffnet, kann sie lesen. Teile sie nur mit Empfängern und speichere sie nur an Orten, denen du vertraust.

Die Datei enthält die entschlüsselten inneren Marmot/Nostr-Ereignisse der Unterhaltung, einschließlich des Nachrichteninhalts, in chronologischer Reihenfolge. Nutze sie, um die Unterhaltung zu lesen oder zu verarbeiten. Sie ist kein Backup. Du kannst damit weder die Unterhaltung noch den Verschlüsselungszustand der Gruppe wiederherstellen.

**So teilst du das Transkript mit einer anderen App:**

1. Öffne die Unterhaltungsdetails.
2. Tippe auf **Konversationstranskript exportieren**.
3. Wähle die App, mit der du die Datei teilen möchtest.

**So speicherst du das Transkript an einem Ort deiner Wahl:**

1. Öffne die Unterhaltungsdetails.
2. Tippe auf **Transkript speichern**.
3. Wähle in der Android-Dateiauswahl aus, wo die Datei gespeichert werden soll.

## Gruppe verlassen oder entfernen

> Beim Verlassen wirst du entfernt, und für einen erneuten Beitritt brauchst du eine neue Einladung. Wenn du das einzige Mitglied bist, wird die Gruppe gelöscht. Wenn du der einzige Admin bist, übertrage zuerst die Administration; White Noise kann das Übertragen und Verlassen in einem Schritt erledigen.

- **Verlassen:** Tippe auf **Gruppe verlassen** und dann auf **Verlassen**. Wenn du der einzige Admin bist, wähle auf Nachfrage einen neuen Admin und tippe dann auf **Administratorrechte übertragen und verlassen**. Wenn das Verlassen nicht abgeschlossen wird, kannst du stattdessen die Gruppe auf diesem Gerät zurücksetzen, wie unten beschrieben.
- **Archivieren:** Tippe auf **Archivieren**, um den Chat auszublenden. **Dearchivieren** stellt ihn wieder her.
- **Verlassen und löschen:** Halte in der Chatliste einen Chat gedrückt und wähle **Verlassen und löschen**, um ihn zu verlassen und seinen Verlauf von diesem Gerät zu entfernen.
- **Löschen:** **Gruppe löschen** erscheint in den Gruppendetails, nachdem du kein Mitglied mehr bist oder sobald die Gruppe aufgelöst wurde. Tippe darauf und dann auf **Löschen**. Dadurch wird der Chat nur von diesem Gerät entfernt; für alle anderen ändert sich nichts. Bei einem Direktchat lautet die Zeile **Chat löschen**.

> Das Auflösen beendet die Gruppe endgültig für alle. Niemand kann neue Nachrichten senden oder empfangen. Das lässt sich nicht rückgängig machen.

Admins können auf **Auflösung aktivieren**, dann auf **Gruppe auflösen** und dann auf **Auflösen** tippen. Wenn es fehlschlägt, prüfe deine Verbindung und versuche es erneut.

## Erweitert: Gruppe wiederherstellen

Nutze diese Schritte nur, wenn eine Gruppe nicht mehr synchronisiert wird. In diesem Fall zeigt der Chat **Dieser Chat wird nicht mehr synchronisiert. Nachrichten, die du sendest, warten, bis er aufgeholt hat.** und versucht es erneut (**Wird erneut versucht…**). Wenn er weiterhin nicht synchronisiert werden kann, steht dort **Dieser Chat wird immer noch nicht synchronisiert. Versuche es später erneut.** Weitere Diagnosen findest du unter [Einstellungen](/docs/settings/android).

**Erneut beitreten.** Nach **Die Gruppensynchronisierung konnte nicht wiederhergestellt werden.** versuchen einige Einladungen es automatisch erneut. Lade alle, die noch fehlen, in den Gruppendetails erneut ein. Wenn eine Einladung eintrifft, tippe auf **Einladung von … prüfen**.

> Beim erneuten Beitritt werden die Verschlüsselungsdaten dieses Geräts für die Gruppe ersetzt. Der Verlauf bleibt erhalten. Tritt nur erneut bei, wenn du der einladenden Person vertraust; eine neuere Gruppenversion allein ist kein Beweis.

Tippe auf **Gruppe erneut beitreten** oder **Einladung ablehnen** und tippe auf **Erneut versuchen**, wenn die Prüfung fehlschlägt. Mit **Schließen** blendest du einen Hinweis auf fehlende frühere Nachrichten aus.

**Die Kopie dieses Geräts zurücksetzen.**

> Das Zurücksetzen löscht den Verlauf und den Verschlüsselungszustand dieser Gruppe nur auf diesem Gerät. An die Gruppe wird nichts gesendet.

Tippe in den Gruppendetails auf **Zurücksetzen und auf neue Einladung warten** und dann auf **Zurücksetzen**. Du trittst wieder bei, sobald ein Admin eine Einladung sendet, die nach dem Zurücksetzen erstellt wurde.

Bei einem Direktchat heißt dieselbe Funktion **Auf diesem Gerät löschen**, danach **Aufgeben**. Sie löscht den Verlauf und den Verschlüsselungszustand des Chats für dieses Konto auf diesem Gerät. Es wird nichts gesendet, daher sieht die andere Person dich möglicherweise weiterhin im Chat, und deine anderen Geräte behalten ihre Kopie. Um wieder zu schreiben, starte einen neuen Chat oder nimm eine neue Einladung an.

**Quarantänegruppen.** Eine Gruppe wird unter Quarantäne gestellt, wenn ihr gespeicherter Verschlüsselungszustand nicht sicher geladen werden kann. Aktiviere den Entwicklermodus, indem du unter **Einstellungen > Hilfe & Support > Hilfe > Über und Lizenzen** siebenmal auf **Version** tippst. Gehe dann zu **Einstellungen > Hilfe & Support > Entwicklerwerkzeuge > Quarantänegruppen** und tippe auf **Wiederherstellung erneut versuchen**. Tippe auf **Gruppen aktualisieren**, wenn die Liste nicht geladen werden kann. Die Wiederherstellung wiederholt alle Prüfungen und behält den Verlauf; sie lässt dich nicht erneut beitreten. Bei Erfolg erscheint die Gruppe wieder in deiner Chatliste. Wenn sie in Quarantäne bleibt, bleibt der Verlauf trotzdem erhalten; versuche es später erneut.

**White Noise neu starten.** Dieser Hinweis erscheint einmal pro Chat, wenn eine Gruppe nach dem Lesen ihres früheren Zustands nicht wiederhergestellt werden konnte. Erzwinge in den Android-Einstellungen das Beenden von White Noise oder starte dein Telefon neu und öffne dann White Noise.

## Siehe auch

- [Nachrichten](/docs/using/messages/android)
- [Einstellungen](/docs/settings/android)
- [Gruppen unter iOS](/docs/using/groups/ios)
