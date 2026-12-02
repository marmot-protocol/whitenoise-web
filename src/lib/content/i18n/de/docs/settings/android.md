# Android-Einstellungen

Öffne **Einstellungen** auf dem Hauptbildschirm. Die Zeilen stehen in drei Gruppen ohne Beschriftung. Die erste enthält **Profil**, die zweite **Benachrichtigungen**, **Unterhaltungen**, **Darstellung**, **Sprache & Stimme**, **Datenschutz & Sicherheit** und **Daten & Speicher**, die dritte **KI-Agenten** und **Hilfe & Support**. Zu jeder Einstellung steht, ob sie für das aktive Profil oder für alle Profile auf diesem Gerät gilt.

## Aufbau der Einstellungen

Dein Profil und dein Avatar erscheinen oben, mit **Profilbild bearbeiten** und **„Teilen & Verbinden“ öffnen**. Dieselbe Gruppe enthält **Profil** und **Profil hinzufügen**, was zu **Profil wechseln** wird, sobald du zwei oder mehr Profile hast. Die übrigen Einstellungen folgen in Gruppen, dann **Abmelden** und die App-Version. Die Suche ist das Symbol **Einstellungen durchsuchen** in der Werkzeugleiste.

<figure><a href="/docs/android/settings.svg"><img src="/docs/android/settings.svg" alt="Einstellungszeilen von Profil und Profil wechseln bis Hilfe &amp; Support, mit hervorgehobenem Profil." loading="lazy" width="1080" height="1600" /></a><figcaption class="type-small">Die Einstellungen öffnen sich mit Profil als erster Zeile, danach folgt eine Zeile für jeden Bereich. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

### Einstellungen durchsuchen

<figure><a href="/docs/android/settings-search.svg"><img src="/docs/android/settings-search.svg" alt="Einstellungssuche nach „Schrift“ mit den Treffern Schriftgröße und App-Schriftart, beide unter Darstellung." loading="lazy" width="360" height="235" /></a><figcaption class="type-small">Durchsuche die Einstellungen nach Namen. Jedes Ergebnis nennt den Bildschirm, zu dem es gehört. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

Tippe in **Einstellungen durchsuchen**, um eine Einstellung nach Namen zu finden. Ein Ergebnis öffnet den zugehörigen Bildschirm. Wenn nichts passt, zeigt die App **Keine Einstellungen gefunden. Versuche ein anderes Wort.**

### App-Updates

Bei Builds, die außerhalb eines App-Stores installiert wurden, zeigt die Zeile **App-Updates** entweder **Auf dem neuesten Stand**, einen Hinweis, dass bei Zapstore eine neuere Version verfügbar ist, oder **Nach Updates suchen**. Wenn eine Prüfung fehlschlägt, zeigt die Zeile **Nach Updates konnte nicht gesucht werden. Tippe, um es erneut zu versuchen.** Wenn eine neuere Version verfügbar ist, rückt die Zeile unter deine Profilgruppe nach oben. Sonst steht sie unten in der Nähe der Version.

### Profil hinzufügen oder wechseln

**Profil hinzufügen** meldet ein weiteres Profil auf diesem Gerät an. Bei zwei oder mehr Profilen wird die Zeile zu **Profil wechseln**, womit du das aktive Profil änderst. Siehe [Profile](/docs/using/profiles/android).

### Abmelden

Beim Abmelden bleiben deine Gruppen, dein Nachrichtenverlauf und deine Entwürfe auf diesem Gerät erhalten. **Abmelden & löschen** ist anders. Es löscht die Nachrichten und die Gruppenverschlüsselungsdaten dieses Profils dauerhaft und entfernt seinen Schlüssel von diesem Gerät. Es entfernt auch seine Einladungsschlüssel von Relays. Sichere zuerst deinen privaten Schlüssel. Siehe [Identität und Schlüssel](/docs/settings/identity).

## Profil

<figure><a href="/docs/android/settings-account.svg"><img src="/docs/android/settings-account.svg" alt="Profileinstellungen mit Profil, Profilschlüsseln und Netzwerk-Relays." loading="lazy" width="1080" height="700" /></a><figcaption class="type-small">Profil enthält Profil, Profilschlüssel und Netzwerk-Relays. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

**Profil** enthält **Profil**, **Profilschlüssel** und **Netzwerk-Relays**.

### Profil

Bearbeite deinen Namen, dein Bild und weitere Profildetails. Siehe [Profile](/docs/using/profiles/android).

### Teilen & Verbinden

**Teilen & Verbinden** hat diese Bedienelemente.

| Bedienelement | Wirkung |
|---|---|
| Profil-URL teilen | Öffnet das Android-Teilen mit einem Link zu deinem Profil. |
| Profilbild teilen | Teilt eine Bildkarte mit dem Text: Auf White Noise? Schreib mir hier. |
| In Galerie speichern | Speichert das Bild der Profilkarte. Bei einem Fehler zeigt die App: Bild konnte nicht gespeichert werden. |
| Öffentlichen Schlüssel kopieren | Kopiert deinen öffentlichen Schlüssel. |
| Profil-QR-Code | Jemand kann diesen Code scannen, um sich mit dir zu verbinden. |
| QR-Code scannen | Scannt den Code einer anderen Person. Es werden nur Codes akzeptiert, die ein White-Noise-Profil enthalten. |

### Profilschlüssel

**Profilschlüssel** zeigt deinen öffentlichen und deinen privaten Schlüssel zusammen mit dem Status der Kontositzung. Die folgenden Zeilen zum privaten Schlüssel erscheinen nur bei einem Profil, das mit einem eigenen Schlüssel signiert. Ein Profil, das mit Amber angemeldet ist, behält seinen Schlüssel in Amber.

- **Privaten Schlüssel kopieren** legt den Schlüssel in die Zwischenablage. Jede App, die die Zwischenablage liest, kann ihn sehen, und die App leert die Zwischenablage nach etwa 60 Sekunden, auch wenn Android das Leeren verspätet ausführen kann.
- **Verschlüsselten privaten Schlüssel exportieren** und **nsec exportieren** speichern ein Backup. Beim Export im Klartext erscheint zuerst eine Warnung, denn wer den Schlüssel hat, kontrolliert dein Konto.
- **Abmelden** und **Abmelden & löschen**, beschrieben unter [Abmelden](#sign-out).

Manche dieser Aktionen sind dauerhaft, also lies [Identität und Schlüssel](/docs/settings/identity), bevor du sie nutzt.

### Relays

Dieser Bildschirm steuert, wo dein Profil Informationen veröffentlicht und Einladungen empfängt. Siehe [Relays](/docs/settings/relays).

## Unterhaltungen

**Unterhaltungen** enthält **Ordner**, **Wischaktionen**, **Nachrichtenfeld**, **Schnellzugriffe in der Chat-Kopfzeile**, **Verhalten der Eingabetaste**, **Eigene Emoji** und **Schneller Kontowechsel**.

| Bedienelement | Wirkung |
|---|---|
| Verhalten der Eingabetaste | **Nachricht senden** oder **Neue Zeile**. Auf einer externen Tastatur fügt Umschalt+Eingabe immer eine neue Zeile ein. |
| Schneller Kontowechsel | Zeigt deine anderen Profile neben deinem Avatar, sodass du mit einem Tippen wechseln kannst. |

### Nachrichtenfeld

**Nachrichtenfeld** trägt die Beschreibung „Schnellaktionen, Reihenfolge und Layout“. Es legt fest, was die Schaltflächen neben dem Nachrichtenfeld tun.

- **Anordnung** ist **Automatisch** oder **Immer erweitert**.
- Jede Seite hat eigene Schnellaktionen. Mit **Nach vorn verschieben**, **Nach hinten verschieben**, **Schnellaktion hinzufügen** und **Schnellaktion entfernen** ordnest du sie an.
- Verfügbare Schnellaktionen sind Emoji, Einfügen, Diktat, Übersetzen, Sprachnachricht, Kamera, Galerie, Dateien, Standort, Person, Kontakt, Umfrage und Sticker. Standort sendet deine Position einmalig als Kartenlink.
- **Sprachnachricht** legt fest, wo die Sprachsteuerung sitzt.
- **Auf Standard zurücksetzen** stellt die Anordnung wieder her.

### Schnellzugriffe in der Chat-Kopfzeile

**Schnellzugriffe in der Chat-Kopfzeile** fügt oben in jedem Chat Schaltflächen neben dem Chat-Namen hinzu. Zu Beginn ist keine aktiv. Hake beliebige davon an: **Im Chat suchen**, **Stumm / Ton an**, **Nachrichten vorlesen**, **Verschwindende Nachrichten**, **Mitglieder** und **Mitglieder hinzufügen**. Die Kopfzeile zeigt so viele, wie neben den Chat-Namen passen, in der Reihenfolge, in der du sie angehakt hast.

Eine Schaltfläche erscheint nur in Chats, in denen sie zutrifft. **Mitglieder** erscheint in Gruppen, **Verschwindende Nachrichten** und **Mitglieder hinzufügen** erscheinen dort, wo du sie ändern darfst, und **Nachrichten vorlesen** braucht eine Sprachausgabe auf dem Gerät. Beim Stummschalten wirst du gefragt, für wie lange, während das Aufheben sofort wirkt. Die Auswahl gilt nur für dieses Gerät.

### Eigene Emoji

Bilder, die du hier hinzufügst, werden zu :Kurzcode:-Emoji, die du in Nachrichten und Reaktionen verwenden kannst, und sie werden auf diesem Gerät gespeichert.

1. Öffne **Einstellungen > Unterhaltungen > Eigene Emoji** und tippe dann auf **Aus Fotos wählen** oder **Aus Dateien wählen**, um das Bild auszuwählen, das du hinzufügen möchtest.
2. Gib einen Kurzcode aus Buchstaben, Zahlen und dem Zeichen _ ein und tippe dann auf **Speichern**. Wenn der Kurzcode schon vergeben ist, warnt die App, dass das neue Bild dein aktuelles ersetzt. Eingebaute Emoji haben für ihre eigenen Kurzcodes Vorrang.

Das Bild muss PNG, GIF, WebP oder JPEG sein und höchstens 1 MB groß. Wenn eine Nachricht, Antwort oder Reaktion ein eigenes Emoji verwendet, wird das Bild verschlüsselt und in diesen Chat hochgeladen, damit dessen Mitglieder es sehen können. Eine Bearbeitung sendet nur den Kurzcode. Wenn du ein Emoji entfernst, wird es von diesem Gerät gelöscht, während bereits gesendete Nachrichten das Bild behalten, das mit ihnen hochgeladen wurde. Ein Emoji, das mit **Nur Anzeige, kann nicht gesendet werden** markiert ist, kannst du antippen, um es zu entfernen.

Emoji-Sets können viele Emoji auf einmal hinzufügen. Beim Laden einer Set-Vorschau oder beim Installieren eines Sets wird deine IP-Adresse an die Server weitergegeben, die die Bilder hosten. Mit **Set installieren**, **Set aktualisieren** und **Nach Update suchen** verwaltest du sie.

### Wischaktionen

Die Bereiche **Nachrichten** und **Unterhaltungen** haben jeweils eine Zeile **Nach links wischen** und **Nach rechts wischen**. Links und rechts beschreiben die Richtung, in die sich dein Finger bewegt, sodass eine ausdrückliche Auswahl gleich bleibt, wenn du die App-Sprache änderst. **Standard** folgt der Antwortrichtung für deine Sprache, und die Zeile zeigt, welche Aktion damit gerade gilt, etwa Standard: Antworten. Wischaktionen für Chats sind standardmäßig aus.

Zur Auswahl stehen Standard, Aus, Antworten, Reagieren, Weiterleiten, Stumm / Ton an, Anheften / lösen und Gelesen / ungelesen. Jede Nachricht und jede Chat-Zeile entscheidet weiterhin selbst, ob die gewählte Aktion für sie gilt. **Nach unten ziehen, um ungelesene Unterhaltungen anzuzeigen** ist standardmäßig an. Wenn es an ist, zeigt das Herunterziehen der Chatliste nur ungelesene Chats, und **Alle anzeigen** kehrt zur vollständigen Liste zurück. **Auf Standard zurücksetzen** stellt die Standardwerte wieder her.

### Ordner

<figure><a href="/docs/android/chat-folders.svg"><img src="/docs/android/chat-folders.svg" alt="Bildschirm Ordner mit den Ordnern Ungelesen, Archiviert, Gruppen und Arbeit, Griffen zum Umsortieren, Zeilenmenüs und Standardordner wiederherstellen." loading="lazy" width="360" height="505" /></a><figcaption class="type-small">Sortiere Ordner um, bearbeite sie oder füge neue hinzu. Standardordner wiederherstellen bringt fehlende eingebaute Ordner zurück. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

Ordner sortieren deine Chatliste in Gruppen von Chats, und wenn du einen Ordner löschst, bleiben deine Chats, wo sie sind.

- **Neuer Ordner** erstellt einen Ordner.
- **Nach oben** und **Nach unten** ändern die Reihenfolge der Ordner.
- **Standardordner wiederherstellen** fügt fehlende Standardordner wieder hinzu (Unterhaltungen, Ungelesen, Archiviert und Gruppen) und behält deine Änderungen an Ordnern, die du schon hast.

### Einen Ordner bearbeiten

| Feld | Wirkung |
|---|---|
| Ordnername, Beschreibung | Beschriftungen für den Ordner. |
| Alle aktiven Chats einschließen | Schließt jeden aktiven Chat ein. |
| Chats immer einschließen / Enthaltene Chats | Chats, die du hier hinzufügst, bleiben im Ordner, auch wenn sie nicht zu den Regeln passen. |
| Automatische Regeln oder Filter | Chats werden automatisch zugeordnet. Siehe unten. |
| Auch leer anzeigen | Hält den Ordner sichtbar, wenn keine Chats passen. |
| Chats sortieren nach | Neueste Aktivität, Nach Name A–Z oder Ungelesene zuerst. Einladungen und angeheftete Chats erscheinen immer zuerst, und angeheftete Chats behalten die Reihenfolge, die du festgelegt hast. |
| Vorschau | Zeigt vor dem Speichern, welche Chats passen. |
| Ordner löschen | Entfernt den Ordner und behält deine Chats. |

Wenn du mit ungespeicherten Änderungen gehst, fragt die App, ob du **Änderungen verwerfen** oder **Weiter bearbeiten** möchtest. Wenn das Speichern fehlschlägt, bleiben deine Änderungen auf dem Bildschirm, sodass du es erneut versuchen kannst.

**Filter** können Lesestatus, ungelesene Erwähnungen, Personen (beliebige, alle oder ausgeschlossene), Entwurf, ausstehende ausgehende Nachrichten, stummgeschaltet, archiviert, angenommene Chats, Unterhaltungstyp, Titel enthält und angeheftet verwenden. Du kannst auch öffentliche Schlüssel als npub oder hex hinzufügen. Bedingungen lassen sich mit **Alle erfüllen** oder **Eine erfüllen** gruppieren, und **NICHT** schließt Chats aus, die zu einer Gruppe passen. Ein Regelsatz kann bis zu 4 Ebenen und 64 Bedingungen oder Gruppen haben. Zu den Voreinstellungen gehören **Alles gelesen** und **Ungelesene Erwähnungen**. Alles gelesen bedeutet, dass jede Nachricht gelesen wurde, und sagt nichts darüber aus, ob ein Agent seine Arbeit beendet hat.

Manche Ordner verwenden ältere gespeicherte Regeln. Bei ihnen müssen Chats, die zu einer beliebigen Person oder einem beliebigen Stichwort passen, auch jede ausgewählte Kategorie erfüllen, und ein entfernter Chat, der weiterhin passt, kommt zurück. Wenn sich ein Regelsatz nicht lesen lässt, wird die automatische Zuordnung ausgeschaltet, bis du die Regeln ersetzt. **Regeln ersetzen** behält den Ordnernamen und die enthaltenen Chats.

## Darstellung

**Darstellung** hat die Bereiche **Design & Farben** und **Text & Sprache**, mit **Datum und Uhrzeit** unter Text & Sprache, und eine Lesbarkeitsvorschau.

| Bedienelement | Optionen | Geltungsbereich und Wirkung |
|---|---|---|
| Design | Systemstandard, Hell, Dunkel, AMOLED | Systemstandard folgt deinem Gerät. AMOLED verwendet rein schwarze Hintergründe mit anpassbaren Umrissen der Blasen. |
| Aktionsfarbe | Ein Akzent pro Design | Gilt für das aktive Profil und lässt Hintergründe und neutrale Flächen unverändert. Sie ist in AMOLED ausgeblendet, wo Aktionsschaltflächen immer weiß sind. **Auf Standard zurücksetzen** macht deine Änderung rückgängig. |
| Farben der Chatblasen | Deine Nachrichten, Andere Nachrichten | Gilt für das aktive Profil und legt Standardfarben der Blasen für das aktuelle Design fest. In AMOLED gelten diese Farben für die Umrisse, und das Innere der Blasen bleibt rein schwarz. Ein einzelner Chat kann diese Farben in jedem Design überschreiben, und **Auf globale Farben zurücksetzen** entfernt diese Überschreibung. |
| App-Schriftart | Systemschrift und weitere Schriften | Legt die Schriftart der App fest. |
| Schriftgröße | Klein, Standard, Groß, Sehr groß | Wird zusätzlich zur Schriftgrößeneinstellung deines Geräts angewendet. |
| Datum und Uhrzeit | Automatisch, Datum, Uhrzeit; 12-Stunden- oder 24-Stunden-Format | **Automatisch folgt der App-Sprache und deiner Region.** |

Die Farbauswahl hat Regler für Farbton, Sättigung und Helligkeit und ein Hex-Farbfeld, das sechs Hexadezimalziffern nach dem #-Zeichen annimmt, zum Beispiel 1D4ED8.

Die Lesbarkeitsvorschau zeigt Beispieltext. Ihre Schalter für Rechts-nach-links-Layout und größeren Text ändern nur die Vorschau, und **Vorschau zurücksetzen** setzt sie zurück.

<figure><a href="/docs/android/appearance.svg"><img src="/docs/android/appearance.svg" alt="Darstellungseinstellungen mit hervorgehobenem Design, darunter Aktionsfarbe, Farben der Chatblasen, App-Schriftart, Schriftgröße, Datum und Uhrzeit und Lesbarkeitsvorschau." loading="lazy" width="1080" height="1740" /></a><figcaption class="type-small">Design öffnet die Auswahl zwischen Systemstandard, Hell, Dunkel oder AMOLED. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

## Sprache & Stimme

**Sprache & Stimme** enthält **Sprache**, **Vorlesen**, **Diktat** und **Übersetzen**.

### Sprache

**Sprache** stellt White Noise auf diesem Gerät um, und die Änderung gilt sofort. **System** folgt der Sprache, die in deinen Android-Einstellungen festgelegt ist.

### Vorlesen

> **Datenschutz:** Eine separate Sprachausgabe kann entschlüsselten Nachrichtentext an ihren Anbieter senden. Für Sprachausgabe auf dem Gerät empfiehlt die App [RHVoice](https://f-droid.org/en/packages/com.github.olga_yakovleva.rhvoice.android/) oder [eSpeak NG](https://f-droid.org/packages/com.reecedunn.espeak/).

1. Öffne **Einstellungen > Sprache & Stimme > Vorlesen** und wähle eine **Sprachausgabe**.
2. Wähle eine installierte Offline-**Stimme** oder nutze **Automatische Offline-Stimme**. **Android-Einstellungen öffnen** führt dich zu den System-Spracheinstellungen, wenn du die Sprachausgabe konfigurieren musst.
3. Kehre zu einer Unterhaltung zurück, halte eine Nachricht gedrückt und wähle **Vorlesen**. Siehe [Wiedergabesteuerung](/docs/using/messages/android#read-a-message-aloud).

<figure><a href="/docs/android/read-aloud-settings.svg"><img src="/docs/android/read-aloud-settings.svg" alt="Standardwerte für das Vorlesen, Über wiedergegebenen Medien sprechen und Lautstärke über Medien." loading="lazy" width="360" height="308" /></a><figcaption class="type-small">Automatisches Vorlesen und das Mischen von Audio sind getrennte Einstellungen. Prüfe sie, bevor du das Vorlesen standardmäßig einschaltest. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

**Vorlesen** hat diese Bedienelemente.

| Bedienelement | Wirkung |
|---|---|
| Sprachausgabe | Die installierte Sprachausgabe, beschriftet mit **Sprachausgabe auf dem Gerät** oder **Kann Netzwerk-Sprache nutzen**. |
| Stimme | **Automatische Offline-Stimme** verwendet die beste installierte Offline-Stimme für die Sprache der Nachricht. Du kannst eine Stimme auswählen, wenn sie installiert ist und offline funktioniert. Wenn deine gespeicherte Stimme nicht verfügbar ist, sagt dir die App, welche Stimme sie stattdessen verwendet. |
| Sprechgeschwindigkeit | **System** folgt der Einstellung deines Geräts. Du kannst auch eine Voreinstellung wählen oder **Benutzerdefiniert** wählen und eine Geschwindigkeit von 0,1× bis 10,0× eingeben. |
| Nachrichten standardmäßig vorlesen | Wenn ein Chat geöffnet wird, werden ungelesene Nachrichten vorgelesen, sofern dieser Chat keine eigene Einstellung hat. |
| Über wiedergegebenen Medien sprechen | Die Sprache wird über anderem Audio abgespielt, das gerade läuft. |
| Lautstärke über Medien | Nur verfügbar, solange **Über wiedergegebenen Medien sprechen** an ist. Leise, Mittel oder Laut: 35, 60 oder 85 Prozent der Lautstärke der Sprachausgabe. |
| Aktualisieren | Sucht erneut nach Sprachausgaben und Stimmen. |

### Übersetzen

Nutze [Nachrichten übersetzen](/docs/settings/android/translation), um Offline Translator zu installieren, Sprachen auszuwählen und die automatische Übersetzung zu verwalten.

### Diktat

Nutze [Text diktieren](/docs/settings/android/dictation), um einen Spracherkennungsanbieter einzurichten und festzulegen, wie erkannter Text in deinen Entwurf gelangt.

## Benachrichtigungen

Wenn die Benachrichtigungsberechtigung aus ist, tippe auf **Benachrichtigungen erlauben**. Du kannst Benachrichtigungen auch in den Android-Einstellungen einschalten.

- **Zustellung & Akku** wählt zwischen **Push-Benachrichtigungen** und lokalen Benachrichtigungen, in der App **Benachrichtigungen**. Push nutzt Google-Server (Firebase Cloud Messaging), um White Noise kurz zu wecken, und White Noise prüft dann sicher auf Nachrichten. Lokale Benachrichtigungen halten eine dauerhafte Verbindung offen, solange Benachrichtigungen an sind. Die Akkuoptimierung (Optimiert, Uneingeschränkt, Eingeschränkt oder Nicht verfügbar) kann die Zustellung bei beiden Optionen verzögern. Push ist nicht verfügbar, wenn der Build keinen Push-Server hat, wenn Firebase nicht konfiguriert ist oder nicht starten kann, sowie auf Geräten ohne kompatible Google-Play-Dienste.
- **Töne & Vibration** spielt die Töne **White Noise Ding** und **White Noise Pulse** zur Probe ab und bietet **Zu Android-Klängen hinzufügen**. Den Ton für jede Kategorie wählst du in Android. **Leise bei Podcasts** ist bei neuen Installationen zunächst aus, und deine gespeicherte Wahl bleibt erhalten. Wenn es an ist, kommen Nachrichten lautlos an, während ein Podcast oder Hörbuch läuft. Erwähnungen benachrichtigen dich weiterhin.
- **Benachrichtigungskategorien** sind Direktnachrichten, Gruppennachrichten, Erwähnungen, Reaktionen, Einladungen, Änderungen der Gruppenmitgliedschaft, Agentenaktivität, App-Updates und Benachrichtigungsübersicht. Android steuert Ton, Vibration und Wichtigkeit jeder einzelnen. **Android-Benachrichtigungseinstellungen** öffnet sie.

Nachrichtenvorschauen und die übrigen Benachrichtigungsoptionen werden unter [Benachrichtigungen](/docs/using/notifications/android) behandelt.

## Datenschutz & Sicherheit

**Datenschutz & Sicherheit** hat diese Bedienelemente.

| Bedienelement | Wirkung |
|---|---|
| Bildschirmsicherheit | Blockiert Screenshots und Vorschauen in der App-Übersicht. Schalte sie aus, um Screenshots zu erlauben. |
| Inkognito-Tastatur | Bittet deine Tastatur, nicht aus dem zu lernen, was du tippst. Manche Tastaturen ignorieren das, daher kann es nicht garantiert werden. |
| Geräteauthentifizierung verlangen | Fragt nach der Bildschirmsperre deines Geräts, wenn du zu White Noise zurückkehrst. Richte zuerst eine Bildschirmsperre ein, über **Android-Sicherheitseinstellungen öffnen**. |
| Automatisch sperren | Legt fest, wie lange White Noise im Hintergrund bleiben darf, bevor es erneut nach deiner Bildschirmsperre fragt, von sofort bis 15 Minuten. |
| Blockierte Personen | Listet Personen auf, die du blockiert hast. Dort kannst du die Blockierung aufheben. |
| Standard für verschwindende Nachrichten | Gilt für neue Chats und Gruppen, die dieses Profil beginnt. Bestehende Unterhaltungen behalten ihre Einstellung, und du kannst jede später einzeln ändern. |
| Diagnose & Verbesserungen | Optionales Teilen von Nutzungsdaten und technische Protokolle. Siehe [Android-Diagnose](/docs/settings/android/diagnostics). |

Bildschirmsicherheit, Inkognito-Tastatur und Geräteauthentifizierung sind Geräteeinstellungen. Siehe [Datenschutz](/docs/using/privacy/android).

## Daten & Speicher

**Daten & Speicher** steuert Downloads, die Qualität gesendeter Medien und den Platz, den Anhänge auf diesem Gerät belegen.

### Speicher verwalten

**Speicher verwalten** zeigt, wie viel Platz jede Art von Daten belegt, und hat einen Abschnitt **Speicherplatz freigeben**.

- **Größte Anhänge** listet die größten Dateien auf, damit du sie entfernen kannst.
- **Ältere Anhänge entfernen** entfernt Anhänge, die älter sind als 1 Woche, 1 Monat, 3 Monate, 6 Monate oder 1 Jahr.
- **Bilder und temporäre Dateien löschen** entfernt zwischengespeicherte Kopien.
- **Medien behalten** ist **Für immer**, **1 Jahr**, **6 Monate** oder **30 Tage**. Bei der Wahl eines kürzeren Zeitraums wirst du zuerst um Bestätigung gebeten.
- Jeder Chat hat **Alle Anhänge entfernen**. Ein Anhang, der in mehreren Chats geteilt wurde, zählt in jedem.

Entfernte Anhänge bleiben in ihren Nachrichten, und du kannst sie erneut herunterladen, solange die Kopie des Absenders noch verfügbar ist.

### Downloads und Medien

Mit **Automatische Downloads** legst du für jede Medienart eine eigene Regel fest: Fotos, Audio, Videos und Dateien. Jede Regel deckt WLAN, Mobile Daten, Roaming und Getaktetes Netzwerk ab, oder du wählst Nie. Ein Download startet nur, wenn jede Netzwerkregel, die zutrifft, ihn erlaubt, und du kannst Medien immer selbst herunterladen.

- **Download-Warteschlange**: **Automatische Downloads stoppen** leert wartende automatische Downloads für dieses Profil, während aktive Downloads und von dir selbst gestartete Downloads weiterlaufen. **Automatische Downloads fortsetzen** schaltet sie wieder ein.
- **Download-Einstellungen zurücksetzen** stellt die Standardregel für jede Medienart wieder her.
- **Bildvorschauen im Chat** ist standardmäßig aus. Wenn es an ist, zeigen direkte Blossom-JPEG-Links in einem Chat eine Bildvorschau. Das Laden einer Vorschau kann deine IP-Adresse gegenüber dem Bild-Host preisgeben. Wenn es aus ist, bleibt der Link ein gewöhnlicher Link.
- **Medienqualität** für gesendete Medien: Niedrig (etwa 150 KB pro Foto), Normal (etwa 500 KB), Hoch (etwa 1,5 MB) oder Original. Die Qualität gilt für neue Fotos und Sprachnachrichten.

Bei Fotos werden Standort- und Geräteangaben immer entfernt, auch bei Original. Videos verlieren ihre Datei-Tags, und importiertes Audio wird unverändert gesendet. Siehe [Medien](/docs/using/media/android).

## KI-Agenten

Mit **KI-Agenten** verbindest du einen Assistenten, der auf einem Computer oder Server läuft, den du kontrollierst. Jeder Agent hat ein eigenes Konto, und du chattest mit ihm wie in jedem anderen Ende-zu-Ende-verschlüsselten Chat. **Konnektoren** listet die Optionen auf.

1. Wähle einen Konnektor und tippe dann auf **Eingabeaufforderung kopieren**. Es wird nichts kopiert, bevor du tippst.
2. Füge die Eingabeaufforderung in diesen Agenten ein. Sie teilt nur deinen öffentlichen Schlüssel und bittet den Agenten, vor der Installation deine Zustimmung einzuholen. Nutze sie nur mit einem Agenten, dem du vertraust.
3. Wenn der Agent dir seinen npub gibt, füge ihn als Kontakt hinzu und starte einen Chat. **Öffentlichen Schlüssel kopieren** kopiert deinen.

**Dokumentation der Agent-Konnektoren** öffnet Installationsskripte, Zustandsprüfungen und Fehlerbehebung in deinem Browser. Nutze für jedes Projekt eine eigene Gruppe.

## Hilfe & Support

| Zeile | Wirkung |
|---|---|
| Hilfe > Fehler melden | Öffnet einen Prüfbildschirm. Es wird nichts angehängt, und GitHub-Issues sind öffentlich, also prüfe, was du hinzufügst. Tippe auf **GitHub öffnen**, um das Issue-Formular in deinem Browser zu öffnen. Siehe [Ein Problem melden](/docs/troubleshooting/report-problem#android-bug-report-screen). |
| Hilfe > Über und Lizenzen | Zeigt die Version, den Build und die MarmotKit-Version, Open-Source-Lizenzen und die Datenschutzerklärung. |
| Mit dem Support chatten | Startet einen Chat mit dem White-Noise-Support. Die Zeile erscheint nur, solange ein Profil aktiv ist, und dieses Profil braucht zuerst ein veröffentlichtes Empfangs-Relay. Wenn es keines hat, tippe auf **Relays öffnen**. |
| Spenden | Öffnet die Spendenseite in deinem Browser. Spenden ist freiwillig, und die App sendet keine Daten an diese Seite. |
| Entwicklertools | Siehe unten. |

## Entwicklerwerkzeuge

Die **Entwicklerwerkzeuge** sind nur für Entwicklung und Tests gedacht, denn sie können technische Informationen offenlegen und das Verhalten der App ändern. Öffne **Einstellungen > Hilfe & Support > Entwicklertools**. Um die Zeile **Entwickler** in **Über und Lizenzen** anzuzeigen, tippe siebenmal auf **Version**. Die App bestätigt, dass die Werkzeuge freigeschaltet sind.

- **Entwicklermodus** ist ein Schalter. Wenn du ihn einschaltest, kommen **Quarantänegruppen**, **Streaming debug** und **Diagnose** hinzu.
- **Schlüsselpaket-Verwaltung** wird immer angezeigt. Sie listet deine veröffentlichten Einladungsschlüssel auf. Siehe [Identität und Schlüssel](/docs/settings/identity).
- **Quarantänegruppen** listet Gruppen auf, die nicht sicher geladen werden konnten. **Wiederherstellung erneut versuchen** behält deinen Verlauf und lässt deine Gruppenmitgliedschaft unverändert.
- **Streaming debug** zeigt Agent-Stream- und MLS-Signalisierungsereignisse in Unterhaltungen.
- **Diagnose** zeigt Relay-Zustand und Leistungsprotokolle. Siehe [Android-Diagnose](/docs/settings/android/diagnostics).
