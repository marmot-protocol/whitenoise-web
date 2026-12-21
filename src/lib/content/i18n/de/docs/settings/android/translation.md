# Nachrichten übersetzen

Die Übersetzung übernimmt **Offline Translator**, eine separate App, die die Übersetzung auf deinem Gerät ausführt. White Noise übergibt den Nachrichtentext an diese App, und die Sprachpakete verwaltest du darin.

> **Datenschutz:** Offline Translator kann Nachrichten und Übersetzungen in Android-Systemprotokolle schreiben. White Noise kann die Sicherheit von Text, den eine andere App verarbeitet, nicht garantieren.

## Offline Translator einrichten

White Noise funktioniert nur mit Offline Translator ab Version 0.8.3, signiert vom ursprünglichen Entwickler. White Noise lehnt anders signierte Kopien ab und sendet ihnen keinen Text.

1. Öffne **Einstellungen > Sprache & Stimme > Übersetzen** und tippe auf **Offline Translator installieren**. Auf den meisten Telefonen öffnet sich Offline Translator in Zapstore oder die Zapstore-Seite im Browser. Auf anderen Geräten öffnet sich [Offline Translator 0.8.7](https://github.com/DavidVentura/offline-translator/releases/tag/v0.8.7) auf der GitHub-Seite des Herausgebers.
2. Öffne Offline Translator und installiere die Sprachpakete, die du brauchst. Installiere ein Paket für jede Sprache, aus der und in die du übersetzen möchtest.
3. Kehre zu White Noise zurück. Halte eine Textnachricht gedrückt und tippe dann auf **Übersetzen**.

Bei der ersten Übersetzung zeigt die App einen Datenschutzhinweis. Tippe auf **Annehmen**, um fortzufahren. Die Übersetzungs-App erkennt die Sprache der Nachricht und übersetzt sie in die Zielsprache des Chats. Nachrichten mit mehr als 16.384 Zeichen lassen sich nicht übersetzen.

Wenn die Übersetzung fertig ist, wechselt eine Schaltfläche neben der Nachricht zwischen Übersetzung und Original. Sie zeigt einen Fortschrittsring, während die App **Übersetzung auf dem Gerät…** anzeigt. Zu den Bedienelementen der Nachricht siehe [Eine Nachricht übersetzen](/docs/using/messages/android#translate-a-message).

### Vor dem Senden übersetzen

Füge die Schnellaktion **Übersetzen** zum Nachrichtenfeld hinzu oder aktiviere **Übersetzen** dort, um eigenen Text zu übersetzen. Bei der ersten Verwendung erscheint derselbe Datenschutzhinweis. Das Nachrichtenfeld zeigt **Hier erscheint die Übersetzung** und **Wird gesendet**. Gesendet wird die Übersetzung. Solange sie fehlt, aussteht oder veraltet ist, kannst du nicht senden. Die Zielsprache für ausgehenden Text wird pro Chat gespeichert. Wenn du bei aktiviertem **Übersetzen** diktierst, wird der Text nach dem Diktat übersetzt. Kann die App die Sprache nicht erkennen, bittet sie dich, etwas mehr Text einzugeben.

### Fehlerbehebung

- **Installiere Offline Translator für lokale Übersetzungen:** Installiere es anhand der Schritte oben.
- **Diese Übersetzungs-App ist ungeprüft oder nicht unterstützt. Es wurde kein Text gesendet.** Installiere Offline Translator vom ursprünglichen Entwickler wie oben beschrieben.
- **Diese Version von Offline Translator wird nicht unterstützt. Aktualisiere sie und versuche es erneut.** Aktualisiere Offline Translator auf Version 0.8.3 oder neuer.
- **Offline Translator ist nicht erreichbar. Öffne die App einmal und versuche es dann erneut.** Öffne Offline Translator, kehre dann zurück und versuche es erneut.
- **Offline Translator wurde beendet oder hat zu lange gebraucht. Versuche es erneut.** Versuche es erneut. Längere Nachrichten brauchen mehr Zeit.
- **Wähle eine Ausgangssprache und versuche es erneut:** Die App konnte die Sprache nicht erkennen. Wähle sie in der Übersetzungs-App und versuche es dann erneut.
- **Installiere das Sprachpaket der Ausgangssprache in der Übersetzungs-App:** Öffne Offline Translator, installiere das Paket für diese Sprache und versuche es dann erneut.
- **Diese Sprache benötigt eine neuere Version von Offline Translator.** Aktualisiere Offline Translator und versuche es erneut.
- **Übersetzung fehlgeschlagen. Prüfe die Sprachpakete und versuche es erneut:** Öffne Offline Translator und prüfe, ob die Pakete, die du brauchst, installiert sind.
- **Übersetzung nicht verfügbar. Tippe auf Übersetzen, um es erneut zu versuchen:** Tippe erneut auf **Übersetzen**.
- **Keine App konnte Offline Translator oder die Downloadseite öffnen:** Installiere einen Webbrowser und versuche es dann erneut.
- **Die gespeicherte Zielsprache ist in Offline Translator nicht verfügbar.** Wähle eine andere **Zielsprache**.

## Globale Einstellungen

<figure><a href="/docs/android/translation-settings.svg"><img src="/docs/android/translation-settings.svg" alt="Übersetzungseinstellungen mit dem Hinweis zu Offline Translator, ausgeschaltetem Nachrichten automatisch übersetzen, Zielsprache und Über GitHub installieren." loading="lazy" width="360" height="440" /></a><figcaption class="type-small">Gezeigt aus Version 2026.11.17 (dort hieß die Installationsschaltfläche Über GitHub installieren; Version 2026.12.18 verwendet Offline Translator installieren). Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

Öffne **Einstellungen > Sprache & Stimme > Übersetzen**. Dort erscheint erneut der Datenschutzhinweis von oben. Diese Einstellungen gelten für das Gerät. Jedes Profil kann sie unter **Einstellungen > Profil > Chat-Standards** ändern. Jeder Chat kann sie in seinen **Chat-Einstellungen** ändern.

| Bedienelement | Wirkung |
|---|---|
| Nachrichten automatisch übersetzen | Schaltet automatische Übersetzung für Chats ohne eigene Einstellung ein oder aus. Sie ist zunächst aus. |
| Zielsprache | Die Sprache, in die Nachrichten übersetzt werden. Anfangs ist es die Gerätesprache, sofern Offline Translator sie unterstützt, sonst Englisch. Wenn du eine Sprache aus der Liste wählst, musst du das Sprachpaket noch in Offline Translator installieren. |
| Offline Translator öffnen | Öffnet Offline Translator, wo du Sprachpakete installierst und verwaltest. Wenn die App nicht installiert ist, steht dort stattdessen **Offline Translator installieren**. |

**Übersetzen** bei einer Nachricht funktioniert immer, unabhängig von dieser Einstellung. Die automatische Übersetzung läuft nur dort, wo die wirksame Einstellung des Chats an ist.

## Einzelner Chat

Öffne die Chatdetails und dann **Chat-Einstellungen**. Tippe auf **Nachrichten automatisch übersetzen** oder **Zielsprache**, um den Wert für diesen Chat festzulegen. Deine Auswahl wird für jedes Profil getrennt gespeichert. Änderungen gelten sofort.

- **Standard** übernimmt die **Chat-Standards** des Profils, die sich wiederum nach der Geräteeinstellung richten. Der Wert, der verwendet würde, steht daneben.
- **Ein**, **Aus** oder eine ausgewählte Sprache gilt nur für diesen Chat.
- Unter diesen Zeilen steht **Offline Translator öffnen** oder **Offline Translator installieren**, wenn die App fehlt.

Das Ändern des Modus ändert die Zielsprache nicht. Diese Einstellungen speichern nur deine Auswahl. Nachrichtentexte und Übersetzungen werden darin nicht gespeichert.

[Android-Einstellungen](/docs/settings/android)
