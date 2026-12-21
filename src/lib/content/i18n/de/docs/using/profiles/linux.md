# Dein Profil

Bearbeite dein öffentliches Nostr-Profil und wähle das Konto, das du in White Noise für Windows und Linux nutzt.

Die Anleitung folgt der Version `v2026.11.27-build.2` (siehe [Kompatibilität](/docs/compatibility#linux-and-windows)) und gilt für Windows und Linux. Die Screenshots zeigen die Linux-App in Version `v2026.10.6-build.1` mit Testdaten im Offlinebetrieb. Der Nachrichtenaustausch zwischen verschiedenen Clients und die vollständige Wiederherstellung wurden nicht geprüft.

> Deine Profilangaben und dein Bild sind öffentlich. Anders als ein verschlüsselter Chat-Anhang wird das Profilbild auf einen öffentlichen Blossom-Bildserver hochgeladen. Veröffentliche nur, was andere sehen sollen.

## Deine Angaben bearbeiten

> **Vor der Veröffentlichung:** Beim Veröffentlichen werden dein Anzeigename, der Text unter „Über dich“, deine verifizierte Adresse und deine Lightning-Adresse auf Nostr-Relays öffentlich.

1. Öffne **Dein Profil** in der Navigationsleiste.
2. Prüfe, welches Konto in der Kontoliste mit **AKTIV** markiert ist.
3. Klicke auf **Profil bearbeiten**.
4. Fülle **ANZEIGENAME** und bei Bedarf **ÜBER DICH**, **VERIFIZIERTE ADRESSE** (eine NIP-05-Nostr-Adresse wie `name@example.com`) und **LIGHTNING** (`you@wallet.com`) aus. Zum Veröffentlichen ist ein Anzeigename nötig.
5. Lies den Hinweis über der Schaltfläche und wähle **Textänderungen veröffentlichen**.

Wechsle mit der Tabulatortaste zwischen den Feldern. **Textbearbeitung abbrechen** verwirft den Textentwurf, ohne ihn zu veröffentlichen.

<figure><a href="/docs/linux/profile.svg"><img src="/docs/linux/profile.svg" alt="Fiktives Profil Tame Badger in einer früheren Version mit Profil bearbeiten und QR-Code für den öffentlichen Schlüssel." loading="lazy" width="1050" height="758" /></a><figcaption class="type-small">Profilbearbeitung und Teilen des öffentlichen Schlüssels in einem fiktiven Offline-Konto in einer früheren Version. Die Veröffentlichung eines Profils ist nicht zu sehen. Wähle das Bild zum Vergrößern aus.</figcaption></figure>

## Dein Bild ändern

> **Vor dem Ändern des Bildes:** Das neue Bild wird hochgeladen und veröffentlicht, sobald du es auswählst. Das geschieht unabhängig vom Textformular. **Textbearbeitung abbrechen** macht das Hochladen nicht rückgängig.

Klicke beim Bearbeiten des Profils auf **Bild ändern** oder auf den Avatar und wähle ein Bild von deinem Computer. Warte, bis **Dein Bild wird hochgeladen und veröffentlicht…** verschwindet.

Wenn die Datei nicht gelesen oder dekodiert werden kann, wähle ein anderes Bild. Kopien eines bereits veröffentlichten Bildes können auf anderen Servern bleiben, auch nachdem du es geändert hast.

## Deinen öffentlichen Schlüssel teilen

Klicke in der Karte **IDENTITÄT** des Profils neben `npub` auf **Kopieren** oder lass jemanden den angezeigten QR-Code scannen. Der öffentliche Schlüssel identifiziert dieses Konto, auch wenn du seinen Namen oder sein Bild änderst.

Teile den öffentlichen `npub`, niemals den privaten `nsec`. Die Bedienelemente für den privaten Schlüssel findest du unter [Einstellungen unter Linux und Windows](/docs/settings/linux#account--devices).

## Konten wechseln

Klicke in der Kontoliste des Profils auf ein anderes Konto. Du kannst auch auf den Avatar in der linken Leiste klicken, um den Kontowechsler **Konten** zu öffnen und dort ein Konto auszuwählen.

Konten mit lokalem Schlüssel und Konten mit Remote-Signer lassen sich parallel nutzen. Verbundene Konten empfangen weiterhin im Hintergrund Nachrichten. Die App öffnet normalerweise das Konto, das du zuletzt benutzt hast; wenn dieses Konto einen Remote-Signer nutzt, startet sie mit einem lokalen Konto, während sich der Signer neu verbindet.

Prüfe das aktive Konto, bevor du ein Profil bearbeitest oder eine Nachricht sendest. Beim Wechseln des Kontos werden Suchbegriff und Ergebnisse der chatübergreifenden Suche gelöscht.

## Weiteres Konto hinzufügen

1. Klicke in der Kontoliste des Profils oder im Kontowechsler auf **Konto hinzufügen**.
2. Wähle **Konto erstellen** für eine neue Identität oder **Vorhandenes Konto verwenden** zur Anmeldung mit **Geheimen Schlüssel importieren (nsec)**, **Mit einem bunker-Link verbinden** oder **Mit einem Remote-Signer koppeln**.
3. Schließe den Anmeldeablauf ab. Lass einen Remote-Signer geöffnet und genehmige dort die Verbindung und die angeforderten Signaturen.

[White Noise installieren und einrichten](/docs/get-started/install/linux#add-an-account) beschreibt die Kontoerstellung und Anmeldung. Der private Schlüssel eines Remote-Signers bleibt in diesem Signer und kann von White Noise weder angezeigt noch exportiert werden.

<a id="sign-out-or-remove-an-account"></a>

## Abmelden oder Konto löschen

> **Vor dem Abmelden:** **Abmelden** löscht die privaten Kontaktnotizen und Kontaktfotos dieses Kontos von diesem Gerät.

Bei **Abmelden** auf der Profilseite fragt die App **Von diesem Konto abmelden?**. Bei einem lokalen Konto bleiben Schlüssel und Chats im Tresor dieses Geräts, sodass du dich ohne deinen geheimen Schlüssel wieder anmelden kannst. Ein Konto mit Remote-Signer behält seine Chats. Verbinde den Signer erneut, um dich wieder anzumelden.

> **Vor dem Löschen:** **Abmelden und löschen** löscht die Schlüssel und Chats dieses Kontos unwiderruflich von diesem Gerät. Ohne verknüpfte Geräte versucht dieses Gerät zuerst, seine Chats zu verlassen. Mit verknüpften Geräten behalten die anderen Geräte ihre Chats. Lies [Dein Konto sichern und wiederherstellen](/docs/using/recovery/linux) und sichere zuerst die Identität.

Um ein Konto zu löschen, wähle auf der Profilseite **Abmelden und löschen**, lies **Abmelden und dein Profil löschen?** und bestätige mit **Abmelden und löschen**.

## Siehe auch

- [Kontakte](/docs/using/contacts/linux)
- [Einstellungen unter Linux und Windows](/docs/settings/linux)
- [Dein Konto sichern und wiederherstellen](/docs/using/recovery/linux)
