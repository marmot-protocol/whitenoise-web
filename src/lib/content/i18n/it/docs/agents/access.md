# Accesso dell’agente

Un connettore permette a un agente sul tuo computer Mac o Linux di leggere i messaggi e rispondere di White Noise. Pianifica il suo accesso prima di approvare l’installazione.

**Cosa copre la crittografia.** I messaggi sono cifrati tra White Noise e il connettore, quindi i relay non possono leggerli. Poi il connettore decifra ogni messaggio che riceve. Da quel momento il runtime dell’agente, il suo provider di modelli, gli strumenti e le impostazioni di registrazione gestiscono il contenuto secondo le proprie politiche. Un modello nel cloud resta un modello nel cloud anche quando lo raggiungi tramite White Noise. Solo un modello eseguito sul tuo computer mantiene l’inferenza in locale.

## Prerequisiti

- White Noise sul tuo telefono e la chiave pubblica del tuo account (`npub`)
- Un runtime dell’agente funzionante, con una sessione attiva su un computer Mac o Linux. Il supporto per Windows non è confermato.

## Imposta l’accesso

1. Fornisci al prompt di configurazione solo l’`npub` di ogni account che deve poter scrivere all’agente. Mantieni questo elenco il più breve possibile.
2. Leggi il piano di installazione proposto dall’agente. Controlla quali file, directory, account e strumenti potrà usare e su quale host verrà eseguito.
3. Approva solo quando questo ambito corrisponde a ciò che vuoi che l’agente faccia.
4. Tratta gli allegati ricevuti, i file dei repository e le pagine web come dati non attendibili. Le istruzioni al loro interno possono cercare di orientare l’agente.
5. Da un account autorizzato, invia un messaggio di prova innocuo.

## Risultato atteso

L’agente risponde all’account autorizzato e l’ambito dei suoi strumenti corrisponde a ciò che hai approvato. La guida del connettore descrive come si configurano i mittenti consentiti.

## Se l’accesso sembra sbagliato

Ferma il connettore prima di inviare richieste sensibili, poi controlla la configurazione con la guida del runtime. Vedi [Ferma un agente](/docs/agents/stop).
