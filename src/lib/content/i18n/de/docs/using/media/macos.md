# Medien und Downloads

Sende Dateien, Fotos, Sprachnachrichten, GIFs und Sticker und lege fest, wo Downloads auf deinem Mac gespeichert werden.

Der Text folgt dem [geprüften macOS-Quellcode](/docs/compatibility#macos).

## Dateien und Fotos senden

In einem offenen Gespräch hast du diese Möglichkeiten.

- Klicke auf **Anhang hinzufügen** und dann auf **Dateien…**. Wähle die Dateien aus.
- Ziehe Dateien in das Gespräch.
- Füge ein Bild in das Feld **Nachricht** ein.

Du kannst bis zu 10 Dateien an eine Nachricht anhängen. Wenn eine Datei zu groß ist, weist White Noise darauf hin und zeigt das Limit an. Drücke zum Senden den Zeilenschalter.

## Empfangene Medien öffnen und speichern

White Noise kann empfangene Medien selbst herunterladen. Dafür gilt das **Größenlimit für automatische Downloads** unter Datennutzung. Bei Medien, die noch nicht heruntergeladen wurden, erscheint **Herunterladen**. Klicke darauf, um die Datei herunterzuladen. Wenn ein Download fehlschlägt, klicke auf **Download wiederholen**.

**Bevor du eine Datei öffnest**, beachte, dass Apps, Skripte und Installationsprogramme Programme auf deinem Mac ausführen oder Einstellungen ändern können. Bei solchen Dateien fragt White Noise nach und bietet **Trotzdem öffnen** an. Öffne eine Datei nur, wenn du der Person vertraust, die sie gesendet hat, und mit der Datei gerechnet hast.

- Klicke auf ein Foto, um es anzusehen. Mit **Vorheriges Bild** und **Nächstes Bild** blätterst du durch die Fotos im Gespräch. **Sichern unter …** speichert eine Kopie.
- Klicke auf eine Datei, um sie zu öffnen. Nach dem Download bietet ein Hinweis die Option **Im Finder anzeigen** an.

Um alles zu sehen, was in einem Chat geteilt wurde, öffne seine Info mit ctrl-Befehlstaste-I und klicke auf **Geteilte Medien anzeigen**. Dort gibt es die Tabs **Medien** und **Dateien**.

## Sprachnachrichten

Klicke zum Aufnehmen neben dem Feld **Nachricht** auf **Sprachnachricht**. Klicke auf **Aufnahme beenden** und höre sie dir bei Bedarf an. Klicke dann auf **Senden**. Mit **Aufnahme löschen** verwirfst du sie.

Bei einer empfangenen Sprachnachricht kannst du mit **Wiedergabegeschwindigkeit** schneller zuhören. Wenn eine Sprachnachricht endet, spielt White Noise automatisch die nächste direkt darauf folgende Sprachnachricht in der Unterhaltung ab. Klicke auf **Transkribieren**, um sie auf diesem Mac in Text umzuwandeln. Beim ersten Mal musst du möglicherweise auf **Sprachmodell herunterladen** klicken. **Transkript einblenden** und **Transkript ausblenden** steuern, ob der Text sichtbar ist.

## GIFs

Direkte DMG-Releases enthalten die GIF-Suche. Wenn du die App aus dem Quellcode baust, erfordert die GIF-Suche einen GIPHY-API-Schlüssel aus dem optionalen Konfigurationsschritt in der [Mac-Build-Anleitung](https://github.com/marmot-protocol/whitenoise-mac/blob/master/README.md#building-and-running).

**Bevor du suchst**, beachte, dass deine Suchanfrage und deine IP-Adresse an GIPHY gesendet werden. Beim Öffnen eines empfangenen GIFs wird GIPHY ebenfalls kontaktiert.

Wähle **Anhang hinzufügen > GIFs** und nutze **GIPHY durchsuchen**. Klicke dann auf ein GIF, um es zu senden. Empfangene GIFs zeigen **GIF laden**, bis du darauf klickst. Wenn du das automatische Laden in den [Datenschutz- und Sicherheitseinstellungen](/docs/using/privacy/macos#remote-content) aktivierst, entfällt dieser Schritt.

## Sticker

**Bevor du ein Paket hinzufügst**, beachte, dass Sticker-Pakete öffentlich sind und von White Noise nicht geprüft werden. Deine installierten Pakete werden öffentlich auf deinen Relays aufgelistet. Sticker werden von Servern geladen, die die Person gewählt hat, die das Paket erstellt hat. Diese Server können deine IP-Adresse sehen.

1. Wähle **Anhang hinzufügen > Sticker**. Wenn du noch keine Pakete installiert hast, klicke auf **Sticker-Pakete durchsuchen**.
2. Wähle unter **Sticker-Pakete** in **Entdecken** ein Paket und klicke auf **Hinzufügen**. Du kannst auch einen Sonar-Link zu einem Sticker-Paket oder eine naddr in **Per Link hinzufügen** einfügen und auf **Link öffnen** klicken.
3. Klicke auf einen Sticker, um ihn zu senden.

Installierte Pakete erscheinen unter **Installiert**. Mit **Entfernen** deinstallierst du ein Paket. **Link kopieren** kopiert einen Link, mit dem andere das Paket hinzufügen können. Wenn du einen Sticker aus einem noch nicht installierten Paket erhältst, erscheint **Zum Laden des Stickers klicken**, sofern das automatische Laden ausgeschaltet ist.

## Eigene Emojis

Wähle **Anhang hinzufügen > Eigene Emojis**, um Emoji-Sets zu verwenden. Unter **Emoji-Sets** kannst du ein Set über **Entdecken**, unter **Aus deiner Emoji-Liste** oder durch Einfügen seiner Adresse in **Per Link hinzufügen** installieren. **Entfernen** nimmt die Emojis eines Sets aus deiner Auswahl. Bereits gesendete Nachrichten behalten sie.

## Download-Ordner und Speicher

Diese Einstellungen gelten für das aktuelle Profil. Öffne die Einstellungen und dann **Datennutzung**.

- **Downloads speichern in** zeigt den Ordner. Klicke auf **Ordner ändern …**, um einen anderen zu wählen, oder aktiviere **Immer fragen, wo gespeichert werden soll**.
- **Speicherlimit für Downloads**, **Speicherplatz freihalten** und **Größenlimit für automatische Downloads** legen fest, wie viel White Noise speichert. Wenn der dafür verfügbare Speicherplatz ausgeschöpft ist, pausieren Downloads und vorhandene Dateien bleiben erhalten.
- **Speicher verwalten** listet **Größte Anhänge** auf und bietet **Ältere Anhänge entfernen** sowie pro Chat **Alle Anhänge entfernen …** an. Entfernte Anhänge bleiben in ihren Nachrichten und lassen sich erneut herunterladen, solange sie verfügbar sind.
- Der **Medien-Cache** enthält verschlüsselte Kopien von Anhängen auf diesem Mac. **Cache leeren …** entfernt diese Kopien, ohne Konten, Nachrichten, Entwürfe oder Einstellungen zu löschen. Geteilte Medien und verschlüsselte Caches für Linkvorschauen werden außerdem geleert, wenn du dich abmeldest, ein Konto trennst oder es entfernst.

<figure><a href="/docs/macos/data-usage.svg"><img src="/docs/macos/data-usage.svg" alt="Einstellungen unter „Datennutzung“ in White Noise für macOS mit Download-Ordner, Speichergrenzen, „Speicher verwalten“ und „Medien-Cache“." loading="lazy" width="760" height="672" /></a><figcaption class="type-small">Unter „Datennutzung“ steuerst du Download-Ordner, Speichergrenzen, „Speicher verwalten“ und den verschlüsselten „Medien-Cache“. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

## Weitere Informationen

- [Nachrichten](/docs/using/messages/macos)
- [Datenschutz- und Sicherheitseinstellungen](/docs/using/privacy/macos)
- [macOS-Einstellungen](/docs/settings/macos)
