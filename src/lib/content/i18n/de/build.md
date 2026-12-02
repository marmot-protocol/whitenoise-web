# Mit Marmot entwickeln

## Erste Schritte

Marmot ist das Protokoll. Eine Marmot-Bibliothek ist dein Ausgangspunkt, und deine App liefert die Oberfläche für Konten, Unterhaltungen und Nachrichten.

Das Marmot Development Kit (MDK) ist die Rust-Bibliothek, die White Noise verwendet. Der größte Teil der Forschung und Entwicklung an Marmot fließt in MDK.

Marmot-Bibliotheken gibt es auch in anderen Sprachen:

- TypeScript: [marmot-ts](https://github.com/marmot-protocol/marmot-ts)
- Kotlin: [marmot-kmp](https://github.com/vitorpamplona/marmot-kmp), aus Amethyst herausgelöst
- C#: [Scramble.Marmot](https://github.com/DavidGershony/Scramble/tree/master/src/Scramble.Marmot.Engine), die Engine hinter Scramble
- Odin: [mdk-odin](https://gitworkshop.dev/cyberguy.fyi/relay.ngit.dev/mdk-odin)
- Common Lisp: [cl-marmot](https://github.com/modus-lisp/cl-marmot)

Die unten genannten Repositories enthalten Bibliotheken und bestehende Apps, von denen du lernen kannst.

## Marmot wählen

Marmot passt zu Apps, in denen Menschen oder Agenten in Ende-zu-Ende-verschlüsselten Gruppen kommunizieren, sich mit Nostr-Schlüsseln ausweisen und Nachrichten über Relays austauschen, die jeder betreiben kann.

Das bekommst du:

- Eine Rust-Engine, die White Noise unter Android und iOS verwendet, mit Swift- und Kotlin-Bindings (MarmotKit) und einer C-Schnittstelle.
- Gruppenverschlüsselung auf Basis von Messaging Layer Security (MLS), einschließlich Hinzufügen und Entfernen von Mitgliedern.
- Kontoidentität aus Nostr-Schlüsseln, ohne Telefonnummer oder E-Mail-Adresse.
- Quellcode unter MIT-Lizenz.

Dafür ist deine App verantwortlich:

- Den privaten Schlüssel und die lokale Datenbank jedes Kontos sicher aufbewahren. Geht eines von beiden verloren, kann das den Verlust des Kontos oder seines Unterhaltungsverlaufs auf diesem Gerät bedeuten.
- Relays auswählen. Jeder Teilnehmer muss die Relays erreichen, auf denen andere Einladungen und Nachrichten veröffentlichen.
- Den Menschen erklären, was Relays sehen können: verschlüsselte Nachrichten, Zeitpunkte und Verbindungsinformationen.

Ein anderer Ansatz passt möglicherweise besser, wenn ein Server Nachrichteninhalte lesen, durchsuchen oder moderieren soll oder wenn du Kontaktsuche per Telefonnummer brauchst.

Wenn deine App bereits Direktnachrichten hat, behalte diesen Ablauf während eines Pilotbetriebs bei und teste Marmot parallel dazu für Gruppen.

[Baue einen Chat für zwei Personen](/docs/build/first-chat) und sieh dabei, wie ein Konto eine Einladung annimmt und über ein temporäres lokales Nostr-Relay eine verschlüsselte Nachricht empfängt. Das Tutorial prüft außerdem, ob Gruppe und Nachricht nach einem Neustart noch da sind.

## MDK

Das Marmot Development Kit ist ein Rust-Workspace zum Entwickeln von Messaging-Clients. Es enthält eine App-Laufzeitumgebung, Konto- und Gruppenverwaltung, verschlüsselte Speicherung und Netzwerktransport.

Für eine App beginnst du mit `marmot-app`. Bindings für andere Sprachen gibt es über `marmot-uniffi`. Bibliotheken auf niedrigerer Ebene stehen bereit, wenn du mehr Kontrolle brauchst.

Um den Workspace zu erkunden, installiere die Rust-Version aus seiner Toolchain-Datei und führe dann Folgendes aus:

```sh
git clone https://github.com/marmot-protocol/mdk.git
cd mdk
cargo test -p cgka-engine
```

[Vollständige MDK-Dokumentation auf GitHub](https://github.com/marmot-protocol/mdk/blob/master/README.md)

## TypeScript

marmot-ts bietet Schnittstellen für Client, Gruppen, Speicherung und Netzwerk in TypeScript-Projekten.

```sh
npm install @internet-privacy/marmot-ts
```

Die Bibliothek befindet sich in der Alpha-Phase; ihre Maintainer raten vom Produktiveinsatz ab.

[Vollständige TypeScript-Dokumentation auf GitHub](https://github.com/marmot-protocol/marmot-ts/blob/master/README.md)

## Client-Ablauf

Ein einfacher Messaging-Client muss Folgendes tun:

1. Eine Kontoidentität erstellen oder laden.
2. Das Schlüsselmaterial veröffentlichen, das andere zum Einladen brauchen.
3. Eine Gruppe erstellen oder eine Einladung annehmen.
4. Verschlüsselte Nachrichten über die Gruppe senden und empfangen.
5. Den lokalen Zustand speichern, damit Unterhaltungen nach einem Neustart weitergehen können.

Nutze die Gruppen- und Nachrichtenoperationen von MDK, um diesen Ablauf umzusetzen.

## Grundlagen des Protokolls

Marmot verwendet öffentliche Nostr-Schlüssel als Kontoidentität und Messaging Layer Security (MLS), um die Verschlüsselung innerhalb einer Gruppe zu verwalten. Clients liefern die verschlüsselten Nachrichten üblicherweise über Nostr-Relays aus.

Kompatible Clients müssen sich darauf einigen, wie Identitäten, Einladungen und Gruppenänderungen verarbeitet werden. Die Spezifikation legt diese Regeln fest; MDK setzt sie für deine App um.

[Vollständige Protokollspezifikation auf GitHub](https://github.com/marmot-protocol/marmot/blob/master/README.md)
