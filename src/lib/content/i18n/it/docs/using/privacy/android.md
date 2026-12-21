# Impostazioni di privacy e sicurezza

Questi controlli limitano ciò che altre persone e altre app possono vedere sul tuo telefono. Apri Impostazioni, poi **Privacy e sicurezza**.

## Protezione del dispositivo

<figure><a href="/docs/android/privacy.svg"><img src="/docs/android/privacy.svg" alt="Impostazioni di Privacy e sicurezza con protezione del dispositivo, persone bloccate e messaggi effimeri predefiniti." loading="lazy" width="1080" height="1870" /></a><figcaption class="type-small">Mostrato dalla versione 2026.11.17: La protezione del dispositivo comprende la sicurezza dello schermo, la tastiera in incognito e l'autenticazione del dispositivo; la versione 2026.12.18 aggiunge Cancella quando scollegato e nasconde Persone bloccate quando l'elenco è vuoto. Seleziona l'immagine per ingrandirla.</figcaption></figure>

- **Sicurezza dello schermo** blocca gli screenshot e nasconde White Noise dall'anteprima nell'elenco delle app recenti di Android. Disattivala se vuoi consentire gli screenshot. È un'impostazione del dispositivo.
- **Tastiera in incognito** chiede alla tastiera di non apprendere da ciò che scrivi in White Noise. La tastiera potrebbe ignorare la richiesta. L’impostazione vale per il dispositivo.
- **Cancella quando scollegato** è disattivato per impostazione predefinita. Quando è attivo e uno degli altri tuoi dispositivi scollega questo, White Noise elimina chat, media e chiavi dell’account non appena questo dispositivo riceve la notifica di scollegamento. Un telefono spento o offline li conserva fino alla connessione successiva. Gli account scollegati prima dell’attivazione restano com’erano. Se l’eliminazione non termina, l’account resta disponibile qui perché tu possa rimuoverlo. L’impostazione vale per il dispositivo.
- **Richiedi l’autenticazione del dispositivo** ti chiede di autenticarti con il metodo di sblocco del dispositivo quando torni in White Noise dopo l'intervallo di **Blocco automatico**.
- **Blocco automatico** imposta per quanto tempo White Noise può restare in background prima di chiedere di nuovo: **Subito**, **Dopo 1 minuto**, **Dopo 5 minuti** o **Dopo 15 minuti**; l'opzione compare quando l'autenticazione del dispositivo è attiva.

### Attiva l'autenticazione del dispositivo

1. In **Protezione del dispositivo**, trova **Richiedi l’autenticazione del dispositivo**.
2. Se dice **Imposta prima un blocco schermo.**, tocca **Apri le impostazioni di sicurezza di Android**, imposta un blocco schermo e torna in White Noise.
3. Attiva l'impostazione, poi scegli un periodo di **Blocco automatico** adatto a te.

Risultato atteso: se torni a White Noise dopo l'intervallo di Blocco automatico, l'app ti chiede di autenticarti con il metodo di sblocco del dispositivo. Se torni prima, l'app può aprirsi senza chiedere l'autenticazione.

Per disattivare l’autenticazione del dispositivo o allungare il periodo di **Blocco automatico**, devi prima usare il blocco schermo. Dopo il riavvio del telefono, White Noise chiede di sbloccare lo schermo a prescindere dal periodo di **Blocco automatico**. Quando l’autenticazione è attiva, White Noise è nascosto anche nell’anteprima delle app recenti, anche con **Sicurezza dello schermo** disattivata. Se rimuovi il blocco schermo dal telefono, White Noise si apre senza chiedertelo finché non lo imposti di nuovo.

## Persone bloccate

Bloccare impedisce a una persona di scriverti direttamente. I gruppi condivisi continuano a funzionare e la cronologia dei gruppi resta su questo dispositivo.

Per bloccare una persona, apri il suo profilo. La riga **Persone bloccate** compare dopo il primo blocco e mostra quante persone hai bloccato.

1. In **Persone bloccate**, tocca **Persone bloccate**.
2. Tocca **Sblocca** accanto alla persona.

A volte White Noise salva la tua richiesta prima di poterla confermare; ripetere la stessa azione la completa. Quando l'elenco dei blocchi non è disponibile, riprova più tardi. Una modifica non riuscita può essere ritentata.

## Persone fidate

Per limitare i download automatici dei media alle persone che scegli, apri **Impostazioni > Dati e archiviazione**, imposta **Download automatici da** su **Solo persone fidate** e aggiungi le persone in **Gestisci persone fidate**. L’elenco è privato per questo profilo, resta sul dispositivo e non viene pubblicato. Un elenco vuoto blocca i download automatici da chiunque. Contrassegnare una persona come fidata non ne verifica l’identità. Vedi [Download e media](/docs/settings/android#downloads-and-media).

## Messaggi effimeri predefiniti

In **Privacy dei messaggi**, **Messaggi effimeri predefiniti** imposta per quanto tempo i messaggi restano nelle chat e nei gruppi che questo profilo avvia. Si applica solo alle nuove conversazioni, e puoi cambiarlo per ogni conversazione più tardi.

> **Avviso:** i messaggi effimeri limitano per quanto tempo i messaggi restano in White Noise. I destinatari possono comunque conservarne delle copie, ad esempio con screenshot o un'altra fotocamera, e la scadenza non tocca ciò che è già stato salvato.

## Diagnostica

La condivisione resta disattivata finché non la scegli. Apri **Privacy e sicurezza** e, sotto **Diagnostica**, tocca **Diagnostica e miglioramenti**. La riga mostra Attivo, Utilizzo, Registri o Condivisione disattivata. Entrambi gli interruttori valgono per tutti i profili sul dispositivo.

- **Condividi utilizzo e telemetria** condivide l'uso delle funzioni e le prestazioni dell'app, con un ID di sessione temporaneo e un ID di installazione che puoi reimpostare. Non include mai ID di account o di gruppo.
- **Condividi i log diagnostici dei gruppi** invia i log tecnici dei gruppi al servizio di raccolta dei log di audit di White Noise, gestito dalla Internet Privacy Foundation. Attivarlo può anche caricare log già memorizzati su questo dispositivo. I log possono includere ID di gruppi e messaggi, indirizzi dei relay, timestamp, riferimenti pseudonimi agli account, un ID di installazione, il modello del dispositivo e la versione dell'app. Non includono mai il contenuto dei messaggi né le chiavi private.

I server eliminano i log dei gruppi dopo 30 giorni, la telemetria dopo 90 giorni e le analisi dopo 180 giorni.

Disattivare un interruttore ferma le nuove registrazioni e i nuovi caricamenti, anche se un caricamento già in corso può concludersi. Non elimina i log già presenti su questo dispositivo o sui server. Per rimuovere le copie su questo dispositivo, tocca **Cancella i log diagnostici** in **Log diagnostici memorizzati**, poi conferma con **Cancella i log**. Questo elimina definitivamente dal dispositivo i log diagnostici di ogni profilo e lascia invariate le tue scelte di condivisione.

Dopo una nuova installazione, White Noise conserva i log diagnostici su questo dispositivo senza caricarli, finché non rispondi a **Aiutaci a correggere i bug più in fretta** nell’elenco delle chat, per un massimo di un giorno. Vedi [Quando White Noise te lo chiede per la prima volta](/docs/settings/android/diagnostics#when-white-noise-first-asks).

## Correlati

- [Esegui il backup e recupera il tuo account](/docs/using/recovery/android)
