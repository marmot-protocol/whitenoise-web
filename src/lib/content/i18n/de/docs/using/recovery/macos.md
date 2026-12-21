# Dein Konto sichern und wiederherstellen

Mit deinem privaten Schlüssel (nsec) gelangst du wieder in dieses Profil. Sichere ihn, bevor du dich abmeldest, das Profil löschst, App-Daten entfernst oder auf einen anderen Mac wechselst.

Der Text folgt dem [geprüften macOS-Quellcode](/docs/compatibility#macos).

## Was eine Schlüsselsicherung wiederherstellt

Die Sicherung des privaten Schlüssels stellt deine Identität wieder her. Du erhältst wieder Zugriff auf dein Profil und kannst dich damit anmelden. Die Sicherung enthält keine Chats. Der Nachrichtenverlauf und der Zustand der Gruppenverschlüsselung (MLS) werden auf jedem Gerät gespeichert. Wenn du dich auf einem neuen Mac nur mit deinem Schlüssel anmeldest, fehlen dort deine bisherigen Chats. Um sie zu übernehmen, [verknüpfe den Mac mit einem anderen Gerät](#link-this-mac-to-another-device), auf dem sie noch vorhanden sind. Andernfalls bitte Gruppenmitglieder, dich erneut einzuladen.

## Privaten Schlüssel sichern

Öffne die Einstellungen und dann **Profilschlüssel**. Klicke unter **Privaten Schlüssel sichern** auf **Privaten Schlüssel sichern …**.

**Mit Passwort (empfohlen)**

1. Klicke auf **Mit Passwort exportieren …**.
2. Gib dein Passwort in **Passwort** und **Passwort bestätigen** ein. Verwende ein langes, einmaliges Passwort. Du brauchst es, um die Sicherung zu öffnen, und White Noise speichert es nicht.
3. Klicke auf **Exportieren**, wähle den Speicherort und klicke erneut auf **Exportieren**.

Am ausgewählten Ort wird eine Textdatei mit deinem verschlüsselten Schlüssel gespeichert, der mit `ncryptsec1` beginnt. Bewahre das Passwort getrennt von der Datei auf. Der aktuelle Anmeldebildschirm benötigt den entschlüsselten nsec. Lies daher auch [Import eines verschlüsselten Backups](/docs/settings/identity#encrypted-backup-import).

**Ohne Passwort**

> **Warnung:** **Ohne Passwort exportieren …** speichert deinen privaten Schlüssel im Klartext. Jede Person, die die Datei erhält, kann dein Profil nutzen. Verwende eine passwortgeschützte Sicherung, sofern du den unverschlüsselten nsec nicht brauchst.

Klicke auf **Ohne Passwort exportieren …** und wähle den Speicherort.

In der Zeile **Privater Schlüssel** findest du auch **Privaten Schlüssel anzeigen** und **Privaten Schlüssel kopieren**. Vor dem Kopieren musst du bestätigen. Nutze diese Optionen nur bei Bedarf.

Wenn du dich mit einem Remote-Signer angemeldet hast, steht unter **Privater Schlüssel** der Hinweis **Nicht auf diesem Mac gespeichert**. Sichere den Schlüssel in der Signer-App.

## Mit deinem Schlüssel anmelden

1. Klicke auf dem Willkommensbildschirm auf **Anmelden**.
2. Füge deinen Schlüssel in **Privater Schlüssel** ein. Er beginnt mit nsec.
3. Klicke auf **Anmelden** und gehe die Checkliste durch.

Wenn der gespeicherte Anmeldefortschritt eines Profils nicht wiederhergestellt werden kann, bietet White Noise **Anmeldung wiederherstellen** an. Damit meldest du das Profil ab und ersetzt den unlesbaren Stand der Einrichtung. Bereits auf Relays veröffentlichte Änderungen bleiben bestehen. Danach brauchst du den privaten Schlüssel oder deinen Remote-Signer, um dich erneut anzumelden.

## Diesen Mac mit einem anderen Gerät verknüpfen

Beim Verknüpfen fügst du deinem Profil ein Gerät hinzu. Wenn du die Anfrage genehmigst, kannst du dem Gerät Zugriff auf deine vorhandenen Chats und ihren Verlauf geben. Auf beiden Geräten muss White Noise mit aktivierter Geräteverknüpfung laufen (**Geräte** erscheint in den Einstellungen nur, wenn die Geräteverknüpfung in deinem Build verfügbar ist), und beide Geräte müssen online sein. Öffne die Einstellungen und dann **Geräte**. Wähle **Gerät hinzufügen …**, um eine Anfrage von deinem anderen Gerät zu genehmigen, oder **Diesen Mac verknüpfen …**, wenn dieser Mac das neue Gerät ist.

**Wenn dieser Mac das neue Gerät ist**

1. Melde dich auf diesem Mac mit dem privaten Schlüssel des Profils an.
2. Öffne die Einstellungen und dann **Geräte**. Klicke auf **Diesen Mac verknüpfen …**.
3. Öffne White Noise auf einem Gerät, das bereits bei diesem Profil angemeldet ist. Die Anfrage erscheint dort und läuft nach 10 Minuten ab.
4. Überprüfe unter **Emoji vergleichen**, ob dein anderes Gerät dieselben Emojis in derselben Reihenfolge zeigt. Klicke nur dann auf **Stimmen überein**.
5. Wähle auf deinem anderen Gerät **Gerät verknüpfen**, um den Vorgang abzuschließen. Lass White Noise auf diesem Mac geöffnet, bis **Dieser Mac ist verknüpft** erscheint.

**Wenn ein anderes Gerät das neue Gerät ist**

1. Melde dich auf dem neuen Gerät mit dem privaten Schlüssel dieses Profils an.
2. Öffne dort die Einstellungen und dann **Geräte** und fordere die Verknüpfung an.
3. Klicke auf diesem Mac auf **Gerät hinzufügen …**. Die Anfrage erscheint hier.
4. Vergleiche die Emojis auf beiden Bildschirmen. Klicke nur auf **Stimmen überein**, wenn es dieselben Emojis in derselben Reihenfolge sind. Klicke sonst auf **Stimmen nicht überein**.
5. Benenne das Gerät und wähle seine Optionen. Mit **Zu allen meinen Chats hinzufügen** fügen deine Geräte das neue Gerät zu den Chats hinzu, in denen du bist. Mit **Chatverlauf mitnehmen** senden sie ihm den Verlauf, wenn sie es zu einem Chat hinzufügen.
6. Klicke auf **Gerät verknüpfen**.

Du kannst bis zu 20 Geräte verknüpfen. Unter **Deine Geräte** entfernt **Gerät entfernen …** ein Gerät aus deinen Chats, sodass es deren Nachrichten nicht mehr empfängt. Um diesen Mac zu entfernen, melde dich auf ihm ab.

**Prüfe deine Anmeldungen.** Unter **Anmeldungen** listet White Noise die Anmeldungen bei deinem Profil auf, die keines deiner Geräte erkennt. Wenn eine davon nicht von dir stammt, klicke auf **Das war ich nicht …**. Jemand anderes könnte deinen privaten Schlüssel haben. Entferne alle Geräte, die du nicht kennst, und erwäge den Wechsel zu einem neuen Konto.

<figure><a href="/docs/macos/devices.svg"><img src="/docs/macos/devices.svg" alt="Einstellungen unter „Geräte“ in White Noise für macOS mit „Gerät hinzufügen“, „Diesen Mac verknüpfen“ und nicht erkannten „Anmeldungen“." loading="lazy" width="760" height="672" /></a><figcaption class="type-small">Die Einstellungen unter „Geräte“ mit „Gerät hinzufügen“, „Diesen Mac verknüpfen“ und der Liste nicht erkannter „Anmeldungen“. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

## Import eines verschlüsselten Backups

White Noise exportiert passwortgeschützte Identitäts-Backups als NIP-49-Zeichenketten `ncryptsec1`. Die aktuellen Anmeldebildschirme verlangen einen entschlüsselten privaten Schlüssel (`nsec`). Bevor du ein Profil löschst oder App-Daten entfernst, lass eine bestehende Installation angemeldet und vergewissere dich, dass du eine vertrauenswürdige lokale Methode zum Entschlüsseln deines `ncryptsec1`-Backups hast. Siehe [Import eines verschlüsselten Backups](/docs/settings/identity#encrypted-backup-import).

## Abmelden oder löschen

Unter [Dein Profil](/docs/using/profiles/macos#sign-out) erfährst du, wie du dich abmeldest, ein Profil von diesem Mac entfernst oder es löschst. Um alle Profile und alle White-Noise-Daten zu entfernen, siehe [App-Daten löschen](/docs/using/privacy/macos#erase-app-data).

## Weitere Informationen

- [Identitätseinstellungen](/docs/settings/identity)
- [Datenschutz- und Sicherheitseinstellungen](/docs/using/privacy/macos)
