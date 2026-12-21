# Android-Einstellungen

Öffne **Einstellungen** auf dem Hauptbildschirm. Die Einträge stehen in drei Gruppen ohne Überschrift. Die erste enthält **Profil**, die zweite **Benachrichtigungen**, **Unterhaltungen**, **Darstellung**, **Sprache & Stimme**, **Datenschutz & Sicherheit** und **Daten & Speicher** und die dritte **KI-Agenten** und **Hilfe & Support**. Bei jeder Einstellung steht, ob sie für das aktive Profil oder für alle Profile auf dem Gerät gilt. Manche Chat-Einstellungen kannst du pro Profil unter **Chat-Standards** und pro Chat unter **Chat-Einstellungen** ändern.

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

Beim Abmelden bleiben deine Gruppen, dein Nachrichtenverlauf und deine Textentwürfe auf diesem Gerät erhalten. Ungesendete Sprachnachrichten werden gelöscht. **Abmelden & löschen** ist anders. Es löscht die Nachrichten und die Gruppenverschlüsselungsdaten dieses Profils dauerhaft und entfernt seinen Schlüssel von diesem Gerät. Es entfernt auch seine Einladungsschlüssel von Relays. Sichere zuerst deinen privaten Schlüssel. Siehe [Identität und Schlüssel](/docs/settings/identity).

## Profil

<figure><a href="/docs/android/settings-account.svg"><img src="/docs/android/settings-account.svg" alt="Profileinstellungen mit Profil, Profilschlüsseln und Netzwerk-Relays." loading="lazy" width="1080" height="700" /></a><figcaption class="type-small">Gezeigt aus Version 2026.11.17: Profil zeigt Profil, Profilschlüssel und Netzwerk-Relays; Version 2026.12.18 ergänzt Geräte und Chat-Standards. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

**Profil** enthält **Profil**, **Profilschlüssel**, **Netzwerk-Relays**, **Geräte** und **Chat-Standards**.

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

**Profilschlüssel** zeigt deinen öffentlichen und deinen privaten Schlüssel zusammen mit dem Status der Kontositzung. Die folgenden Zeilen zum privaten Schlüssel erscheinen nur bei einem Profil, das mit einem eigenen Schlüssel signiert; beim Anzeigen, Kopieren oder Exportieren des Schlüssels fragt die App nach deiner Geräte-Bildschirmsperre oder biometrischen Bestätigung, sofern eine eingerichtet ist. Ein Profil, das mit Amber oder einer externen Signier-App angemeldet ist, behält seinen Schlüssel in dieser Signier-App.

- **Privaten Schlüssel kopieren** legt den Schlüssel in die Zwischenablage. Jede App, die die Zwischenablage liest, kann ihn sehen, und die App leert die Zwischenablage nach etwa 60 Sekunden, auch wenn Android das Leeren verspätet ausführen kann.
- **Verschlüsselten privaten Schlüssel exportieren** und **nsec exportieren** speichern ein Backup. Beim Export im Klartext erscheint zuerst eine Warnung, denn wer den Schlüssel hat, kontrolliert dein Konto.
- **Abmelden** und **Abmelden & löschen**, beschrieben unter [Abmelden](#sign-out).

Manche dieser Aktionen sind dauerhaft, also lies [Identität und Schlüssel](/docs/settings/identity), bevor du sie nutzt.

### Relays

Dieser Bildschirm steuert, wo dein Profil Informationen veröffentlicht und Einladungen empfängt. Siehe [Relays](/docs/settings/relays).

### Geräte

Unter **Geräte** stehen die mit diesem Profil verknüpften Geräte, Anmeldungen, die auf deine Prüfung warten, und der Synchronisierungsstatus für jeden Chat. Eine Markierung am Eintrag bedeutet, dass eine Anmeldung auf deine Prüfung wartet oder eine Sicherheitswarnung offen ist. Siehe [Verknüpfte Geräte](/docs/using/devices/android).

### Chat-Standards

Unter **Chat-Standards** legst du die Ausgangswerte für **Breite Gruppennachrichten**, **Lange Nachrichten einklappen**, **Schnellzugriffe in der Chat-Kopfzeile**, **Nachrichten automatisch übersetzen**, **Zielsprache**, **Nachrichtenfeld**, **Nachrichten vorlesen** und **Farben der Chatblasen** fest. Ein Telefonsymbol neben dem Wert zeigt an, dass die Geräteeinstellung gilt. Ein Personensymbol steht für eine eigene Einstellung dieses Profils. Tippe auf einen Eintrag und wähle **Standard**, um wieder der Geräteeinstellung zu folgen, oder wähle einen Wert für das Profil. Eine Angabe wie **In 2 Chats angepasst** zeigt, wie viele Chats einen eigenen Wert in ihren **Chat-Einstellungen** haben.

## Unterhaltungen

**Unterhaltungen** enthält **Ordner**, **Wischaktionen**, **Nachrichtenfeld**, **Schnellzugriffe in der Chat-Kopfzeile**, **Verhalten der Eingabetaste**, **Eigene Emoji**, **Breite Gruppennachrichten**, **Lange Nachrichten einklappen** und **Schneller Kontowechsel**.

| Bedienelement | Wirkung |
|---|---|
| Verhalten der Eingabetaste | **Nachricht senden** oder **Neue Zeile**. Auf einer externen Tastatur fügt Umschalt+Eingabe immer eine neue Zeile ein. |
| Breite Gruppennachrichten | Blendet Profilbilder neben eingehenden Gruppennachrichten aus, damit die Sprechblasen breiter werden. Die Namen bleiben in den Nachrichten sichtbar. |
| Lange Nachrichten einklappen | Zeigt eine Vorschau langer Nachrichten. |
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

Eine Schaltfläche erscheint nur in Chats, in denen sie zutrifft. **Mitglieder** erscheint in Gruppen, **Verschwindende Nachrichten** und **Mitglieder hinzufügen** erscheinen dort, wo du sie ändern darfst, und **Nachrichten vorlesen** braucht eine Sprachausgabe auf dem Gerät. Beim Stummschalten wirst du gefragt, für wie lange, während das Aufheben sofort wirkt. Lege hier den Gerätestandard fest oder passe ihn pro Profil unter **Chat-Standards** und pro Chat in den **Chat-Einstellungen** an.

### Eigene Emoji

Bilder, die du hier hinzufügst, werden zu :Kurzcode:-Emoji, die du in Nachrichten und Reaktionen verwenden kannst, und sie werden auf diesem Gerät gespeichert.

1. Öffne **Einstellungen > Unterhaltungen > Eigene Emoji** und tippe dann auf **Aus Fotos wählen** oder **Aus Dateien wählen**, um das Bild auszuwählen, das du hinzufügen möchtest.
2. Gib einen Kurzcode aus Buchstaben, Zahlen und dem Zeichen _ ein und tippe dann auf **Speichern**. Wenn der Kurzcode schon vergeben ist, warnt die App, dass das neue Bild dein aktuelles ersetzt. Eingebaute Emoji haben für ihre eigenen Kurzcodes Vorrang.

Das Bild muss PNG, GIF, WebP oder JPEG sein und höchstens 1 MB groß. Wenn eine Nachricht, Antwort oder Reaktion ein eigenes Emoji verwendet, wird das Bild verschlüsselt und in diesen Chat hochgeladen, damit dessen Mitglieder es sehen können. Eine Bearbeitung sendet nur den Kurzcode. Wenn du ein Emoji entfernst, wird es von diesem Gerät gelöscht, während bereits gesendete Nachrichten das Bild behalten, das mit ihnen hochgeladen wurde. Ein Emoji, das mit **Nur Anzeige, kann nicht gesendet werden** markiert ist, kannst du antippen, um es zu entfernen.

Emoji-Sets können viele Emoji auf einmal hinzufügen. Beim Laden einer Set-Vorschau oder beim Installieren eines Sets wird deine IP-Adresse an die Server weitergegeben, die die Bilder hosten. Mit **Set installieren**, **Set aktualisieren** und **Nach Update suchen** verwaltest du sie.

### Wischaktionen

Die Bereiche **Nachrichten** und **Unterhaltungen** haben jeweils eine Zeile **Nach links wischen** und **Nach rechts wischen**. Links und rechts beschreiben die Richtung, in die sich dein Finger bewegt, sodass eine ausdrückliche Auswahl gleich bleibt, wenn du die App-Sprache änderst. **Standard** folgt der Antwortrichtung für deine Sprache, und die Zeile zeigt, welche Aktion damit gerade gilt, etwa Standard: Antworten. Wischaktionen für Chats sind standardmäßig aus.

Zur Auswahl stehen Standard, Aus, Antworten, Reagieren, Weiterleiten, Stumm / Ton an, Anheften / lösen und Gelesen / ungelesen. Jede Nachricht und jede Chat-Zeile entscheidet weiterhin selbst, ob die gewählte Aktion für sie gilt. **Nach unten ziehen, um ungelesene Unterhaltungen anzuzeigen** ist standardmäßig an. Wenn es an ist, zeigt das Herunterziehen der Chatliste nur ungelesene Chats, und **Alle anzeigen** kehrt zur vollständigen Liste zurück. Mit **Zum Anzeigen des QR-Codes kippen** kannst du die Oberkante deines Telefons von dir weg kippen, um deinen Profil-QR-Code anzuzeigen, ohne einen Chat zu verlassen. **Auf Standard zurücksetzen** stellt die Standardwerte wieder her.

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
| Ausgeschlossene Chats | Chats, die du aus diesem Ordner entfernt hast. Entferne das Häkchen, um einen Chat zurückzuholen. |
| Filter | Passende Chats werden automatisch aufgenommen. Siehe unten. |
| Auch leer anzeigen | Hält den Ordner sichtbar, wenn keine Chats passen. |
| Chats sortieren nach | Neueste Aktivität, Nach Name A–Z oder Ungelesene zuerst. Einladungen und angeheftete Chats erscheinen immer zuerst, und angeheftete Chats behalten die Reihenfolge, die du festgelegt hast. |
| Vorschau | Zeigt vor dem Speichern, welche Chats passen. |
| Ordner löschen | Entfernt den Ordner und behält deine Chats. |

Wenn du mit ungespeicherten Änderungen gehst, fragt die App, ob du **Änderungen verwerfen** oder **Weiter bearbeiten** möchtest. Wenn das Speichern fehlschlägt, bleiben deine Änderungen auf dem Bildschirm, sodass du es erneut versuchen kannst.

**Filter** können den Lesestatus, ungelesene Erwähnungen, Personen (beliebige, alle oder ausgeschlossene), Entwürfe, ausstehende Nachrichten, stummgeschaltete, archivierte oder angenommene Chats, den Chat-Typ, Titelbestandteile und angeheftete Chats berücksichtigen. Du kannst auch öffentliche Schlüssel als npub oder Hexwert hinzufügen. Gruppiere Bedingungen mit **Alle erfüllen** oder **Eine erfüllen**. **Treffer ausschließen (NICHT)** lässt Chats aus, die auf die Bedingung oder Gruppe passen. Ein Regelsatz darf bis zu vier Ebenen und 64 Bedingungen oder Gruppen enthalten. Zu den Vorlagen zählen **Alles gelesen** und **Ungelesene Erwähnungen**. „Alles gelesen“ bedeutet, dass alle Nachrichten gelesen wurden. Daraus geht nicht hervor, ob ein Agent seine Arbeit abgeschlossen hat.

Manche Ordner verwenden ältere gespeicherte Regeln. Bei ihnen müssen Chats, die zu einer beliebigen Person oder einem beliebigen Stichwort passen, auch jede ausgewählte Kategorie erfüllen, und ein entfernter Chat, der weiterhin passt, kommt zurück. Wenn sich ein Regelsatz nicht lesen lässt, wird die automatische Zuordnung ausgeschaltet, bis du die Regeln ersetzt. **Regeln ersetzen** behält den Ordnernamen und die enthaltenen Chats.

## Darstellung

**Darstellung** hat die Bereiche **Design & Farben** und **Text & Sprache**, mit **Datum und Uhrzeit** unter Text & Sprache, und eine Lesbarkeitsvorschau.

| Bedienelement | Optionen | Geltungsbereich und Wirkung |
|---|---|---|
| Design | Systemstandard, Hell, Dunkel, AMOLED | Systemstandard folgt deinem Gerät. AMOLED verwendet rein schwarze Hintergründe mit anpassbaren Umrissen der Blasen. |
| Aktionsfarbe | Ein Akzent pro Design | Gilt für das aktive Profil und lässt Hintergründe und neutrale Flächen unverändert. Sie ist in AMOLED ausgeblendet, wo Aktionsschaltflächen immer weiß sind. **Auf Standard zurücksetzen** macht deine Änderung rückgängig. |
| Farben der Chatblasen | Deine Nachrichten, Andere Nachrichten | Legt die Sprechblasenfarben für das aktuelle Design auf diesem Gerät fest. Bei AMOLED gelten die Farben für die Umrisse. Die Flächen bleiben tiefschwarz. Jedes Profil kann eigene Farben unter **Chat-Standards** wählen und jeder Chat unter **Chat-Einstellungen**. Wenn du **Standard** speicherst, werden die hier gewählten Farben aus allen Designs entfernt. |
| App-Schriftart | Systemschrift und weitere Schriften | Legt die Schriftart der App fest. |
| Schriftgröße | Klein, Standard, Groß, Sehr groß | Wird zusätzlich zur Schriftgrößeneinstellung deines Geräts angewendet. |
| Datum und Uhrzeit | Automatisch, Datum, Uhrzeit; 12-Stunden- oder 24-Stunden-Format | **Automatisch folgt der App-Sprache und deiner Region.** |

Die Farbauswahl hat Regler für Farbton, Sättigung und Helligkeit und ein Hex-Farbfeld, das sechs Hexadezimalziffern nach dem #-Zeichen annimmt, zum Beispiel 1D4ED8.

Die Lesbarkeitsvorschau zeigt Beispieltext. Ihre Schalter für Rechts-nach-links-Layout und größeren Text ändern nur die Vorschau, und **Vorschau zurücksetzen** setzt sie zurück.

<figure><a href="/docs/android/appearance.svg"><img src="/docs/android/appearance.svg" alt="Darstellungseinstellungen mit hervorgehobenem Design, darunter Aktionsfarbe, Farben der Chatblasen, App-Schriftart, Schriftgröße, Datum und Uhrzeit und Lesbarkeitsvorschau." loading="lazy" width="1080" height="1740" /></a><figcaption class="type-small">Design öffnet die Auswahl zwischen Systemstandard, Hell, Dunkel oder AMOLED. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

## Sprache & Stimme

**Sprache & Stimme** enthält **Sprache**, **Sprachnachrichten**, **Vorlesen**, **Diktat** und **Übersetzen**.

### Sprache

**Sprache** stellt White Noise auf diesem Gerät um, und die Änderung gilt sofort. **System** folgt der Sprache, die in deinen Android-Einstellungen festgelegt ist.

### Sprachnachrichten

- **Sprachnachrichten beim Loslassen senden** ist standardmäßig ausgeschaltet. Ist die Option an, sendet White Noise eine durch Gedrückthalten aufgenommene Sprachnachricht, sobald du loslässt.
- **Empfangene Sprachnachrichten automatisch transkribieren** zeigt beim Lesen eines Chats Transkripte für heruntergeladene Sprachnachrichten an. Dazu brauchst du Offline Speech to Text, das die Nachrichten auf diesem Gerät transkribiert.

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
| Nachrichten standardmäßig vorlesen | Wenn ein Chat geöffnet wird, werden ungelesene Nachrichten vorgelesen, sofern die **Chat-Standards** deines Profils oder die **Chat-Einstellungen** dieses Chats dies nicht überschreiben. |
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
- **Benachrichtigungsprofile** halten Benachrichtigungen nach einem Zeitplan oder für eine begrenzte Zeit zurück. Die ausgewählten Chats, Personen und Ausnahmen können dich weiterhin benachrichtigen. Siehe [Benachrichtigungen](/docs/using/notifications/android#notification-profiles).
- Zu **Benachrichtigungskategorien** gehören Direktnachrichten, Gruppennachrichten, Erwähnungen, Reaktionen, Agent-Antworten, Abgeschlossene Agentenaufträge, Einladungen, Änderungen der Gruppenmitgliedschaft, App-Updates, Anmeldung zu prüfen und Kontosicherheit. Android legt Ton, Vibration und Wichtigkeit für jede Kategorie fest. **Android-Benachrichtigungseinstellungen** öffnet die Einstellungen.

Nachrichtenvorschauen und die übrigen Benachrichtigungsoptionen werden unter [Benachrichtigungen](/docs/using/notifications/android) behandelt.

## Datenschutz & Sicherheit

**Datenschutz & Sicherheit** hat diese Bedienelemente.

| Bedienelement | Wirkung |
|---|---|
| Bildschirmsicherheit | Blockiert Screenshots und Vorschauen in der App-Übersicht. Schalte sie aus, um Screenshots zu erlauben. |
| Inkognito-Tastatur | Bittet deine Tastatur, nicht aus dem zu lernen, was du tippst. Manche Tastaturen ignorieren das, daher kann es nicht garantiert werden. |
| Bei Trennung löschen | Wenn eines deiner anderen Geräte dieses Gerät trennt, werden die Chats, Medien und Schlüssel des Profils auf diesem Gerät gelöscht, sobald es von der Trennung erfährt. Ist dieses Gerät ausgeschaltet oder offline, bleiben sie bis zur nächsten Verbindung erhalten. |
| Geräteauthentifizierung verlangen | Fragt nach der Bildschirmsperre deines Geräts, wenn du zu White Noise zurückkehrst. Richte zuerst eine Bildschirmsperre ein, über **Android-Sicherheitseinstellungen öffnen**. |
| Automatisch sperren | Legt fest, wie lange White Noise im Hintergrund bleiben darf, bevor es erneut nach deiner Bildschirmsperre fragt, von sofort bis 15 Minuten. |
| Blockierte Personen | Listet Personen auf, die du blockiert hast. Dort kannst du die Blockierung aufheben. |
| Standard für verschwindende Nachrichten | Gilt für neue Chats und Gruppen, die dieses Profil beginnt. Bestehende Unterhaltungen behalten ihre Einstellung, und du kannst jede später einzeln ändern. |
| Diagnose & Verbesserungen | Optionales Teilen von Nutzungsdaten und technische Protokolle. Siehe [Android-Diagnose](/docs/settings/android/diagnostics). |

Die Einstellungen zur Bildschirmsicherheit, Inkognito-Tastatur, Löschung bei Trennung und Geräteauthentifizierung gelten für das Gerät. Siehe [Datenschutz](/docs/using/privacy/android).

## Daten & Speicher

**Daten & Speicher** verwaltet Verlaufssicherungen, Downloads, die Qualität gesendeter Medien und den Speicherplatz von Anhängen auf diesem Gerät. Hier findest du auch **Datensparmodus** und **Alle App-Daten löschen**.

### Verlaufssicherungen

**Verlaufssicherungen** speichert den verschlüsselten Chatverlauf in einem Onlinespeicher auf Blossom-Servern. Auf deinen Relays liegt ein verschlüsselter Eintrag, über den die App die Sicherungen findet. Du kannst Nachrichten nur in Chats wiederherstellen, an denen dieses Gerät gerade teilnimmt.

1. Öffne **Einstellungen > Daten & Speicher > Verlaufssicherungen** und schalte **Sicherungen** ein.
2. Achte darauf, dass niemand deinen Bildschirm sieht, tippe auf **Anzeigen** und schreibe die Wiederherstellungswörter auf. Du brauchst sie für die Wiederherstellung. Bewahre sie sicher auf und tippe dann auf **Ich habe sie gespeichert**.
3. Gib zur Bestätigung die beiden Wörter ein, nach denen die App fragt.

Das Gerät, auf dem du die Sicherungen eingeschaltet hast, erstellt etwa einmal täglich eine Sicherung, wenn es lädt und mit WLAN verbunden ist. Tritt zur Wiederherstellung zuerst deinen Chats auf dem neuen Gerät bei. Gib dann alle Wiederherstellungswörter ein und tippe auf **Verlauf wiederherstellen**. Mit **Neue Wiederherstellungswörter erhalten** verwenden neue Sicherungen neue Wörter. Für ältere Sicherungen brauchst du weiterhin die alten Wörter. **Sicherungen deaktivieren** stoppt neue Sicherungen. Bereits gespeicherte Sicherungen bleiben online. Wenn **Diese Version von White Noise kann noch keine Verlaufssicherungen erstellen oder wiederherstellen.** angezeigt wird, sind Sicherungen für dein Profil noch nicht verfügbar.

### Speicher verwalten

**Speicher verwalten** zeigt, wie viel Platz jede Art von Daten belegt, und hat einen Abschnitt **Speicherplatz freigeben**.

- **Größte Anhänge** listet die größten Dateien auf, damit du sie entfernen kannst.
- **Ältere Anhänge entfernen** entfernt Anhänge, die älter sind als 1 Woche, 1 Monat, 3 Monate, 6 Monate oder 1 Jahr.
- **Bilder und temporäre Dateien löschen** entfernt zwischengespeicherte Kopien.
- **Medien behalten** (unter **Automatische Bereinigung**) ist **Für immer**, **1 Jahr**, **6 Monate** oder **30 Tage**. Bei der Wahl eines kürzeren Zeitraums wirst du zuerst um Bestätigung gebeten.
- **Dokumente speichern unter** legt fest, wo gespeicherte Dokumente landen: **Downloads**, **Ordner auswählen…** oder **Jedes Mal fragen**.
- Jeder Chat hat **Alle Anhänge entfernen**. Ein Anhang, der in mehreren Chats geteilt wurde, zählt in jedem.

Entfernte Anhänge bleiben in ihren Nachrichten, und du kannst sie erneut herunterladen, solange die Kopie des Absenders noch verfügbar ist.

### Downloads und Medien

Mit **Automatische Downloads** legst du für jede Medienart eine eigene Regel fest: Fotos, Audio, Videos und Dateien. Jede Regel deckt WLAN, Mobile Daten, Roaming und Getaktetes Netzwerk ab, oder du wählst Nie. Ein Download startet nur, wenn jede Netzwerkregel, die zutrifft, ihn erlaubt, und du kannst Medien immer selbst herunterladen.

- Unter **Automatische Downloads von** kannst du **Allen Absendern** oder **Nur vertrauenswürdige Personen** wählen. Mit **Nur vertrauenswürdige Personen** werden Anhänge automatisch nur von Personen unter **Vertrauenswürdige Personen verwalten** heruntergeladen. Die Liste ist privat, gilt für dieses Profil, bleibt auf diesem Gerät und wird nie veröffentlicht. Ist sie leer, ist der automatische Download für alle blockiert. Das Hinzufügen einer Person erlaubt automatische Downloads von ihr. Ihre Identität wird dabei nicht geprüft.
- **Download-Warteschlange**: **Automatische Downloads stoppen** leert wartende automatische Downloads für dieses Profil, während aktive Downloads und von dir selbst gestartete Downloads weiterlaufen. **Automatische Downloads fortsetzen** schaltet sie wieder ein.
- **Download-Einstellungen zurücksetzen** stellt die Standardregel für jede Medienart wieder her.
- **Bildvorschauen im Chat** ist standardmäßig aus. Wenn es an ist, zeigen direkte Blossom-JPEG-Links in einem Chat eine Bildvorschau. Das Laden einer Vorschau kann deine IP-Adresse gegenüber dem Bild-Host preisgeben. Wenn es aus ist, bleibt der Link ein gewöhnlicher Link.
- **Externe GIFs automatisch laden** ist standardmäßig ausgeschaltet. Beim Laden eines GIFs erhält GIPHY deine IP-Adresse und erfährt, welches GIF du abrufst. Wenn die Option aus ist, tippe auf das GIF, um es zu laden.
- **Medienqualität** für gesendete Medien: Niedrig (etwa 150 KB pro Foto), Normal (etwa 500 KB), Hoch (etwa 1,5 MB) oder Original. Die Qualität gilt für neue Fotos, Sprachnachrichten und mit der White-Noise-Kamera aufgenommene Videos.

Bei Fotos werden Standort- und Geräteangaben immer entfernt, auch bei Original. Videos verlieren ihre Datei-Tags, und importiertes Audio wird unverändert gesendet. Siehe [Medien](/docs/using/media/android).

**Datensparmodus** pausiert automatische Medien-Downloads, begrenzt die Qualität gesendeter Fotos, Sprachnachrichten und Kameravideos auf Niedrig, stoppt das Laden von Profilbildern im Hintergrund und verschiebt automatische Update-Prüfungen. Nach dem Ausschalten gelten wieder deine gespeicherten Download- und Qualitätseinstellungen.

### Alle App-Daten löschen

> **Warnung:** Dadurch werden alle Profile auf diesem Gerät mit ihren Chats, Nachrichten, Medien und gespeicherten Schlüsseln dauerhaft gelöscht. Auch Einladungsschlüssel auf den Relays sowie die Einstellungen, Entwürfe, Benachrichtigungen, Verknüpfungen und Widget-Inhalte von White Noise werden entfernt. Dateien, die du auf dem Telefon gespeichert hast, bleiben erhalten. Sichere vorher den privaten Schlüssel jedes Profils und bestätige für jedes verschlüsselte `ncryptsec1`-Backup eine funktionierende lokale Entschlüsselungsmethode; siehe [Import eines verschlüsselten Backups](/docs/settings/identity#encrypted-backup-import). Wenn das Löschen nicht vollständig abgeschlossen wird, können einige lokale Daten auf dem Gerät verbleiben.

Tippe auf **Alle App-Daten löschen**, prüfe die Liste und gib zur Bestätigung **ERASE** ein. Bei aktiver Geräteauthentifizierung fragt die App zuerst nach der Bildschirmsperre. White Noise schließt sich am Ende und öffnet beim nächsten Start den Begrüßungsbildschirm.

## KI-Agenten

Unter **KI-Agenten** verbindest du einen Assistenten, der auf einem Computer oder Server läuft, den du kontrollierst. Jeder Agent hat ein eigenes Konto. Du chattest mit ihm wie in jedem anderen Ende-zu-Ende-verschlüsselten Chat. **Funktioniert mit** zeigt die unterstützten Agentenprogramme, etwa Claude Code, Codex, Cursor und OpenCode.

1. Tippe auf **Einrichtungsanweisung kopieren**. Erst beim Antippen wird etwas kopiert.
2. Füge die Anweisung für den Agenten auf deinem Computer ein. Sie enthält nur deinen öffentlichen Schlüssel und weist den Agenten an, seinen Plan zu erklären und vor Änderungen auf deine Zustimmung zu warten. Verwende sie nur mit einem Agenten, dem du vertraust.
3. Wenn der Agent seinen öffentlichen Schlüssel oder Profillink zeigt, tippe auf **Agentenschlüssel prüfen**, füge ihn ein und tippe auf **Schlüssel prüfen**. Vergleiche den Schlüssel mit dem Schlüssel, den dein Agent anzeigt. Tippe dann auf **Profil öffnen**, um einen Chat zu starten. **Öffentlichen Schlüssel kopieren** kopiert deinen öffentlichen Schlüssel.

**Einrichtungsanleitung lesen** öffnet die Einrichtungsanleitung im Browser. Verwende für jedes Projekt eine eigene Gruppe. Siehe [Mit KI-Agenten chatten](/docs/using/agents/android).

## Hilfe & Support

| Zeile | Wirkung |
|---|---|
| White Noise kennenlernen | Ein kurzer Rundgang durch die App in mehreren Themen, von der Suche nach Personen und Gruppen bis zu Datenschutz und KI-Agenten. Im Übungschat wird nichts gesendet. |
| Hilfe > Fehler melden | Öffnet einen Prüfbildschirm. Es wird nichts angehängt, und GitHub-Issues sind öffentlich, also prüfe, was du hinzufügst. Tippe auf **GitHub öffnen**, um das Issue-Formular in deinem Browser zu öffnen. Siehe [Ein Problem melden](/docs/troubleshooting/report-problem#android-bug-report-screen). |
| Hilfe > Über und Lizenzen | Zeigt die Version, den Build und die MarmotKit-Version, Open-Source-Lizenzen und die Datenschutzerklärung. |
| Mit dem White-Noise-Team chatten | Öffnet **Hilfe von White Noise**. Mit **Chat starten** startest du vom aktiven Profil aus einen Chat mit dem Support-Team oder öffnest einen bestehenden. Der Eintrag ist nur bei aktivem Profil sichtbar. Das Profil braucht ein veröffentlichtes Empfangs-Relay. Fehlt es, tippe auf **Relays öffnen**. |
| Spenden | Öffnet die Spendenseite in deinem Browser. Spenden ist freiwillig, und die App sendet keine Daten an diese Seite. |
| Entwicklertools | Siehe unten. |

## Entwicklerwerkzeuge

Die **Entwicklertools** sind nur für Entwicklung und Tests gedacht, denn sie können technische Informationen offenlegen und das Verhalten der App ändern. Öffne **Einstellungen > Hilfe & Support > Entwicklertools**. Um die Zeile **Entwickler** in **Über und Lizenzen** anzuzeigen, tippe siebenmal auf **Version**. Die App bestätigt, dass die Werkzeuge freigeschaltet sind.

- **Entwicklermodus** ist ein Schalter. Durch das Einschalten erscheinen **Quarantänegruppen**, **Streaming debug**, **Diagnose** und **Review environment**.
- **Schlüsselpaket-Verwaltung** wird immer angezeigt. Sie listet deine veröffentlichten Einladungsschlüssel auf. Siehe [Identität und Schlüssel](/docs/settings/identity).
- **Quarantänegruppen** listet Gruppen auf, die nicht sicher geladen werden konnten. **Wiederherstellung erneut versuchen** behält deinen Verlauf und lässt deine Gruppenmitgliedschaft unverändert.
- **Streaming debug** zeigt Agent-Stream- und MLS-Signalisierungsereignisse in Unterhaltungen.
- **Diagnose** zeigt den Zustand der Relays und interne MLS-Informationen. Siehe [Android-Diagnose](/docs/settings/android/diagnostics).
- **Review environment** erstellt zu Testzwecken einen Demo-Chat mit einem zweiten Profil. Dabei wird dieses Profil hinzugefügt und es werden echte Profil-, Schlüsselpaket-, Gruppen- und Nachrichtenereignisse auf deinen Relays veröffentlicht. **Clear saved demo setup** entfernt nur den gespeicherten Eintrag. Das Profil, der Chat und veröffentlichte Ereignisse bleiben bestehen.
