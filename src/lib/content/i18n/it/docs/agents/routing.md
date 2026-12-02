# Instradamento dell’agente

Prima di chiedere a un agente di modificare file o di agire per te, conferma dove vanno i tuoi messaggi. Una directory di progetto o un account sbagliati possono mandare il lavoro nel posto sbagliato.

## Prerequisiti

- Un connettore installato e approvato per il tuo account
- La chiave pubblica dell’agente, aggiunta tramite Nuovo messaggio in White Noise

## Verifica il percorso

1. Apri la conversazione con l’agente dall’account che hai autorizzato durante la configurazione.
2. Scegli la posizione di lavoro. Con Codex, invia un messaggio che contiene il percorso della directory, come `/path/to/project`. Con Claude Code, scegli una directory di progetto attendibile nella tua cartella home. Con OpenCode, scegli la directory del progetto che vuoi fargli usare. Gli altri runtime seguono la propria guida.
3. Invia una richiesta di prova innocua, per esempio chiedendo quale runtime e quale directory sta usando, e attendi la risposta. La configurazione di Claude Code richiede un messaggio di prova solo testo.
4. Confronta la risposta con ciò che ti aspetti: runtime, computer, conversazione e progetto.
5. Ripeti la verifica dopo aver cambiato directory, conversazione, account o impostazioni del connettore.

## Risultato atteso

L’agente risponde nella stessa conversazione e indica il runtime e il progetto che hai scelto.

## Se il percorso è sbagliato

- Smetti di inviare richieste di attività finché il percorso non è corretto.
- Tieni separati ogni conversazione e ogni progetto. Riutilizzare l’ambiente di un altro gruppo come soluzione di ripiego può esporre i file o il contesto di quel gruppo alle persone sbagliate.
- Ricontrolla la configurazione con la guida del runtime nel repository MDK.
- Se le risposte non arrivano mai, segui [Recupera un agente](/docs/agents/recovery).
