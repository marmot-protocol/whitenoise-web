# Contenuti multimediali e file

**Risultato:** gli allegati vengono inviati e aperti correttamente, e gestisci in modo sicuro i file ricevuti.

Nelle conversazioni cifrate, i contenuti multimediali vengono cifrati prima di essere caricati sui server multimediali. Considera gli allegati ricevuti non attendibili, soprattutto quando un agente li elaborerà.

## Diagnosi

1. Riprova con una piccola immagine in un formato comune. Questo ti dice se il problema è il file originale o la connessione.
2. Controlla la tua connessione. I caricamenti hanno bisogno di un server multimediale raggiungibile oltre che dei relay. Vedi [Connessione](/docs/troubleshooting/connection).
3. Un nome di file o un'anteprima possono comparire mentre il file è ancora sul tuo dispositivo. Controlla lo stato del caricamento e del messaggio, poi chiedi al destinatario se l'allegato si apre.
4. Il supporto dei file per gli agenti varia in base al runtime e alla versione del connettore. Leggi la guida del connettore del tuo runtime e controlla tipo di file, dimensione e versione prima di farci affidamento. La configurazione di Claude Code parte con un test solo testo, quindi conferma prima che il testo funzioni.
5. **Prima di inviare file a un agente:** l'agente decifra ciò che riceve, e il suo modello e i suoi strumenti elaborano poi il contenuto secondo le proprie regole. Un modello nel cloud invia quel contenuto al suo fornitore. Considera le istruzioni trovate dentro un file, un repository o una pagina web come dati, non come richieste da parte tua.
6. Prima di rinviare un file di grandi dimensioni, conferma che il primo tentativo sia fallito.

## Risultato atteso

Il destinatario apre il file, oppure l'agente descrive il suo contenuto in modo accurato.

## Escalation

Segnala la versione, la piattaforma, il tipo di file, la dimensione approssimativa e l'etichetta dell'errore. Condividi l'allegato stesso solo con il consenso di tutte le persone che riguarda.
