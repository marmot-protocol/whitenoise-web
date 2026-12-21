# iOS-Einstellungen

## Aufbau der Einstellungen

Deine Profilkarte steht oben in den Einstellungen. Tippe auf die Karte oder auf das QR-Code-Symbol daneben, um **Teilen & Verbinden** zu öffnen. Neben der Karte erscheint ein Schloss-Badge, wenn dieses Gerät für quantensicher verschlüsselte Chats bereit ist. Tippe auf das Badge, um einen kurzen Hinweis dazu zu sehen. Siehe [Quantensichere Verschlüsselung](/docs/using/groups/ios#quantum-safe-encryption).

Unter der Karte erscheint **Profil hinzufügen**, wenn nur ein Profil angemeldet ist. Bei mehreren Profilen zeigt **Profil wechseln** bis zu drei deiner anderen Profile, mit einem +Zahl-Badge, wenn du mehr hast.

Die übrigen Zeilen sind in vier Gruppen angeordnet:

1. **Profil**, **Profilschlüssel** und **Geräte**
2. **Benachrichtigungen** und **Erscheinungsbild**
3. **Datenschutz & Sicherheit**, **Data & Storage** (Daten & Speicher), **Relais** und **KI-Agenten**
4. **Mit dem Support chatten**, **Spenden** und **Entwicklerwerkzeuge**

**Profil löschen** und **Abmelden** stehen ganz unten, gefolgt von der App-Version (White Noise · Version). Auf dem iPad öffnen sich die Einstellungen in der Seitenleiste, und **Teilen & Verbinden** und **Geräte** öffnen sich im Hauptbereich.

<figure><a href="/docs/ios/settings.svg"><img src="/docs/ios/settings.svg" alt="iOS-Einstellungen mit dem synthetischen Profil samt Quantensicher-Badge und gruppierten Einstellungen einschließlich Geräte, Data &amp; Storage und KI-Agenten." loading="lazy" width="1206" height="2420" /></a><figcaption class="type-small">Einstellungen gruppiert nach Konto- und App-Steuerungen, mit dem Quantensicher-Badge neben dem synthetischen Profil. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

## Profile

- **Profil wechseln** lässt dich ein angemeldetes Profil wählen oder ein neues hinzufügen.
- **Profil** zeigt deinen Namen und deinen Über-Text sowie eine Verifizierte Nostr-Adresse (eine Adresse wie name@example.com). Tippe auf **Bearbeiten**, um sie zu ändern, dann auf **Fertig**, um zu speichern. Tippe auf **Erneut versuchen**, wenn das Speichern fehlschlägt. Siehe [Profile](/docs/using/profiles/ios).
- Tippe auf deine **Profilkarte oben in den Einstellungen** oder auf das QR-Code-Symbol daneben, um **Teilen & Verbinden** zu öffnen. **Teilen** zeigt deinen QR-Code und Aktionen zum Teilen; **Verbinden** scannt den Profil-QR-Code einer anderen Person. Das ist keine eigene Zeile in den Einstellungen.
- **Profilschlüssel** zeigt deinen öffentlichen `npub` und die Bedienelemente zum Sichern des privaten Schlüssels: **Mit Passwort sichern** oder **Ohne Passwort sichern**. Das Anzeigen oder Kopieren des privaten Schlüssels erfordert eine Bestätigung. Siehe [Identität und Schlüssel](/docs/settings/identity).
- **Geräte** listet die mit diesem Profil verknüpften Geräte auf und verknüpft neue. Siehe [Geräte](#devices).
- **Relais** hat Konto-Relays und Posteingangs-Relays. Siehe [Relays](/docs/settings/relays).

## Geräte

Ein verknüpftes Gerät bekommt deine Chats und kann in deinem Namen Nachrichten lesen und senden. Verknüpfe nur ein Gerät, das du selbst einrichtest und vor dir hast. White Noise kontaktiert dich nie, um dich zu bitten, ein Gerät zu verknüpfen oder Emojis zu vergleichen. Wenn dich also jemand um eines davon bittet, ist es Betrug.

Öffne **Einstellungen > Geräte**. **Dieses Gerät** steht ganz oben, danach **Deine anderen Geräte**. Jede Zeile zeigt den Gerätenamen, die App, wann das Gerät zuletzt aktiv war, und einen eventuellen Status wie **Inaktiv** oder **Seit 30 Tagen nicht gesehen**. Wenn dieses Gerät noch nicht verknüpft ist, steht auf dem Bildschirm **Dieses Gerät ist mit keinen anderen Geräten verknüpft.**

<figure><a href="/docs/ios/devices.svg"><img src="/docs/ios/devices.svg" alt="Geräteeinstellungen mit Neues Gerät hinzufügen, Mit anderem Gerät verknüpfen, Zu prüfende Anmeldungen und Device Group Repair." loading="lazy" width="1206" height="2200" /></a><figcaption class="type-small">Geräte zeigt Verknüpfungsaktionen, Zu prüfende Anmeldungen und Device Group Repair. Während der Aufnahme war kein Gerät verknüpft. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

### Neues Gerät verknüpfen

Beide Geräte brauchen eine aktuelle Version von White Noise und müssen online sein. Das Gerät, das deine Chats bereits hat, braucht einen Code, sonst kann es die Emojis nicht anzeigen. Ein Profil kann bis zu 20 Geräte haben.

1. Installiere White Noise auf dem neuen Gerät und melde dich mit dem privaten Schlüssel dieses Profils an. Wenn sich das neue Gerät noch in der Ersteinrichtung befindet, bietet es das Verknüpfen sofort an; siehe [Dieses iPhone verknüpfen](/docs/get-started/install/ios#link-this-iphone), und mach bei Schritt 3 weiter.
2. Öffne auf dem neuen Gerät **Einstellungen > Geräte**, tippe auf **Mit anderem Gerät verknüpfen** und dann auf **Verknüpfung starten**. Die Anfrage läuft nach 10 Minuten ab.
3. Tippe auf dem Gerät mit deinen Chats auf das Banner **Ein Gerät möchte sich verknüpfen** in der Chatliste oder auf die Anfrage unter **Verknüpfungsanfragen** in **Einstellungen > Geräte**.
4. **Hast du das gestartet?** bittet dich zu bestätigen, dass du die Verknüpfung gestartet hast und das neue Gerät vor dir liegt. Wenn beides zutrifft, tippe auf **Das neue Gerät ist bei mir**. Diese Schaltfläche wird nach ein paar Sekunden verfügbar, während eines Telefonats erst nach längerer Wartezeit.
5. Tippe auf die Schaltfläche zum Anzeigen der Emojis und authentifiziere dich mit Face ID, Touch ID oder deinem Code.
6. Prüfe, ob beide Geräte dieselben Emojis in derselben Reihenfolge zeigen. Tippe auf dem neuen Gerät auf **Stimmen überein**.
7. Auf dem Gerät mit deinen Chats kannst du den Namen des neuen Geräts und die Schalter **Zu allen meinen Chats hinzufügen** und **Chatverlauf übertragen** ändern. Beide sind standardmäßig an. Bestätige dann, dass die Emojis übereinstimmen, um das Gerät zu verknüpfen.

Das neue Gerät zeigt dann **Gerät verknüpft**, und du kannst es dort mit **Namen sichern** benennen. Chats erscheinen darauf, während dein anderes Gerät es hinzufügt. Chats, die ein App-Update brauchen, werden aktiviert, sobald alle darin White Noise aktualisiert haben. Siehe [Verknüpfte Geräte in einem Chat](/docs/using/groups/ios#linked-devices-in-a-chat).

**Neues Gerät hinzufügen** in **Einstellungen > Geräte** zeigt diese Schritte auf dem Gerät mit deinen Chats an und wartet auf die Anfrage. Wenn dieses Gerät bereits mit anderen verknüpft ist, wechselt es durch das Verknüpfen mit einem weiteren Gerät in dessen Liste.

Wenn sich die Emojis unterscheiden, tippe auf **Stimmen nicht überein**. Die Geräte werden nicht verknüpft. Wenn du keine abweichenden Emojis erwartet hast, hat möglicherweise jemand anderes deinen privaten Schlüssel.

Wenn du eine Anfrage nicht gestartet hast oder dich jemand gebeten hat, sie zu bestätigen, tippe auf **Ich habe das nicht gestartet** oder **Jemand hat mich darum gebeten**. White Noise bricht die Verknüpfung ab und markiert diese Anmeldung als nicht deine.

Wenn mehrere Geräte gleichzeitig eine Verknüpfung anfragen, kann keines davon verknüpft werden. Brich auf dem neuen Gerät ab und versuche es erneut.

### Verknüpftes Gerät ändern

Tippe in **Einstellungen > Geräte** auf ein Gerät, um seine Details zu öffnen.

- **Name**: Deine Geräte sehen diesen Namen. Bearbeite ihn und tippe dann auf **Speichern**.
- **Zu allen meinen Chats hinzufügen**: Lässt deine Geräte dieses Gerät zu Chats hinzufügen, in denen es noch nicht ist. Ausschalten entfernt es aus keinem Chat.
- **Chatverlauf übertragen**: Sendet ihm frühere Nachrichten, wenn es zu einem Chat hinzugefügt wird.
- **Bei Inaktivität behalten**: Verhindert, dass deine Geräte es nach langer Abwesenheit entfernen. Für das Gerät, das du gerade benutzt, wird dieser Schalter nicht angezeigt.

Deine Geräte markieren ein Gerät als **Inaktiv**, wenn sie etwa einen Monat lang nichts von ihm gehört haben. Wenn du nicht auf **Dieses Gerät behalten** tippst, wird es nach etwa drei Monaten entfernt.

### Gerät entfernen

Wenn du ein Gerät entfernst, verschwindet es aus deiner Geräteliste und aus jedem Chat, aus dem es entfernt werden kann, und es bekommt in diesen Chats keine Nachrichten mehr. Ein Chat-Admin kann es aus jedem Chat entfernen, in dem es noch ist. Um das Gerät wieder zu nutzen, musst du dich darauf anmelden und es erneut verknüpfen.

Öffne **Einstellungen > Geräte**, tippe auf das Gerät, tippe auf **Gerät entfernen** und bestätige mit **Entfernen**.

Für das Gerät, das du gerade benutzt, meldest du dich mit eingeschaltetem **Lokale Daten löschen** ab. Siehe [Abmelden und Profil löschen](#sign-out-and-delete-profile).

Wenn ein anderes deiner Geräte dieses entfernt, erscheint **Gerät nicht mehr verknüpft**, und dieses Gerät bekommt keine Nachrichten dieses Profils mehr. Tippe auf **Von diesem Gerät entfernen**, um die Daten dieses Profils hier zu löschen, oder auf **Später**.

### Anmeldungen prüfen

**Zu prüfende Anmeldungen** listet Anmeldungen bei diesem Profil auf, die dieses Gerät nicht kennt. Tippe auf **Jetzt prüfen**, um erneut nachzusehen.

- Wenn eine Anmeldung von dir stammt, tippe darauf oder wähle in ihrem Aktionsmenü die Option, mit der du das Gerät bestätigst und verknüpfst. Folge dann den Schritten auf diesem Gerät.
- **Nicht jetzt** lässt sie für später stehen.
- **Das war ich nicht** fragt **Anmeldung als nicht deine markieren?**. Deine Geräte verweigern dann das Verknüpfen dieser Anmeldung und warnen dich davor. Das lässt sich nur schwer rückgängig machen, nutze es also nur, wenn du dich dort nicht angemeldet hast.
- **Nein, neu beginnen** beendet die Nachfragen zu früheren Anmeldungen. Danach erscheinen auf diesem Gerät nur noch Chats, zu denen du ab dann eingeladen wirst. Du kannst es später trotzdem noch mit einem deiner anderen Geräte verknüpfen.

Wenn **Möglicherweise hat jemand anderes deinen privaten Schlüssel** erscheint, hat White Noise Aktivitäten deines Profils erkannt, die sich keinem deiner Geräte zuordnen lassen. Wer deinen privaten Schlüssel hat, kann dein Profil verwenden. Siehe [Identität und Schlüssel](/docs/settings/identity).

### Probleme beim Verknüpfen beheben

- **Dieses Gerät ist nicht synchron** bedeutet, dass dieses Gerät nicht mehr mit deinen anderen Geräten gleichziehen kann. Tippe auf **Zurücksetzen und erneut verknüpfen** und verknüpfe es dann erneut mit einem anderen Gerät.
- Unter **Device Group Repair** (Reparatur der Gerätegruppe) verwirft **Reset Device Group** (Gerätegruppe zurücksetzen) nur die Kopie dieses Geräts von der verborgenen Gerätegruppe, die deine Geräte verbindet. Es meldet dich nicht ab, löscht keine Chats und entfernt keine Schlüssel. Verknüpfe deine Geräte danach erneut.

## Darstellung

| Bedienelement | Wirkung |
|---|---|
| Design | Folge der Darstellung deines Geräts oder nutze immer ein helles oder dunkles Design. |
| Dichte | Wähle **Kompakt**, **Standard** oder **Großzügig** als Abstand. |
| Sprache | **System** folgt der Sprache deines Geräts. Bei jeder anderen Auswahl wechselt White Noise sofort die Sprache. |
| Doppeltipp-Reaktion | Wähle das Emoji, das gesendet wird, wenn du doppelt auf eine Nachricht tippst. Standard ist 👍. |
| Zum Diktieren halten | Halte ab iOS 26 das Nachrichtenfeld bei ausgeblendeter Tastatur gedrückt und lasse los, um erkannten Text zu senden. Standardmäßig an; der Abschnitt **Diktat** zeigt außerdem den Status von **Sprachmodell** und bei Bedarf **Sprachmodell herunterladen**. |

Die Eingabetaste fügt eine neue Zeile ein; in diesem Build gibt es keinen Schalter **Return Key Sends**. Linkvorschauen sind nach **Datenschutz & Sicherheit** umgezogen; siehe [Datenschutz & Sicherheit](#privacy--security). Das Diktat transkribiert Sprache auf diesem Gerät, ohne ihr Audio zu speichern oder zu senden, aber iOS lädt möglicherweise ein Sprachmodell von Apple herunter. Zu Abbrechen, Sperren, unterstützten Sprachen und dem Verhalten beim Loslassen zum Senden siehe [Zum Diktieren halten](/docs/using/messages/ios#hold-to-dictate).

<figure><a href="/docs/ios/appearance.svg"><img src="/docs/ios/appearance.svg" alt="Einstellungen für Erscheinungsbild mit Design, Dichte, Sprache, Doppeltipp-Reaktion und Diktat." loading="lazy" width="1206" height="2280" /></a><figcaption class="type-small">Erscheinungsbild steuert Design, Dichte, Sprache, Doppeltipp-Reaktion und Diktat. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

<figure><a href="/docs/ios/dictation.svg"><img src="/docs/ios/dictation.svg" alt="Diktateinstellungen mit eingeschaltetem Zum Diktieren halten, Sprachmodell Bereit und der Anleitung: zum Senden loslassen, nach oben wischen zum Sperren oder nach links zum Abbrechen." loading="lazy" width="1206" height="780" /></a><figcaption class="type-small">Die Darstellung enthält Zum Diktieren halten und Sprachmodell ab iOS 26. Bereit ist der vom Simulator gemeldete Modellstatus, keine verifizierte Sprachtranskription. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

## Benachrichtigungen

| Bedienelement | Wirkung |
|---|---|
| Lokale Benachrichtigungen | Erzeugt unter **Aktuelles Profil** Nachrichtenbenachrichtigungen auf diesem iPhone für dieses Profil. Ohne Native Push kommen sie möglicherweise nur an, wenn White Noise aktiv ist. |
| Native Push | Nutzt unter **Aktuelles Profil** ein generisches Wecksignal, um im Hintergrund nach neuen Nachrichten zu sehen. Nachrichtendetails bleiben auf diesem iPhone. |
| Erwähnungen in stummgeschalteten Chats | Erwähnungen von dir lösen auch in stummgeschalteten Chats eine Benachrichtigung aus, selbst in Chats, die auf Nichts gestellt sind. Gilt für alle Profile auf diesem Gerät. |
| Benachrichtigungsvorschau | Steuert unter **Alle Profile auf diesem Gerät**, wie viel von einer Nachricht eine Benachrichtigung zeigt. Siehe die Modi unten. |

| Vorschaumodus | Beispiel für eine Nachricht in einem Gruppenchat |
|---|---|
| Absender und Nachricht | Kapitän Eichel: Bring Notfall-Snacks mit. |
| Nur Absender | Kapitän Eichel hat eine Nachricht gesendet |
| Allgemein | Allgemeine Formulierung, die Absender und Nachricht weglässt |

Wenn Benachrichtigungen aus sind, tippe wie angeboten auf **Benachrichtigungen erlauben** oder **Einstellungen öffnen** und erlaube sie in den iOS-Einstellungen. Die Einstellungen für Vorschau und Erwähnungen setzen voraus, dass Lokale Benachrichtigungen eingeschaltet und erlaubt sind. **Erneut versuchen** unter Native Push wiederholt eine unvollständige Push-Einrichtung. Wenn Entwicklerwerkzeuge aktiviert sind, erscheint ein Abschnitt Entwickler. Siehe [Benachrichtigungen](/docs/using/notifications/ios).

## Datennutzung

Öffne **Einstellungen > Data & Storage** (Daten & Speicher). Dieser Bereich ersetzt die bisherigen getrennten Zeilen Datennutzung und Speicher verwalten.

- **Chat Attachments** (Chat-Anhänge): Wähle, wessen Fotos, Audio, Videos und Dateien automatisch heruntergeladen werden: **Aus**, **Contacts** (Kontakte: Personen, denen du folgst, und angenommene Einzelchats) oder **Accepted Chats** (angenommene Chats: Kontakte sowie alle angenommenen Chats und Gruppen). Standard ist **Accepted Chats**, oder **Aus**, solange der iOS-Blockierungsmodus an ist. Du kannst Medien jederzeit antippen, um sie herunterzuladen. Dieselbe Einstellung gibt es auch unter **Datenschutz & Sicherheit**.
- **Automatischer Download**: Stelle Fotos, Audio, Videos und Dateien auf **Nie**, **Nur WLAN** oder **WLAN und Mobilfunk**. Nur WLAN schließt persönliche Hotspots und den Datensparmodus aus. Diese Zeilen zeigen Aus und lassen sich nicht ändern, solange **Chat Attachments** auf **Aus** steht. **Einstellungen für automatischen Download zurücksetzen** erscheint, nachdem du die Standardwerte geändert hast.
- **Qualität gesendeter Medien**: Wähle unter **Gesendete Medien** **Standard** oder **Hoch** für **Fotos und Sprachnachrichten**. Identifizierende Foto-Metadaten, auch der Standort, werden auf beiden Stufen entfernt. Videos behalten ihre Originalqualität, aber Metadaten zu Standort, Gerät und Datum werden vor dem Senden entfernt, auch wenn dieser Bildschirm sagt, dass Videos unverändert gesendet werden.
- **Speicher verwalten**: Unter **Storage** (Speicher). Siehe [Speicher verwalten](#manage-storage).

Das automatische Laden externer GIFs stellst du jetzt unter **Datenschutz & Sicherheit** ein; siehe [Datenschutz & Sicherheit](#privacy--security). Der geprüfte Build bietet den älteren Einstellungsbildschirm **Download-Speicher** nicht mehr an.

## Speicher verwalten

Öffne **Einstellungen > Data & Storage** und tippe dann unter **Storage** auf **Speicher verwalten**. Der Bildschirm zeigt unter **Belegter Speicher**, was dieses Profil auf diesem Gerät behält. Andere Profile werden getrennt gezählt.

- **Medien behalten**: Behalte Anhänge **Für immer** oder für **1 Jahr**, **6 Monate** oder **30 Tage**. Ein kürzerer Zeitraum entfernt ältere Anhänge sofort und danach laufend, sobald sie zu alt werden.
- **Cache**: **Cache leeren** entfernt heruntergeladene Profil- und Gruppenbilder. Sie werden erneut heruntergeladen, wenn du sie brauchst.
- **Speicher freigeben**: **Größte Anhänge** listet Anhänge nach Größe auf, und **Ältere Anhänge entfernen** entfernt Anhänge, die älter sind als das von dir gewählte Alter. Öffne einen Chat unter **Chats**, um auf **Alle Anhänge entfernen** zu tippen oder ältere nur aus diesem Chat zu entfernen. Wische einen Anhang nach links, um ihn zu entfernen.

Entfernte Anhänge bleiben in ihren Nachrichten, und du kannst sie erneut herunterladen, solange sie noch verfügbar sind.

Siehe [Medien](/docs/using/media/ios).

## Datenschutz & Sicherheit

| Bedienelement | Wirkung |
|---|---|
| Vertrauliche Inhalte ausblenden | Blendet App-Inhalte im App-Umschalter aus und außerdem, solange iOS eine Bildschirmaufnahme oder Bildschirmfreigabe erkennt. Normale Screenshots funktionieren weiterhin. |
| Face ID erforderlich / Touch ID erforderlich / Optic ID erforderlich / Code erforderlich | Sperrt White Noise, wenn du die App verlässt. Die Beschriftung des Schalters nennt die verfügbare Methode, und der Code deines Geräts funktioniert, wenn biometrische Authentifizierung nicht verfügbar ist. Richte zuerst einen Gerätecode ein. |
| Automatische Sperre | Erscheint, solange die Sperre an ist. Wähle sofort, nach 1 Minute, nach 5 Minuten oder nach 15 Minuten. |
| Chat Avatars (Chat-Avatare) | Legt unter **Media & External Content** (Medien & externe Inhalte) fest, wessen Profilfotos automatisch heruntergeladen werden und wann Profil- und Gruppenbilder ohne Antippen erscheinen. Blockierte Profile und nicht angenommene Einladungen bleiben ausgeblendet. |
| Chat Attachments (Chat-Anhänge) | Legt fest, für wessen Fotos, Audio, Videos und Dateien deine Einstellungen für den automatischen Download unter **Data & Storage** gelten. |
| Link Previews (Linkvorschauen) | Legt fest, wessen Linkvorschauen in Chats automatisch geladen werden. Das Laden einer Vorschau teilt deine IP-Adresse mit der verlinkten Website und dem Bild-Host. |
| Remote GIFs (externe GIFs) | Legt fest, wessen GIFs automatisch geladen werden. Das Laden eines GIFs teilt deine IP-Adresse und das angeforderte GIF mit GIPHY. Wenn es aus ist, tippe auf ein GIF, um es zu laden. |
| Blockierte Nutzer | Listet die Personen auf, die du blockiert hast. Siehe unten. |
| Datenschutzerklärung | Öffnet die Datenschutzerklärung von White Noise. |
| Diagnose & Verbesserungen | Zeigt eine Zusammenfassung deiner Entscheidung zum Teilen und öffnet die Diagnose-Steuerung. Siehe [iOS-Diagnose](/docs/settings/ios/diagnostics). |
| App-Daten löschen | Meldet unter **Gerätedaten** jedes Profil ab und entfernt alle White-Noise-Daten von diesem iPhone. |

Jede Zeile unter **Media & External Content** bietet **Aus**, **Contacts** oder **Accepted Chats**. Kontakte sind Personen, denen du folgst, und angenommene Einzelchats. Ausstehende Einladungen warten immer auf ein Antippen. Alle vier Zeilen stehen standardmäßig auf **Accepted Chats**, oder auf **Aus**, solange der iOS-Blockierungsmodus an ist. Eine Auswahl, die du triffst, bleibt bestehen, egal ob der Blockierungsmodus an oder aus ist. **Reset to Defaults** (Auf Standard zurücksetzen) erscheint, nachdem du eine Zeile geändert hast. Siehe [Blockierungsmodus](/docs/using/privacy/ios#lockdown-mode).

> **Warnung:** App-Daten löschen ist endgültig. Es entfernt jedes Profil und alle lokalen Chats, Medien, Entwürfe, Schlüssel und Einstellungen von diesem iPhone. Zum Fortfahren musst du drei Bestätigungswörter genau eingeben. Sichere zuerst den privaten Schlüssel jedes Profils. Folge vor dem Löschen [Import eines verschlüsselten Backups](/docs/settings/identity#encrypted-backup-import) und bestätige, dass du jeden Schlüssel wiederherstellen kannst. Wenn das Löschen mittendrin stoppt, notiere den Fehler. Nutze eine Aktion zum erneuten Versuchen oder zur Wiederherstellung nur, wenn die App eine anbietet; kontaktiere sonst den Support, bevor du die App löschst oder es erneut versuchst.

**Blockierte Nutzer**: Das Blockieren blendet die Nachrichten der Person aus und hindert dich daran, ihr in Direktchats zu schreiben, und der bestehende Verlauf bleibt erhalten. Die Liste zeigt nur Initialen und lädt keine Profilbilder. Wenn du die Blockierung aufhebst, erscheinen ihre Nachrichten wieder, und du kannst ihr schreiben. Wenn du jemanden über sein Profil blockierst, benachrichtigt **Blockieren und melden** außerdem das White-Noise-Team. Siehe [Datenschutz](/docs/using/privacy/ios).

## KI-Agenten

Dein Agent läuft auf deiner eigenen Maschine oder deinem eigenen Server als separates Marmot-Konto, und du chattest hier mit ihm wie mit jedem Kontakt. Nutze nur einen Agenten, den du selbst betreibst und dem du vertraust.

1. Tippe unter **Einrichtungs-Prompt** auf **Agent-Einrichtungs-Prompt**, um den Prompt anzuzeigen, oder tippe auf die Kopier-Schaltfläche, um ihn zu kopieren.
2. Füge den Prompt in deinen Agenten ein. Er enthält deinen npub, also deinen öffentlichen Schlüssel. Dein privater Schlüssel bleibt aus dem Prompt heraus.
3. Der Agent erklärt, wie er funktioniert, und bittet dich um deine Zustimmung, bevor er etwas ändert.
4. Wenn der Agent seinen npub teilt, füge ihn über **Neuer Chat** als Kontakt hinzu und beginne zu chatten.

**Unterstützte Agenten** listet die Agenten auf, mit denen der Prompt funktioniert. **Manuelle Einrichtung** zeigt deinen npub mit einer Kopier-Schaltfläche und verlinkt auf **Dokumentation der Agent-Konnektoren**.

<figure><a href="/docs/ios/ai-agents.svg"><img src="/docs/ios/ai-agents.svg" alt="Einstellungen für KI-Agenten mit Über KI-Agenten, dem Agent-Einrichtungs-Prompt und Unterstützte Agenten." loading="lazy" width="1206" height="2380" /></a><figcaption class="type-small">KI-Agenten enthält den Agent-Einrichtungs-Prompt und die Liste Unterstützte Agenten. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

## Support und Spenden

- **Mit dem Support chatten** öffnet deinen Chat mit dem White-Noise-Support. Wenn es fehlschlägt, tippe auf **Erneut versuchen**.
- **Spenden** unterstützt die Internet Privacy Foundation (IPF). Du kannst **Einmalig** oder **Monatlich** geben. Der Bildschirm kann aktuelle Abrechnungsaktivitäten, alle Zahlungen, Rechnungen und **Monatliche Spende verwalten** zeigen, und er sagt dir, wenn Apple Pay nicht verfügbar ist. Wenn der Zugriff auf den Spendenverlauf auf diesem Gerät nicht mehr verfügbar ist, stellt eine neue Spende frühere Zahlungen nicht wieder her.

## Entwicklerwerkzeuge

**Entwicklerwerkzeuge** sind nur für Entwicklung und Tests gedacht. Der Schalter **Entwicklerwerkzeuge** schaltet technische Werkzeuge für dieses Profil ein.

- **Demo für die App-Prüfung** erstellt Johnny Appleseed als zweites Profil und veröffentlicht echte Profil-, KeyPackage-, Gruppen- und Nachrichtenereignisse über deine Relays. **Gespeicherte Demo-Einrichtung löschen** lässt Profile und bereits veröffentlichte Ereignisse bestehen.
- **Chat-Debug-Modus** fügt Unterhaltungen technische Details hinzu. **Simulate Lockdown Mode** (Blockierungsmodus simulieren) wendet die Standardwerte des Blockierungsmodus für Medien, Avatare, Linkvorschauen und GIFs zu Testzwecken auf diesem Gerät an.
- **Schlüsselpakete** kennzeichnet jeden veröffentlichten Schlüssel als **Quantensicher** oder **Klassisch**. **Startdiagnose** und **Gruppen in Quarantäne** sind ebenfalls hier. Unter Gruppen in Quarantäne behält **Wiederherstellung erneut versuchen** deinen Verlauf und deine Validierung bei, und deine Gruppenmitgliedschaft bleibt gleich.
- **Diagnoseprotokolle** lässt dich Auditprotokolle exportieren. Siehe [iOS-Diagnose](/docs/settings/ios/diagnostics).

## Abmelden und Profil löschen

Beide Aktionen stehen unten auf dem Hauptbildschirm der Einstellungen und gelten für das aktive Profil.

- **Abmelden** öffnet ein Blatt. Wenn **Lokale Daten löschen** aus ist, bleiben dein Profil und deine Chats auf diesem Gerät; tippe auf **Abmelden**. Wenn es an ist, werden die Chats, Medien und der geheime Schlüssel dieses Profils von diesem Gerät gelöscht. Wenn du verknüpfte Geräte hast, behalten sie die Chats, in denen sie sind, und schließen das Entfernen dieses Geräts daraus ab; alle anderen Chats verlässt du. Ohne verknüpfte Geräte verlässt du deine Gruppen. Gib den Profilnamen unter **Profilname** ein und tippe dann auf **Abmelden und Daten löschen**. Wenn das Abmelden fehlschlägt, zeigt das Blatt „Die Abmeldung ist fehlgeschlagen. Versuche es erneut.“
- **Profil löschen** meldet dich ab und entfernt die Chats, Medien, Entwürfe, den geheimen Schlüssel und die lokalen Einstellungen dieses Profils dauerhaft von diesem Gerät. Wenn du verknüpfte Geräte hast, behalten sie die Chats, in denen sie sind, und schließen das Entfernen dieses Geräts daraus ab; alle anderen Chats verlässt du. Ohne verknüpfte Geräte verlässt du deine Gruppen. Deine anderen Profile bleiben unberührt. Gib den Profilnamen unter **Profilname** ein, um die Schaltfläche zu aktivieren. Wenn es fehlschlägt, zeigt der Bildschirm „Profil konnte nicht gelöscht werden“.

Kopien von Nachrichten und Profilinformationen, die bei anderen Personen oder auf unabhängigen Relays liegen, können erhalten bleiben. Lass White Noise geöffnet, bis die Bereinigung fertig ist. Das Verlassen von Chats kann bis zu einer Minute dauern; mit verknüpften Geräten schließen deine anderen Geräte das Entfernen dieses Geräts in etwa 30 Sekunden ab. Prüfe **Bereinigungsdetails**, wenn ein Teil der Bereinigung nicht abgeschlossen werden konnte. Dort kann auch stehen, dass deine anderen Geräte nicht erreichbar waren; dann führen sie dieses Gerät möglicherweise weiter auf, bis du es auf einem von ihnen entfernst. Wenn andere Profile angemeldet sind, wähle eines zum Fortfahren; nutze sonst **Anmelden**. Ein gespeichertes Profil unter **Bereit zum Anmelden** braucht weiterhin seinen privaten Schlüssel.

Lies [Identität und Schlüssel](/docs/settings/identity), bevor du eine von beiden nutzt.

## Wie sich iOS von Android unterscheidet

| Thema | iOS | Android |
|---|---|---|
| Design | Gerät, hell oder dunkel | Fügt AMOLED, Aktionsfarbe und Farben der Chatblasen hinzu |
| Eingabetaste | Die Eingabetaste fügt eine neue Zeile ein | Auswahl bei Verhalten der Eingabetaste, und Umschalt+Eingabe fügt immer eine neue Zeile ein |
| Diktat | Halte ab iOS 26 das Nachrichtenfeld gedrückt; Schalter und Modellstatus in der Darstellung | Separate Diktateinstellungen |
| Eigene Emoji und Sticker | **+**-Menü im Nachrichtenfeld, mit Emoji-Sets und Sticker-Paketen | Separate Steuerungen und Einstellungen |
| Ordner, Vorlesen und Übersetzen | **Vorlesen** befindet sich in den Nachrichtenaktionen (kein eigener Einstellungsbildschirm); keine Ordner- oder Übersetzungseinstellungen | Separate Einstellungsbildschirme |
| Bildschirmprivatsphäre | Vertrauliche Inhalte ausblenden, und Screenshots funktionieren weiterhin | Bildschirmsicherheit blockiert Screenshots |
| App-Sperre | Face ID/Touch ID/Code, mit Verzögerung über Automatische Sperre | Bildschirmsperre des Geräts, mit Automatisch sperren |
| Daten entfernen | Abmelden (mit optionalem Lokale Daten löschen) und Profil löschen in den Einstellungen, App-Daten löschen in Datenschutz & Sicherheit | Abmelden und Abmelden & löschen in den Profilschlüsseln |
| Fehlerberichte | Mit dem Support chatten | Fehler melden (öffentliches GitHub) und Mit dem Support chatten |
| Spenden | In der App, einmalig oder monatlich | Öffnet eine Spendenseite |
