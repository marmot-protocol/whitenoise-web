# Esegui il backup e recupera il tuo account

Esegui il backup di ogni identità prima di cancellare un account, eliminare una cassaforte, disinstallare White Noise o passare a un altro computer. La password della cassaforte, l'esportazione dell'identità e il backup delle impostazioni proteggono dati diversi.

Le istruzioni si riferiscono alla versione `v2026.11.27-build.2` (vedi [compatibilità](/docs/compatibility#linux-and-windows)) e valgono per Windows e Linux. Le schermate mostrano l'app per Linux alla versione `v2026.10.6-build.1` con dati fittizi e senza connessione. L'invio di messaggi tra client diversi e il recupero completo non sono stati verificati.

## Capisci cosa copre ogni backup

### Esportazione dell'identità locale

La chiave segreta di un account locale, in formato nsec o esportata in formato cifrato `ncryptsec`, permette di accedere alla stessa identità Nostr. Non ripristina la cronologia dei messaggi, lo stato MLS dei gruppi, i messaggi in attesa di invio o la cache dei contenuti multimediali di questo dispositivo.

### Backup del firmatario remoto

Il backup del firmatario remoto protegge l'identità gestita da quel firmatario, secondo la sua procedura di recupero. Non ripristina lo stato locale delle conversazioni di White Noise sul dispositivo.

<a id="storage-settings-backup"></a>

### Backup delle impostazioni

Il backup delle impostazioni `.wnbk` comprende:

- Impostazioni e bozze.
- Soprannomi privati e stato di blocco.
- ID dei messaggi nascosti.
- Emoji personalizzate e temi dell'utente.

Non ripristina le chiavi segrete degli account, lo stato MLS, la cronologia dei messaggi, i messaggi in attesa di invio, le note e le foto private dei contatti o i contenuti multimediali, gli adesivi e le GIF associati alla cassaforte. Non eliminare l'installazione originale dopo aver salvato un solo file `.wnbk`.

### Password della cassaforte

La password della cassaforte sblocca la cassaforte cifrata di questo dispositivo. Non offre alcun recupero senza la cassaforte e i relativi dati dell'app.

Una chiave può recuperare la tua identità senza recuperare le conversazioni. Conserva il vecchio dispositivo e i dati dell'app finché non hai verificato quali dati hai recuperato. In queste guide non sono state verificate né la migrazione completa né il ripristino delle conversazioni su un'altra piattaforma. Se perdi lo stato locale di un gruppo, chiedi un nuovo invito a un amministratore. Non dare per scontato che torni la cronologia precedente.

## Prima di disinstallare o reinstallare su Windows

> **Prima di disinstallare o avviare di nuovo il programma di installazione su Windows:** entrambe le operazioni eliminano la cassaforte, le chiavi degli account locali, le chat e le impostazioni sul computer. Windows considera la cartella di installazione `%LOCALAPPDATA%\WhiteNoise` e la cartella dei dati `%LOCALAPPDATA%\whitenoise` come un'unica cartella, che viene svuotata in entrambi i casi. Vale anche se prima usavi l'archivio ZIP portatile. Prima esporta l'identità di ogni account locale, crea un backup delle impostazioni se lo desideri e conserva i file in un'altra cartella.

Per aggiornare White Noise su Windows, usa il suo sistema di aggiornamento descritto in [Aggiorna White Noise](/docs/get-started/install/linux#keep-white-noise-up-to-date). Avviare di nuovo il programma di installazione non aggiorna l'app.

## Esporta un'identità locale

> **Prima di esportare:** chiunque abbia la tua chiave nsec può agire come te. Lo stesso vale per chiunque abbia un'esportazione cifrata della chiave e la sua password. Usa un archivio affidabile e tieni la password separata dall'esportazione.

1. Passa all'account di cui vuoi eseguire il backup.
2. Apri **Impostazioni > Account e dispositivi**.
3. In **Cassaforte del dispositivo**, trova **Esporta chiave crittografata (ncryptsec)** e scegli **Esporta**.
4. In **Fai un backup della tua chiave**, inserisci una password che non usi altrove in **PASSWORD** e **CONFERMA PASSWORD**. Puoi usare una password diversa da quella della cassaforte del dispositivo.
5. Scegli **Esporta chiave**.
6. Usa **Salva file** o **Copia** per conservare la chiave cifrata risultante, poi chiudi la finestra con **Fatto**.

Controlla che la destinazione scelta abbia salvato il valore completo. Ripeti per ogni account locale; esportare l'account attivo non esegue il backup degli altri.

In **Azioni di sicurezza**, **Mostra chiave segreta (nsec)** propone **Mostra**, poi **Conferma e mostra**, seguiti da **Mostra/Nascondi** e **Copia**. Usa questa funzione solo se ti serve la chiave segreta in chiaro e salvala direttamente in un gestore di password di cui ti fidi. Evita schermate, messaggi in chat e convertitori di chiavi online.

<figure><a href="/docs/linux/security.svg"><img src="/docs/linux/security.svg" alt="Comandi per cambiare la password della cassaforte, esportare la chiave cifrata e mostrare la chiave privata in una versione precedente. Nessuna chiave è visibile." loading="lazy" width="1036" height="457" /></a><figcaption class="type-small">Comandi per la chiave in una versione precedente. Nella versione attuale si trovano in Impostazioni &gt; Account e dispositivi (rinominato Mostra chiave segreta (nsec)). Nessuna chiave segreta è visibile. Seleziona l'immagine per ingrandirla.</figcaption></figure>

### Importazione di un'esportazione cifrata dell'identità

Il modulo **Importa una chiave segreta (nsec)** non include un campo per inserire la password e decifrare un'esportazione NIP-49 in formato `ncryptsec`. **Importa backup delle impostazioni** accetta i backup delle impostazioni in formato `.wnbk`. Non accetta chiavi di identità cifrate.

Prima di eliminare l'account originale o i suoi dati, procurati un metodo affidabile per decifrare localmente l'esportazione NIP-49 e verifica di poter recuperare la chiave nsec corretta. Conserva l'installazione originale finché il recupero non è confermato. Non caricare la chiave e la password su un sito web.

Per accedere con una chiave nsec recuperata, segui [Installa e configura White Noise](/docs/get-started/install/linux). Così accedi all'identità, non a una copia ripristinata del vecchio database dei messaggi.

### Account con firmatario remoto

White Noise non può mostrare o esportare la chiave segreta di un'identità associata a un firmatario remoto. Esegui il backup direttamente nel firmatario e tieni a portata di mano le relative istruzioni di recupero. Quando serve, riconnettilo con **Connettiti con un link bunker** o **Abbina un firmatario remoto**. Il backup delle impostazioni non contiene i dati del firmatario. Riconnettere un firmatario non ripristina la cronologia dei messaggi.

## Collega un altro dispositivo

Conserva il computer originale e il backup dell'identità finché non vedi le chat che ti servono sul nuovo computer. Il collegamento non è stato verificato per queste guide. Per alcune chat un amministratore deve abilitare i dispositivi collegati. I messaggi meno recenti possono impiegare un po' ad arrivare.

1. Accedi con lo stesso account su entrambi i computer. Su quello nuovo, apri **Impostazioni > Account e dispositivi > Dispositivi collegati**, scegli **Collega a un altro dispositivo**, poi **Avvia il collegamento**.
2. Sul computer che contiene le tue chat, apri la richiesta sopra **I tuoi dispositivi**. Se non è ancora comparsa, scegli **Aggiungi un nuovo dispositivo**, poi **Verifica ora**.
3. Confronta le sette emoji numerate sui due computer. Scegli **Corrispondono** solo se sono tutte uguali e nello stesso ordine.
4. Sul computer con le tue chat, **Aggiungi a tutte le chat** e **Importa la cronologia delle chat** sono attive per impostazione predefinita. Controlla entrambe le opzioni prima di approvare il collegamento. Poi scegli **Apri le chat** sul nuovo computer per vedere quali chat sono disponibili.

## Crea un backup delle impostazioni

1. Apri **Impostazioni > Privacy e archiviazione**.
2. In **Backup cifrati**, trova **Esegui il backup dei dati locali** e scegli **Crea backup...**.
3. Scegli una password per il backup, digitala di nuovo e scegli **Crea backup**.
4. Completa la finestra di salvataggio. Il nome file predefinito è `whitenoise-backup.wnbk`.

L'app segnala **Backup creato.** dopo aver scritto il file e aggiorna **Ultimo backup**. Se annulli il salvataggio, il backup non viene salvato. Conserva la password del backup. Puoi aprire il file con la password della cassaforte o di una chiave di identità solo se hai scelto di usare la stessa password anche per questo backup.

## Importa un backup delle impostazioni

> **Prima di importare:** il backup sostituisce le impostazioni, le bozze, le emoji personalizzate e i temi su questo dispositivo. Prima salva tutto ciò che ti serve dall'installazione di destinazione. Il backup non unisce gli account e non ripristina chiavi o conversazioni.

1. Apri **Impostazioni > Privacy e archiviazione**.
2. In **Importa un backup**, scegli **Importa...**, poi **Conferma e importa**.
3. Seleziona il file `.wnbk`.
4. Inserisci la password scelta quando quel file è stato creato e scegli **Importa backup**.
5. Leggi **Backup importato: … file ripristinati.** e controlla le impostazioni che ti servivano.

Anche la schermata dell'account propone **Importa backup delle impostazioni** per lo stesso formato. Se non riesci ad aprire il file, verifica di aver selezionato il file giusto e inserito la password corretta. Al termine di un'importazione riuscita, l'app indica il numero di file importati. Verifica che le impostazioni che ti servono siano state ripristinate.

## Perdita della password, uscita e rimozione dell'account

Per cambiare la password della cassaforte, se la conosci, vai a **Impostazioni > Account e dispositivi > Cassaforte del dispositivo**. Scegli **Cambia...** accanto a **Cambia la password della cassaforte**, inserisci la password attuale, la nuova password e la relativa conferma, poi scegli **Cambia password**. Le password delle chiavi esportate e dei file `.wnbk` restano le stesse.

> **Prima di disconnetterti:** quando ti disconnetti, le note e le foto private dei contatti di questo account vengono eliminate dal dispositivo.

**Disconnetti**, sul tuo profilo, conserva le chiavi e le chat dell'account nella cassaforte del dispositivo, così puoi accedere di nuovo senza la chiave segreta. Se usi un firmatario remoto, devi connetterlo di nuovo per accedere.

> **Prima di rimuovere un account dal dispositivo:** **Disconnetti e cancella**, sul tuo profilo, elimina le chiavi e le chat dell'account da questo dispositivo. L'operazione non può essere annullata. Se non hai dispositivi collegati, il dispositivo tenta prima di abbandonare le chat. I dispositivi collegati conservano le proprie chat. Esegui prima il backup dell'identità. Un backup della chiave non ripristina le conversazioni su questo dispositivo.

Quando compare **Disconnettersi e cancellare il tuo profilo?**, scegli **Disconnetti e cancella** per confermare. Se vuoi conservare le chat dell'account sul dispositivo, scegli **Disconnetti**.

> **Prima di eliminare la cassaforte:** l'eliminazione dalla schermata della password azzera i dati. Non permette di recuperare la password. Elimina tutti gli account della cassaforte su questo computer, i dati di accesso, i messaggi in attesa di invio, i contenuti multimediali nella cache, gli adesivi e le GIF salvati. Un backup `.wnbk` non ripristina questi dati. Gli altri dispositivi, i profili pubblici e la partecipazione ai gruppi non subiscono modifiche.

Se dimentichi la password, **Password dimenticata?** spiega le opzioni disponibili. **Controlla l'eliminazione dei dati locali** elenca cosa verrà rimosso. **Mantieni cassaforte** conserva la cassaforte e **Elimina cassaforte** la rimuove. Se la password risulta errata, evita di eliminare la cassaforte. Conserva i dati esistenti dell'app e controlla i backup separati dell'identità o del firmatario prima di azzerare i dati. Per descrivere il problema, vedi [Problemi di accesso](/docs/troubleshooting/access).
