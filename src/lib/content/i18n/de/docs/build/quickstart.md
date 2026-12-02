# Schnellstart zum Entwickeln

Dieser Schnellstart gibt dir eine festgelegte Kopie des Marmot Development Kit (MDK) und führt eine kleine lokale Testgruppe aus. Er bestätigt, dass deine Toolchain einen Teil der Engine bauen und testen kann, bevor du mit einem Client beginnst.

## Voraussetzungen

- git
- Rust 1.97.1, die Version aus der Toolchain-Datei beim festgelegten Commit

## Schritte

1. Klone MDK und checke den festgelegten Commit aus:

```sh
git clone https://github.com/marmot-protocol/mdk.git
cd mdk
git checkout d20329e9ac6337294a9b4414a55f97bc76b6581d
```

2. Führe die gezielten Speichertests aus:

```sh
cargo test --locked -p cgka-engine --lib message_processor::store::tests
```

Das Flag `--locked` sorgt dafür, dass Cargo die Abhängigkeitsversionen aus der eingecheckten Lockfile verwendet.

## Erwartetes Ergebnis

Bei diesem Commit hat der Befehl 3 Tests ausgeführt, und 0 sind fehlgeschlagen. Dieses Ergebnis betrifft nur eine kleine Gruppe von Speichertests der Engine und sonst nichts. Es sagt nichts über die vollständige Testsuite, die Netzwerkzustellung oder ein Gerät aus.

## Wenn es fehlschlägt

1. Führe `git rev-parse HEAD` aus und prüfe, ob er den oben gezeigten vollständigen Commit ausgibt.
2. Führe `rustc --version` aus und vergleiche das Ergebnis mit 1.97.1.
3. Speichere die vollständige Ausgabe des Befehls unverändert.
4. Eröffne ein Issue im MDK-Repository. Gib den Commit, deine Rust-Version, dein Betriebssystem und die Ausgabe an. Die Seite „Mitwirken“ nennt, was du vor dem Posten entfernen solltest.

## Nächste Schritte

Für eine App beginnst du mit `marmot-app`. Bindings für andere Sprachen findest du in `marmot-uniffi`. Lies den Client-Ablauf auf der Seite „Mit Marmot entwickeln“ und folge dann „Chat für zwei Personen bauen“, um eine erste verschlüsselte Nachricht zu senden.
