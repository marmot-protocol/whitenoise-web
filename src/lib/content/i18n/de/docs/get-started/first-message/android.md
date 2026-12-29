# Nachricht senden

Wenn du mit jemandem aus deinem Freundeskreis chatten willst, müsst ihr beide White Noise oder einen anderen kompatiblen Marmot-Client eingerichtet und verbunden haben. Ein öffentlicher Nostr-Schlüssel (eine Adresse, die mit `npub` beginnt) identifiziert diese Person. Außerdem muss ihre App Einladungsschlüssel veröffentlichen, damit du einen Chat starten kannst. Wenn das fehlschlägt, siehe [Probleme mit Einladungen](/docs/troubleshooting/invitations).

Finde jemanden aus deinem Freundeskreis über den öffentlichen Nostr-Schlüssel oder Profil-QR-Code und starte dann einen direkten Chat.

<figure><a href="/docs/android/chats.svg"><img src="/docs/android/chats.svg" alt="Der Bildschirm „Unterhaltungen“ zeigt Gespräche mit Familie, Freunden und einem KI-Agenten, und ein gezeichneter Pfeil zeigt auf den Stift-Button mit abgerundeten Ecken unten rechts." loading="lazy" width="1080" height="2340" /></a><figcaption class="type-small">Tippe auf den Stift-Button unten rechts in „Unterhaltungen“, um eine Nachricht zu beginnen. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

## Freunde finden

1. Tippe in **Unterhaltungen** auf das Stift-Symbol mit der Beschriftung **Neue Nachricht**, um die Empfängersuche zu öffnen.
2. Gib in **Name oder npub** einen Namen oder eine Nostr-Adresse ein oder tippe auf **Einfügen**, um eine kopierte npub oder einen Profil-Link einzufügen. Um stattdessen einen Profilcode zu scannen, tippe auf **Mit QR verbinden**.
3. Wähle in den Ergebnissen aus, wem du schreiben möchtest. Die Ergebnisse sind in **Personen in Chats**, **Gefolgt**, **Netzwerkergebnisse** und **Auf diesem Gerät** gruppiert; Personen, denen du folgst, sind mit **Du folgst** markiert.

Auf demselben Bildschirm findest du außerdem die Zeilen **Freund einladen** und **Mit deinem Agenten sprechen** sowie eine Zeile **Neue Gruppe** für Gruppenchats.

<figure><a href="/docs/android/new-message.svg"><img src="/docs/android/new-message.svg" alt="Der Bildschirm „Neue Nachricht“ mit umrandetem Feld „Name oder npub“ über „Neue Gruppe“, „Mit QR verbinden“, „Freund einladen“ und „Mit deinem Agenten sprechen“." loading="lazy" width="1080" height="980" /></a><figcaption class="type-small">Suche in „Name oder npub“ oder starte eine Gruppe, verbinde dich per QR, lade einen Freund ein oder sprich mit deinem Agenten. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

Wenn White Noise eine Adresse als nicht verifiziert markiert, tippe auf **Erneut versuchen** oder lass dir die Adresse von der anderen Person bestätigen, bevor du ihr schreibst. Wenn die Netzwerksuche fehlschlägt oder unvollständig wirkt, prüfe deine Verbindung und tippe auf **Erneut versuchen**; du kannst den npub auch direkt einfügen.

## Erste Nachricht senden

1. Öffne den Chat und warte, während White Noise die Verschlüsselung einrichtet und eine leere Unterhaltung anzeigt.
2. Tippe deine Nachricht in das Eingabefeld und sende sie ab.

Eine Nachricht kann bis zu 8.000 Zeichen enthalten. Eine längere wird nicht gesendet, und White Noise zeigt **Nachricht zu lang. Kürze deine Nachricht und sende sie erneut.**

**Erwartetes Ergebnis:** Dein Text erscheint im Chat. Um das zu prüfen, wähle die Nachricht aus und tippe auf **Infos**, um **Nachrichtendetails** zu öffnen. Dort zeigt **Status** **Wird gesendet …**, **Gesendet** oder **Fehlgeschlagen**. Die Liste der Personen darunter wiederholt diesen einen Status für jedes Mitglied und zeigt keine einzelnen Bestätigungen. **Gesendet** sagt dir nicht, dass jemand die Nachricht erhalten oder gelesen hat; die Person kann offline sein. **Empfangen** erscheint nur bei Nachrichten, die an dich gesendet wurden.

<figure><a href="/docs/android/conversation.svg"><img src="/docs/android/conversation.svg" alt="Das Eingabefeld enthält den Entwurf: Die Eichhörnchen haben die Tagesordnung der Besprechung gefressen." loading="lazy" width="1080" height="260" /></a><figcaption class="type-small">Schreibe in „Nachricht“ und tippe dann auf „Nachricht senden“. Der Entwurf besteht aus erfundenen Testdaten. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

Wenn das Starten des Chats fehlschlägt, prüfe deine Verbindung und tippe auf **Erneut versuchen**. Wenn White Noise **Chat erstellt** mit **Chat öffnen** zeigt, existiert der Chat bereits und ist noch auf dem Weg in deine Liste. Warte kurz und tippe auf **Chat öffnen**. Wenn eine Nachricht von dir fehlschlägt, zeigt White Noise **Senden fehlgeschlagen**. Prüfe deine Verbindung und wähle dann **Erneut versuchen** bei der Nachricht oder **Fehlgeschlagene Nachricht verwerfen**, um sie aus deinem Chat zu entfernen. Manche fehlgeschlagenen Nachrichten kannst du nur verwerfen. Siehe [Probleme bei der Zustellung](/docs/troubleshooting/delivery).

## Andere dir schreiben lassen

Tippe in **Einstellungen** auf deine Profilkarte (**Teilen & Verbinden**), um deinen QR-Code anzuzeigen oder deine npub für andere zu kopieren.

## Neue Personen einladen

Tippe auf **Freund einladen**, um die Teilen-Optionen deines Geräts mit einem Link zum Herunterladen von White Noise zu öffnen.

## Einladung annehmen oder ablehnen

Wenn jemand einen Chat oder eine Gruppe mit dir startet, erscheint dies als Einladung in deiner Chatliste. Öffne sie und tippe auf **Annehmen**, um beizutreten, oder auf **Ablehnen**, um sie abzulehnen. Wenn die Einladung noch geprüft wird, warte, bis die Prüfung abgeschlossen ist; schlägt sie fehl, tippe auf **Erneut versuchen**. Weitere Hilfe findest du unter [Probleme mit Einladungen](/docs/troubleshooting/invitations).
