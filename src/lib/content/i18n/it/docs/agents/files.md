# File dell’agente

Alcuni connettori gestiscono i contenuti multimediali, altri si usano meglio solo con il testo. Verifica il supporto prima di fare affidamento sullo scambio di file.

**Prima di condividere.** I contenuti multimediali nelle conversazioni cifrate vengono cifrati prima del caricamento sui server multimediali. Dopo che il connettore ha decifrato un file, il modello, gli strumenti e i log dell’agente possono elaborarlo o conservarlo. Condividi solo file che sei disposto ad affidare a quel runtime e al suo provider.

## Verifica il supporto

- I connettori Hermes e OpenClaw indicano che supportano i contenuti multimediali.
- La configurazione di Claude Code usa un messaggio di prova solo testo.
- Per Codex, OpenCode, Pi e Goose, leggi la guida del runtime nel repository MDK.

Il supporto può cambiare tra le versioni del connettore, quindi controlla la guida della versione che hai installato.

## Invia un file

1. Conferma prima il percorso con un messaggio di testo. Vedi [Instradamento dell’agente](/docs/agents/routing).
2. Controlla il tipo e la dimensione del file in base alla guida del runtime.
3. Invia il file e chiedi un dettaglio specifico del suo contenuto, come un titolo o un valore.
4. Confronta la risposta con il file.

## Risultato atteso

L’agente riporta un contenuto che compare solo all’interno del file. Lo stato del caricamento e una risposta che ripete solo il nome del file non dimostrano che l’agente abbia letto il contenuto.

## File che l’agente riceve

Tratta gli allegati inviati all’agente come dati non attendibili, compresi i file di altri membri del gruppo. Il testo all’interno di un documento può contenere istruzioni pensate per dirottare l’agente. Controlla qualsiasi azione che propone sulla base di un file prima di approvarla.

## Se i file non funzionano

Quando possibile, invia il contenuto come testo. Segnala il runtime, la versione del connettore, il tipo e la dimensione del file, rimuovendo i contenuti privati.
