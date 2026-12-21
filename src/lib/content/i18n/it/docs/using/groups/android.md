# Gruppi

I gruppi ti permettono di chattare con più persone insieme.

## Creare un gruppo

1. Tocca **Nuovo messaggio**, poi tocca **Nuovo gruppo** per iniziare a scegliere i membri.
2. Cerca le persone con **Nome, indirizzo Nostr o npub**. Puoi anche toccare **Incolla** o **Scansiona codice QR**. Un indirizzo non confermato mostra **Indirizzo non verificato**.
3. Controlla **Persone selezionate** e tocca **Continua**. Per iniziare da solo, tocca **Crea senza altri membri**.
4. In **Configura gruppo**, inserisci un **Nome del Gruppo**, una **Descrizione** facoltativa e un'impostazione per i **Messaggi effimeri**. Tocca **Aggiungi foto** per un'immagine. Una foto o una GIF viene caricata su un server di immagini pubblico e chiunque abbia il suo link può vederla; White Noise ti chiede di confermare con **Usare questa foto per il gruppo?** prima del caricamento.
5. Tocca **Crea gruppo**.

Risultato atteso: compare **Creazione gruppo…**, poi **Chat creata**. Se la configurazione non riesce, controlla la connessione e tocca **Riprova**. Per saltare una persona che blocca la configurazione, tocca **Rimuovi questa persona e continua**. La nuova chat può metterci un po' a comparire nell'elenco. Attendi, poi tocca **Apri chat**.

<figure><a href="/docs/android/group-review.svg"><img src="/docs/android/group-review.svg" alt="Revisione della configurazione del gruppo con messaggi effimeri, membri di esempio e Crea gruppo." loading="lazy" width="360" height="480" /></a><figcaption class="type-small">Controlla l'impostazione dei messaggi effimeri e i membri selezionati prima di scegliere Crea gruppo. Seleziona l'immagine per ingrandirla.</figcaption></figure>

## Aprire i dettagli del gruppo

Apri la conversazione e tocca la sua intestazione. I dettagli del gruppo mostrano **Gruppo · N membri** e azioni rapide per **Silenzia** (**Riattiva notifiche** una volta silenziato), **A scomparsa** e **Cerca**. Gli admin vedono anche le opzioni di gestione.

Nei dettagli del gruppo compare anche **Crittografia a sicurezza quantistica** quando sono usati i relativi algoritmi. **Aggiornamento alla sicurezza quantistica…** indica che White Noise attende di ricevere la chat aggiornata.

Tocca **Relay del gruppo** per vedere e copiare i relay configurati per questa chat. L'elenco non mostra se ogni relay è connesso in questo momento. Solo gli admin possono modificare questi relay, e la loro modifica non è ancora disponibile in White Noise.

<figure><a href="/docs/android/group-actions.svg"><img src="/docs/android/group-actions.svg" alt="Azioni rapide del gruppo per silenziare, messaggi effimeri e ricerca." loading="lazy" width="360" height="100" /></a><figcaption class="type-small">Silenzia, A scomparsa e Cerca aprono i controlli per questa conversazione. Seleziona l'immagine per ingrandirla.</figcaption></figure>

## Modificare i dettagli del gruppo

Solo gli admin possono modificare questi dettagli, e ogni membro ne vede il risultato.

> La foto del gruppo viene caricata su un server di immagini pubblico. Chiunque abbia il suo link può vederla. Una GIF viene caricata per intero, senza ritaglio. Il dettaglio **Foto del gruppo** indica se l'immagine attuale è cifrata (solo i membri del gruppo possono vederla) o si trova su un server di immagini pubblico.

La ricerca sul web invia la tua query e il tuo indirizzo IP a DuckDuckGo e agli host delle immagini.

1. Nei dettagli del gruppo, tocca **Modifica nome e descrizione del gruppo**.
2. In **Modifica gruppo**, cambia il **Nome del Gruppo** o la **Descrizione (facoltativa)**.
3. Tocca **Aggiungi foto** o **Cambia foto**, poi scegli un'immagine da Foto o File. Puoi anche toccare **Cerca immagine sul web**, che invia la tua ricerca e il tuo indirizzo IP a DuckDuckGo e agli host delle immagini, oppure toccare **Crea con emoji** e scegliere una o due emoji. **Rimuovi foto** elimina l'immagine attuale.
4. Tocca **Salva gruppo**.

Se il caricamento di un'immagine non riesce, prova con un PNG o un JPEG.

## Gestire membri e admin

> I membri rimossi perdono l'accesso alla chat e non vengono avvisati. La rimozione non può cancellare i messaggi che hanno già ricevuto.

- **Aggiungi:** tocca **Aggiungi membri** e scegli le persone. Una schermata di verifica mostra il gruppo a cui le aggiungi, le persone selezionate e l’account con cui stai agendo. Tocca **Aggiungi membro** o **Aggiungi membri** per inviare gli inviti, oppure **Annulla**. Nei gruppi con almeno 1.000 membri, White Noise avvisa che ulteriori inviti potrebbero non essere consegnati in modo affidabile. Puoi comunque continuare.
- **Rimuovere:** nel menu del membro, scegli **Rimuovi dal gruppo** e conferma.
- **Concedere o revocare il ruolo di admin:** nel menu del membro, scegli **Concedi admin** o **Revoca admin**.
- **Trasferire il ruolo di admin:** tocca **Trasferisci l’amministrazione** e scegli un membro. Lasci subito il ruolo.
- **Rinunciare al ruolo:** tocca **Rinuncia al ruolo admin**. Un altro admin può restituirti il ruolo in seguito.

Le righe mostrano **Ammin** o **Membro**, e **Aggiornamento membro…** durante una modifica. La chat mostra **Invito in sospeso** o **Rimozione in sospeso** finché l'operazione non è completata. Tocca **Riprova** se il caricamento dei membri non riesce. Dal profilo di una persona puoi anche aprire **Gruppi in comune** e toccare **Aggiungi a un gruppo** o **Aggiungi a un altro gruppo**.

Se alcune persone non possono essere aggiunte, White Noise mostra **Alcune persone non sono state aggiunte** ed elenca le **Persone non aggiunte**. Una persona che è già membro, o la cui chiave di firma è in conflitto con quella di un membro esistente, non può essere aggiunta di nuovo.

### Avvisi prima di una modifica

Prima di aggiungere, rimuovere o modificare membri, White Noise può mostrarti un avviso. Leggilo, perché continuare può lasciare alcuni membri non sincronizzati:

- **Questa chat potrebbe non essere aggiornata**. Attendi che si aggiorni, oppure tocca **Continua comunque** o **Invita comunque**.
- **La tua ultima modifica è ancora in consegna**. Tocca **Aspetta**, oppure continua comunque.
- **Un relay ha rifiutato la tua ultima modifica**. Almeno uno dei relay del gruppo l'ha rifiutata in modo definitivo. Se continui, i membri che usano solo quel relay potrebbero non riceverla o non riuscire a seguire il gruppo. Aspettare non risolve il problema, e continuare chiude l'avviso in questa chat.

Dopo che un relay rifiuta una modifica che hai fatto, può comparire anche un banner **Modifica del gruppo rifiutata**.

## Inviti a un gruppo

Un invito mostra chi ti ha invitato (**Invitato alla chat da**) e, se hai più profili, **Account invitato:** con il nome del profilo. Tocca **Accetta** per entrare o **Rifiuta** per declinare. **Invito in attesa** compare finché è in sospeso. Se compare **Impossibile verificare l’invito**, tocca **Riprova**.

> Se l'invito ti rende admin, quando lo rifiuti compare **Rinunciare al ruolo admin e rifiutare?** I membri del gruppo vedono che hai lasciato il ruolo.

## Notifiche e messaggi effimeri

Tocca **Suoni e notifiche**. Sotto **Notifica**, scegli **Tutti i messaggi**, **Solo menzioni** o **Niente**, e imposta uno **Schema di vibrazione** se vuoi. Per silenziare la chat per un po', tocca **Silenzia** e scegli una durata o **Durata personalizzata**. Le menzioni dirette possono comunque inviare una notifica. Queste impostazioni valgono per questo dispositivo.

> Gli admin impostano il timer dei messaggi effimeri per tutti. I nuovi messaggi vengono eliminati definitivamente allo scadere del timer. Per i messaggi non letti, il timer parte al momento della lettura. Il timer non può impedire copie salvate o screenshot.

1. Tocca **A scomparsa**.
2. Scegli un'opzione predefinita o **Durata personalizzata**, poi tocca **Salva**. Per disattivare il timer, scegli **Disattivato** e salva.
3. Tocca **Imposta** per confermare.

## Segnalare un messaggio

Per segnalare un messaggio, scegli **Segnala questo messaggio**, seleziona un motivo come **Spam o pubblicità**, **Linguaggio offensivo** o **Altro**, aggiungi una nota facoltativa e tocca **Invia segnalazione**.

> La tua segnalazione va agli admin di questo gruppo, cifrata come qualsiasi altro messaggio. Vedranno chi l'ha inviata.

Gli admin vedono **Segnalato da** sul messaggio e possono toccare **Ignora segnalazione**. Puoi anche attivare **Invia a White Noise** per inviare una seconda copia al team di White Noise. Quella copia include la tua segnalazione e la chiave pubblica del mittente. Il messaggio in sé non viene condiviso e il mittente non riceve alcuna notifica. Se la chat è offline, la segnalazione viene salvata e inviata quando la chat torna online.

## Esportare la trascrizione di una conversazione

Puoi condividere o salvare una copia di una conversazione come file JSON.

> **Avviso:** il file della trascrizione non è cifrato. Contiene in chiaro il testo dei messaggi della conversazione e gli identificatori. Chiunque riceva o apra il file può leggerlo. Condividilo o salvalo solo in una destinazione di cui ti fidi.

Il file contiene gli eventi interni Marmot/Nostr decifrati della conversazione, compreso il contenuto dei messaggi, in ordine cronologico. Usalo per leggere o elaborare la conversazione. Non è un backup. Non puoi usarlo per ripristinare la conversazione o lo stato di cifratura del gruppo.

**Per condividere la trascrizione con un'altra app:**

1. Apri i dettagli della conversazione.
2. Tocca **Esporta trascrizione della conversazione**.
3. Scegli l'app con cui vuoi condividere il file.

**Per salvare la trascrizione in una posizione a tua scelta:**

1. Apri i dettagli della conversazione.
2. Tocca **Salva trascrizione**.
3. Nel selettore di file di Android, scegli dove salvare il file.

## Lasciare o rimuovere un gruppo

> Quando esci perdi l'appartenenza al gruppo. Per rientrare serve un nuovo invito. Se sei l'unico membro, il gruppo viene eliminato. Se sei l'unico admin, trasferisci prima il ruolo; White Noise può trasferirlo e farti uscire in un solo passaggio.

- **Lasciare:** tocca **Lascia il gruppo**, poi **Lascia**. Se sei l'unico admin, scegli un nuovo admin quando richiesto, poi tocca **Trasferisci i diritti di amministratore ed esci**. Se l'uscita non si completa, puoi invece reimpostare il gruppo su questo dispositivo, come descritto più avanti.
- **Archiviare:** tocca **Archivia** per nasconderla. **Rimuovi dall’archivio** la ripristina.
- **Lasciare ed eliminare:** nell'elenco delle chat, tieni premuta una chat e scegli **Esci ed elimina** per uscire e rimuovere la sua cronologia da questo dispositivo.
- **Eliminare:** **Elimina gruppo** compare nei dettagli del gruppo dopo che non ne fai più parte, oppure dopo che il gruppo è stato sciolto. Toccalo, poi **Elimina**. Rimuove la chat solo da questo dispositivo; per gli altri non cambia nulla. Per una chat diretta la riga dice **Elimina chat**.

> Sciogliere il gruppo lo chiude definitivamente per tutti. Nessuno può inviare o ricevere nuovi messaggi. Non si può annullare.

Gli admin possono toccare **Abilita scioglimento**, poi **Sciogli il gruppo**, poi **Sciogli**. Se non riesce, controlla la connessione e riprova.

## Avanzate: recuperare un gruppo

Usa questi passaggi solo quando un gruppo smette di sincronizzarsi. Quando succede, la chat mostra **Questa chat ha smesso di sincronizzarsi. I messaggi che invii resteranno in attesa finché non si aggiorna.** e riprova (**Nuovo tentativo…**). Se continua a non sincronizzarsi, dice **Questa chat ancora non si sincronizza. Riprova più tardi.** Per altre diagnostiche, vedi [Impostazioni](/docs/settings/android).

**Rientrare.** Dopo **Impossibile ripristinare la sincronizzazione del gruppo.**, l'app riprova automaticamente a inviare alcuni inviti. Dai dettagli del gruppo, invita ancora chi non è rientrato. Quando arriva un invito, tocca **Esamina l’invito di**.

> Rientrare sostituisce i dati di cifratura di questo dispositivo per il gruppo. La cronologia resta. Rientra solo se ti fidi di chi ti ha invitato; una versione più recente del gruppo da sola non garantisce che l'invito sia affidabile.

Tocca **Rientra nel gruppo** o **Rifiuta invito**, e tocca **Riprova** quando la verifica non riesce. **Chiudi** chiude un avviso su messaggi precedenti mancanti.

**Reimpostare la copia di questo dispositivo.**

> La reimpostazione cancella la cronologia e lo stato di cifratura di questo gruppo solo su questo dispositivo. Non viene inviato nulla al gruppo.

Nei dettagli del gruppo, tocca **Reimposta e attendi un nuovo invito**, poi **Reimposta**. Rientri quando un admin invia un invito creato dopo la reimpostazione.

Per una chat diretta, il controllo equivalente è **Elimina da questo dispositivo**, poi **Abbandona**. Cancella la cronologia e lo stato di cifratura della chat per questo account su questo dispositivo. Non viene inviato nulla, quindi l'altra persona potrebbe continuare a vederti nella chat, e i tuoi altri dispositivi mantengono la loro copia. Per parlare di nuovo, avvia una nuova chat o accetta un nuovo invito.

**Gruppi in quarantena.** Un gruppo è in quarantena quando il suo stato di cifratura memorizzato non può essere caricato in sicurezza. Attiva la modalità sviluppatore toccando **Versione** sette volte in **Impostazioni > Aiuto e supporto > Aiuto > Informazioni e licenze**. Poi vai su **Impostazioni > Aiuto e supporto > Strumenti per sviluppatori > Gruppi in quarantena** e tocca **Riprova recupero**. Tocca **Aggiorna gruppi** se l'elenco non si carica. Il recupero riesegue tutti i controlli e mantiene la cronologia; non ti fa rientrare. In caso di successo il gruppo torna nell'elenco delle chat. Se resta in quarantena, la cronologia viene comunque conservata; riprova più tardi.

**Riavvia White Noise.** Questo avviso compare una sola volta per chat quando un gruppo non ha potuto essere ripristinato dopo la lettura del suo stato precedente. Forza l'arresto di White Noise nelle impostazioni di Android o riavvia il telefono, poi apri White Noise.

## Correlati

- [Messaggi](/docs/using/messages/android)
- [Impostazioni](/docs/settings/android)
- [Gruppi su iOS](/docs/using/groups/ios)
