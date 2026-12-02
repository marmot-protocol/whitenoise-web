# Esegui il backup e recupera il tuo account

Esegui il backup di ogni identità prima di rimuovere un account, eliminare una cassaforte o passare a un altro computer. La password della cassaforte, l'esportazione di un'identità e il backup delle impostazioni di Linux proteggono cose diverse.

Il testo segue la [fonte Linux verificata](/docs/compatibility#linux). Gli screenshot mostrano `v2026.10.6-build.1` con dati sintetici offline. I controlli possono differire; la messaggistica tra client diversi e il ripristino completo non sono stati verificati.

## Capisci cosa copre ogni backup

### Esportazione dell'identità locale

La chiave privata di un account locale, come nsec o come esportazione cifrata `ncryptsec`, ti permette di accedere con la stessa identità Nostr. Non ripristina la cronologia dei messaggi di questo dispositivo, lo stato dei gruppi MLS, gli invii in coda o la cache dei media.

### Backup del firmatario remoto

Il backup del firmatario remoto protegge l'identità gestita da quel firmatario, secondo la sua procedura di recupero. Non ripristina lo stato locale delle conversazioni di White Noise sul dispositivo.

### Backup delle impostazioni di archiviazione

Il backup `.wnbk` di Archiviazione include:

- Impostazioni e bozze.
- Soprannomi privati e stato di blocco.
- ID dei messaggi nascosti.
- Emoji personalizzate e temi dell'utente.

Non ripristina le chiavi private degli account, lo stato MLS, la cronologia dei messaggi, la coda di invio offline né gli archivi di media, sticker e GIF legati alla cassaforte.

L'opzione **Esegui il backup di tutto** in Archiviazione crea un backup delle impostazioni. Il backup non comprende l'intera cassaforte né l'account. Non eliminare l'installazione originale dopo aver salvato solo un file `.wnbk`.

### Password della cassaforte

La password della cassaforte sblocca la cassaforte cifrata di questo dispositivo. Non offre alcun recupero senza la cassaforte e i relativi dati dell'app.

Una chiave può recuperare la tua identità senza recuperare le tue conversazioni. Conserva il vecchio dispositivo e i suoi dati dell'app finché non sai cosa è stato recuperato. Queste guide non offrono una migrazione completa dello stato verificata né un ripristino delle conversazioni tra piattaforme. Se lo stato locale dei gruppi va perso, chiedi a un amministratore del gruppo un nuovo invito invece di dare per scontato che la vecchia cronologia tornerà.

## Esporta un'identità locale

> **Prima di esportare:** chiunque abbia la tua chiave nsec può agire come te. Lo stesso vale per chiunque abbia un'esportazione cifrata della chiave e la sua password. Usa un archivio affidabile e tieni la password separata dall'esportazione.

1. Passa all'account di cui vuoi eseguire il backup.
2. Apri **Impostazioni > Chiavi e identità > Sicurezza**.
3. In **Esporta chiave crittografata (ncryptsec)**, scegli **Esporta**, poi **Conferma**.
4. Inserisci una password unica per questa esportazione. Non deve essere la password della cassaforte del dispositivo.
5. Scegli **Esporta chiave**.
6. Usa **Salva file** o **Copia** per conservare la chiave cifrata risultante, poi chiudi la finestra con **Fatto**.

Controlla che la destinazione scelta abbia salvato il valore completo. Ripeti per ogni account locale; esportare l'account attivo non esegue il backup degli altri.

**Mostra chiave privata (nsec)** offre **Mostra**, poi **Conferma e mostra**, seguiti da **Mostra** o **Nascondi** e **Copia**. Usalo solo quando ti serve la chiave privata in chiaro, e mettila direttamente in un gestore di password di cui ti fidi. Evita screenshot, messaggi di chat e convertitori di chiavi online.

<figure><a href="/docs/linux/security.svg"><img src="/docs/linux/security.svg" alt="Controlli Cambia la password della cassaforte, Esporta chiave crittografata e Mostra chiave privata senza alcuna chiave mostrata." loading="lazy" width="1036" height="457" /></a><figcaption class="type-small">Esporta un'identità cifrata separatamente dal backup delle impostazioni. Non viene mostrata alcuna chiave privata. Seleziona l'immagine per ingrandirla.</figcaption></figure>

### Importazione di un'esportazione cifrata dell'identità

Il modulo di accesso **Ho un nsec** di Linux non ha un campo password per decifrare un'esportazione NIP-49 `ncryptsec`. **Importa backup** serve per i backup delle impostazioni `.wnbk`, non per le chiavi di identità cifrate.

Prima di eliminare l'account originale o i suoi dati dell'app, procurati un metodo locale affidabile per decifrare l'esportazione NIP-49 e conferma di poter recuperare la chiave nsec corretta. Chiedi ai manutentori del runtime o dell'app se ti serve aiuto a scegliere quel metodo. Conserva l'installazione originale finché il recupero non è confermato; non caricare la chiave e la password su un sito web.

Per accedere con una chiave nsec recuperata, segui [Installa e configura White Noise](/docs/get-started/install/linux). Così accedi all'identità, non a una copia ripristinata del vecchio database dei messaggi.

### Account con firmatario remoto

Il client Linux non può mostrare né esportare la chiave privata di un'identità gestita da un firmatario remoto. Esegui il backup nel firmatario stesso. Tieni a disposizione le sue istruzioni di recupero, poi riconnettiti con **Connettiti con un link bunker** o **Abbina un firmatario remoto** quando serve. Un backup delle impostazioni non è un backup del firmatario, e riconnettere un firmatario non è un ripristino della cronologia dei messaggi.

## Crea un backup delle impostazioni

1. Apri **Impostazioni > Archiviazione**.
2. In **Esegui il backup di tutto**, scegli **Crea backup...**.
3. Scegli una password per il backup, poi scegli **Crea backup**.
4. Completa la finestra di salvataggio. Il nome file predefinito è `whitenoise-backup.wnbk`.

L'app segnala **Backup creato.** dopo che il file è stato scritto e aggiorna **Ultimo backup**. Un salvataggio annullato non è un backup salvato. Conserva questa password: né la password della cassaforte né la password di una chiave di identità aprirà il file, a meno che tu non abbia usato deliberatamente lo stesso valore.

## Importa un backup delle impostazioni

> **Prima di importare:** il backup sostituisce le impostazioni e i file inclusi, comprese le bozze e le preferenze locali. Prima salva ciò che ti serve dell'installazione di destinazione. Non unisce gli account né ripristina chiavi e conversazioni.

1. Apri **Impostazioni > Archiviazione**.
2. Scegli **Importa...**, poi **Conferma e importa**.
3. Seleziona il file `.wnbk`.
4. Inserisci la password scelta quando quel file è stato creato e scegli **Importa backup**.
5. Leggi **Backup importato: … file ripristinati.** e controlla le impostazioni che ti servivano.

La schermata di accesso offre anche **Importa backup** per lo stesso formato di impostazioni. Se il file non può essere aperto, controlla di aver selezionato il file e la password giusti. Un'importazione riuscita riporta un numero di file, non la prova che ogni impostazione desiderata sia stata ripristinata.

## Perdita della password, uscita e rimozione dell'account

Puoi cambiare una password della cassaforte che conosci in **Chiavi e identità > Sicurezza > Cambia la password della cassaforte**. Inserisci la password attuale, una nuova password e la sua conferma, poi scegli **Cambia password**. Questo non cambia le password delle chiavi esportate in precedenza né dei file `.wnbk`.

**Disconnetti** sul tuo profilo mantiene le chiavi di questo account nella cassaforte del dispositivo, così puoi accedere di nuovo dalla schermata degli account. Per un firmatario remoto, rimuove la sessione del firmatario salvata e tenta la disconnessione remota; tieni il firmatario disponibile per una connessione successiva.

> **Prima di rimuovere un account:** l'azione del cestino sulla riga di un account elimina definitivamente da questo dispositivo le sue chiavi e le chat locali. Non comunica ai gruppi che l'account se n'è andato. Esegui prima il backup dell'identità; il backup di una chiave non annullerà la perdita dello stato locale delle conversazioni.

L'icona del cestino accanto all'account apre **Rimuovere questo account?**. Scegli **Rimuovi** per confermare. Usa invece **Disconnetti** se intendi mantenere i dati locali dell'account.

> **Prima di eliminare una cassaforte:** **Delete this vault** (elimina questa cassaforte) nella schermata della password reimposta l'app cancellando i dati. La password non viene recuperata. Rimuove la cassaforte e la sua coda, la cache dei media, gli sticker e i dati delle GIF salvate legati alla cassaforte. Un backup `.wnbk` non sostituisce quei segreti. Non esiste un recupero della password che li preservi.

Non usare **Conferma: elimina questa cassaforte** per risolvere un problema di password errata. Se hai perso la password, conserva i dati dell'app esistenti e controlla i tuoi backup separati dell'identità o del firmatario prima di reimpostare qualsiasi cosa. Consulta [Problemi di accesso](/docs/troubleshooting/access) per un aiuto a descrivere il problema.
