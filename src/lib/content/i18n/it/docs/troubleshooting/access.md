# Accesso all'account

**Risultato:** puoi usare di nuovo la tua identità White Noise e capisci esattamente cosa ripristina la tua chiave privata.

**Prerequisiti:** il dispositivo che contiene l'account, oppure un backup sicuro della tua chiave privata.

**Prima di agire:** White Noise non può reimpostare né recuperare la tua chiave privata, quindi conserva il tuo backup in modo sicuro. La tua chiave ripristina solo la tua identità. La cronologia dei messaggi e lo stato di cifratura dei gruppi si trovano sul dispositivo che li contiene, e reinstallare l'app o cancellarne i dati elimina le conversazioni salvate su quel dispositivo.

Per un backup cifrato dell'identità su Android o iOS, segui prima [Importare un backup cifrato](/docs/settings/identity#encrypted-backup-import). Per l'accesso alla cassaforte di Linux e i limiti dei backup, usa [Esegui il backup e recupera il tuo account](/docs/using/recovery/linux) prima di cambiare o rimuovere qualsiasi file.

## Diagnosi

1. Parti dal dispositivo che ha già l'account. Se l'app si apre ma si comporta in modo anomalo, riavviala e segui le indicazioni in [Connessione](/docs/troubleshooting/connection) prima di cambiare qualsiasi altra cosa.
2. Mantieni l'installazione esistente. I dati delle conversazioni si trovano sul dispositivo, quindi considera la reinstallazione o la cancellazione dei dati dell'app come ultima risorsa.
3. Stai passando a un nuovo dispositivo? Importa lì la tua chiave privata per mantenere la stessa identità, e aspettati di ricominciare da zero. Le conversazioni precedenti e il loro stato di cifratura restano sul vecchio dispositivo. Se i dispositivi non sono collegati, usa il profilo su un solo dispositivo. White Noise non sincronizza la cronologia delle conversazioni tra le installazioni. Su iOS puoi invece collegare il nuovo dispositivo a uno che ha già il profilo. Su di esso compaiono solo le chat con i dispositivi collegati attivati; vedi [Dispositivi](/docs/settings/ios#devices) e [Dispositivi collegati in una chat](/docs/using/groups/ios#linked-devices-in-a-chat).
4. Se sospetti che ti abbiano rubato il dispositivo o la chiave, considera l'identità compromessa e avvisa i tuoi contatti tramite un altro canale affidabile. I messaggi già salvati sul dispositivo rubato restano lì, perché la cifratura non può cancellarli.
5. Condividi solo la tua chiave pubblica (`npub`). Tieni la tua chiave privata fuori dalle chat e dalle richieste di assistenza, e fuori anche dai prompt degli agenti.

## Risultato atteso

L'account si apre con la stessa chiave pubblica. Su una nuova installazione, i contatti potrebbero dover invitarti di nuovo alle conversazioni.

## Escalation

Se l'account continua a non caricarsi, annota la versione dell'app e la piattaforma. Copia anche il testo esatto dell'errore, poi segui [Segnala un problema](/docs/troubleshooting/report-problem). Prima di condividere screenshot, rimuovi eventuali chiavi e nomi dei contatti. Rimuovi anche il contenuto dei messaggi.
