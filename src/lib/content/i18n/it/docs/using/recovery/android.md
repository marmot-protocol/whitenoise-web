# Esegui il backup e recupera il tuo account

La tua chiave privata è ciò che ti permette di accedere di nuovo a questo profilo, e solo tu la possiedi. White Noise non ha modo di recuperarla per te, quindi fanne un backup prima di uscire, cancellare un account o cambiare telefono.

## Cosa ripristina il backup di una chiave

Il backup di una chiave privata ripristina la tua identità: il tuo profilo e la possibilità di accedere come te stesso. La cronologia dei messaggi e lo stato della cifratura dei gruppi (MLS) risiedono sul dispositivo in cui sono stati creati e restano fuori dal backup. Se passi a un nuovo telefono solo con la tua chiave, la tua identità ti segue e le tue conversazioni restano sul vecchio dispositivo. Per rientrare nei gruppi da un nuovo dispositivo, chiedi ai membri di invitarti di nuovo.

## Importazione del backup cifrato

White Noise esporta i backup dell'identità come stringhe NIP-49 `ncryptsec1` protette dalla tua passphrase. Le attuali schermate di accesso richiedono una chiave privata decifrata, indicata come `nsec` in queste guide. Prima di eliminare un'identità o i relativi dati dell'app, resta connesso al profilo sul dispositivo che lo ospita e tieni a portata di mano il backup `ncryptsec1` e la passphrase. Chiedi a chi si occupa del runtime o dell'app un metodo affidabile per decifrare NIP-49 in locale e verifica che restituisca la tua chiave `nsec` prima di rimuovere qualunque dato. Tieni la chiave e la passphrase su dispositivi di cui ti fidi; evita convertitori online e caricamenti sul web.

## Esegui il backup della tua chiave privata

<figure><a href="/docs/android/backup-dialog.svg"><img src="/docs/android/backup-dialog.svg" alt="Finestra Chiave privata cifrata con i campi password e conferma vuoti." loading="lazy" width="360" height="416" /></a><figcaption class="type-small">Usa una password lunga e unica e confermala prima di esportare la tua chiave privata cifrata. Seleziona l'immagine per ingrandirla.</figcaption></figure>

1. Vai su **Impostazioni** > **Profilo** > **Chiavi del profilo**.
2. In **Esporta**, tocca **Esporta chiave privata cifrata**.
3. Inserisci una **Password** e ripetila in **Conferma password**. Scegli una password lunga e unica; il misuratore **Robustezza** la valuta da **Troppo corta** a **Frase forte**. Ti serve questa password per aprire il file.
4. Tocca **Esporta** per salvare il backup in un file a tua scelta, oppure tocca **Visualizza backup** per vederlo prima.
5. Completa il salvataggio nel percorso che hai scelto.

Risultato atteso: un file di backup cifrato nella posizione che hai scelto. Il backup è pronto solo quando il file è stato salvato. Controlla che il file sia presente. Tieni la password in un posto separato dal backup, perché servono entrambi per il ripristino.

**Visualizza backup** apre **Il tuo backup cifrato** con **Copia** ed **Esporta**. L'anteprima scompare dopo 30 secondi o quando lasci la schermata. Un backup copiato viene cancellato dagli appunti dopo circa un minuto.

### Copia o esporta la chiave privata in chiaro

Chiunque abbia la tua chiave privata può controllare il tuo profilo. La chiave privata è impossibile da recuperare o reimpostare. Usa il backup cifrato, oppure tieni la chiave in chiaro solo in un gestore di password di cui ti fidi.

- **Mostra chiave privata** rivela la chiave in questa schermata. Non la copia né la condivide.
- **Copia chiave privata** la copia negli appunti, contrassegnata come sensibile. White Noise la cancella dopo circa 60 secondi, anche se lasci la schermata. La cancellazione viene saltata se nel frattempo copi qualcos'altro. Android può eseguirla con un po' di ritardo, quindi incolla subito la chiave e non fare affidamento sul timer.
- **Esporta nsec** apre **Tieni al sicuro la tua chiave privata**. Scegli **Condividi** per inviare la chiave in testo semplice a un'app che scegli, oppure **Esporta nsec** per salvarla come file di testo semplice senza password. Condividere espone la chiave all'app che scegli.

Puoi usare la stessa chiave privata per accedere ad altre app Nostr con la stessa identità, con la stessa chiave pubblica. Fornila solo ad app di cui ti fidi, oppure tienila in un'app di firma come Amber, che firma per le altre app senza consegnare loro la chiave.

Se Chiavi del profilo mostra **Accesso effettuato con Amber**, è Amber a conservare la chiave privata di questo profilo. Gestisci i backup in Amber.

### Se un'esportazione si interrompe

- **Esportazione scaduta**: torna a Chiavi del profilo e ricomincia. Non è stato scritto alcun dato della chiave.
- **Impossibile salvare il file**: scegli un'altra posizione e riprova.
- **Impossibile aprire la condivisione**: scegli un'altra app oppure salva la chiave in un file.

## Esci

Prima esegui il backup della tua chiave privata, se non l'hai fatto. In **Impostazioni**, oppure in Chiavi del profilo sotto **Sessione account**, tocca **Esci**. L'uscita mantiene sul dispositivo i dati locali di questo account, compresi gruppi, cronologia dei messaggi e bozze, insieme alle credenziali di accesso salvate. Le notifiche per questo account si fermano e i dati temporanei vengono cancellati finché sei disconnesso. Per tornare, accedi di nuovo dal selettore degli account.

Il pannello di uscita ha l'interruttore **Rimuovi le chiavi di invito dai relay**, attivo per impostazione predefinita. Finché è attivo, l'uscita rimuove dai relay le tue chiavi di invito pubblicate, quindi nessuno può invitarti a nuovi gruppi finché non accedi di nuovo. Disattivalo per lasciarle pubblicate.

Un avviso che alcune chiavi di invito potrebbero essere ancora sui relay indica che sei uscito e che la rimozione delle chiavi dai relay è incompleta.

## Esci e cancella

> **Avviso:** **Esci & cancella** elimina definitivamente i messaggi e i dati di cifratura dei gruppi di questo account, rimuove da questo dispositivo la sua chiave di accesso e rimuove dai relay le sue chiavi di invito pubblicate. Puoi accedere di nuovo più tardi con la stessa chiave. I gruppi, i messaggi e i media passati spariscono da questo dispositivo per sempre, e per rientrare nei gruppi servono nuovi inviti.

1. Prima esegui il backup della tua chiave privata e conferma che il backup sia stato salvato.
2. In **Sessione account**, tocca **Esci & cancella** e leggi **Cosa viene eliminato**.
3. Tocca **Esci & cancella** per continuare.
4. Scrivi WIPE in **Conferma richiesta**, poi tocca **Cancella**.

Risultato atteso: l'app mostra l'avanzamento mentre esce dai gruppi, rimuove le chiavi di invito e cancella i dati locali. Al termine compare **Account cancellato da questo dispositivo**.

Se l'esito mostra **Cancellazione dei dati locali incompleta** o **Impossibile cancellare l'account**, leggi il riepilogo delle operazioni e annota ciò che riporta prima di toccare **Chiudi**. Usa un'azione di recupero solo se l'app ne offre una esplicitamente. Poi contatta l'assistenza con quei dettagli. Non reinstallare, non cancellare l'archiviazione dell'app e non riavviare la cancellazione finché l'assistenza non lo consiglia, perché ripetere passaggi distruttivi può rendere più difficile capire lo stato rimasto.

## Correlati

- [Impostazioni di privacy e sicurezza](/docs/using/privacy/android)
