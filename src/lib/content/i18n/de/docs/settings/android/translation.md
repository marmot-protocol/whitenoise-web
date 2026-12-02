# Nachrichten übersetzen

Die Übersetzung übernimmt **Offline Translator**, eine separate App, die die Übersetzung auf deinem Gerät ausführt. White Noise übergibt den Nachrichtentext an diese App, und die Sprachpakete verwaltest du darin.

> **Datenschutz:** Offline Translator kann Nachrichtentext und Übersetzungen in die Android-Systemprotokolle schreiben. White Noise kann die Sicherheit von Text, den eine andere App verarbeitet, nicht garantieren.

## Offline Translator einrichten

Der aktuell geprüfte White-Noise-Build für Android funktioniert nur mit Offline Translator, das vom ursprünglichen Entwickler signiert wurde, in den Versionen 0.8.3, 0.8.4 und 0.8.5. White Noise akzeptiert neuere Versionen nicht automatisch. Jede neue Version muss auf Kompatibilität geprüft werden, bevor White Noise sie unterstützt.

1. Installiere [Offline Translator 0.8.5](https://github.com/DavidVentura/offline-translator/releases/tag/v0.8.5) aus dem GitHub-Release des Herausgebers. Wenn die App nicht installiert ist, zeigt **Einstellungen > Sprache & Stimme > Übersetzen** **Über Zapstore installieren**, wenn Zapstore eine unterstützte Version anbietet, und sonst **Über GitHub installieren**. Im Moment führt Zapstore eine ältere Version, daher öffnet die App GitHub.
2. Öffne Offline Translator und installiere die Sprachpakete, die du brauchst. Installiere ein Paket für jede Sprache, aus der und in die du übersetzen möchtest.
3. Kehre zu White Noise zurück. Halte eine Textnachricht gedrückt und tippe dann auf **Übersetzen**.

Beim ersten Übersetzen zeigt die App einen Datenschutzhinweis. Tippe auf **Annehmen**, um fortzufahren. Die Übersetzungs-App erkennt die Sprache der Nachricht und übersetzt in die Zielsprache des Chats. Wenn der Chat kein brauchbares Ziel hat, verwendet sie die Sprache deines Geräts. Nachrichten mit mehr als 16.384 Zeichen lassen sich nicht übersetzen.

Wenn die Übersetzung fertig ist, wechselt eine Schaltfläche neben der Nachricht zwischen Übersetzung und Original. Sie zeigt einen Fortschrittsring, während die App **Übersetzung auf dem Gerät…** anzeigt. Zu den Bedienelementen der Nachricht siehe [Eine Nachricht übersetzen](/docs/using/messages/android#translate-a-message).

### Vor dem Senden übersetzen

Füge die Schnellaktion **Übersetzen** zum Nachrichtenfeld hinzu oder schalte **Übersetzen** dort ein, um deinen eigenen Text zu übersetzen. Bei der ersten Nutzung erscheint derselbe Datenschutzhinweis. Das Nachrichtenfeld zeigt **Hier erscheint die Übersetzung** und **Wird gesendet** und sendet den übersetzten Text, nicht dein Original. Das Senden ist blockiert, solange die Übersetzung fehlt, aussteht oder veraltet ist. Das Ziel für ausgehenden Text wird für jeden Chat gespeichert. Während du diktierst, ist die Übersetzung aus. Wenn die App die Sprache nicht erkennen kann, bittet sie dich, etwas mehr zu tippen.

### Fehlerbehebung

- **Installiere Offline Translator für lokale Übersetzungen:** Installiere es über den Link oben.
- **Diese Übersetzungs-App ist ungeprüft oder nicht unterstützt. Es wurde kein Text gesendet:** Installiere eine unterstützte Version über den Link oben.
- **Wähle eine Ausgangssprache und versuche es erneut:** Die App konnte die Sprache nicht erkennen. Wähle sie in der Übersetzungs-App und versuche es dann erneut.
- **Installiere das Sprachpaket der Ausgangssprache in der Übersetzungs-App:** Öffne Offline Translator, installiere das Paket für diese Sprache und versuche es dann erneut.
- **Diese Sprache benötigt eine neuere Version von Offline Translator:** Aktualisiere Offline Translator auf eine unterstützte Version und versuche es dann erneut.
- **Übersetzung fehlgeschlagen. Prüfe die Sprachpakete und versuche es erneut:** Öffne Offline Translator und prüfe, ob die Pakete, die du brauchst, installiert sind.
- **Übersetzung nicht verfügbar. Tippe auf Übersetzen, um es erneut zu versuchen:** Tippe erneut auf **Übersetzen**.
- **Keine App konnte Offline Translator oder die Downloadseite öffnen:** Installiere einen Webbrowser und versuche es dann erneut.
- **Die gespeicherte Zielsprache ist in Offline Translator nicht verfügbar:** Wähle eine andere **Zielsprache**.

## Globale Einstellungen

<figure><a href="/docs/android/translation-settings.svg"><img src="/docs/android/translation-settings.svg" alt="Übersetzungseinstellungen mit dem Hinweis zu Offline Translator, ausgeschaltetem Nachrichten automatisch übersetzen, Zielsprache und Über GitHub installieren." loading="lazy" width="360" height="440" /></a><figcaption class="type-small">Der Bildschirm Übersetzen nennt die empfohlene Übersetzungs-App und erklärt, wo Text verarbeitet wird, bevor du die automatische Übersetzung einschaltest. Wähle das Bild aus, um es zu vergrößern.</figcaption></figure>

Öffne **Einstellungen > Sprache & Stimme > Übersetzen**. Der Bildschirm empfiehlt Offline Translator, das auf deinem Gerät übersetzt, und wiederholt die Datenschutzwarnung von oben.

| Bedienelement | Wirkung |
|---|---|
| Nachrichten automatisch übersetzen | Schaltet die automatische Übersetzung für jeden Chat ein oder aus, der die globale Einstellung verwendet. Anfangs ist sie aus. |
| Zielsprache | Die Sprache, in die Nachrichten übersetzt werden. Anfangs ist Englisch eingestellt. Wenn du eine Sprache aus der Liste wählst, bleibt ihr Sprachpaket nicht installiert, bis du es in Offline Translator hinzufügst. |
| Übersetzungs-App öffnen | Öffnet Offline Translator, wo du Sprachpakete installierst und verwaltest. Wenn die App nicht installiert ist, zeigt dieses Bedienelement stattdessen **Über Zapstore installieren** oder **Über GitHub installieren**. |

**Übersetzen** bei einer Nachricht funktioniert immer, unabhängig von dieser Einstellung. Die automatische Übersetzung läuft nur dort, wo die wirksame Einstellung des Chats an ist.

## Einzelner Chat

Öffne die Details eines Chats und tippe auf **Nachrichten automatisch übersetzen**, um es für diesen Chat festzulegen. Die Wahl wird für jedes Profil getrennt gespeichert. Änderungen gelten, sobald du sie vornimmst, und **Schließen** schließt den Dialog.

- **Globale Einstellung verwenden** folgt **Einstellungen > Sprache & Stimme > Übersetzen**. **An** oder **Aus** überschreibt sie nur für diesen Chat.
- **Globale Zielsprache verwenden** ist zu Beginn angehakt. Entferne den Haken, um für diesen Chat eine andere **Zielsprache** zu wählen.
- **Übersetzungs-App öffnen** öffnet Offline Translator oder zeigt eine Installationsaktion, wenn die App nicht installiert ist.

Das Ändern des Modus ändert die Zielsprache nicht. Diese Einstellungen speichern nur deine Auswahl. Nachrichtentexte und Übersetzungen werden darin nicht gespeichert.

[Android-Einstellungen](/docs/settings/android)
