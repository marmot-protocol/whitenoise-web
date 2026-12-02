# Recupera un agente

Quando un agente smette di rispondere o si blocca a metà di un’attività, un’azione potrebbe essere già avvenuta. Scopri cosa è successo prima di riprovare.

**Prima di riprovare.** Ripetere una richiesta può ripeterne gli effetti, come un secondo commit, messaggio o acquisto. Prima conferma l’esito del primo tentativo.

## Diagnosi

1. Salva la richiesta esatta che hai inviato, l’ora e qualsiasi errore mostrato dall’agente o dal connettore.
2. Distingui lo stato di White Noise dall’attività dell’agente. Lo stato di invio che vedi sul telefono è locale e non conferma che il connettore abbia ricevuto il messaggio.
3. Sul computer, controlla che il runtime dell’agente sia in esecuzione e abbia ancora l’accesso effettuato.
4. Se usi Hermes o OpenClaw, conferma che il gateway sia stato riavviato come indica la guida dopo l’installazione o le modifiche.
5. Controlla direttamente gli effetti esterni: i file del progetto, il repository o il servizio che l’agente stava usando.
6. Controlla la tua rete. Un relay, una VPN o un provider possono bloccare o ritardare il traffico.

## Riprova in sicurezza

1. Annota cosa è stato completato e cosa no.
2. Invia un messaggio di prova innocuo e attendi una risposta. Vedi [Instradamento dell’agente](/docs/agents/routing).
3. Chiedi solo i passaggi rimanenti e indica cosa è già stato fatto.

## Risultato atteso

L’agente risponde al messaggio di prova e il lavoro rimanente viene completato senza duplicati.

## Escalation

Se il connettore continua a non funzionare, segui la risoluzione dei problemi nella guida del runtime nel repository MDK. Evita di reinstallare o cancellare lo stato come primo passo. Segnala il problema con gli errori che hai salvato e i contenuti privati rimossi.
