# iOS-Einstellungen

## Aufbau der Einstellungen

Oben in den Einstellungen siehst du dein Profil und bis zu drei weitere angemeldete Profile, mit einem +Zahl-Badge, wenn du mehr hast. **Profil wechseln** und **Profil hinzufügen** stehen ebenfalls hier. Unten auf dem Bildschirm stehen **Profil löschen** und **Abmelden**, und dort erscheint auch die App-Version (White Noise · Version).

<figure><a href="/docs/ios/settings.svg"><img src="/docs/ios/settings.svg" alt="iOS-Einstellungen mit dem synthetischen Profil und den wichtigsten Einstellungsbereichen." loading="lazy" width="1206" height="2240" /></a><figcaption class="type-small">Dein Profil und Profil hinzufügen erscheinen über den Haupteinstellungen. Dieses Beispiel hat ein angemeldetes Profil. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

## Profile

- **Profil wechseln** lässt dich ein angemeldetes Profil wählen oder ein neues hinzufügen.
- **Profil** zeigt deinen Namen und deinen Über-Text sowie eine Verifizierte Nostr-Adresse (eine Adresse wie name@example.com). Tippe auf **Bearbeiten**, um sie zu ändern, dann auf **Fertig**, um zu speichern. Tippe auf **Erneut versuchen**, wenn das Speichern fehlschlägt. Siehe [Profile](/docs/using/profiles/ios).
- Tippe auf deine **Profilkarte oben in den Einstellungen**, um **Teilen & Verbinden** zu öffnen. **Teilen** zeigt deinen QR-Code und Aktionen zum Teilen; **Verbinden** scannt den Profil-QR-Code einer anderen Person. Das ist keine eigene Zeile in den Einstellungen.
- **Profilschlüssel** zeigt deinen öffentlichen `npub` und die Bedienelemente zum Sichern des privaten Schlüssels: **Mit Passwort sichern** oder **Ohne Passwort sichern**. Das Anzeigen oder Kopieren des privaten Schlüssels erfordert eine Bestätigung. Siehe [Identität und Schlüssel](/docs/settings/identity).
- **Relais** hat Konto-Relays und Posteingangs-Relays. Siehe [Relays](/docs/settings/relays).

## Darstellung

| Bedienelement | Wirkung |
|---|---|
| Design | Folge der Darstellung deines Geräts oder nutze immer ein helles oder dunkles Design. |
| Dichte | Wähle **Kompakt**, **Standard** oder **Großzügig** als Abstand. |
| Sprache | **System** folgt der Sprache deines Geräts. Bei jeder anderen Auswahl wechselt White Noise sofort die Sprache. |
| Linkvorschauen anzeigen | Zeigt Titel und Bild von Links in Chats. Das Laden einer Vorschau gibt deine IP-Adresse an die verlinkte Website und an die Seite preis, die ihr Bild hostet. |
| Zum Diktieren halten | Halte ab iOS 26 das Nachrichtenfeld bei ausgeblendeter Tastatur gedrückt und lasse los, um erkannten Text zu senden. Standardmäßig an; der Abschnitt **Diktat** zeigt außerdem den Status von **Sprachmodell** und bei Bedarf **Sprachmodell herunterladen**. |

Die Eingabetaste fügt eine neue Zeile ein; in diesem Build gibt es keinen Schalter, mit dem die Eingabetaste sendet. Das Diktat transkribiert Sprache auf diesem Gerät, ohne ihr Audio zu speichern oder zu senden, aber iOS lädt möglicherweise ein Sprachmodell von Apple herunter. Zu Abbrechen, Sperren, unterstützten Sprachen und dem Verhalten beim Loslassen zum Senden siehe [Zum Diktieren halten](/docs/using/messages/ios#hold-to-dictate).

<figure><a href="/docs/ios/appearance.svg"><img src="/docs/ios/appearance.svg" alt="Darstellungseinstellungen mit Design System, Dichte Standard, Sprache und ausgeschalteten Linkvorschauen." loading="lazy" width="1206" height="2280" /></a><figcaption class="type-small">Wähle hier Design, Dichte und Sprache. Linkvorschauen sind aus; darunter folgt der Abschnitt Diktat. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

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

- **Automatischer Download**: Stelle Fotos, Audio, Videos und Dateien auf **Nie**, **Nur WLAN** oder **WLAN und Mobilfunk**. Nur WLAN schließt persönliche Hotspots und den Datensparmodus aus. **Einstellungen für automatischen Download zurücksetzen** erscheint, nachdem du die Standardwerte geändert hast.
- **Externe GIFs automatisch laden**: Wenn es an ist, kann das Öffnen einer Unterhaltung GIPHY deine IP-Adresse und das angeforderte GIF mitteilen. Wenn es aus ist, werden empfangene GIFs nur geladen, wenn du sie antippst.
- **Qualität gesendeter Medien**: Wähle **Standard** oder **Hoch** für **Fotos und Sprachnachrichten**. Identifizierende Foto-Metadaten werden auf beiden Stufen entfernt. Videos werden unverändert gesendet; prüfe sie selbst auf identifizierende Details.

Der geprüfte Build bietet den älteren Einstellungsbildschirm **Download-Speicher** nicht mehr an.

## Speicher verwalten

**Speicher verwalten** zeigt unter **Belegter Speicher**, was dieses Profil auf diesem Gerät behält. Andere Profile werden getrennt gezählt.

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
| Diagnose & Verbesserungen | Zeigt eine Zusammenfassung deiner Entscheidung zum Teilen und öffnet die Diagnose-Steuerung. Siehe [iOS-Diagnose](/docs/settings/ios/diagnostics). |
| Blockierte Nutzer | Listet die Personen auf, die du blockiert hast. Siehe unten. |
| App-Daten löschen | Meldet jedes Profil ab und entfernt alle White-Noise-Daten von diesem iPhone. |
| Datenschutzerklärung | Öffnet die Datenschutzerklärung von White Noise. |

> **Warnung:** App-Daten löschen ist endgültig. Es entfernt jedes Profil und alle lokalen Chats, Medien, Entwürfe, Schlüssel und Einstellungen von diesem iPhone. Zum Fortfahren musst du drei Bestätigungswörter genau eingeben. Sichere zuerst den privaten Schlüssel jedes Profils. Folge vor dem Löschen [Import eines verschlüsselten Backups](/docs/settings/identity#encrypted-backup-import) und bestätige, dass du jeden Schlüssel wiederherstellen kannst. Wenn das Löschen mittendrin stoppt, notiere den Fehler. Nutze eine Aktion zum erneuten Versuchen oder zur Wiederherstellung nur, wenn die App eine anbietet; kontaktiere sonst den Support, bevor du die App löschst oder es erneut versuchst.

**Blockierte Nutzer**: Das Blockieren blendet die Nachrichten der Person aus und hindert dich daran, ihr in Direktchats zu schreiben, und der bestehende Verlauf bleibt erhalten. Wenn du die Blockierung aufhebst, erscheinen ihre Nachrichten wieder, und du kannst ihr schreiben. Wenn du jemanden über sein Profil blockierst, benachrichtigt **Blockieren und melden** außerdem das White-Noise-Team. Siehe [Datenschutz](/docs/using/privacy/ios).

## KI-Agenten

Dein Agent läuft auf deiner eigenen Maschine oder deinem eigenen Server als separates Marmot-Konto, und du chattest hier mit ihm wie mit jedem Kontakt. Der Bildschirm hat eine Liste **Konnektoren** und **Manuelle Einrichtung**. **Dokumentation der Agent-Konnektoren** ist ebenfalls hier. Jede Eingabeaufforderung enthält deinen npub, also deinen öffentlichen Schlüssel, und dein privater Schlüssel bleibt aus jeder Eingabeaufforderung heraus. Der Agent muss den Konnektor erklären und dich um deine Zustimmung bitten, bevor er etwas installiert. Nutze nur einen Agenten, den du selbst betreibst und dem du vertraust.

## Support und Spenden

- **Mit dem Support chatten** öffnet deinen Chat mit dem White-Noise-Support. Wenn es fehlschlägt, tippe auf **Erneut versuchen**.
- **Spenden** unterstützt die Internet Privacy Foundation (IPF). Du kannst **Einmalig** oder **Monatlich** geben. Der Bildschirm kann aktuelle Abrechnungsaktivitäten, alle Zahlungen, Rechnungen und **Monatliche Spende verwalten** zeigen, und er sagt dir, wenn Apple Pay nicht verfügbar ist. Wenn der Zugriff auf den Spendenverlauf auf diesem Gerät nicht mehr verfügbar ist, stellt eine neue Spende frühere Zahlungen nicht wieder her.

## Entwicklerwerkzeuge

**Entwicklerwerkzeuge** sind nur für Entwicklung und Tests gedacht. Der Schalter **Entwicklerwerkzeuge** schaltet technische Werkzeuge für dieses Profil ein.

- **Demo für die App-Prüfung** erstellt Johnny Appleseed als zweites Profil und veröffentlicht echte Profil-, KeyPackage-, Gruppen- und Nachrichtenereignisse über deine Relays. **Gespeicherte Demo-Einrichtung löschen** lässt Profile und bereits veröffentlichte Ereignisse bestehen.
- **Chat-Debug-Modus** fügt Unterhaltungen technische Details hinzu. **Debug Events** (Debug-Ereignisse) und **Startdiagnose** sind hier ebenfalls aufgeführt.
- **Schlüsselpakete** und **Gruppen in Quarantäne** sind ebenfalls hier. Unter Gruppen in Quarantäne behält **Wiederherstellung erneut versuchen** deinen Verlauf und deine Validierung bei, und deine Gruppenmitgliedschaft bleibt gleich.
- **Diagnoseprotokolle** lässt dich Auditprotokolle exportieren. Siehe [iOS-Diagnose](/docs/settings/ios/diagnostics).

## Abmelden und Profil löschen

Beide Aktionen stehen unten auf dem Hauptbildschirm der Einstellungen und gelten für das aktive Profil.

- **Abmelden** öffnet ein Blatt. Wenn **Lokale Daten löschen** aus ist, bleiben dein Profil und deine Chats auf diesem Gerät; tippe auf **Abmelden**. Wenn es an ist, werden die Chats, Medien und der geheime Schlüssel dieses Profils von diesem Gerät gelöscht, und du verlässt deine Gruppen. Gib den Profilnamen unter **Profilname** ein und tippe dann auf **Abmelden und Daten löschen**. Wenn das Abmelden fehlschlägt, zeigt das Blatt „Die Abmeldung ist fehlgeschlagen. Versuche es erneut.“
- **Profil löschen** meldet dich ab und entfernt die Chats, Medien, Entwürfe, den geheimen Schlüssel und die lokalen Einstellungen dieses Profils dauerhaft von diesem Gerät. Du verlässt deine Gruppen, und deine anderen Profile bleiben unberührt. Gib den Profilnamen unter **Profilname** ein, um die Schaltfläche zu aktivieren. Wenn es fehlschlägt, zeigt der Bildschirm „Profil konnte nicht gelöscht werden“.

Kopien von Nachrichten und Profilinformationen, die bei anderen Personen oder auf unabhängigen Relays liegen, können erhalten bleiben. Die Bereinigung kann bis zu einer Minute dauern: Lass White Noise geöffnet, bis sie fertig ist. Prüfe **Bereinigungsdetails**, wenn ein Teil der Bereinigung nicht abgeschlossen werden konnte. Wenn andere Profile angemeldet sind, wähle eines zum Fortfahren; nutze sonst **Anmelden**. Ein gespeichertes Profil unter **Bereit zum Anmelden** braucht weiterhin seinen privaten Schlüssel.

Lies [Identität und Schlüssel](/docs/settings/identity), bevor du eine von beiden nutzt.

## Wie sich iOS von Android unterscheidet

| Thema | iOS | Android |
|---|---|---|
| Design | Gerät, hell oder dunkel | Fügt AMOLED, Aktionsfarbe und Farben der Chatblasen hinzu |
| Eingabetaste | Die Eingabetaste fügt eine neue Zeile ein | Auswahl bei Verhalten der Eingabetaste, und Umschalt+Eingabe fügt immer eine neue Zeile ein |
| Diktat | Halte ab iOS 26 das Nachrichtenfeld gedrückt; Schalter und Modellstatus in der Darstellung | Separate Diktateinstellungen |
| Eigene Emoji und Sticker | **+**-Menü im Nachrichtenfeld, mit Emoji-Sets und Sticker-Paketen | Separate Steuerungen und Einstellungen |
| Ordner, Vorlesen und Übersetzen | Keine entsprechenden iOS-Einstellungen | Separate Einstellungsbildschirme |
| Bildschirmprivatsphäre | Vertrauliche Inhalte ausblenden, und Screenshots funktionieren weiterhin | Bildschirmsicherheit blockiert Screenshots |
| App-Sperre | Face ID/Touch ID/Code, mit Verzögerung über Automatische Sperre | Bildschirmsperre des Geräts, mit Automatisch sperren |
| Daten entfernen | Abmelden (mit optionalem Lokale Daten löschen) und Profil löschen in den Einstellungen, App-Daten löschen in Datenschutz & Sicherheit | Abmelden und Abmelden & löschen in den Profilschlüsseln |
| Fehlerberichte | Mit dem Support chatten | Fehler melden (öffentliches GitHub) und Mit dem Support chatten |
| Spenden | In der App, einmalig oder monatlich | Öffnet eine Spendenseite |
