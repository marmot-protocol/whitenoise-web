# Gruppen

In Gruppen kannst du mit mehreren Personen gemeinsam chatten.

## Gruppe erstellen

<figure><a href="/docs/ios/new-group.svg"><img src="/docs/ios/new-group.svg" alt="Auswahl der Mitglieder für eine neue Gruppe ohne Personen, mit Suchfeld und Fortfahren." loading="lazy" width="1206" height="2340" /></a><figcaption class="type-small">Wähle Personen aus, bevor du auf Fortfahren tippst. Dieses synthetische Profil hat keine Kontakte, daher ist die Auswahl leer. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

1. Tippe in der Chatliste auf **Neue Nachricht** und dann auf **Neue Gruppe**.
2. Wähle die gewünschten Personen aus und tippe dann auf **Fortfahren**. Deine Auswahl erscheint unter **Ausgewählt**.
3. Unter **Gruppe einrichten** kannst du ein Gruppenfoto, einen Namen und eine Beschreibung hinzufügen und **Verschwindende Nachrichten** einstellen. Foto und Beschreibung sind optional. Ein Name ist erforderlich, wenn du allein startest; wenn du Mitglieder ausgewählt hast, zeigt eine Gruppe ohne Namen stattdessen ihre Mitglieder an.
4. Tippe auf **Erstellen**.

Wenn White Noise jemanden nicht einladen kann, zum Beispiel weil die Person White Noise noch nicht eingerichtet hat oder ihre App ein Update braucht, wird die Gruppe für die anderen trotzdem erstellt, und eine Warnung **Nicht hinzugefügt** nennt die ausgelassenen Personen. Wenn keine der von dir gewählten Personen hinzugefügt werden kann, wird keine Gruppe erstellt, und **Chat konnte nicht erstellt werden** erklärt den Grund.

Erwartetes Ergebnis: Die neue Gruppe erscheint in deinen Chats. Tippe darauf, um sie zu öffnen. Eine Gruppe, in der nur du bist, zeigt **Nur du bist hier**; tippe auf **Mitglieder hinzufügen**, um Personen einzuladen. Tippe auf **Erneut versuchen**, wenn der Chat nicht gestartet werden kann. **Chat nicht verfügbar** kann bedeuten, dass der Chat noch synchronisiert wird; warte einen Moment und tippe auf **Erneut versuchen**.

<figure><a href="/docs/ios/group-setup.svg"><img src="/docs/ios/group-setup.svg" alt="Gruppe einrichten mit leerem Namen und leerer Beschreibung, ausgeschalteten verschwindenden Nachrichten und deaktiviertem Erstellen." loading="lazy" width="1206" height="2340" /></a><figcaption class="type-small">Gruppe einrichten ist hier ein unfertiges Formular. Eine allein gestartete Gruppe braucht einen Namen; bei der Aufnahme wurde keine Gruppe erstellt. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

## Gruppeninfo öffnen

Öffne die Unterhaltung und tippe auf die Kopfzeile. **Gruppeninfo** zeigt **Gruppe · N Mitglieder** und Schnellaktionen für **Stummschalten**, **Selbstlöschend** und **Suchen**. Darunter stehen der [Verschlüsselungsstatus](#quantum-safe-encryption) des Chats und sein Status für [verknüpfte Geräte](#linked-devices-in-a-chat). Personen ohne Adminrechte sehen **Nur Administratoren können Mitglieder hinzufügen oder verwalten.**

<figure><a href="/docs/ios/group-info.svg"><img src="/docs/ios/group-info.svg" alt="Gruppeninfo für die fiktive Gruppe Acorn Council mit Stummschalten, Selbstlöschend, Suchen, Status Quantensicher und Einstellungen." loading="lazy" width="1206" height="2380" /></a><figcaption class="type-small">Gruppeninfo für die fiktive Gruppe Acorn Council mit einem Mitglied, mit Schnellaktionen, Status Quantensicher und Chateinstellungen. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

**Geteilte Medien** zeigt eine Vorschau der letzten Fotos und Videos; tippe auf **Geteilte Medien anzeigen**, um alles zu sehen. Wenn der Chat keine Fotos oder Videos enthält, zeigt die Zeile stattdessen möglicherweise eine Anzahl wie **3 Dateien**, **2 Links** oder **4 Sprachnachrichten**. Der Abschnitt ist ausgeblendet, wenn nichts geteilt wurde.

Wenn **Entwicklerwerkzeuge** an sind, bietet die Gruppeninfo außerdem **Chat-Entwicklerwerkzeuge**. Dort kopiert **Mitgliederliste kopieren** den npub, die Namen und den Adminstatus jedes Mitglieds als CSV in die Zwischenablage.

## Gruppendetails bearbeiten

Nur Admins können bearbeiten, und alle in der Gruppe sehen Name und Beschreibung.

1. Tippe auf **Bearbeiten** oder auf **Beschreibung hinzufügen**.
2. Ändere unter **Gruppeninfo bearbeiten** den Namen oder die Beschreibung. Lass die Beschreibung leer, um sie zu entfernen.
3. Tippe auf **Speichern**.

Um das Bild zu ändern, tippe auf das Gruppenfoto. Wenn eine Aktualisierung fehlschlägt, prüfe deine Verbindung und versuche es erneut.

## Mitglieder und Admins verwalten

> Entfernte Mitglieder verlieren den Zugriff auf neue Nachrichten. Durch das Entfernen können Nachrichten, die sie bereits erhalten haben, nicht gelöscht werden.

> Eingeladene Admins können Mitglieder verwalten, die Gruppeninfo bearbeiten und Gruppeneinstellungen ändern.

- **Hinzufügen:** Tippe auf **Personen hinzufügen**, wähle Personen aus und tippe dann auf **Weiter**. Stelle unter **Einladung prüfen** die **Rolle** jeder Person auf **Mitglied** oder **Admin** und tippe dann auf **Einladen**. Wische über eine Person und tippe auf **Entfernen**, um sie von der Liste zu nehmen.
- **Entfernen:** Öffne die Aktionen eines Mitglieds und wähle **Entfernen**.
- **Rollen ändern:** Wähle in denselben Aktionen **Zum Admin machen** oder **Admin entfernen**.
- **Zurücktreten:** Tippe auf **Als Admin zurücktreten**. Wenn du der einzige Admin bist, mache zuerst jemand anderen zum Admin.
- **Aus einem Profil:** Tippe unter **Gemeinsame Gruppen** auf **Zur Gruppe hinzufügen**. Die Liste zeigt Gruppen, die du verwaltest und denen die Person noch nicht beigetreten ist. Wähle eine Gruppe und eine **Rolle** und tippe dann auf **Einladen**.

Admins sind mit **Admin** gekennzeichnet und werden zuerst aufgelistet. Wenn eine Aktion fehlschlägt, prüfe deine Verbindung und versuche es erneut. Wenn du über **Beginnen Sie ein neues Gespräch** einen zweiten Chat mit jemandem beginnst, seid ihr beide Admins dieses Chats.

Wenn der Chat noch synchronisiert wird oder die letzte Änderung der Gruppe nicht alle ihre Relays erreicht hat, warnt White Noise dich, bevor du die Gruppe änderst oder Personen einlädst. Die Meldung lautet **Dieser Chat ist möglicherweise nicht aktuell** oder **Letzte Gruppenänderung nicht zugestellt**. Tippe auf **Warten** und versuche es später erneut. Wenn du auf **Trotzdem fortfahren** tippst, kann die Änderung die Gruppe spalten, oder einige Mitglieder können ihr möglicherweise nicht mehr folgen.

## Gruppen-Relays ansehen

Öffne in den Unterhaltungsdetails **Relais**, um die Server zu sehen, die diese Unterhaltung verwendet. Die Liste ist schreibgeschützt. Wenn du die Relay-Liste deines Kontos änderst, ändert sich das Routing einer bestehenden Gruppe nicht.

<figure><a href="/docs/ios/group-relays.svg"><img src="/docs/ios/group-relays.svg" alt="Liste der Gruppen-Relays mit den schreibgeschützten Relays der fiktiven Gruppe Acorn Council." loading="lazy" width="1206" height="860" /></a><figcaption class="type-small">Schreibgeschützter Bildschirm Relais für die fiktive Gruppe Acorn Council. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

## Gruppenmeldungen prüfen

Aktive Gruppen-Admins können in der Gruppeninfo **Moderation** öffnen. Jeder Eintrag zeigt die Meldung und, sofern verfügbar, die Nachricht. Tippe auf **Schließen**, um die Meldung zu schließen, ohne die Nachricht zu löschen, oder auf **Löschen**, um die Bestätigung **Nachricht löschen** anzuzeigen.

> Das Löschen betrifft Mitglieder mit kompatiblen Apps. Ältere Apps behalten die Nachricht möglicherweise, und gespeicherte Kopien liegen außerhalb deiner Kontrolle.

Tippe auf **Erneut versuchen**, wenn die Liste nicht geladen werden kann, oder auf **Mehr laden**, um weitere Meldungen zu sehen. **Gespeichert; Zustellbestätigung steht noch aus.** bedeutet, dass die Aktion noch auf Bestätigung wartet.

<figure><a href="/docs/ios/group-moderation.svg"><img src="/docs/ios/group-moderation.svg" alt="Bildschirm für Gruppenmoderation mit der Anzeige Keine Meldungen zu prüfen." loading="lazy" width="1206" height="660" /></a><figcaption class="type-small">Moderation für Gruppen-Admins, wenn keine offenen Meldungen vorliegen. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

## Benachrichtigungen und verschwindende Nachrichten

Tippe auf **Benachrichtigungen**. Wähle unter **Benachrichtigen bei** zwischen **Alle Nachrichten**, **Nur Erwähnungen** oder **Nichts**. Mit **Stummschalten** schaltest du den Chat stumm, mit **Stummschaltung aufheben** wieder laut. Tippe auf **Erneut versuchen**, wenn die Einstellungen nicht geladen werden können.

> Admins legen den Timer für verschwindende Nachrichten für alle fest, und abgelaufene Nachrichten werden endgültig entfernt. Der Timer kann gespeicherte Kopien oder Screenshots nicht verhindern.

1. Tippe auf **Verschwindende Nachrichten**.
2. Wähle eine Voreinstellung oder **Benutzerdefiniert** und tippe dann auf **Speichern**.
3. Tippe zur Bestätigung auf **Timer setzen**.

Personen ohne Adminrechte sehen den aktuellen Timer schreibgeschützt, mit einem Schloss und **Nur Administratoren können dies ändern.**

## Gruppe verlassen oder entfernen

> Beim Verlassen kommen keine neuen Nachrichten mehr an. Der Verlauf bleibt auf diesem Gerät, bis du ihn löschst.

- **Verlassen:** Tippe in der Gruppeninfo auf **Gruppe verlassen** und bestätige bei **Diese Gruppe verlassen?** mit **Verlassen**. Wenn du der einzige Admin bist, ist das Verlassen blockiert, bis du ein anderes Mitglied zum Admin machst; wenn das Verlassen deshalb bereits hängt, tippe auf **Verlassen abbrechen**. Wenn du als einziges Mitglied übrig bist, schlägt die Gruppeninfo **Gruppe beenden** und danach **Lokale Kopie löschen** vor, oder **Archivieren**, wenn du die Gruppe nicht beenden kannst. In der Chatliste kannst du auch **Chat verlassen** wählen. Die Zeile zeigt dann **Chat verlassen** oder **Aus dem Chat entfernt**, wenn dich jemand entfernt hat. Mit **Filter** findest du diese Chats.
- **Archivieren:** Tippe auf **Archivieren**. Der Chat wird aus deiner Hauptliste ausgeblendet, und niemand wird benachrichtigt.

> Beim Löschen werden der Chat und seine Nachrichten endgültig von diesem Gerät entfernt. Eine erneute Anmeldung stellt sie nicht wieder her.

- **Löschen:** Nachdem du die Gruppe verlassen hast, entfernt wurdest oder die Gruppe beendet wurde, bietet die Gruppeninfo **Lokale Kopie löschen** an; dabei wird keine Anfrage zum Verlassen gesendet. Wähle in der Chatliste **Chat löschen**. Um mehrere zu löschen, tippe auf **Chat auswählen** und wähle **Chats löschen**.

> Das Beenden einer Gruppe entfernt alle endgültig. Danach kann niemand mehr Nachrichten senden oder Änderungen vornehmen.

- **Beenden (Admins):** Tippe auf **Gruppe beenden** und bestätige bei **Diese Gruppe beenden?**. Während der Verarbeitung wird **Gruppe wird beendet…** angezeigt, danach **Gruppe beendet**. Der Chat zeigt **Du hast die Gruppe beendet**, und die anderen Mitglieder sehen, dass du sie beendet hast.

**Gruppe beenden** bleibt nicht verfügbar, solange einige Mitglieder eine ältere Version von White Noise nutzen, zum Beispiel mit **Mitglieder, die White Noise aktualisieren müssen, bevor Sie diese Gruppe beenden können: 2**. **Wartet auf:** nennt sie. Wenn **Eines deiner Geräte muss White Noise aktualisieren.** erscheint, aktualisiere zuerst White Noise auf deinem anderen Gerät.

## Quantensichere Verschlüsselung

Die Gruppeninfo und in einem Direktchat die Chat-Info zeigen den Verschlüsselungsstatus des Chats:

- **Quantensicher**: Der Chat nutzt quantensichere Verschlüsselung oder wurde darauf aktualisiert.
- **Standardverschlüsselung**: Der Chat wurde noch nicht aktualisiert. Er wird automatisch aktualisiert, sobald alle White Noise aktualisiert haben.
- **Wird auf quantensicher aktualisiert…**: Der Chat wartet darauf, dass der aktualisierte Chat ankommt.
- **Auf quantensichere Verschlüsselung aktualisiert**: Dieser Chat wurde durch einen aktualisierten Chat ersetzt, oder der aktualisierte Chat ist nicht angekommen.

Nach einer Aktualisierung zeigt der Verlauf **Dieser Chat wurde auf quantensichere Verschlüsselung aktualisiert**. Der ältere Chat wird schreibgeschützt: **Dieser Chat wurde auf quantensichere Verschlüsselung aktualisiert. Neue Nachrichten sind hier deaktiviert.** Wenn der aktualisierte Chat nicht ankommt, zeigt die Unterhaltung **Upgraded chat didn’t arrive** (Aktualisierter Chat nicht angekommen), und dein gespeicherter Verlauf bleibt schreibgeschützt. Tippe auf **Schließen**, um den Hinweis auszublenden.

### Warnungen zu Sicherheitsschlüsseln

Wenn der quantensichere Schlüssel eines Kontakts fehlt oder sich geändert hat, zeigen der Chat und das Profil des Kontakts **Quantensicherer Schlüssel von Name fehlt** oder **Name’s security key changed** (Sicherheitsschlüssel von Name hat sich geändert). Ein geänderter Schlüssel kann bedeuten, dass jemand anderes den Schlüssel dieser Person hat oder dass sie ihr Gerät zurückgesetzt hat. Einladungen von diesem Kontakt oder an ihn sind pausiert, bis du bestätigst.

> Bestätige erst, nachdem du es mit dem Kontakt über einen anderen Kanal geklärt hast, dem du vertraust.

1. Frage den Kontakt, ob er sein Gerät zurückgesetzt oder seinen Schlüssel verloren hat.
2. Tippe auf **Confirm Without Key** (Ohne Schlüssel bestätigen) oder **Confirm New Key** (Neuen Schlüssel bestätigen) und bestätige dann.

Tippe stattdessen auf **Schließen**, um die Warnung zu schließen. Wenn **Couldn’t update key alert** (Schlüsselwarnung konnte nicht aktualisiert werden) erscheint, versuche es erneut.

## Verknüpfte Geräte in einem Chat

Wenn du unter [Einstellungen > Geräte](/docs/settings/ios#devices) ein weiteres Gerät verknüpfst, kann es nur den Chats beitreten, in denen verknüpfte Geräte aktiviert sind. Die Gruppeninfo zeigt den Status jedes Chats unter **Verknüpfte Geräte**:

- **Ein**: Mitglieder können ihre anderen Geräte zu diesem Chat hinzufügen.
- **Wird automatisch aktiviert**: Die Apps aller Mitglieder sind bereit, und verknüpfte Geräte werden bald aktiviert.
- **Wartet auf App-Updates**: Einige Mitglieder müssen White Noise aktualisieren.
- **Ein Gerät muss erneut beitreten**: Ein Gerät muss den Chat verlassen und erneut hinzugefügt werden.
- **Gerätelimit erreicht**: Ein Mitglied hat zu viele Geräte in diesem Chat. Wenn ein zusätzliches Gerät entfernt wird, können verknüpfte Geräte aktiviert werden.
- **Verknüpfte Geräte nicht verfügbar**: Dieser ältere Chat kann keine verknüpften Geräte nutzen. Beginne einen neuen Chat mit aktualisierten Kontakten, um dort deine verknüpften Geräte zu nutzen.

Wenn das Problem bei dir liegt, sagt der Abschnitt das, zum Beispiel mit **Eines deiner Geräte muss White Noise aktualisieren.** Admins sehen außerdem, welche Mitglieder es aufhalten, jeweils mit einem Grund; bei mehr als drei tippe auf **Wartet auf**.

> Das Aktivieren verknüpfter Geräte lässt sich nicht rückgängig machen.

Solange der Status **Wird automatisch aktiviert** lautet, kann ein Admin auf **Jetzt aktivieren** tippen und bei **Verknüpfte Geräte jetzt aktivieren?** erneut auf **Jetzt aktivieren**. **Verknüpfte Geräte ausstehend** bedeutet, dass die Änderung gespeichert, aber noch nicht bestätigt ist.

Alle Chats, denen deine verknüpften Geräte noch nicht beitreten können, findest du unter **Einstellungen > Geräte > Chats noch nicht bereit für verknüpfte Geräte**. Der Bildschirm **Nicht synchronisierte Chats** gruppiert sie nach Grund, etwa **Älteres Chat-Format** oder **Limit von 20 Geräten erreicht**. Tippe auf einen Chat, um ihn zu öffnen. Tippe auf die Info-Schaltfläche für **So funktionieren Multi-Device-Chats**.

Wenn frühere Nachrichten von deinem anderen Gerät kommen, zeigt die Unterhaltung **Frühere Nachrichten von deinem anderen Gerät werden übertragen …** und danach eine Trennlinie wie **Nachrichten oberhalb stammen von einem anderen Gerät**.

## Erweitert: Gruppe wiederherstellen

Nutze diese Schritte nur, wenn eine Gruppe nicht mehr synchronisiert wird. Weitere Diagnosen findest du unter [Einstellungen](/docs/settings/ios).

**Erneut beitreten.** Nach **Die Gruppensynchronisierung konnte nicht wiederhergestellt werden.** versuchen einige Einladungen es automatisch erneut. Lade alle, die noch fehlen, in der Gruppeninfo erneut ein. Tippe dann auf **Einladung zum erneuten Beitritt prüfen**; **Eingeladen von** nennt die einladende Person.

> Beim erneuten Beitritt wird der Gruppenzustand dieses Geräts durch die eingeladene Kopie ersetzt. Der gespeicherte Verlauf bleibt erhalten. Tritt nur erneut bei, wenn du der einladenden Person vertraust; eine neuere Gruppenversion allein ist kein Beweis.

Tippe auf **Gruppe erneut beitreten** oder **Einladung ablehnen**, oder auf **Abbrechen**, um später zu entscheiden. Wenn die Prüfung fehlschlägt, tippe auf **Erneut versuchen**.

**Lokale Gruppe löschen.**

> Dadurch werden Verlauf, Zustand, Entwurf und heruntergeladene Medien der Gruppe auf diesem Gerät gelöscht. Andere Mitglieder sind nicht betroffen. Für einen erneuten Beitritt brauchst du eine neue Einladung von jemandem, der noch in der Gruppe ist.

Öffne in der Gruppeninfo **Chat-Entwicklerwerkzeuge**, tippe auf **Lokale Gruppe löschen** und bestätige.

**Gruppen in Quarantäne.** White Noise stellt eine gespeicherte Gruppe unter Quarantäne, wenn der Verschlüsselungszustand nicht sicher geladen werden kann. Öffne **Einstellungen > Entwicklerwerkzeuge**, schalte **Entwicklerwerkzeuge** ein und öffne dann **Gruppen in Quarantäne**. Tippe in den meisten Fällen auf **Wiederherstellung erneut versuchen**. Tippe auf **Laden erneut versuchen**, wenn **Laden fehlgeschlagen** erscheint. Bei einem erneuten Versuch bleibt dein Verlauf erhalten, und Validierung und Mitgliedschaft bleiben unverändert. Wenn **Erneuter Wiederherstellungsversuch fehlgeschlagen** erscheint, versuche es später. Bei **Wiederherstellung nach Zurückspulen fehlgeschlagen** gibt es keinen erneuten Versuch. Starte die App neu, um die Gruppe wiederherzustellen. Der Bildschirm meldet, wenn alle gespeicherten Gruppen geladen wurden.

## Siehe auch

- [Nachrichten](/docs/using/messages/ios)
- [Einstellungen](/docs/settings/ios)
- [Gruppen unter Android](/docs/using/groups/android)
