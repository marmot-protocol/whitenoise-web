# Stato ed errori

Un client Marmot salva uno stato locale in modo che le conversazioni possano continuare dopo un riavvio. Quello stato contiene i dati del gruppo MLS di cui il tuo client ha bisogno per decifrare e inviare messaggi, quindi trattalo con cura quando qualcosa non funziona.

## Cosa significa stato locale

- La chiave di identità identifica l’account. Da sola non può ripristinare la cronologia dei messaggi né lo stato del gruppo MLS.
- Cancellare i dati dell’app o reinstallarla può rimuovere in modo permanente le conversazioni da quel dispositivo. Evita entrambe le azioni quando inizi a diagnosticare un problema.
- Le modifiche ai gruppi possono arrivare fuori ordine. Elaborale con le operazioni della libreria per gruppi e messaggi, così il tuo stato resta coerente con quello degli altri membri.

## Tieni separati gli stati

Mostra lo stato di invio locale e lo stato del destinatario come due cose diverse. Quando un relay accetta un evento, questo dimostra che il tuo client lo ha pubblicato. Non dimostra che il destinatario lo abbia ricevuto, decifrato o letto. Anche le notifiche push dipendono dal permesso del sistema operativo e dalle condizioni in background, quindi nemmeno loro possono dimostrare la consegna.

## Diagnosticare un errore

1. Prima di cambiare qualsiasi cosa, salva la richiesta esatta, il testo dell’errore, la versione della libreria e il commit.
2. Individua quale livello è fallito: identità, invito, elaborazione del gruppo, archiviazione o trasporto.
3. Per gli errori di trasporto, controlla se i relay sono raggiungibili. Relay, VPN e provider di rete possono tutti bloccare il traffico.
4. Se non sei sicuro che qualcosa sia arrivato in rete, come un messaggio o una modifica a un gruppo, confermalo prima. Controlla i relay oppure chiedilo al destinatario.
5. Riprova solo dopo aver capito che il tentativo precedente è fallito. Invii duplicati alla cieca possono causare messaggi ripetuti o modifiche ai gruppi in conflitto.

## Log e screenshot

I log possono contenere identificatori e contenuti di altre persone. Prima di condividere un log, oscura le chiavi dei contatti, gli identificatori di gruppi e messaggi e il testo dei messaggi. Non includere mai le chiavi private.

## Escalation

Se lo stato continua a sembrare incoerente, apri una issue nel repository della libreria con i dettagli che hai salvato. Chiedi ai manutentori prima di eliminare qualsiasi dato locale.
