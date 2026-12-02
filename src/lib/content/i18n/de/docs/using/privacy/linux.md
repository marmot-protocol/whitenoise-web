# Datenschutzeinstellungen

Die Datenschutzeinstellungen unter Linux betreffen den Geräte-Tresor, Benachrichtigungen, Netzwerkanfragen und das lokale Blockieren von Kontakten. Verschlüsselte Chats machen weder öffentliche Profilangaben noch heruntergeladene Dateien oder sämtliche App-Einstellungen privat.

Der Text folgt dem [geprüften Linux-Quellcode](/docs/compatibility#linux). Die Screenshots zeigen `v2026.10.6-build.1` mit synthetischen Offline-Daten. Bedienelemente können abweichen; der Nachrichtenaustausch zwischen verschiedenen Apps und die vollständige Wiederherstellung wurden nicht überprüft.

## Geräte-Tresor sperren

Wähle **Jetzt sperren** in der Statusleiste oder drücke **Ctrl+P** und wähle den Befehl in der Befehlspalette. Beim Sperren werden die Verbindungen der Laufzeitumgebung geschlossen, der Tresorschlüssel und der Sitzungsstatus gelöscht, und du kehrst zur Passwortabfrage zurück, ohne das Fenster zu schließen. Gib dein Tresor-Passwort ein und wähle **Entsperren**, um die Verbindung wiederherzustellen.

Ein Konto mit Remote-Signer wird beim Sperren oder Neustarten getrennt, ohne dass du dich abmeldest. Sein privater Identitätsschlüssel bleibt im Signer; der Geräte-Tresor enthält die gespeicherten Client-Sitzungsschlüssel und lokalen Schlüssel.

**In den Tray schließen** blendet das Fenster nur aus. Das ist keine Tresor-Sperre. Diese Anleitungen belegen unter Linux weder eine automatische Sperre bei Inaktivität noch eine Entsperrung per Biometrie noch eine Sperre gegen Screenshots. Nutze zusätzlich die Bildschirmsperre deines Desktops, wenn du den Computer verlässt.

Bewahre das Tresor-Passwort sicher auf. Es gibt keine Möglichkeit, das Passwort wiederherzustellen, ohne die verschlüsselten Geheimnisse zu verlieren. Lies [Dein Konto sichern und wiederherstellen](/docs/using/recovery/linux), bevor du das Gerät wechselst oder ein Zurücksetzen nutzt, bei dem Daten verloren gehen.

## Verstehen, was lokal gespeichert wird

Der Tresor schützt Kontogeheimnisse und einen Schlüssel für verschlüsselte lokale Speicher wie die Sendewarteschlange und den Medien-Cache. Er ist keine Verschlüsselung des ganzen Ordners. Der geprüfte Client schreibt Einstellungen, darunter Entwürfe, private Spitznamen und den Blockierstatus, in eine separate JSON-Einstellungsdatei; auch die IDs ausgeblendeter Nachrichten werden getrennt gespeichert. Gehe nicht davon aus, dass diese Dateien durch das Tresor-Passwort geschützt sind.

Dateien, die du bewusst speicherst oder exportierst, liegen ebenfalls außerhalb dieses Schutzes. Schütze dein Linux-Konto und deinen Speicher und prüfe Backups, bevor du sie teilst. **Einstellungen > Speicher > Speicherort** zeigt den Datenordner der App, nicht jede separate Konfigurationsdatei.

## Automatische Link-Anfragen begrenzen

Öffne **Einstellungen > Erweitert > Datenschutz** und schalte **Linkvorschauen** aus, wenn Nachrichten-Links nicht automatisch abgerufen werden sollen. Die Einstellung ist standardmäßig eingeschaltet. Vorschau-Hosts können deine IP-Adresse sehen, und dieser Schalter stoppt neue automatische Vorschauen, macht frühere Anfragen aber nicht rückgängig. Er stoppt keine Anhang-Downloads.

Beim Öffnen eines Nachrichten-Links kann **Diesen Link öffnen?** mit der Website und der vollständigen URL erscheinen, bevor er an deinen Browser übergeben wird. Prüfe beides, bevor du **Öffnen** wählst. Mit **Links zu dieser Website immer öffnen** entfällt die spätere Bestätigung für genau diese Website. Entferne eine Website unter **Vertrauenswürdige Websites** oder nutze **Alle vergessen** und dann **Bestätigen: alle vergessen**, um die Bestätigung für die Liste wiederherzustellen.

Die Bestätigung beim Öffnen von Links verhindert keine automatischen Vorschauanfragen. Schalte Vorschauen separat aus, wenn das dein Ziel ist.

<figure><a href="/docs/linux/privacy.svg"><img src="/docs/linux/privacy.svg" alt="Der Reiter „Datenschutz“ mit eingeschalteten Linkvorschauen und ausgeschaltetem „Nutzung und Diagnose teilen“." loading="lazy" width="1036" height="356" /></a><figcaption class="type-small">Linkvorschauen und das Teilen von Diagnosedaten sind getrennte Einstellungen. Vorschau-Hosts können deine IP-Adresse erhalten. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

## Standortkarten

Die erste Standortkarte fragt, bevor sie Kartendaten lädt. Unter **Erweitert > Datenschutz > Location maps** (Standortkarten) kannst du diese Auswahl später ändern. Die Kartenkacheln kommen von OpenStreetMap, und Nominatim erhält für Ortsnamen auf drei Nachkommastellen gerundete Koordinaten. Wenn du Linkvorschauen ausschaltest, werden auch diese Karten ausgeblendet.

**Open locations in** (Standorte öffnen in) wählt OpenStreetMap, Apple Maps, Kagi Maps oder Google Maps für den externen Link der Karte. Beim Öffnen dieses Links wird der Standort an die gewählte Website gesendet; die Karte selbst nutzt weiterhin OpenStreetMap. Die geprüfte Linux-App zeigt empfangene Standorte an, teilt aber nicht deinen aktuellen Standort.

## Benachrichtigungsvorschauen

Öffne **Einstellungen > Benachrichtigungen** und schalte **Nachrichtenvorschau anzeigen** aus, um den Inhalt durch **Neue Nachricht** zu ersetzen. Der Titel der Benachrichtigung wird weiterhin an den Desktop übergeben; das ist also kein Modus für anonyme Benachrichtigungen. Schalte **Desktop-Benachrichtigungen** aus, wenn diese Offenlegung nicht passt, und prüfe auch die Benachrichtigungs- und Sperrbildschirm-Einstellungen deines Desktops.

Blockierte Absender und stummgeschaltete Unterhaltungen lösen keine normalen Benachrichtigungen über neue Nachrichten aus. Die weiteren Bedingungen findest du unter [Benachrichtigungen](/docs/using/notifications/linux).

## Kontakt blockieren

1. Öffne die Kontakt-/Profilseite der Person.
2. Wähle **Blockieren**, lies **Diesen Kontakt blockieren?** und bestätige dann mit **Blockieren**.

Das Blockieren ist lokal: Es wird nichts veröffentlicht. Ihre Nachrichten werden hinter einem Anzeigen-Bedienelement eingeklappt, der Verlauf bleibt erhalten, und ein direkter Chat mit ihr hat kein Eingabefeld mehr. Du kannst auf ihrer Seite oder im direkten Chat **Blockierung aufheben** wählen, um wieder Nachrichten zu schreiben. Dadurch wird die Person nicht aus gemeinsamen Gruppen entfernt, und Kopien von Nachrichten auf anderen Geräten werden nicht gelöscht.

Linux bietet in diesen Einstellungen nicht den mobilen Ablauf **Block and Report** (Blockieren und melden). Siehe [Kontakte](/docs/using/contacts/linux), um eine Person zu finden und deine lokalen Bezeichnungen zu verwalten.

## Grenzen von Proxy und Diagnose

Unter **Netzwerk & Relays** gibt es **Use a SOCKS5 proxy** (SOCKS5-Proxy verwenden). Speichere die Änderungen und starte neu, um sie anzuwenden. Relay-Namen werden über den Proxy aufgelöst, Prüfungen von Medien-Hosts nutzen aber weiterhin lokales DNS. Externe Browser und andere Apps nutzen diese Einstellung nicht. Betrachte den Schalter nicht als geräteweite Anonymitätsgarantie.

**Nutzung und Diagnose teilen** und **Audit-Protokolle** sind getrennte Opt-in-Einstellungen, die beide zunächst ausgeschaltet sind. Metriken können eine Installationskennung, App- und Geräteangaben und Relay-Bezeichnungen enthalten, und ihr Collector erhält deine IP-Adresse. Audit-Protokolle enthalten Diagnoseaktivität und gehashte Kennungen. Die Aufbewahrung auf Linux-Servern und das Übertragungsverhalten des Audit-Trackers sind durch diese Anleitungen nicht belegt; siehe [Linux-Diagnose und lokale Protokolle](/docs/settings/linux/diagnostics), bevor du Protokolle aktivierst oder teilst.

Dein Nostr-Profil und dein Profilbild sind öffentlich. Verwende einen Namen und ein Foto, die du ohne Bedenken veröffentlichen kannst; Anhänge in verschlüsselten Chats gehen einen anderen Weg. Siehe [Dein Profil](/docs/using/profiles/linux) und die [Datenschutzerklärung](/privacy).
