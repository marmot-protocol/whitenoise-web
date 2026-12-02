# White Noise installieren und einrichten

White Noise für Android läuft ab Android 11. Nach der Installation kannst du ein neues Profil erstellen oder dich mit einer vorhandenen Nostr-Identität anmelden.

## App herunterladen

1. Unter Android empfehlen wir, White Noise über [Zapstore](https://zapstore.dev/apps/dev.ipf.whitenoise.android) zu installieren.
2. Wähle im White-Noise-Eintrag **Herunterladen** und folge den Installationshinweisen von Zapstore. Wenn Zapstore für dein Telefon keine passende Version hat, nutze eine andere Download-Möglichkeit.
3. Wenn du lieber Google Play nutzt oder von GitHub herunterlädst, findest du diese Möglichkeiten unter [Download](/download).
4. Öffne White Noise, um zum Begrüßungsbildschirm zu gelangen.

**Erwartetes Ergebnis:** Der Begrüßungsbildschirm zeigt **Registrieren** und **Anmelden**. Wenn die App ein Verbindungsproblem meldet, verbinde dich mit WLAN oder mobilen Daten und tippe auf **Erneut versuchen**.

<figure><a href="/docs/android/welcome.svg"><img src="/docs/android/welcome.svg" alt="Begrüßungsbildschirm mit den Auswahlmöglichkeiten „Anmelden“ und „Registrieren“." loading="lazy" width="360" height="160" /></a><figcaption class="type-small">Wähle „Registrieren“ für ein neues Profil oder „Anmelden“ für eine vorhandene Identität. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

## Neues Profil erstellen

**Bevor du dich registrierst: Dein Profil ist öffentlich.** Alle im Netzwerk können die Angaben sehen, die du veröffentlichst, auch dein Foto. Erwäge daher, statt deines echten Namens einen Spitznamen zu verwenden.

1. Tippe auf dem Begrüßungsbildschirm auf **Registrieren**, um das Formular **Registrieren** zu öffnen.
2. Prüfe den unter **Name** eingetragenen Namen, den andere sehen. White Noise trägt einen generierten Namen ein. Bearbeite ihn oder tippe auf **Namen vorschlagen**, um einen anderen zu erhalten. Wenn du das Feld leerst, veröffentlicht White Noise einen generierten Namen.
3. Wenn du möchtest, füge einen Text unter **Über mich** hinzu oder tippe auf **Foto hinzufügen** und wähle **Fotos auswählen** oder **Dateien auswählen**. **Bild im Web suchen** sendet deine Suche und deine IP-Adresse an DuckDuckGo und an die Bild-Hosts; wähle daher ein Bild von deinem Gerät, um das zu vermeiden. Mit **Foto ändern** oder **Foto entfernen** passt du es an.
4. Tippe auf **Registrieren** und warte, während White Noise **Identität wird erstellt**, **Wird hochgeladen …** und **Profil wird veröffentlicht…** anzeigt.

<figure><a href="/docs/android/sign-up.svg"><img src="/docs/android/sign-up.svg" alt="Registrierungsformular mit „Foto hinzufügen“ und einem leeren Feld „Name“." loading="lazy" width="360" height="365" /></a><figcaption class="type-small">Füge ein Profilfoto hinzu, wenn du möchtest, und gib dann den Namen ein, den andere sehen. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

Wenn das Erstellen der Identität stoppt, prüfe deine Verbindung und tippe erneut auf **Registrieren**. Wenn deine Identität erstellt wurde, aber der Foto-Upload oder das Veröffentlichen des Profils auf halbem Weg stehen geblieben ist, tippe auf **Erneut versuchen**; dabei bleibt dieselbe Identität erhalten. Du kannst auch **Ohne diese Änderungen fortfahren** wählen, wodurch die Identität erhalten bleibt; bearbeite dein Profil später unter [Profile](/docs/using/profiles/android).

## Mit einer vorhandenen Identität anmelden

Für ein verschlüsseltes Backup folge zuerst [Import eines verschlüsselten Backups](/docs/settings/identity#encrypted-backup-import).

Eine Nostr-Identität hat zwei Schlüssel: Dein öffentlicher Schlüssel (npub) ist die Adresse, die du mit anderen teilst, und mit deinem privaten Schlüssel (nsec) meldest du dich an. Halte deinen nsec geheim, denn jeder, der ihn hat, kann in deinem Namen handeln.

1. Tippe auf dem Begrüßungsbildschirm auf **Anmelden**, um das Formular für den privaten Schlüssel zu öffnen.
2. Füge deinen nsec in **Privaten Schlüssel eingeben** ein oder tippe ihn ein. Um ihn stattdessen zu scannen, tippe auf **QR-Code scannen** und erlaube den Kamerazugriff.
3. Tippe auf **Anmelden** und warte, während **Anmeldung…** angezeigt wird. White Noise schließt dann die Einrichtung deines Kontos ab. Wenn die Anmeldung gelingt, werden das Schlüsselfeld und die Zwischenablage geleert.

<figure><a href="/docs/android/sign-in.svg"><img src="/docs/android/sign-in.svg" alt="Anmeldeformular mit einem leeren Feld für den privaten Schlüssel und einem Button für den QR-Scanner." loading="lazy" width="360" height="235" /></a><figcaption class="type-small">Das Feld für den privaten Schlüssel nimmt deinen nsec an. Der QR-Button öffnet den Scanner. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

**Mit Amber anmelden** erscheint nur, wenn die Signer-App Amber installiert ist. Tippe darauf, genehmige die Identitätsanfrage in deinem Signer (Schritt 1 von 2) und signiere dann den Identitätsnachweis (Schritt 2 von 2). Wenn Amber meldet, dass die Anmeldung abgebrochen wurde, beginne erneut auf dem Begrüßungsbildschirm.

Wenn auf diesem Gerät gespeicherte Profile vorhanden sind, bietet der Begrüßungsbildschirm **Weiter als** mit einem Profilnamen oder **Profil auswählen** an.

Meldungen bei der Anmeldung und was du tun kannst:

- **Das ist ein öffentlicher Schlüssel. Gib deinen geheimen Schlüssel (nsec) ein, um dich anzumelden.** Ersetze die npub durch deinen nsec.
- **Das sieht nicht wie ein gültiger nsec- oder npub-Schlüssel aus.** Prüfe die Eingabe auf Tippfehler oder fehlende Zeichen.
- **Anmeldung mit diesem Schlüssel fehlgeschlagen. Bitte prüfen und erneut versuchen.** Das erscheint auch bei einem verschlüsselten Schlüssel, der mit `ncryptsec1` beginnt und den dieser Bildschirm nicht importieren kann.
- **Die Kontoeinrichtung wurde nicht abgeschlossen. Tippe erneut auf Anmelden, um sie fortzusetzen.** oder **Die Kontoeinrichtung wird noch abgeschlossen. Tippe erneut auf Anmelden, um sie zu beenden.** Tippe erneut auf **Anmelden**.
- **Unerwarteter Kontozustand, die Anmeldung wurde gestoppt. Es wurde nichts geändert.** Siehe [Zugriffsprobleme](/docs/troubleshooting/access).

Ohne Verbindung meldet White Noise **Keine Internetverbindung** und bittet dich, die Verbindung wiederherzustellen und es erneut zu versuchen.

## Kontoeinrichtung abschließen

Wenn **Konto einrichten** nach der Anmeldung geöffnet bleibt, prüft White Noise dein Konto in Stufen. Die Fortschrittsleiste zeigt die aktuelle Stufe, und die Seite zeigt jeweils nur eine Entscheidung. Die Prüfungen betreffen dein Profil, deine Follow-Liste, Lese- und Schreib-Relays, Posteingangs-Relays, die Gerätenutzung und Nachrichtenschlüssel. Du siehst **Dein Konto wird geprüft…**, die aktuelle Stufe (**Stufe X von Y**) und wie viele Stufen abgeschlossen sind. Manche Prüfungen dauern länger. Tippe auf **Details**, um jede Prüfung unter **Einrichtungsprüfungen** zu sehen, mit einem Status wie **Wartet**, **Wird geprüft**, **Bereit**, **Handlungsbedarf**, **Erneut versuchen**, **Auf Signatur-App warten** oder **Übersprungen**. **Andere Optionen** listet weitere Aktionen auf.

Wenn eine Relay-Entscheidung erscheint, tippe auf **Vorgeschlagene Änderungen prüfen** oder **Relays prüfen** und sieh dir dann die vorgeschlagenen Lese- und Schreiblisten an. Empfehlungen behalten vorhandene Relay-Einträge bei, während eine eigene Liste Einträge entfernt, die du weglässt. Änderungen können sich auf deine anderen Nostr-Apps auswirken; prüfe die Listen daher, bevor du **Speichern** wählst. Wähle **Vorschlag verwerfen**, wenn du sie nicht veröffentlichen möchtest.

<figure><a href="/docs/android/setup-relays.svg"><img src="/docs/android/setup-relays.svg" alt="Kontoeinrichtung, Stufe 3 von 6, Lese- und Schreib-Relays, mit Beispiel-Relay-Listen, „Speichern“ und „Vorschlag verwerfen“." loading="lazy" width="360" height="665" /></a><figcaption class="type-small">Prüfe die vorgeschlagenen Lese- und Schreib-Relays und speichere sie dann oder verwirf deine Änderungen. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

Eine Profilentscheidung (**Profil hinzufügen?**) bietet **Profil bearbeiten** oder **Ohne Profil fortfahren** an. Wenn du ein Profil hinzufügst, wird dein Profil auch in anderen Nostr-Apps aktualisiert.

<figure><a href="/docs/android/setup-checklist.svg"><img src="/docs/android/setup-checklist.svg" alt="Kontoeinrichtung bei Stufe 1 von 6, Profil, mit „Ohne Profil fortfahren“ und „Profil bearbeiten“." loading="lazy" width="360" height="380" /></a><figcaption class="type-small">Die Kontoeinrichtung fragt, ob du ein Profil hinzufügen möchtest. Du kannst ohne eines fortfahren und es später hinzufügen. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

Als Nächstes folgt **Chats auf diesem Gerät** (auch als **Ein Telefon pro Konto** angezeigt). Chats werden nicht zwischen Telefonen synchronisiert; nutze dieses Konto daher immer nur auf einem Telefon. Wenn White Noise Nachrichtenschlüssel aus einer anderen App oder von einem anderen Gerät findet, bekommt dieses Gerät eigene, getrennte Chats; die Chats in der anderen App bleiben dort, und ein neuer Chat mit dir kann in jeder der beiden Apps ankommen. Wenn die Prüfung nicht möglich ist, sagt die App das und gibt dieselbe Warnung aus. Lies die Warnung und tippe dann auf den Button, mit dem du bestätigst, dass du sie verstanden hast, um fortzufahren.

<figure><a href="/docs/android/setup-device.svg"><img src="/docs/android/setup-device.svg" alt="Kontoeinrichtung, Stufe 5 von 6, Chats auf diesem Gerät, mit dem Hinweis, dass Chats in der anderen App dort bleiben, und Buttons zum Bestätigen und Fortfahren oder für „Details“." loading="lazy" width="360" height="500" /></a><figcaption class="type-small">Die Einrichtung erklärt, dass dieses Gerät eigene Chats behält, wenn das Konto bereits Nachrichtenschlüssel aus einer anderen App oder von einem anderen Gerät hat. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

Wenn ein Relay nicht erreichbar ist oder ein Signer gebraucht wird, wähle **Anderes Such-Relay versuchen** oder **Signatur-App erneut verbinden**. Wenn die Einrichtung anhält, tippe auf **Prüfungen fortsetzen**. Zum Abbrechen wähle **Einrichtung abbrechen**.

Wenn alle Prüfungen bereit sind, zeigt White Noise **Deine Chats werden geöffnet…**; tippe auf **Chats öffnen**, falls die App wartet. Um vorzeitig aufzuhören, wähle **Später abschließen**: Dein Fortschritt wird gespeichert, und um die Einrichtung abzuschließen, wählst du dieses Konto später erneut aus. Alles, was bereits veröffentlicht wurde, bleibt auf den Relays.

<figure><a href="/docs/android/setup-ready.svg"><img src="/docs/android/setup-ready.svg" alt="Die Meldung „Deine Chats werden geöffnet“ mit einem Button „Chats öffnen“." loading="lazy" width="360" height="135" /></a><figcaption class="type-small">Nach allen sechs Stufen öffnet die Einrichtung deine Chats. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

## Entscheiden, ob du Diagnosedaten teilst

Nachdem die Einrichtung abgeschlossen ist, erscheint **Hilf, White Noise zu verbessern** über deinen Chats mit zwei Schaltern, die beide aus sind, bis du sie einschaltest:

- **Nutzung teilen**: Nutzung von Funktionen und App-Leistung.
- **Diagnoseprotokolle teilen**: technische Daten zum Nachrichtenversand.

Es gibt keinen Bestätigen-Button. Beim Schließen des Fensters wird deine Auswahl gespeichert; wenn du es schließt, ohne etwas zu wählen, werden beide als aus gespeichert. Du kannst das später unter **Einstellungen** > **Datenschutz & Sicherheit** > **Diagnose & Verbesserungen** ändern; siehe [Datenschutz](/docs/using/privacy/android#diagnostics).

## Unfertige Einrichtung wiederherstellen

White Noise bietet zwei Wiederherstellungsoptionen, und keine davon stellt frühere Unterhaltungsverläufe wieder her.

- **Wiederherstellen** erscheint in der Abfrage **Dieses Konto wiederherstellen?**, wenn eine frühere Anmeldung auf halbem Weg stehen geblieben ist. Beim Wiederherstellen wird die unfertige Einrichtung gelöscht und die Anmeldung erneut versucht. Einladungsschlüssel, die bereits veröffentlicht wurden, können auf Relays bleiben. **Abbrechen** schließt die Abfrage und ändert nichts.
- **Einrichtung wiederherstellen** erscheint unter **Anmeldeeinrichtung wiederherstellen?** bei einem gespeicherten Profil, dessen Einrichtung repariert werden muss. Diese Option meldet dieses Profil ab und löscht die Einrichtung, die nicht abgeschlossen wurde; du musst dich also selbst mit dem privaten Schlüssel des Profils erneut anmelden. Alles, was bereits auf Relays veröffentlicht wurde, bleibt dort, und es wird nichts Neues veröffentlicht. White Noise meldet dann **Einrichtung entfernt. Melde dich mit dem privaten Schlüssel dieses Profils erneut an.**

Wenn die Anmeldung wegen eines unerwarteten Kontozustands abbricht, meldet White Noise, dass nichts geändert wurde. Weitere Hilfe findest du unter [Zugriffsprobleme](/docs/troubleshooting/access).
