# White Noise installieren und einrichten

White Noise für Android läuft ab Android 11. Nach der Installation kannst du ein neues Profil erstellen oder dich mit einer vorhandenen Nostr-Identität anmelden.

## App herunterladen

1. Hol dir White Noise über [Zapstore](https://zapstore.dev/apps/dev.ipf.whitenoise.android) (unsere Empfehlung), [Google Play](https://play.google.com/store/apps/details?id=dev.ipf.whitenoise.android) oder [GitHub](https://github.com/marmot-protocol/whitenoise-android/releases/latest).
2. Zapstore und Google Play: Installiere die App über den White-Noise-Eintrag. Wenn der Store keine Version für dein Telefon hat, nutze eine andere Möglichkeit.
3. GitHub: Lade die Datei herunter, die auf `.apk` endet, und öffne sie. Android fragt dich möglicherweise, ob du Installationen aus deinem Browser erlauben möchtest.
4. Öffne White Noise.

**Erwartetes Ergebnis:** Beim ersten Mal öffnet sich die App mit einem freundlichen Bildschirm, auf dem schon ein zufälliger Name für dich bereitsteht, wie „Scarlet Penguin“. Siehe [White Noise zum ersten Mal öffnen](#first-time-opening-white-noise). Wenn du noch angemeldet bist, öffnen sich direkt deine Chats. Wenn du die App schon einmal genutzt hast oder auf deinem Handy bereits Daten davon gespeichert sind, du aber abgemeldet bist, siehst du einen Begrüßungsbildschirm mit **Registrieren** und **Anmelden**. Wenn die App ein Verbindungsproblem meldet, verbinde dich mit WLAN oder mobilen Daten und tippe auf **Erneut versuchen**.

<figure><a href="/docs/android/welcome.svg"><img src="/docs/android/welcome.svg" alt="Begrüßungsbildschirm mit den Auswahlmöglichkeiten „Anmelden“ und „Registrieren“." loading="lazy" width="360" height="160" /></a><figcaption class="type-small">Wähle „Registrieren“ für ein neues Profil oder „Anmelden“ für eine vorhandene Identität. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

## White Noise zum ersten Mal öffnen

Wenn du White Noise zum ersten Mal öffnest, hat die App schon einen zufälligen Namen für dich bereit, wie „Scarlet Penguin“. Auf dem Bildschirm steht **Du kannst loschatten. Ja, jetzt schon.** Noch wird nichts erstellt oder veröffentlicht.

**Sobald White Noise dein Konto erstellt, wird der Name Teil deines öffentlichen Profils.** Wenn du ihn vorher ändern möchtest, tippe auf die Begrüßung, um **Namen ändern** zu öffnen. Bearbeite den **Name**-Eintrag oder lass dir einen weiteren Namen vorschlagen und tippe auf **Speichern**. Solange dein Konto noch nicht existiert, wird der Name nur auf diesem Gerät gespeichert.

Bei diesen Aktionen erstellt White Noise dein Konto, veröffentlicht den Namen und führt dann die gewählte Aktion aus:

- **Kontakt teilen**
- **Neue Gruppe**
- **Mit dem Team chatten**
- **Nach Namen suchen** auf der Seite **Leute finden**
- Einen eingefügten oder gescannten Kontakt auf der Seite **Leute finden** öffnen

**Leute finden**, **Kurze Tour starten**, die Schaltfläche für die Einstellungen und **Anmelden** erstellen kein Konto. Gib auf **Leute finden** in **Kontaktlink oder öffentlicher Schlüssel** eine npub oder einen Kontaktlink ein oder tippe auf **QR-Code scannen**. Das Feld akzeptiert keinen privaten Schlüssel und meldet **Halte deine Anmeldedaten geheim. Verwende einen öffentlichen Schlüssel oder Kontaktlink.**

Während der Kontoerstellung zeigt White Noise **Dein Konto wird eingerichtet …** an. Falls sie scheitert, erscheint **Dein Konto konnte nicht erstellt werden. Versuche es erneut oder melde dich bei einem bestehenden Konto an.** Tippe auf **Erneut versuchen**, um die gewählte Aktion abzuschließen, oder melde dich stattdessen an.

Um ein bestehendes Konto zu verwenden, tippe auf **Anmelden**. Siehe [Mit einer vorhandenen Identität anmelden](#sign-in-with-an-existing-identity).

## Neues Profil erstellen

**Bevor du dich registrierst: Dein Profil ist öffentlich.** Alle im Netzwerk können die Angaben sehen, die du veröffentlichst, auch dein Foto. Erwäge daher, statt deines echten Namens einen Spitznamen zu verwenden.

1. Tippe auf dem Begrüßungsbildschirm auf **Registrieren**, um das Formular **Registrieren** zu öffnen.
2. Prüfe den generierten **Name**-Eintrag, den andere sehen. Bearbeite ihn oder tippe auf **Namen vorschlagen**, um einen anderen zu erhalten. Wenn du das Feld leerst, veröffentlicht White Noise einen generierten Namen.
3. Wenn du möchtest, füge einen Text unter **Über** hinzu oder tippe auf **Foto hinzufügen** und wähle **Aus Fotos wählen** oder **Aus Dateien wählen**. **Bild im Web suchen** sendet deine Suchanfrage und IP-Adresse an DuckDuckGo und die Anbieter, die die Bilder bereitstellen. Wähle ein Bild von deinem Gerät, um das zu vermeiden. Mit **Foto ändern** oder **Foto entfernen** passt du es an.
4. Tippe auf **Registrieren** und warte, während White Noise **Identität wird erstellt**, **Wird hochgeladen …** und **Profil wird veröffentlicht…** anzeigt.

<figure><a href="/docs/android/sign-up.svg"><img src="/docs/android/sign-up.svg" alt="Das Registrierungsformular zeigt „Foto hinzufügen“, ein mit „Scarlet Penguin“ ausgefülltes Feld „Name“ und einen Button „Namen vorschlagen“." loading="lazy" width="1080" height="1400" /></a><figcaption class="type-small">White Noise schlägt einen zufälligen Namen vor. Du kannst ihn behalten oder einen beliebigen Namen eingeben. Egal, welchen du wählst – das ist der Name, den andere sehen. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

Wenn das Erstellen der Identität stoppt, prüfe deine Verbindung und tippe erneut auf **Registrieren**. Wenn deine Identität erstellt wurde, aber der Foto-Upload oder das Veröffentlichen des Profils auf halbem Weg stehen geblieben ist, tippe auf **Erneut versuchen**; dabei bleibt dieselbe Identität erhalten. Du kannst auch **Ohne diese Änderungen fortfahren** wählen, wodurch die Identität erhalten bleibt; bearbeite dein Profil später unter [Profile](/docs/using/profiles/android).

## Mit einer vorhandenen Identität anmelden

Für ein verschlüsseltes Backup folge zuerst [Import eines verschlüsselten Backups](/docs/settings/identity#encrypted-backup-import).

Eine Nostr-Identität hat zwei Schlüssel: Dein öffentlicher Schlüssel (npub) ist die Adresse, die du mit anderen teilst, und mit deinem privaten Schlüssel (nsec) meldest du dich an. Halte deinen nsec geheim, denn jeder, der ihn hat, kann in deinem Namen handeln.

1. Tippe auf dem Begrüßungsbildschirm auf **Anmelden**, um das Formular für den privaten Schlüssel zu öffnen. Tippe nach einer Neuinstallation ebenfalls auf **Anmelden**.
2. Füge deinen nsec in **Privaten Schlüssel eingeben** ein oder tippe ihn ein. Um ihn stattdessen zu scannen, tippe auf **QR-Code scannen** und erlaube den Kamerazugriff.
3. Tippe auf **Anmelden** und warte, während **Anmeldung…** angezeigt wird. White Noise schließt dann die Einrichtung deines Kontos ab. Wenn die Anmeldung gelingt, werden das Schlüsselfeld und die Zwischenablage geleert.

<figure><a href="/docs/android/sign-in.svg"><img src="/docs/android/sign-in.svg" alt="Anmeldeformular mit einem leeren Feld für den privaten Schlüssel und einem Button für den QR-Scanner." loading="lazy" width="360" height="235" /></a><figcaption class="type-small">Das Feld für den privaten Schlüssel nimmt deinen nsec an. Der QR-Button öffnet den Scanner. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

**Mit Amber anmelden** erscheint nur, wenn die Signer-App Amber installiert ist. Tippe darauf, genehmige die Identitätsanfrage in deinem Signer (Schritt 1 von 2) und signiere dann den Identitätsnachweis (Schritt 2 von 2). Wenn Amber meldet, dass die Anmeldung abgebrochen wurde, beginne erneut auf dem Begrüßungsbildschirm.

Wenn auf diesem Gerät ein Profil gespeichert ist, bietet der Begrüßungsbildschirm **Weiter als** oder **Profil auswählen** an.

Wenn eines deiner anderen Geräte ein gespeichertes Profil von diesem Gerät getrennt hat, bietet der Begrüßungsbildschirm an, es von diesem Gerät zu entfernen. Dabei werden die Chats und Daten des Profils nur auf diesem Gerät gelöscht. Deine anderen Geräte behalten ihre Daten. Wenn du zur Anmeldung den privaten Schlüssel dieses Profils eingibst, fragt White Noise zuerst nach und bietet **Entfernen und anmelden** an. Siehe [Verknüpfte Geräte](/docs/using/devices/android#when-this-device-is-unlinked).

### Mit einer externen Signier-App anmelden

Eine externe Signier-App verwahrt deinen privaten Schlüssel in einer Signier-App oder auf einem anderen Gerät. White Noise bittet sie, jede Aktion zu genehmigen. Behandle einen `bunker://`-Link wie ein Passwort und halte ihn geheim. White Noise zeigt ihn nicht an und speichert ihn nicht.

1. Tippe im Formular für den privaten Schlüssel auf **Externe Signier-App verwenden**. Wenn du einen `bunker://`-Link ins Schlüsselfeld eingibst und auf **Anmelden** tippst, öffnet White Noise **Externe Signier-App** mit diesem Link.
2. Wähle **Bunker-Link verwenden**, um den Link deiner Signier-App einzufügen oder zu scannen. Tippe dann auf **Weiter**. Oder wähle **Zeigen Sie einen Verbindungskode**, damit deine Signier-App den Code auf dem Bildschirm scannen kann. Der Verbindungscode erreicht deine Signier-App über die Relays `relay.nsec.app` und `nos.lol`.
3. Prüfe unter **Erlaubt diese Signatur-App**, welche Berechtigungen White Noise bei der Signier-App anfordert. Tippe auf **Alle Berechtigungen anzeigen**, um jede einzelne zu sehen. Alle sind erforderlich und müssen weiterhin in der Signier-App genehmigt werden. Tippe auf **Genehmigung und Verbindung**.
4. Genehmige die Anfrage in deiner Signier-App. Bei einem Bunker-Link zeigt White Noise **Ich verbinde mich mit deiner Signatur-App...** an. Das kann bis zu 90 Sekunden dauern. Bei einem Verbindungscode scannst du den Code unter **Scan mit Ihrer Signatur-App** oder tippst auf **Kopie der Verbindungskode** und fügst ihn in deiner Signier-App ein. White Noise entfernt den kopierten Code nach einer Minute aus der Zwischenablage.
5. Wenn White Noise **Deine Signier-App verlangt eine zusätzliche Bestätigung** meldet, tippe auf **Öffnen der Genehmigungsseite**, schließe die Bestätigung im Browser ab und tippe dann auf **Ich bin fertig.**

**Erwartetes Ergebnis:** White Noise zeigt **Anmeldung läuft…** an und fährt dann mit der Kontoeinrichtung fort.

Wenn deine Signier-App ablehnt, nicht rechtzeitig antwortet oder nicht erreichbar ist, tippe auf **Versuchen Sie es noch mal .** Wenn sie für ein anderes Konto geantwortet hat, eine benötigte Aktion nicht ausführen kann oder die Verbindung beendet hat, wird nichts gespeichert. Tippe auf **Beginnen Sie von vorne .** und stelle die Verbindung erneut her.

Meldungen bei der Anmeldung und was du tun kannst:

- **Das ist ein öffentlicher Schlüssel. Gib deinen geheimen Schlüssel (nsec) ein, um dich anzumelden.** Ersetze die npub durch deinen nsec.
- **Das sieht nicht wie ein gültiger nsec- oder npub-Schlüssel aus.** Prüfe die Eingabe auf Tippfehler oder fehlende Zeichen.
- **Anmeldung mit diesem Schlüssel fehlgeschlagen. Bitte prüfen und erneut versuchen.** Das erscheint auch bei einem verschlüsselten Schlüssel, der mit `ncryptsec1` beginnt und den dieser Bildschirm nicht importieren kann.
- **Die Kontoeinrichtung wurde nicht abgeschlossen. Tippe erneut auf Anmelden, um sie fortzusetzen.** oder **Die Kontoeinrichtung wird noch abgeschlossen. Tippe erneut auf Anmelden, um sie zu beenden.** Tippe erneut auf **Anmelden**.
- **Unerwarteter Kontozustand, die Anmeldung wurde gestoppt. Es wurde nichts geändert.** Siehe [Zugriffsprobleme](/docs/troubleshooting/access).

Ohne Verbindung meldet White Noise **Keine Internetverbindung** und bittet dich, die Verbindung wiederherzustellen und es erneut zu versuchen.

## Kontoeinrichtung abschließen

Wenn sich nach der Anmeldung **Konto einrichten** öffnet, prüft White Noise dein Konto in Stufen. Die Fortschrittsleiste zeigt die aktuelle Stufe. Auf der Seite triffst du jeweils eine Entscheidung. Geprüft werden dein Profil, die Liste der Personen, denen du folgst, Lese- und Schreib-Relays, Posteingangs-Relays, die Gerätenutzung und Nachrichtenschlüssel. Du siehst **Dein Konto wird geprüft…**, die aktuelle Stufe (**Stufe X von Y**) und die Anzahl der abgeschlossenen Stufen. Manche Prüfungen dauern länger. Tippe auf **Details**, um unter **Einrichtungsprüfungen** jede Prüfung und ihren Status zu sehen, zum Beispiel **Wartet**, **Wird geprüft**, **Bereit**, **Handlungsbedarf**, **Erneut versuchen**, **Auf Signatur-App warten** oder **Übersprungen**. **Andere Optionen** zeigt weitere Aktionen an.

Wenn eine Entscheidung zu Relays ansteht, tippe auf **Vorgeschlagene Änderungen prüfen** oder **Relays bearbeiten** und prüfe die vorgeschlagenen Lese- und Schreib-Relays. Die Empfehlungen behalten vorhandene Relay-Einträge bei. In einer eigenen Liste entfallen Einträge, die du weglässt. Änderungen können sich auf deine anderen Nostr-Apps auswirken. Prüfe die Listen, bevor du **Änderungen speichern** wählst. Wähle **Vorschlag verwerfen**, wenn du sie nicht veröffentlichen möchtest. Wenn einige Relays nicht nutzbar sind, entfernt **Nicht nutzbare Relays entfernen** sie aus der Liste. Veröffentlicht wird erst beim Speichern.

<figure><a href="/docs/android/setup-relays.svg"><img src="/docs/android/setup-relays.svg" alt="Kontoeinrichtung, Stufe 3 von 6, Lese- und Schreib-Relays, mit Beispiel-Relay-Listen, „Speichern“ und „Vorschlag verwerfen“." loading="lazy" width="360" height="665" /></a><figcaption class="type-small">Prüfe die vorgeschlagenen Lese- und Schreib-Relays und speichere sie dann oder verwirf deine Änderungen. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

Eine Profilentscheidung (**Profil hinzufügen?**) bietet **Profil bearbeiten** oder **Ohne Profil fortfahren** an. Wenn du ein Profil hinzufügst, wird dein Profil auch in anderen Nostr-Apps aktualisiert.

<figure><a href="/docs/android/setup-checklist.svg"><img src="/docs/android/setup-checklist.svg" alt="Kontoeinrichtung bei Stufe 1 von 6, Profil, mit „Ohne Profil fortfahren“ und „Profil bearbeiten“." loading="lazy" width="360" height="380" /></a><figcaption class="type-small">Die Kontoeinrichtung fragt, ob du ein Profil hinzufügen möchtest. Du kannst ohne eines fortfahren und es später hinzufügen. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

Als Nächstes folgt **Chats auf diesem Gerät**. Dort siehst du, ob White Noise Anzeichen dafür gefunden hat, dass du dich schon auf einem anderen Gerät oder in einer anderen App bei diesem Konto angemeldet hast. In diesem Fall kannst du dieses Gerät nach der Anmeldung verknüpfen, um Chats von deinen anderen Geräten zu erhalten. Siehe [Verknüpfte Geräte](/docs/using/devices/android). Wenn White Noise die Prüfung nicht abschließen konnte, weist die App darauf hin, dass Chats in einer anderen App hier nicht automatisch erscheinen. Bestätige, dass du den Hinweis verstanden hast, um fortzufahren.

<figure><a href="/docs/android/setup-device.svg"><img src="/docs/android/setup-device.svg" alt="Kontoeinrichtung, Stufe 5 von 6, Chats auf diesem Gerät, mit dem Hinweis, dass Chats in der anderen App dort bleiben, und Buttons zum Bestätigen und Fortfahren oder für „Details“." loading="lazy" width="360" height="500" /></a><figcaption class="type-small">Gezeigt aus Version 2026.11.17: Die Einrichtung weist darauf hin, dass Chats aus einer anderen App nicht automatisch erscheinen; in 2026.12.18 kannst du dieses Gerät danach verknüpfen. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

Wenn ein Relay nicht erreichbar ist oder ein Signer gebraucht wird, wähle **Anderes Such-Relay versuchen** oder **Signatur-App erneut verbinden**. Wenn die Einrichtung anhält, tippe auf **Prüfungen fortsetzen**. Zum Abbrechen wähle **Einrichtung abbrechen**.

Wenn alle Prüfungen bereit sind, zeigt White Noise **Deine Chats werden geöffnet…**; tippe auf **Chats öffnen**, falls die App wartet. Um vorzeitig aufzuhören, wähle **Später abschließen**: Dein Fortschritt wird gespeichert, und um die Einrichtung abzuschließen, wählst du dieses Konto später erneut aus. Alles, was bereits veröffentlicht wurde, bleibt auf den Relays.

<figure><a href="/docs/android/setup-ready.svg"><img src="/docs/android/setup-ready.svg" alt="Die Meldung „Deine Chats werden geöffnet“ mit einem Button „Chats öffnen“." loading="lazy" width="360" height="135" /></a><figcaption class="type-small">Nach allen sechs Stufen öffnet die Einrichtung deine Chats. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

Wenn White Noise dieses Konto auf einem anderen Gerät gefunden hat, erscheint nach der Einrichtung **Dieses Gerät verknüpfen?** Siehe [Neues Gerät verknüpfen](/docs/using/devices/android#link-a-new-device).

## Entscheiden, ob du Diagnosedaten teilst

Sobald du White Noise verwendest, erscheint in der Chatliste **Hilf uns, Fehler schneller zu beheben**. Tippe auf **Ansehen & teilen**, um **Hilf, White Noise zu verbessern** zu öffnen. Beide Optionen sind zunächst ausgeschaltet:

- **Nutzung teilen**: welche Funktionen verwendet werden und wie schnell sie reagieren.
- **Diagnoseprotokolle teilen**: Protokolle zum Senden, Empfangen und Synchronisieren, die bei der Behebung von Zustellproblemen helfen.

Es gibt keinen Bestätigen-Button. Beim Schließen des Fensters wird deine Auswahl gespeichert; wenn du es schließt, ohne etwas zu wählen, werden beide als aus gespeichert. Nach einer Neuinstallation behält White Noise lokale Diagnoseprotokolle bis zu 24 Stunden lang, ohne sie hochzuladen, bis du antwortest, und das Einschalten von **Diagnoseprotokolle teilen** kann geeignete Protokolle hochladen, die bereits auf dem Gerät liegen (siehe [Wann White Noise zum ersten Mal fragt](/docs/settings/android/diagnostics#when-white-noise-first-asks)). Du kannst das später unter **Einstellungen** > **Datenschutz & Sicherheit** > **Diagnose & Verbesserungen** ändern; siehe [Datenschutz](/docs/using/privacy/android#diagnostics).

## Unfertige Einrichtung wiederherstellen

White Noise bietet zwei Wiederherstellungsoptionen, und keine davon stellt frühere Unterhaltungsverläufe wieder her.

- **Wiederherstellen** erscheint in der Abfrage **Dieses Konto wiederherstellen?**, wenn eine frühere Anmeldung auf halbem Weg stehen geblieben ist. Beim Wiederherstellen wird die unfertige Einrichtung gelöscht und die Anmeldung erneut versucht. Einladungsschlüssel, die bereits veröffentlicht wurden, können auf Relays bleiben. **Abbrechen** schließt die Abfrage und ändert nichts.
- **Einrichtung wiederherstellen** erscheint unter **Anmeldeeinrichtung wiederherstellen?** bei einem gespeicherten Profil, dessen Einrichtung repariert werden muss. Diese Option meldet dieses Profil ab und löscht die Einrichtung, die nicht abgeschlossen wurde; du musst dich also selbst mit dem privaten Schlüssel des Profils erneut anmelden. Alles, was bereits auf Relays veröffentlicht wurde, bleibt dort, und es wird nichts Neues veröffentlicht. White Noise meldet dann **Einrichtung entfernt. Melde dich mit dem privaten Schlüssel dieses Profils erneut an.**

Wenn die Anmeldung wegen eines unerwarteten Kontozustands abbricht, meldet White Noise, dass nichts geändert wurde. Weitere Hilfe findest du unter [Zugriffsprobleme](/docs/troubleshooting/access).
