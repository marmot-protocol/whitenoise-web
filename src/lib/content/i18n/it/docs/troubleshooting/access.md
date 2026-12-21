# Accesso all'account

**Risultato:** puoi usare di nuovo la tua identità White Noise e capisci esattamente cosa ripristina la tua chiave privata.

**Prerequisiti:** il dispositivo che contiene l'account, oppure un backup sicuro della tua chiave privata.

**Prima di agire:** White Noise non può reimpostare né recuperare la tua chiave privata, quindi conserva il tuo backup in modo sicuro. La tua chiave ripristina solo la tua identità. La cronologia dei messaggi e lo stato di cifratura dei gruppi si trovano sul dispositivo che li contiene, e reinstallare l'app o cancellarne i dati elimina le conversazioni salvate su quel dispositivo.

Per un backup cifrato dell'identità su Android, iOS o macOS, segui prima [Importare un backup cifrato](/docs/settings/identity#encrypted-backup-import). Per l'accesso alla cassaforte di Windows e Linux e i limiti dei backup, usa [Esegui il backup e recupera il tuo account](/docs/using/recovery/linux) prima di cambiare o rimuovere qualsiasi file.

## Diagnosi

1. Parti dal dispositivo che ha già l'account. Se l'app si apre ma si comporta in modo anomalo, riavviala e segui le indicazioni in [Connessione](/docs/troubleshooting/connection) prima di cambiare qualsiasi altra cosa.
2. Mantieni l'installazione esistente. I dati delle conversazioni si trovano sul dispositivo, quindi considera la reinstallazione o la cancellazione dei dati dell'app come ultima risorsa.
3. Stai passando a un nuovo dispositivo? Su Android, collega il nuovo dispositivo da uno già connesso per entrare nelle chat compatibili e portare i messaggi precedenti (vedi [Dispositivi collegati](/docs/using/devices/android)), oppure ripristina un [Backup della cronologia](/docs/settings/android#history-backups). Su iOS, collega il nuovo dispositivo a uno che ha già il profilo così che compaiano le chat con i dispositivi collegati attivati (vedi [Dispositivi](/docs/settings/ios#devices) e [Dispositivi collegati in una chat](/docs/using/groups/ios#linked-devices-in-a-chat)). Su macOS, vedi [Collega questo Mac a un altro dispositivo](/docs/using/recovery/macos#link-this-mac-to-another-device). Su Windows e Linux, il collegamento dei dispositivi è disponibile per le chat compatibili (non verificato per queste guide; vedi [Collega un altro dispositivo](/docs/using/recovery/linux#link-another-device)). Sulle piattaforme o nelle chat senza collegamento dei dispositivi, importare la chiave privata mantiene la stessa identità, ma le conversazioni precedenti e il loro stato di cifratura restano sul vecchio dispositivo e ricominci da zero.
4. Se sospetti che ti abbiano rubato il dispositivo o la chiave, considera l'identità compromessa e avvisa i tuoi contatti tramite un altro canale affidabile. I messaggi già salvati sul dispositivo rubato restano lì, perché la cifratura non può cancellarli.
5. Condividi solo la tua chiave pubblica (`npub`). Tieni la tua chiave privata fuori dalle chat e dalle richieste di assistenza, e fuori anche dai prompt degli agenti.

## Risultato atteso

L'account si apre con la stessa chiave pubblica. Su una nuova installazione, i contatti potrebbero dover invitarti di nuovo alle conversazioni.

## Escalation

Se l'account continua a non caricarsi, annota la versione dell'app e la piattaforma. Copia anche il testo esatto dell'errore, poi segui [Segnala un problema](/docs/troubleshooting/report-problem). Prima di condividere screenshot, rimuovi eventuali chiavi e nomi dei contatti. Rimuovi anche il contenuto dei messaggi.
