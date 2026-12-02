# Benachrichtigungen

Steuere Desktop-Hinweise, Töne und Nachrichtenvorschauen in White Noise für Linux.

Der Text folgt dem [geprüften Linux-Quellcode](/docs/compatibility#linux). Die Screenshots zeigen `v2026.10.6-build.1` mit synthetischen Offline-Daten. Bedienelemente können abweichen; der Nachrichtenaustausch zwischen verschiedenen Apps und die vollständige Wiederherstellung wurden nicht überprüft.

## Festlegen, was auf deinem Desktop erscheint

> Desktop-Benachrichtigungen werden außerhalb der verschlüsselten Unterhaltung angezeigt. Das Benachrichtigungszentrum oder der Sperrbildschirm deines Desktops kann sie offenlegen. Wenn du Nachrichtenvorschauen ausschaltest, wird der Text im Inhalt ausgeblendet, nicht der Titel der Benachrichtigung.

1. Öffne **Einstellungen > Benachrichtigungen**.
2. Schalte unter **Eingehende Nachrichten** mit **Desktop-Benachrichtigungen** Nachrichtenhinweise ein oder aus.
3. Lege mit **Ton abspielen** den Ton der Benachrichtigung fest.
4. Schalte **Nachrichtenvorschau anzeigen** aus, wenn im Text der Benachrichtigung **Neue Nachricht** statt des Nachrichtentexts stehen soll.
5. Nutze **Test senden** unter **Testbenachrichtigung senden**, um den aktuellen Ton und die Vorschau-Auswahl zu prüfen.

Der Test-Button sendet einen Hinweis auch dann, wenn Desktop-Benachrichtigungen aus sind, damit du den Hinweis ansehen kannst, bevor du sie aktivierst. Nachrichtenvorschauen und Benachrichtigungstöne sind in einer neuen Konfiguration zunächst eingeschaltet; prüfe sie, bevor du White Noise auf einem geteilten Bildschirm nutzt.

**Oberflächentöne** ist ein separater Schalter für kurze Töne, wenn eine Nachricht gesendet wird, ankommt oder nicht gesendet werden kann. Schalte ihn ebenfalls aus, wenn diese App-Töne stumm sein sollen.

<figure><a href="/docs/linux/notifications.svg"><img src="/docs/linux/notifications.svg" alt="Schalter für Desktop-Benachrichtigung, Ton und Nachrichtenvorschau mit dem Button „Test senden“." loading="lazy" width="1110" height="442" /></a><figcaption class="type-small">Desktop-Hinweise, Benachrichtigungstöne, Oberflächentöne und Nachrichtenvorschauen haben getrennte Schalter. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

## Unterhaltung stummschalten

1. Klicke mit der rechten Maustaste auf die Zeile der Unterhaltung in der Chatliste.
2. Wähle **Stummschalten**.
3. Um Hinweise später wiederherzustellen, klicke mit der rechten Maustaste auf die Zeile und wähle **Stummschaltung aufheben**.

Das Stummschalten ändert deine lokale Einstellung, nicht die Mitgliedschaft in der Gruppe oder die Einstellungen anderer Personen. Es ist etwas anderes, als Desktop-Benachrichtigungen für die ganze App auszuschalten.

Die Glocke in der Kopfzeile einer Unterhaltung öffnet ihren Erwähnungs-Eingang; sie ist nicht der Schalter zum Stummschalten. Nutze das Menü der Chatliste für „Stummschalten“ und „Stummschaltung aufheben“.

## Verstehen, wann ein Hinweis gesendet wird

Eine eingehende Nachricht kann einen Hinweis auslösen, wenn du einen anderen Chat ansiehst oder die App im Hintergrund ist. White Noise unterdrückt den Hinweis, wenn sein Fenster den Fokus hat und du diese Unterhaltung bereits ansiehst.

Stummgeschaltete Chats, deine eigenen Nachrichten und Nachrichten von Personen, die du blockiert hast, lösen keine Desktop-Hinweise aus. Bearbeitungen, Reaktionen, Löschungen und Systemzeilen sind keine Hinweise auf neue Nachrichten. Verbundene Konten können im Hintergrund Nachrichten empfangen, auch wenn du gerade ein anderes Konto ansiehst.

Desktop-Hinweise setzen voraus, dass die App und ihre Kontoverbindung laufen. Wenn du White Noise sperrst, wird die Laufzeitumgebung für Nachrichten beendet, bis du die App wieder entsperrst; das ist kein mobiler Push-Benachrichtigungsdienst, der unabhängig von der App funktioniert.

## Wenn Hinweise oder Töne fehlen

1. Klicke auf **Test senden**. Der Test prüft die Desktop-Anzeige und die aktuelle Auswahl für Vorschau und Ton, ohne dass eine neue Nachricht nötig ist.
2. Prüfe die Benachrichtigungseinstellungen deines Desktops, den Modus „Nicht stören“ und die Audioausgabe. Die Desktop-Richtlinie kann einen Hinweis ausblenden oder stummschalten, auch wenn White Noise einen anfordert.
3. Stelle sicher, dass die Unterhaltung nicht stummgeschaltet ist und Desktop-Benachrichtigungen aktiviert sind.
4. Für eine Prüfung mit einer echten Nachricht verlasse die Unterhaltung oder wechsle den Fokus auf ein anderes Fenster. Eine Nachricht, die in der fokussierten, geöffneten Unterhaltung ankommt, löst absichtlich keinen Hinweis aus.
5. Wenn die Nachricht selbst nicht angekommen ist, prüfe die Verbindung und den Signer-Status und nicht nur die Benachrichtigungsschalter.

Wenn das Problem bleibt, nutze [Linux-Diagnose und lokale Protokolle](/docs/settings/linux/diagnostics). Entferne Nachrichteninhalte und Kontodetails, die du nicht preisgeben möchtest, bevor du Protokolle teilst.

## Siehe auch

- [Linux-Einstellungen](/docs/settings/linux)
- [Gruppen](/docs/using/groups/linux)
- [Datenschutzeinstellungen](/docs/using/privacy/linux)
