# Ein Problem melden

Ein guter Bericht beschreibt, was passiert ist und wo, und vergleicht es dann mit dem, was du erwartet hast. Dabei gibt er so wenige Unterhaltungsdaten wie möglich preis.

**Datenschutz zuerst.** Screenshots und Protokolle können die Namen und Schlüssel deiner Kontakte preisgeben. Kopierte Nachrichten verraten außerdem, was sie geschrieben haben. Schneide Angaben zu anderen Personen weg oder schwärze sie, und frage sie, bevor du etwas teilst, das sie geschrieben haben. Gruppendiagnoseprotokolle sind eine separate Option, die du ausdrücklich einschalten musst, und enthalten Gruppen- und Nachrichtenkennungen. Wenn du unter iOS und Android das Teilen von Protokollen einschaltest, werden infrage kommende Protokolle automatisch an die IPF hochgeladen. Unter macOS können beim Aktivieren auch bereits auf deinem Mac gespeicherte Protokolle hochgeladen werden.

## Wo du Probleme meldest

Öffne unter Android **Einstellungen > Hilfe & Support > Mit dem White-Noise-Team chatten**. Dieser Eintrag erscheint, solange ein Profil aktiv ist. Öffne unter iOS **Einstellungen > Mit dem Support chatten**. Unter macOS öffne die Einstellungen und dann **Unterstützung**, und klicke auf **Chat starten** oder **Chat öffnen**. Öffne unter Windows und Linux **Einstellungen > Hilfe & Info > Support kontaktieren**. Jede dieser Optionen öffnet die Hilfe direkt in White Noise. Wähle bei einem reproduzierbaren Fehler das betroffene Projekt:

- [Android-Issues](https://github.com/marmot-protocol/whitenoise-android/issues)
- [iOS-Issues](https://github.com/marmot-protocol/whitenoise-ios/issues)
- [macOS-Issues](https://github.com/marmot-protocol/whitenoise-mac/issues)
- [Windows- und Linux-Issues](https://github.com/marmot-protocol/whitenoise-linux/issues)
- [Issues zum Agent-Connector](https://github.com/marmot-protocol/mdk/issues)
- [Website-Issues](https://github.com/marmot-protocol/whitenoise-web/issues)

## Android-Bildschirm zur Fehlermeldung

Öffne **Einstellungen > Hilfe & Support > Hilfe > Fehler melden**. Zuerst zeigt White Noise einen Prüfbildschirm, der erklärt, dass nichts angehängt wird: Nachrichten, Medien, Kontakte, Profildetails, Schlüssel und Protokolle werden nicht in das Formular übernommen. Tippe auf **GitHub öffnen**, um das öffentliche Issue-Formular zu öffnen, und prüfe dann alles, was du hinzufügst. Wenn kein Browser verfügbar ist, kehre zu Hilfe zurück oder versuche es erneut, nachdem du einen installiert hast.

## Bevor du ein Problem meldest

Zu den Protokollfunktionen unter Windows und Linux und ihren Datenschutzgrenzen siehe [Diagnose und lokale Protokolle unter Linux und Windows](/docs/settings/linux/diagnostics). Für macOS siehe [macOS-Diagnose und lokale Protokolle](/docs/settings/macos/diagnostics).

1. Notiere deine Plattform und dein Gerät. Füge auch deine White-Noise-Version hinzu; [Kompatibilität](/docs/compatibility#find-your-version) erklärt, wo sie erscheint.
2. Schreibe die Schritte auf, die zum Problem geführt haben, und wann es passiert ist. Kopiere auch die genaue Fehlermeldung, falls eine erschienen ist.
3. Halte zwei Arten von Status auseinander. Eine Nachricht, die auf deinem Gerät als gesendet markiert ist, hat einen lokalen Status. Er zeigt nicht, dass der Empfänger sie gelesen hat. Lass dir den Erhalt oder das Lesen vom Empfänger über einen anderen Kanal bestätigen. Unter Android zeigt **Nachrichtendetails** **Empfangen** nur für Nachrichten, die auf deinem Gerät angekommen sind, nicht als Zustellquittung für Nachrichten, die du gesendet hast.
4. Prüfe deine Verbindung anhand von [Verbindung](/docs/troubleshooting/connection). Ein Relay oder VPN kann Datenverkehr blockieren oder verzögern. Netzbetreiber können dasselbe tun, und White Noise ist für die Konnektivität auf alle von ihnen angewiesen.
5. Prüfe bei fehlenden Benachrichtigungen, ob das Betriebssystem White Noise erlaubt, dich zu benachrichtigen und im Hintergrund zu laufen. Betrachte eine Benachrichtigung als Komfortfunktion; die Zustellung bestätigt der Empfänger.

## Lokale Daten unversehrt lassen

Das Löschen des Speichers oder das Zurücksetzen der App kann den lokalen Zustand entfernen, von dem deine Unterhaltungen abhängen, und eine Neuinstallation hat dieselbe Wirkung. Dein Identitätsschlüssel allein stellt den MLS-Unterhaltungsverlauf nicht wieder her. Melde das Problem, bevor du einen dieser Schritte versuchst.

## Probleme mit Agenten

Gib bei einem verbundenen Agenten den Namen der Laufzeitumgebung (zum Beispiel Hermes oder Claude Code) an und was der Agent geantwortet hat. Füge Connector-Fehlermeldungen hinzu, nachdem du private Inhalte daraus entfernt hast. Die Connector-Anleitungen liegen im MDK-Repository.

## Erwartetes Ergebnis

Maintainer können das Problem reproduzieren oder eingrenzen, während deine privaten Unterhaltungen privat bleiben.
