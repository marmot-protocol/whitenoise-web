# Costruisci con Marmot

## Per iniziare

Marmot è il protocollo. Una libreria Marmot è il tuo punto di partenza, mentre la tua app fornisce l’interfaccia per account, conversazioni e messaggi.

Il Marmot Development Kit (MDK) è la libreria Rust che usa White Noise. La maggior parte della ricerca e dello sviluppo di Marmot confluisce in MDK.

Le librerie Marmot sono disponibili anche in altri linguaggi:

- TypeScript: [marmot-ts](https://github.com/marmot-protocol/marmot-ts)
- Kotlin: [marmot-kmp](https://github.com/vitorpamplona/marmot-kmp), estratta da Amethyst
- C#: [Scramble.Marmot](https://github.com/DavidGershony/Scramble/tree/master/src/Scramble.Marmot.Engine), il motore alla base di Scramble
- Odin: [mdk-odin](https://gitworkshop.dev/cyberguy.fyi/relay.ngit.dev/mdk-odin)
- Common Lisp: [cl-marmot](https://github.com/modus-lisp/cl-marmot)

I repository qui sotto includono librerie e app esistenti da cui puoi imparare.

## Perché scegliere Marmot

Marmot è adatto alle app in cui persone o agenti dialogano in gruppi con crittografia end-to-end, si identificano con chiavi Nostr e scambiano messaggi tramite relay che chiunque può gestire.

Cosa ottieni:

- Un motore Rust che White Noise usa su Android e iOS, con binding Swift e Kotlin (MarmotKit) e un’interfaccia C.
- Crittografia di gruppo basata su Messaging Layer Security (MLS), con aggiunta e rimozione dei membri.
- Identità dell’account basata su chiavi Nostr, senza numero di telefono né indirizzo email.
- Codice sorgente con licenza MIT.

Di cosa è responsabile la tua app:

- Custodire al sicuro la chiave privata di ogni account e il database locale. Perdere l’una o l’altro può significare perdere l’account o la sua cronologia delle conversazioni su quel dispositivo.
- Scegliere i relay. Ogni partecipante deve poter raggiungere i relay su cui gli altri pubblicano inviti e messaggi.
- Spiegare alle persone cosa possono vedere i relay: messaggi cifrati, orari e informazioni di connessione.

Un altro approccio può essere più adatto se ti serve un server che legga, cerchi o moderi il contenuto dei messaggi, oppure la ricerca dei contatti per numero di telefono.

Se la tua app ha già i messaggi diretti, mantieni quel flusso durante una fase pilota e prova Marmot per i gruppi in parallelo.

[Costruisci una chat a due](/docs/build/first-chat) per vedere un account accettare un invito e ricevere un messaggio cifrato tramite un relay Nostr locale temporaneo. Il tutorial verifica anche che il gruppo e il messaggio siano ancora presenti dopo un riavvio.

## MDK

Il Marmot Development Kit è un workspace Rust per creare client di messaggistica. Include un runtime per le app, la gestione di account e gruppi, l’archiviazione cifrata e il trasporto di rete.

Per un’app, parti da `marmot-app`. I binding per altri linguaggi sono disponibili tramite `marmot-uniffi`. Le librerie di livello più basso ci sono quando ti serve più controllo.

Per esplorare il workspace, installa la versione di Rust indicata nel suo file toolchain, poi esegui:

```sh
git clone https://github.com/marmot-protocol/mdk.git
cd mdk
cargo test -p cgka-engine
```

[Documentazione completa di MDK su GitHub](https://github.com/marmot-protocol/mdk/blob/master/README.md)

## TypeScript

marmot-ts offre interfacce per client, gruppi, archiviazione e rete per i progetti TypeScript.

```sh
npm install @internet-privacy/marmot-ts
```

La libreria è in versione alpha; i suoi manutentori ne sconsigliano l’uso in produzione.

[Documentazione completa di TypeScript su GitHub](https://github.com/marmot-protocol/marmot-ts/blob/master/README.md)

## Flusso del client

Un client di messaggistica di base deve:

1. Creare o caricare l’identità di un account.
2. Pubblicare il materiale crittografico necessario perché gli altri possano invitare l’account.
3. Creare un gruppo o accettare un invito.
4. Inviare e ricevere messaggi cifrati tramite il gruppo.
5. Salvare lo stato locale, così le conversazioni possono continuare dopo un riavvio.

Usa le operazioni di MDK per gruppi e messaggi per realizzare questo flusso.

## Nozioni di base sul protocollo

Marmot usa le chiavi pubbliche Nostr per l’identità degli account e Messaging Layer Security (MLS) per gestire la crittografia all’interno di un gruppo. I client in genere recapitano i messaggi cifrati tramite i relay Nostr.

I client compatibili devono concordare su come vengono elaborate identità, inviti e modifiche ai gruppi. La specifica definisce queste regole; MDK le implementa per la tua app.

[Specifica completa del protocollo su GitHub](https://github.com/marmot-protocol/marmot/blob/master/README.md)
