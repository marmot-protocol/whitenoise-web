# Kontakte

Unter **Kontakte** in der Navigationsleiste findest du deine Kontakte. Von dort aus kannst du einen Chat öffnen oder deine Kontaktliste zu einem anderen Client übertragen.

Die Anleitung folgt der Version `v2026.11.27-build.2` (siehe [Kompatibilität](/docs/compatibility#linux-and-windows)) und gilt für Windows und Linux. Die Screenshots zeigen die Linux-App in Version `v2026.10.6-build.1` mit Testdaten im Offlinebetrieb. Der Nachrichtenaustausch zwischen verschiedenen Clients und die vollständige Wiederherstellung wurden nicht geprüft.

## Kontakt öffnen und Chat starten

1. Wähle in der Personenliste jemanden aus deinem Freundeskreis aus.
2. Sieh dir ihren Namen und öffentlichen Schlüssel an. Die Seite zeigt außerdem, sofern verfügbar, den Status des Schlüsselpakets, gemeinsame Relays und gemeinsame Gruppen.
3. Klicke auf **Chat starten**.

Du kannst auch in Chats **Neuer Chat** nutzen und die Kontaktauswahl durchsuchen. Siehe [Nachricht senden](/docs/get-started/first-message/linux).

Ein Anzeigename ist keine eindeutige Kennung. Vergleiche den öffentlichen Schlüssel der Person über einen Kanal, dem du bereits vertraust, bevor du dich auf einen vertrauten Namen oder ein vertrautes Bild verlässt.

## Jemandem einen privaten Spitznamen geben

1. Öffne den Kontakt.
2. Gib unter **Spitzname** eine Bezeichnung ein.
3. Drücke Enter, um sie zu speichern.

Der Spitzname ändert den angezeigten Namen auf deinem Gerät. Das veröffentlichte Nostr-Profil der anderen Person bleibt unverändert. Leere das Feld und drücke die Eingabetaste, um den Spitznamen zu entfernen. Spitznamen bleiben auf diesem Gerät, sind aber in Kontaktexporten enthalten. Behandle solche Exporte vertraulich.

## Private Notiz und Foto hinzufügen

> **Vor dem Abmelden:** Beim Abmelden vom Konto werden private Notizen und Fotos von diesem Gerät gelöscht. Einstellungsbackups enthalten sie nicht.

1. Öffne den Kontakt und suche nach **PRIVATE NOTIZ UND FOTO**.
2. Wähle **Private Notiz und Foto bearbeiten**.
3. Schreibe unter **Private Notiz** und füge mit **Foto auswählen** oder **Foto ändern** ein Bild hinzu, das nur du siehst. **Privates Foto entfernen** löscht es.
4. Wähle **Speichern**.

Die Notiz und das Foto sind mit dem Gerätetresor verschlüsselt, werden nicht veröffentlicht und sind nicht in Kontaktexporten enthalten.

## Öffentlichen Schlüssel eines Kontakts kopieren oder anzeigen

Klicke unter **IDENTITÄT** neben `npub` auf **Kopieren** oder lass jemanden den angezeigten QR-Code scannen. Wenn du stattdessen dein eigenes Konto teilen möchtest, öffne [Dein Profil](/docs/using/profiles/linux#share-your-public-key).

## Kontakte exportieren

> Eine exportierte Kontaktdatei ist außerhalb von White Noise lesbar. Sie enthält Namen, öffentliche Schlüssel, deine privaten Spitznamen und den Blockierstatus. Speichere sie an einem geeigneten Ort und prüfe sie, bevor du sie teilst.

1. Öffne **Kontakte**.
2. Klicke unten in der Kontaktleiste auf **CSV exportieren** oder **JSON exportieren**.
3. Wähle im Speichern-Dialog ein Ziel für die Datei.

Diese Schaltflächen erscheinen, sobald du Kontakte hast. Der Export enthält nur die Kontaktliste. Konto, Nachrichten, private Notizen und der Verschlüsselungszustand von Gruppen werden nicht gesichert.

<figure><a href="/docs/linux/contacts.svg"><img src="/docs/linux/contacts.svg" alt="Leerer Kontaktbereich einer früheren Version mit Kontaktsuche und der Schaltfläche Kontakte importieren." loading="lazy" width="365" height="250" /></a><figcaption class="type-small">Kontaktbereich in einer früheren Version mit Kontaktsuche und Kontakte importieren. Die Exportfunktionen erscheinen, sobald Kontakte vorhanden sind. Wähle das Bild zum Vergrößern aus.</figcaption></figure>

## Kontakte importieren

> Beim Import werden Personen zu deiner Nostr-Kontaktliste hinzugefügt, indem du ihnen folgst. Deine veröffentlichte Kontaktliste ist kein privates Adressbuch. Spitznamen und Blockierstatus werden für neu hinzugefügte Einträge lokal wiederhergestellt.

1. Öffne **Kontakte** und klicke unten in der Leiste auf **Kontakte importieren**.
2. Wähle einen Kontaktexport als `.csv` oder `.json`.
3. Warte auf **Kontakte importiert:** und die Anzahl der hinzugefügten, übersprungenen und fehlgeschlagenen Einträge.

Bestehende Kontakte und doppelte öffentliche Schlüssel werden übersprungen und bleiben unverändert. Importierte Namen ersetzen den veröffentlichten Profilnamen nicht. Die App ruft ihn über Nostr ab.

Verwende einen Export aus der White-Noise-Desktop-App als Vorlage. CSV-Dateien benötigen genau die Kopfzeile `name,npub,nickname,blocked`, mit `true` oder `false` in der Spalte blocked. JSON-Dateien benötigen eine Liste mit Datensätzen, die genau `name`, `npub`, `nickname` (Zeichenfolgen) und `blocked` (einen Wahrheitswert) enthalten. Jeder öffentliche Schlüssel muss ein gültiger `npub` sein.

Wenn ein Import fehlschlägt, korrigiere den genannten Datensatz und importiere erneut. Prüfe bei einem Relay-Fehler zuerst **Einstellungen > Verbindung** unter [Einstellungen unter Linux und Windows](/docs/settings/linux#connection). Bereits hinzugefügte Kontakte werden beim erneuten Import übersprungen.

## Jemanden entfernen oder blockieren

> Das Entfernen eines Kontakts ändert deine veröffentlichte Kontaktliste. Es entfernt keinen von euch aus Gruppen, die ihr bereits teilt.

Wähle auf der Kontaktseite **Kontakt entfernen**, lies **Diesen Kontakt entfernen?** und bestätige mit **Entfernen**.

Blockieren ist eine separate Aktion, die nur auf diesem Gerät wirkt. Wähle **Blockieren** und bestätige, um die Nachrichten der Person auszublenden und den direkten Nachrichtenaustausch zu beenden. Dabei wird nichts veröffentlicht. **Blockierung aufheben** macht die Aktion rückgängig. Die Person bleibt in gemeinsamen Gruppen und behält bereits empfangene Nachrichten. Siehe [Datenschutzeinstellungen](/docs/using/privacy/linux).

## Siehe auch

- [Dein Profil](/docs/using/profiles/linux)
- [Gruppen](/docs/using/groups/linux)
- [Datenschutzeinstellungen](/docs/using/privacy/linux)
