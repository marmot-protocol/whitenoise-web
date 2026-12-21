# Datenschutzeinstellungen

Die Datenschutzeinstellungen von White Noise für Windows und Linux umfassen den Geräte-Tresor, Benachrichtigungen, Netzwerkanfragen und die lokale Kontaktsperre. Die Verschlüsselung der Chats schützt Nachrichteninhalte. Das öffentliche Profil, heruntergeladene Dateien und einige App-Einstellungen fallen nicht unter diesen Schutz.

Die Anleitung folgt der Version `v2026.11.27-build.2` (siehe [Kompatibilität](/docs/compatibility#linux-and-windows)) und gilt für Windows und Linux, sofern nicht anders angegeben. Die Screenshots zeigen die Linux-App in Version `v2026.10.6-build.1` mit Testdaten im Offlinebetrieb. Der Nachrichtenaustausch zwischen verschiedenen Clients und die vollständige Wiederherstellung wurden nicht geprüft.

## Geräte-Tresor sperren

Wähle **Jetzt sperren** in der Statusleiste, im Menü der Chatliste oder in der Befehlsliste, die du mit **Ctrl+P** öffnest. Beim Sperren werden die Verbindungen der App geschlossen und der Tresorschlüssel und der Sitzungszustand aus dem Arbeitsspeicher entfernt. Das Fenster bleibt auf dem Passwortbildschirm geöffnet. Gib zum Wiederverbinden das Tresor-Passwort ein.

Beim Sperren oder Neustart von White Noise wird ein Konto mit Remote-Signer getrennt. Der private Schlüssel der Identität bleibt im Signer. Der Geräte-Tresor enthält die gespeicherten Client-Sitzungsschlüssel und die lokalen Schlüssel.

**In den Tray schließen** blendet das Fenster nur aus. Der Tresor bleibt geöffnet. Diese Anleitungen behandeln weder automatisches Sperren bei Inaktivität noch biometrische Anmeldung oder das Blockieren von Screenshots. Sperre deshalb auch den Bildschirm deines Computers, wenn du ihn verlässt.

Bewahre das Tresor-Passwort sicher auf. Wenn du es vergisst, musst du den Tresor und die darin verschlüsselten Geheimnisse löschen. Lies [Dein Konto sichern und wiederherstellen](/docs/using/recovery/linux), bevor du das Gerät wechselst oder die App unter Verlust der Daten zurücksetzt.

## Verstehen, was lokal gespeichert wird

Der Tresor schützt Kontogeheimnisse und einen Schlüssel für verschlüsselte lokale Speicher wie die Sendewarteschlange und den Medien-Cache. Verschlüsselt sind diese Speicher, aber nicht der ganze Ordner. White Noise legt Einstellungen, Entwürfe, private Spitznamen und den Blockierstatus in einer eigenen Einstellungsdatei ab. Die Kennungen ausgeblendeter Nachrichten werden ebenfalls separat gespeichert. Diese Dateien sind nicht durch das Tresor-Passwort geschützt.

Auch Dateien, die du selbst speicherst oder exportierst, fallen nicht unter diesen Schutz. Schütze dein Benutzerkonto und deinen Speicher und prüfe Backups, bevor du sie teilst. **Einstellungen > Datenschutz & Speicher > Datenordner** zeigt den Datenordner der App. Unter Linux sind möglicherweise nicht alle separaten Konfigurationsdateien dort zu finden.

Unter Windows ist `%LOCALAPPDATA%\whitenoise` der Datenordner für das Installationsprogramm und die portable ZIP-Datei. Wenn du White Noise deinstallierst oder Setup erneut ausführst, wird der Inhalt des Ordners gelöscht. Lies zuerst die Warnung unter [White Noise installieren und einrichten](/docs/get-started/install/linux#windows).

## Automatische Link-Anfragen begrenzen

Öffne **Einstellungen > Verbindung** und schalte **Linkvorschauen** aus, wenn Links in Nachrichten nicht automatisch abgerufen werden sollen. Die Option ist standardmäßig an. Die Anbieter der Vorschauen können deine IP-Adresse sehen. Das Ausschalten verhindert nur neue automatische Vorschauen. Frühere Anfragen sowie Anhang-Downloads bleiben unberührt.

Beim Öffnen eines Nachrichten-Links kann **Diesen Link öffnen?** mit der Website und der vollständigen URL erscheinen, bevor er an deinen Browser übergeben wird. Prüfe beides, bevor du **Öffnen** wählst. Mit **Links zu dieser Website immer öffnen** entfällt die spätere Bestätigung für genau diese Website. Entferne eine Website unter **Vertrauenswürdige Websites** oder nutze **Alle vergessen** und dann **Bestätigen: alle vergessen**, um die Bestätigung für die Liste wiederherzustellen.

Die Bestätigung beim Öffnen eines Links unterbindet keine automatischen Vorschauanfragen. Schalte dazu die Vorschauen separat aus.

<figure><a href="/docs/linux/privacy.svg"><img src="/docs/linux/privacy.svg" alt="Datenschutz-Ansicht in einer früheren Version mit aktivierten Linkvorschauen und deaktiviertem Teilen von Nutzungs- und Diagnosedaten." loading="lazy" width="1036" height="356" /></a><figcaption class="type-small">Linkvorschauen und das Teilen von Diagnosedaten in einer früheren Version. In der aktuellen Version findest du Linkvorschauen unter Einstellungen > Verbindung. Die Freigabe von Diagnosedaten steht unter Einstellungen > Datenschutz &amp; Speicher. Wähle das Bild zum Vergrößern aus.</figcaption></figure>

<a id="location-cards"></a>

## Standorte

Die erste Standortkarte fragt nach, bevor sie Kartendaten lädt. Unter **Einstellungen > Verbindung > Standortkarten** änderst du die Auswahl später. OpenStreetMap liefert die Kartenbilder und sieht deine IP-Adresse und den angezeigten Kartenausschnitt. Nominatim erhält die auf etwa 100 m gerundete Position für Ortsnamen. Wenn du **Linkvorschauen** ausschaltest, verschwinden auch diese Karten.

Unter **Standorte öffnen in** wählst du OpenStreetMap, Apple Maps, Kagi Maps oder Google Maps für den externen Link einer Karte. Wenn du den Link öffnest, wird die Position an den gewählten Anbieter gesendet. Die Karte selbst nutzt weiterhin OpenStreetMap.

Mit **Standort senden** unter **Weitere Werkzeuge** im Nachrichtenfeld kannst du einen Punkt auf der Karte an den Chat senden. Erst wenn du **Standort senden** wählst, wird etwas gesendet. Unter Linux fragt **Aktuellen Standort verwenden** dein System nach deiner Position. Unter Windows meldet die App, dass sie deinen Standort nicht abrufen konnte. Setze dort die Markierung selbst.

## Benachrichtigungsvorschauen

Öffne **Einstellungen > Benachrichtigungen** und schalte **Nachrichtenvorschau** aus, damit anstelle des Texts **Neue Nachricht** angezeigt wird. Der Titel der Benachrichtigung wird weiterhin an deine Desktop-Umgebung übermittelt. Schalte **Desktop-Benachrichtigungen** aus, wenn du auch den Titel verbergen willst, und prüfe die Benachrichtigungs- und Sperrbildschirm-Einstellungen deines Systems.

Blockierte Absender und stummgeschaltete Unterhaltungen lösen keine Benachrichtigungen aus. Weitere Bedingungen stehen unter [Benachrichtigungen](/docs/using/notifications/linux).

## Kontakt blockieren

1. Öffne die Kontaktseite der Person.
2. Wähle **Blockieren**, lies **Diesen Kontakt blockieren?** und bestätige dann mit **Blockieren**.

Die Blockierung gilt lokal und veröffentlicht nichts. Die Nachrichten der Person bleiben ausgeblendet, bis du sie einblendest. In einem direkten Chat mit ihr verschwindet das Nachrichtenfeld. Der Verlauf bleibt erhalten. Wähle auf ihrer Kontaktseite oder im direkten Chat **Blockierung aufheben**, um wieder Nachrichten auszutauschen. Die Person bleibt in gemeinsamen Gruppen und Nachrichtenkopien auf anderen Geräten bleiben erhalten.

Der Ablauf **Blockieren und melden** aus den mobilen Apps ist in der Desktop-App nicht verfügbar. Siehe [Kontakte](/docs/using/contacts/linux) zum Finden von Personen und Verwalten deiner lokalen Bezeichnungen.

## Grenzen von Proxy und Diagnose

Unter **Einstellungen > Verbindung > SOCKS5-Proxy** findest du **SOCKS5-Proxy verwenden**. Speichere Änderungen und starte die App neu, damit sie wirksam werden. Die Relay-Namen werden über den Proxy aufgelöst. Die Prüfung von Medienservern verwendet weiterhin das lokale DNS. Die Einstellung gilt nur für die Verbindungen von White Noise. Externe Browser, andere Apps und die Update-Prüfung der App unter Windows umgehen den Proxy.

**Nutzung und Diagnose teilen** und **Audit-Protokolle** sind getrennte Einstellungen, beide sind zunächst aus. Metriken können eine Installationskennung, Angaben zur App und zum Gerät sowie Relay-Bezeichnungen enthalten. Der Empfänger erhält deine IP-Adresse. Audit-Protokolle enthalten Diagnoseaktivitäten und gehashte Kennungen. Wie lange der Server die Daten aufbewahrt und wie er die Audit-Protokolle empfängt, wurde nicht geprüft. Lies [Diagnose und lokale Protokolle](/docs/settings/linux/diagnostics), bevor du die Aufzeichnung aktivierst oder Protokolle teilst.

Dein Nostr-Profil und dein Profilbild sind öffentlich. Verwende einen Namen und ein Foto, die du ohne Bedenken veröffentlichen kannst; Anhänge in verschlüsselten Chats gehen einen anderen Weg. Siehe [Dein Profil](/docs/using/profiles/linux) und die [Datenschutzerklärung](/privacy).
