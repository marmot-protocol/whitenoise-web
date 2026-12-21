# Benachrichtigungen

Lege Desktop-Benachrichtigungen, Töne und Nachrichtenvorschauen in White Noise für Windows und Linux fest.

Die Anleitung folgt der Version `v2026.11.27-build.2` (siehe [Kompatibilität](/docs/compatibility#linux-and-windows)) und gilt für Windows und Linux, sofern nicht anders angegeben. Die Screenshots zeigen die Linux-App in Version `v2026.10.6-build.1` mit Testdaten im Offlinebetrieb. Der Nachrichtenaustausch zwischen verschiedenen Clients und die vollständige Wiederherstellung wurden nicht geprüft.

## Festlegen, was auf deinem Desktop erscheint

> Desktop-Benachrichtigungen werden außerhalb der verschlüsselten Unterhaltung angezeigt. Das Benachrichtigungszentrum oder der Sperrbildschirm deines Desktops kann sie offenlegen. Wenn du Nachrichtenvorschauen ausschaltest, wird der Text im Inhalt ausgeblendet, nicht der Titel der Benachrichtigung.

1. Öffne **Einstellungen > Benachrichtigungen**.
2. Schalte im Abschnitt **Desktop-Benachrichtigungen** den Schalter **Desktop-Benachrichtigungen** ein oder aus.
3. Stelle den Ton unter **Ton für Desktop-Benachrichtigungen** ein.
4. Schalte **Nachrichtenvorschau** aus, damit anstelle des Nachrichtentextes **Neue Nachricht** erscheint.
5. Wähle neben **Testbenachrichtigung senden** die Option **Test senden**, um die Einstellungen für Ton und Vorschau zu prüfen.

Ton, Vorschau und Test funktionieren nur, wenn **Desktop-Benachrichtigungen** eingeschaltet ist. In einer neuen Installation sind Desktop-Benachrichtigungen, Töne und Vorschauen aktiviert. Prüfe sie, bevor du White Noise auf einem gemeinsam genutzten Bildschirm öffnest.

**Nachrichtentöne** unter **Töne in der App** ist ein eigener Schalter für kurze Töne beim Senden, Empfangen oder bei einem Sendefehler. Schalte ihn ebenfalls aus, wenn du diese Töne nicht hören möchtest.

Unter Windows erscheint die Benachrichtigung über ein vorübergehendes White-Noise-Symbol im Infobereich. Dabei ertönt der Windows-Systemton „Stern“. Unter Linux leitet die App die Meldung an den Benachrichtigungsdienst deiner Desktop-Umgebung weiter.

<figure><a href="/docs/linux/notifications.svg"><img src="/docs/linux/notifications.svg" alt="Schalter für Desktop-Benachrichtigungen, Ton und Nachrichtenvorschau mit Test senden in einer früheren Version." loading="lazy" width="1110" height="442" /></a><figcaption class="type-small">Benachrichtigungseinstellungen in einer früheren Version. Die aktuelle Version gruppiert sie unter Desktop-Benachrichtigungen und Töne in der App. Wähle das Bild zum Vergrößern aus.</figcaption></figure>

## Unterhaltung stummschalten

1. Klicke mit der rechten Maustaste auf die Zeile der Unterhaltung in der Chatliste.
2. Wähle **Stummschalten**.
3. Um Hinweise später wiederherzustellen, klicke mit der rechten Maustaste auf die Zeile und wähle **Stummschaltung aufheben**.

Das Stummschalten ändert deine lokale Einstellung, nicht die Mitgliedschaft in der Gruppe oder die Einstellungen anderer Personen. Es ist etwas anderes, als Desktop-Benachrichtigungen für die ganze App auszuschalten.

Die Glocke im Kopfbereich einer Unterhaltung öffnet deren **Erwähnungen**. Zum Stummschalten und Aufheben der Stummschaltung verwende Stummschalten und Stummschaltung aufheben im Menü der Chatliste.

## Verstehen, wann ein Hinweis gesendet wird

Eine eingehende Nachricht kann eine Benachrichtigung auslösen, wenn du gerade einen anderen Chat ansiehst oder die App im Hintergrund läuft. White Noise bleibt stumm, wenn sein Fenster aktiv ist und du die betreffende Unterhaltung bereits geöffnet hast.

Stummgeschaltete Chats, eigene Nachrichten und Nachrichten von blockierten Personen lösen keine Benachrichtigungen aus. Für Bearbeitungen, Reaktionen, Löschungen und Systemmeldungen gibt es keine Benachrichtigung über eine neue Nachricht. Verbundene Konten können im Hintergrund Nachrichten empfangen, während du ein anderes Konto ansiehst.

Desktop-Benachrichtigungen setzen voraus, dass White Noise läuft und das Konto verbunden ist. **Jetzt sperren** beendet den Nachrichtenbetrieb, bis du das Tresor-Passwort erneut eingibst. Bei geschlossener App gibt es keinen Push-Dienst, der dich benachrichtigt.

## Wenn Hinweise oder Töne fehlen

1. Prüfe, ob **Desktop-Benachrichtigungen** aktiviert ist, und wähle **Test senden**. Unter Linux meldet die App, ob der Benachrichtigungsdienst den Test angenommen hat. Unter Windows bittet sie dich, nach der Testbenachrichtigung zu schauen.
2. Prüfe die Benachrichtigungseinstellungen, den Nicht-stören- oder Fokusmodus und die Audioausgabe deines Systems. Diese Einstellungen können eine von White Noise angeforderte Benachrichtigung ausblenden oder stummschalten.
3. Prüfe, ob die Unterhaltung stummgeschaltet ist.
4. Für eine Prüfung mit einer echten Nachricht verlasse die Unterhaltung oder wechsle den Fokus auf ein anderes Fenster. Eine Nachricht, die in der fokussierten, geöffneten Unterhaltung ankommt, löst absichtlich keinen Hinweis aus.
5. Wenn die Nachricht selbst nicht angekommen ist, prüfe neben den Benachrichtigungseinstellungen auch die Verbindung und den Signer-Status.

Wenn das Problem bestehen bleibt, lies [Diagnose und lokale Protokolle](/docs/settings/linux/diagnostics). Entferne vor dem Teilen Nachrichteninhalte und Kontodaten, die du nicht offenlegen möchtest.

## Siehe auch

- [Einstellungen unter Linux und Windows](/docs/settings/linux)
- [Gruppen](/docs/using/groups/linux)
- [Datenschutzeinstellungen](/docs/using/privacy/linux)
