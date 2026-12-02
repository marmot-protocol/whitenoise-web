# Kontakte

Öffne **Kontakte**, um die Liste **Kontakte** durchzusehen, eine Unterhaltung zu beginnen oder eine Kontaktliste zwischen Clients zu übertragen.

Der Text folgt dem [geprüften Linux-Quellcode](/docs/compatibility#linux). Die Screenshots zeigen `v2026.10.6-build.1` mit synthetischen Offline-Daten. Bedienelemente können abweichen; der Nachrichtenaustausch zwischen verschiedenen Apps und die vollständige Wiederherstellung wurden nicht überprüft.

## Kontakt öffnen und Chat starten

1. Wähle eine Person in der Liste „Kontakte“ aus.
2. Sieh dir ihren Namen und öffentlichen Schlüssel an. Die Seite zeigt außerdem, sofern verfügbar, den Status des Schlüsselpakets, gemeinsame Relays und gemeinsame Gruppen.
3. Klicke auf **Chat starten**.

Du kannst auch in Chats **Neuer Chat** nutzen und die Kontaktauswahl durchsuchen. Siehe [Nachricht senden](/docs/get-started/first-message/linux).

Ein Anzeigename ist keine eindeutige Kennung. Vergleiche den öffentlichen Schlüssel der Person über einen Kanal, dem du bereits vertraust, bevor du dich auf einen vertrauten Namen oder ein vertrautes Bild verlässt.

## Jemandem einen privaten Spitznamen geben

1. Öffne den Kontakt.
2. Gib unter **Spitzname** eine Bezeichnung ein.
3. Drücke Enter, um sie zu speichern.

Der Spitzname ändert deine lokalen Bezeichnungen, nicht das veröffentlichte Nostr-Profil der Person. Lösche den Inhalt des Feldes und drücke Enter, um ihn zu entfernen. Spitznamen werden nur lokal gespeichert, aber Kontaktexporte enthalten sie; teile einen Export daher nicht so, als enthielte er nur öffentliche Informationen.

## Öffentlichen Schlüssel eines Kontakts kopieren oder anzeigen

Klicke neben `npub` auf **Kopieren** oder klicke auf **Als QR anzeigen**, um den Code der Person anzuzeigen. Um stattdessen dein eigenes Konto zu teilen, öffne [Dein Profil](/docs/using/profiles/linux#share-your-public-key).

## Kontakte exportieren

> Eine exportierte Kontaktdatei ist außerhalb von White Noise lesbar. Sie enthält Namen, öffentliche Schlüssel, deine privaten Spitznamen und den Blockierstatus. Speichere sie an einem geeigneten Ort und prüfe sie, bevor du sie teilst.

1. Öffne Kontakte.
2. Klicke unten in der Kontaktleiste auf **CSV exportieren** oder **JSON exportieren**.
3. Wähle im Speichern-Dialog ein Ziel für die Datei.

Diese Buttons erscheinen, wenn du Kontakte hast. Das ist ein Export der Kontaktliste, kein Backup deines Kontos, deiner Nachrichten oder des Verschlüsselungszustands deiner Gruppen.

<figure><a href="/docs/linux/contacts.svg"><img src="/docs/linux/contacts.svg" alt="Leere Leiste „Kontakte“ mit den Bedienelementen „Kontakte durchsuchen“ und „Kontakte importieren“." loading="lazy" width="365" height="250" /></a><figcaption class="type-small">Die Leiste „Kontakte“ enthält die Kontaktsuche und „Kontakte importieren“. Die Export-Bedienelemente erscheinen, sobald Kontakte vorhanden sind. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

## Kontakte importieren

> Beim Import werden Personen zu deiner Nostr-Kontaktliste hinzugefügt, indem du ihnen folgst. Deine veröffentlichte Kontaktliste ist kein privates Adressbuch. Spitznamen und Blockierstatus werden für neu hinzugefügte Einträge lokal wiederhergestellt.

1. Öffne Kontakte und klicke unten in der Leiste auf **Kontakte importieren**.
2. Wähle einen Kontaktexport als `.csv` oder `.json`.
3. Warte auf das Ergebnis, das meldet, wie viele Kontakte hinzugefügt, übersprungen oder fehlgeschlagen sind.

Vorhandene Kontakte und doppelte öffentliche Schlüssel werden übersprungen statt überschrieben. Importierte Namen ersetzen nicht den veröffentlichten Profilnamen der Person, der von Nostr abgerufen wird.

Nimm einen Export von White Noise für Linux als Vorlage für das Format. CSV-Dateien brauchen genau die Kopfzeile `name,npub,nickname,blocked`, mit `true` oder `false` in der Spalte „blocked“. JSON-Dateien brauchen ein Array von Einträgen, die genau `name`, `npub`, `nickname` (Zeichenfolgen) und `blocked` (ein boolescher Wert) enthalten. Jeder öffentliche Schlüssel muss eine gültige `npub` sein.

Wenn ein Import fehlschlägt, korrigiere den genannten Eintrag und importiere erneut. Bei einem Relay-Fehler prüfe die [Linux-Einstellungen](/docs/settings/linux), bevor du es erneut versuchst; bereits hinzugefügte Kontakte werden übersprungen.

## Jemanden entfernen oder blockieren

> Das Entfernen eines Kontakts ändert deine veröffentlichte Kontaktliste. Es entfernt keinen von euch aus Gruppen, die ihr bereits teilt.

Wähle auf der Kontaktseite **Kontakt entfernen** und bestätige mit **Entfernen**.

Blockieren ist eine eigene lokale Aktion. Wähle **Blockieren** und bestätige, um ihre Nachrichten auszublenden und direkte Nachrichten mit ihr zu verhindern. Durch dieses Blockieren wird nichts veröffentlicht. **Blockierung aufheben** macht es rückgängig. Blockieren entfernt die Person nicht aus einer gemeinsamen Gruppe und löscht keine Nachrichten, die sie bereits erhalten hat; siehe [Datenschutzeinstellungen](/docs/using/privacy/linux).

## Siehe auch

- [Dein Profil](/docs/using/profiles/linux)
- [Gruppen](/docs/using/groups/linux)
- [Datenschutzeinstellungen](/docs/using/privacy/linux)
