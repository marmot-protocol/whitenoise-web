# Messaggi

Come scrivere, cercare ed esportare messaggi in White Noise per Windows e Linux.

Le istruzioni si riferiscono alla versione `v2026.11.27-build.2` (vedi [compatibilità](/docs/compatibility#linux-and-windows)) e valgono per Windows e Linux. Le schermate mostrano l'app per Linux alla versione `v2026.10.6-build.1` con dati fittizi e senza connessione. L'invio di messaggi tra client diversi e il recupero completo non sono stati verificati.

## Scrivere e inviare

Scrivi nel campo del messaggio e premi Invio per inviare. Maiusc+Invio va a capo. Puoi usare la formattazione Markdown, compresi link e formule matematiche tra `$$`. Usa **Leggi di più** per espandere un messaggio lungo.

Per una nuova conversazione, vedi [Inviare un messaggio](/docs/get-started/first-message/linux). Per allegati e registrazione, vedi [Foto, file e messaggi vocali](/docs/using/media/linux).

Quando un problema di connessione mette un messaggio in attesa, compare **Will retry automatically**. White Noise lo invia quando torna la connessione. Uno stato di attesa o di invio non conferma la consegna. Se compare **Non riuscito**, scegli **Riprova**. Se disponibile, **Elimina per me** rimuove il messaggio in attesa.

<figure><a href="/docs/linux/composer.svg"><img src="/docs/linux/composer.svg" alt="Campo per scrivere il messaggio, con la bozza fittizia Gli scoiattoli hanno preso in prestito l'ordine del giorno e i comandi per allegare file e usare il microfono." loading="lazy" width="692" height="107" /></a><figcaption class="type-small">Una bozza fittizia nel campo per scrivere il messaggio in una versione precedente. La graffetta serve ad aggiungere allegati e il microfono avvia la registrazione. Non è stato inviato alcun messaggio. Seleziona l'immagine per ingrandirla.</figcaption></figure>

## Rispondere e reagire

Fai clic con il tasto destro su un messaggio per aprire le sue azioni.

- Scegli **Rispondi** per citarlo nel tuo prossimo messaggio. Controlla il banner della risposta sopra il campo messaggio, poi invia. **Annulla** toglie il riferimento al messaggio a cui stai rispondendo.
- Scegli **Rispondi nel thread** per aprire un thread separato per il messaggio.
- Scegli un'emoji dalla striscia delle reazioni, oppure apri il selettore delle emoji per un'altra reazione.
- Scegli **Copia testo** per mettere il corpo del messaggio negli appunti.

Il menu dipende dal messaggio. I tuoi messaggi e quelli con allegati o emoji personalizzate offrono azioni diverse.

## Modificare un messaggio

1. Fai clic con il tasto destro su un messaggio che hai inviato e scegli **Modifica messaggio**.
2. Cambia il testo nel campo del messaggio. La barra **Modifica del messaggio in corso** conferma che stai modificando un messaggio esistente.
3. Premi Invio per confermare, oppure usa **Annulla** per lasciare il messaggio invariato.

Fai clic sul segno di modifica del messaggio per aprire **Cronologia modifiche**. Mostra l'**Originale**, le modifiche intermedie quando disponibili e il testo **Attuale**. Modificare non è un modo per cancellare informazioni che qualcuno ha già letto o salvato.

## Inoltrare un messaggio

> Inoltrare invia una copia in un'altra conversazione. Controlla la destinazione e se i partecipanti della conversazione originale si aspetterebbero che quel contenuto venga condiviso lì.

1. Fai clic con il tasto destro sul messaggio e scegli **Inoltra**.
2. In **Inoltra a**, usa **Filtra le chat** se serve.
3. Fai clic sulla chat di destinazione per inoltrare il messaggio.

Gli allegati vengono scaricati e preparati in background. Una striscia di stato indica la destinazione e resta visibile se cambi chat. Se l'inoltro non riesce, apri la chat di destinazione e riprova l’invio dalla riga del messaggio non riuscito.

## Cercare messaggi

Per la conversazione aperta, fai clic su **Cerca** nella sua intestazione, scrivi in **Cerca messaggi** e premi Invio. Esc torna alla sequenza normale.

Per cercare tra le conversazioni:

1. Premi Ctrl+K per aprire **Cerca in tutte le chat**.
2. Inserisci il testo letterale del messaggio. È una ricerca di testo, non una ricerca con espressioni regolari.
3. Facoltativamente, filtra per chat, tipo di allegato o mittente. Puoi scrivere il nome di un mittente o una chiave pubblica esadecimale, oppure usare **Mittenti conosciuti**.
4. Per cercare per data, compila **Giorno iniziale** e **Giorno finale (incluso)** usando il tuo **Formato data** o `YYYY-MM-DD`. Le date seguono il fuso orario del computer.
5. Fai clic su un risultato per aprire la conversazione a quel messaggio. Usa **Altri risultati** per un'altra pagina di corrispondenze.

La ricerca in tutte le chat include le chat archiviate ma cerca solo nella cronologia memorizzata localmente. Non può trovare messaggi che non sono stati sincronizzati su questo dispositivo. Aprire un risultato meno recente carica la cronologia secondo necessità; aprire un risultato archiviato non rimuove la chat dall'archivio.

Chiudere la ricerca mantiene la sua query e i risultati per l'account attuale. Cambiare account li cancella. **Cerca di nuovo** riprova una ricerca non riuscita.

## Esportare una conversazione

> I file HTML e Markdown esportati non sono cifrati da White Noise. Espongono il testo della conversazione e gli identificatori, e l'HTML può incorporare immagini. Chiunque possa aprire il file può leggerlo. Scegli con attenzione la destinazione e i destinatari.

1. Apri la conversazione e carica la parte di cronologia che ti serve.
2. Apri **Impostazioni del gruppo**, oppure **Dettagli della chat** per una chat diretta, dal nome della conversazione o dal comando delle impostazioni nell'intestazione.
3. Sotto **Esporta chat**, scegli **HTML** o **Markdown**. Puoi anche fare clic con il tasto destro sulla riga nell'elenco delle chat e scegliere **Esporta come HTML** o **Esporta come Markdown**.
4. Attendi la preparazione, poi scegli una destinazione nella finestra di salvataggio.

Se esporti dalla conversazione aperta, il file contiene la cronologia caricata nella conversazione. Se esporti dall'elenco delle chat, il file contiene l'ultima pagina dei messaggi. In entrambi i casi potresti esportare solo una parte della cronologia. I messaggi nascosti e quelli delle persone bloccate vengono esclusi. L'esportazione in HTML prepara in background le immagini da incorporare e mostra l'avanzamento. Se un'immagine non può essere recuperata, nel file compare una nota che la indica come non disponibile. Se esci dalla chat o cambi account, l'esportazione in corso viene annullata.

Una trascrizione serve per la lettura, non per ripristinare le chiavi dell'account o lo stato di cifratura del gruppo. Vedi [Eseguire il backup e recuperare il tuo account](/docs/using/recovery/linux) per i controlli di recupero separati e i loro limiti.

## Eliminare un messaggio

> L'eliminazione non può rimuovere screenshot, esportazioni, messaggi inoltrati o copie conservate da un altro client. Non usarla come una promessa che ogni copia sia sparita.

Fai clic con il tasto destro su un messaggio e scegli **Elimina per me** per nasconderlo su questo dispositivo lasciandolo visibile agli altri. Sui tuoi messaggi è disponibile anche **Elimina per tutti**. Controlla la conferma prima di eliminare; l'eliminazione per tutti non può essere annullata tramite questo controllo.

## Correlati

- [Foto, file e messaggi vocali](/docs/using/media/linux)
- [Gruppi](/docs/using/groups/linux)
- [Controlli della privacy](/docs/using/privacy/linux)
