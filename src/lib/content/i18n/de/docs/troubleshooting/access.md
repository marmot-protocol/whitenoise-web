# Kontozugriff

**Ergebnis:** Du kannst deine White-Noise-Identität wieder nutzen und verstehst genau, was dein privater Schlüssel wiederherstellt.

**Voraussetzungen:** Das Gerät, auf dem das Konto liegt, oder ein sicheres Backup deines privaten Schlüssels.

**Bevor du loslegst:** White Noise kann deinen privaten Schlüssel weder zurücksetzen noch wiederherstellen, also bewahre dein Backup sicher auf. Dein Schlüssel stellt nur deine Identität wieder her. Der Nachrichtenverlauf und der Verschlüsselungsstatus der Gruppen liegen auf dem Gerät, auf dem sie gespeichert sind. Wenn du die App neu installierst oder ihre Daten löschst, werden die auf diesem Gerät gespeicherten Unterhaltungen gelöscht.

Für ein verschlüsseltes Identitäts-Backup unter Android oder iOS folge zuerst [Import eines verschlüsselten Backups](/docs/settings/identity#encrypted-backup-import). Zum Zugriff auf den Linux-Tresor und zu den Grenzen des Backups nutze [Konto sichern und wiederherstellen](/docs/using/recovery/linux), bevor du Dateien änderst oder entfernst.

## Diagnose

1. Beginne auf dem Gerät, auf dem das Konto schon vorhanden ist. Wenn sich die App öffnen lässt, aber fehlerhaft verhält, starte sie neu und geh die Schritte unter [Verbindung](/docs/troubleshooting/connection) durch, bevor du etwas anderes änderst.
2. Behalte die bestehende Installation bei. Die Unterhaltungsdaten liegen auf dem Gerät, betrachte eine Neuinstallation oder das Löschen des Speichers daher nur als letzten Ausweg.
3. Wechselst du auf ein neues Gerät? Importiere dort deinen privaten Schlüssel, um dieselbe Identität zu behalten, und rechne damit, neu anzufangen. Frühere Unterhaltungen und ihr Verschlüsselungsstatus bleiben auf dem alten Gerät. Nutze das Profil ohne Geräteverknüpfung nur auf einem Gerät. White Noise synchronisiert den Unterhaltungsverlauf nicht zwischen Installationen. Unter iOS kannst du das neue Gerät stattdessen mit einem Gerät verknüpfen, auf dem das Profil bereits vorhanden ist. Darauf erscheinen nur Chats, in denen verknüpfte Geräte aktiviert sind; siehe [Geräte](/docs/settings/ios#devices) und [Verknüpfte Geräte in einem Chat](/docs/using/groups/ios#linked-devices-in-a-chat).
4. Wenn dein Gerät oder dein Schlüssel gestohlen worden sein könnte, behandle die Identität als kompromittiert und warne deine Kontakte über einen anderen vertrauenswürdigen Kanal. Nachrichten, die schon auf dem gestohlenen Gerät gespeichert sind, bleiben dort, weil Verschlüsselung sie nicht löschen kann.
5. Teile nur deinen öffentlichen Schlüssel (`npub`). Gib deinen privaten Schlüssel nie in Chats oder Support-Anfragen weiter und auch nicht in Prompts für Agenten.

## Erwartetes Ergebnis

Das Konto öffnet sich mit demselben öffentlichen Schlüssel. Bei einer neuen Installation müssen Kontakte dich möglicherweise erneut zu Unterhaltungen einladen.

## Eskalation

Wenn sich das Konto weiterhin nicht laden lässt, notiere deine App-Version und Plattform. Kopiere auch die genaue Fehlermeldung und folge dann [Ein Problem melden](/docs/troubleshooting/report-problem). Entferne vor dem Teilen von Screenshots alle Schlüssel und Kontaktnamen. Entferne auch Nachrichteninhalte.
