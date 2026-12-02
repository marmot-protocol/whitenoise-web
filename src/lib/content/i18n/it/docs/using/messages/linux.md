# Messaggi

Scrivi messaggi, trova la cronologia locale e salva le trascrizioni delle conversazioni in White Noise per Linux.

Il testo segue la [fonte Linux esaminata](/docs/compatibility#linux). Le schermate mostrano `v2026.10.6-build.1` con dati sintetici offline. I controlli possono differire; la messaggistica tra client diversi e il recupero completo non sono stati verificati.

## Scrivere e inviare

Apri una conversazione, scrivi nel campo messaggio e premi Invio per inviare. Maiusc+Invio inserisce un a capo. È supportata la formattazione Markdown, compresi i link e i blocchi matematici `$$`. Usa **Leggi di più** per espandere un messaggio lungo compresso.

Per una nuova conversazione, vedi [Inviare un messaggio](/docs/get-started/first-message/linux). Per allegati e registrazione, vedi [Foto, file e messaggi vocali](/docs/using/media/linux).

Quando un errore di connessione mette in coda un messaggio, l’app può riprovare a inviarlo quando torna la connessione. Una riga in coda o in invio non è una conferma di consegna. Se una riga mostra **non riuscito · tocca per riprovare**, fai clic su di essa per riprovare. Il controllo di eliminazione su una riga in sospeso ti permette di scartarla quando è disponibile.

<figure><a href="/docs/linux/composer.svg"><img src="/docs/linux/composer.svg" alt="Campo messaggio con la bozza fittizia Gli scoiattoli hanno preso in prestito l'ordine del giorno della riunione, con i controlli per gli allegati e il microfono." loading="lazy" width="692" height="107" /></a><figcaption class="type-small">Una bozza fittizia nel vero campo messaggio. La graffetta aggiunge allegati; il microfono avvia la registrazione. Non è stato inviato nulla. Seleziona l'immagine per ingrandirla.</figcaption></figure>

## Rispondere e reagire

Fai clic con il tasto destro su un messaggio per aprire le sue azioni.

- Scegli **Rispondi** per citarlo nel tuo prossimo messaggio. Controlla il banner della risposta sopra il campo messaggio, poi invia. **Annulla** toglie il riferimento al messaggio a cui stai rispondendo.
- Scegli **Rispondi nel thread** per aprire un thread separato per il messaggio.
- Scegli un'emoji dalla striscia delle reazioni, oppure apri il selettore delle emoji per un'altra reazione.
- Scegli **Copia testo** per mettere il corpo del messaggio negli appunti.

Il menu dipende dal messaggio. Emoji personalizzate, allegati e i tuoi messaggi possono offrire azioni diverse.

## Modificare un messaggio

1. Fai clic con il tasto destro su un messaggio che hai inviato e scegli **Modifica messaggio**.
2. Cambia il suo testo nel campo messaggio. Il banner **Modifica del messaggio in corso** conferma che stai modificando e non scrivendo un nuovo messaggio.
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
4. Per le date, inserisci `YYYY-MM-DD` in **Giorno iniziale (UTC)** e **Giorno finale (UTC, incluso)**. Queste date usano UTC, non il fuso orario locale del tuo desktop.
5. Fai clic su un risultato per aprire la conversazione a quel messaggio. Usa **Altri risultati** per un'altra pagina di corrispondenze.

La ricerca in tutte le chat include le chat archiviate ma cerca solo nella cronologia memorizzata localmente. Non può trovare messaggi che non sono stati sincronizzati su questo dispositivo. Aprire un risultato meno recente carica la cronologia secondo necessità; aprire un risultato archiviato non rimuove la chat dall'archivio.

Chiudere la ricerca mantiene la sua query e i risultati per l'account attuale. Cambiare account li cancella. **Cerca di nuovo** riprova una ricerca non riuscita.

## Esportare una conversazione

> I file HTML e Markdown esportati non sono cifrati da White Noise. Espongono il testo della conversazione e gli identificatori, e l'HTML può incorporare immagini. Chiunque possa aprire il file può leggerlo. Scegli con attenzione la destinazione e i destinatari.

1. Apri la conversazione e carica la parte di cronologia che ti serve.
2. Apri le sue **Impostazioni del gruppo** dal nome della conversazione o dal controllo Impostazioni dell'intestazione.
3. Sotto **Esporta chat**, scegli **HTML** o **Markdown**. Puoi anche fare clic con il tasto destro sulla riga nell'elenco delle chat e scegliere **Esporta come HTML** o **Esporta come Markdown**.
4. Attendi la preparazione, poi scegli una destinazione nella finestra di salvataggio.

Il file esportato contiene i messaggi caricati nella finestra della chat, non necessariamente l'intera cronologia. L'HTML prepara le immagini incorporate in background e mostra l'avanzamento delle immagini. Un'immagine che non può essere ottenuta viene registrata come nota di immagine non disponibile. Lasciare la chat o cambiare account scarta un'esportazione non terminata.

Una trascrizione serve per la lettura, non per ripristinare le chiavi dell'account o lo stato di cifratura del gruppo. Vedi [Eseguire il backup e recuperare il tuo account](/docs/using/recovery/linux) per i controlli di recupero separati e i loro limiti.

## Eliminare un messaggio

> L'eliminazione non può rimuovere screenshot, esportazioni, messaggi inoltrati o copie conservate da un altro client. Non usarla come una promessa che ogni copia sia sparita.

Fai clic con il tasto destro su un messaggio e scegli **Elimina per me** per nasconderlo su questo dispositivo lasciandolo visibile agli altri. Sui tuoi messaggi è disponibile anche **Elimina per tutti**. Controlla la conferma prima di eliminare; l'eliminazione per tutti non può essere annullata tramite questo controllo.

## Correlati

- [Foto, file e messaggi vocali](/docs/using/media/linux)
- [Gruppi](/docs/using/groups/linux)
- [Controlli della privacy](/docs/using/privacy/linux)
