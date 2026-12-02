# Guida rapida alla compilazione

Questa guida rapida ti mostra come scaricare il Marmot Development Kit (MDK) a un commit preciso ed eseguire un piccolo gruppo di test in locale. Conferma che la tua toolchain può compilare e testare una parte del motore prima di iniziare a lavorare su un client.

## Prerequisiti

- git
- Rust 1.97.1, la versione indicata nel file toolchain al commit fissato

## Passaggi

1. Clona MDK e passa al commit fissato:

```sh
git clone https://github.com/marmot-protocol/mdk.git
cd mdk
git checkout d20329e9ac6337294a9b4414a55f97bc76b6581d
```

2. Esegui i test mirati sull’archiviazione:

```sh
cargo test --locked -p cgka-engine --lib message_processor::store::tests
```

Il flag `--locked` fa sì che Cargo usi le versioni delle dipendenze presenti nel lockfile di cui è stato fatto il commit.

## Risultato atteso

A questo commit, il comando ha eseguito 3 test e 0 sono falliti. Questo risultato riguarda un piccolo gruppo di test sull’archiviazione del motore e nient’altro. Non verifica il resto della suite di test, la consegna in rete né il funzionamento su un dispositivo.

## Se fallisce

1. Esegui `git rev-parse HEAD` e controlla che stampi il commit completo indicato sopra.
2. Esegui `rustc --version` e confronta il risultato con 1.97.1.
3. Salva l’output completo del comando senza modificarlo.
4. Apri una issue nel repository MDK. Includi il commit, la tua versione di Rust, il tuo sistema operativo e l’output. La pagina Contribuire elenca cosa rimuovere prima di pubblicare.

## Passi successivi

Per un’app, parti da `marmot-app`. I binding per altri linguaggi sono in `marmot-uniffi`. Leggi il flusso del client nella pagina Costruisci, poi segui Costruisci una chat a due per inviare il primo messaggio cifrato.
