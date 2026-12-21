# Contenuti multimediali e download

Invia foto, video, file e messaggi vocali, guarda ciò che ricevi e scegli cosa si scarica automaticamente e per quanto tempo resta su questo dispositivo.

## Prima di condividere

- Dalle foto vengono sempre rimossi i dati di posizione e del dispositivo, anche con qualità **Originale**.
- Prima che un video venga allegato, White Noise rimuove i dettagli privati come la posizione. Se non ci riesce, non allega il video e mostra "Impossibile rimuovere i dettagli privati, come la posizione, da questo video, quindi non è stato allegato." Lo stesso vale per i file video.
- Foto e video dalla galleria vengono inviati con nomi di file casuali. I file scelti da **File** conservano il nome.
- Prima dell’invio, White Noise rimuove dai PDF metadati come autore, date e app che li hanno creati. Se un PDF è firmato, protetto da password o non può essere ripulito in sicurezza, conserva i metadati e White Noise ti chiede conferma prima di inviarlo. Vedi [Metadati dei PDF](#pdf-metadata).
- Gli altri file, compreso l'audio importato, vengono inviati senza modifiche, insieme a eventuali dati di posizione o del dispositivo contenuti al loro interno.
- **Condividi** e **Apri in un’altra app** danno all'app scelta il contenuto che selezioni.
- Le GIF con l’etichetta **via GIPHY** vengono caricate da GIPHY, che vede il tuo indirizzo IP. Si caricano quando le tocchi oppure automaticamente se hai attivato **Carica automaticamente le GIF remote**.
- **Cerca GIF** invia a GIPHY la ricerca, l’impostazione della lingua e il tuo indirizzo IP. I telefoni dei destinatari possono caricare in automatico da GIPHY la GIF che invii e condividere il loro indirizzo IP.

## Inviare allegati dal campo messaggio

<figure><a href="/docs/android/attachment-menu.svg"><img src="/docs/android/attachment-menu.svg" alt="Menu degli allegati con Fotocamera, Foto e video, File, Posizione, Contatto, Contatto del dispositivo e Crea sondaggio." loading="lazy" width="208" height="390" /></a><figcaption class="type-small">Aggiungi allegato apre le scelte per contenuti multimediali, file, posizione e contatti, oltre a Crea sondaggio. Seleziona l'immagine per ingrandirla.</figcaption></figure>

1. Nel campo del messaggio, tocca **Aggiungi allegato** e scegli **Fotocamera** per scattare una foto o registrare un video. In alternativa, scegli elementi esistenti in **Foto e video** o **File**. Nella fotocamera, seleziona **Foto** o **Video**, poi tocca **Scatta foto** o **Avvia registrazione**. Se l’accesso al microfono è disattivato, i video vengono registrati senza audio.
2. Controlla l'anteprima, dove puoi:
   - Scrivere una didascalia in **Aggiungi una didascalia…** se vuoi del testo insieme al contenuto.
   - Toccare **Aggiungi altro** per scegliere da **Galleria foto** o **Documento**.
   - Contrassegnare ogni elemento come **Incluso** o **Escluso**, e controllare la sua **Posizione di invio**.
   - Riproduci un video con **Riproduci**, **Indietro di 10 secondi**, **Avanti di 10 secondi**, **Velocità di riproduzione** e **Disattiva audio**.
   - Tocca **Fine** per tenere gli elementi nel campo del messaggio senza inviarli. Ognuno ha il proprio pulsante di rimozione.
   - Toccare un file PDF, HTML, Markdown o di testo per leggerlo prima dell'invio. Questa anteprima non ha azioni di condivisione o salvataggio e si chiude quando rimuovi o invii il file.
3. Tocca **Invia** e guarda l'avanzamento passare da **Preparazione** e **Cifratura** a **Caricamento**. Se vedi **Caricamento non riuscito**, tocca **Riprova**.

Un invio contiene fino a 100 elementi. Quelli oltre i 100 vengono lasciati fuori, e White Noise ti dice quanti non ci stavano. Le selezioni grandi vengono inviate come più messaggi da un massimo di 10 elementi ciascuno. Se un elemento non può essere preparato, non viene inviato e White Noise segnala quanti sono stati saltati.

### Metadati dei PDF

Nel campo del messaggio, un PDF mostra la prima pagina, il numero di pagine e cosa succede ai suoi metadati:

- **Metadati rimossi** o **Metadati rimossi all'invio**: i dati vengono rimossi prima dell’invio.
- **Inviato con metadati**: hai scelto di conservarli.
- **Firmato: metadati inclusi**, **Protetto: metadati inclusi** o **Metadati non rimovibili**: White Noise non può rimuoverli.

Se il PDF conserva i metadati, chiunque nella chat può vedere dettagli come l’autore, le app che l’hanno creato e quando è stato creato o modificato. Per mantenere i metadati, apri **Opzioni dei metadati del PDF** nella scheda e scegli **Mantieni i metadati**. Quando invii un PDF i cui metadati non possono essere rimossi, White Noise chiede **Inviare con i metadati?**. Tocca **Invia così com'è**, oppure **Annulla** per lasciare il PDF nel campo del messaggio.

Se inoltri o condividi un PDF in White Noise, l’app non lo invia se non può rimuoverne i metadati. Per decidere se inviarlo così com’è, invialo dal campo del messaggio.

### Invia una GIF

La ricerca delle GIF passa per GIPHY. Leggi prima le indicazioni su GIPHY in [Prima di condividere](#before-you-share). Poi scegli **Cerca GIF** da **Aggiungi allegato** o dalla barra del campo del messaggio e seleziona la GIF da inviare.

### Modifica delle foto

Nell'anteprima, tocca **Modifica foto** per aprire l'editor:

- **Ritaglia**: trascina le maniglie, oppure scegli **Libero**, **Originale**, **1:1**, **4:3**, **3:4**, **16:9** o **9:16**. **Regola il ritaglio** imposta i bordi con precisione.
- **Ruota di 90 gradi a destra**.
- **Disegna**: scegli un colore e una dimensione. **Cancella** rimuove solo i segni del disegno. Quando raggiungi il limite, non puoi aggiungere altri tratti ("Limite di disegno raggiunto. Annulla o reimposta per continuare."), e un tratto lungo può essere semplificato.
- **Annulla** e **Ripeti** scorrono le tue modifiche, mentre **Reimposta** ricomincia da capo.
- **Qualità di output**: **Bassa**, **Standard**, **Alta** o **Originale**. Una foto modificata impostata su **Originale** viene inviata con qualità **Alta**. L'immagine originale viene conservata per poterla modificare di nuovo.

Tocca **Salva modifiche** quando hai finito. Chiudendo l'editor con modifiche non salvate compare **Annullare le modifiche?**, e **Continua a modificare** ti permette di proseguire. Se il salvataggio non riesce, l'allegato precedente resta invariato. Se vedi **Questa immagine non può essere modificata in modo sicuro.**, invia la foto senza modificarla.

## Messaggi vocali

<figure><a href="/docs/android/composer-voice.svg"><img src="/docs/android/composer-voice.svg" alt="Campo messaggio con un campo Messaggio, un microfono per la dettatura e un controllo a forma d'onda separato per i messaggi vocali." loading="lazy" width="320" height="60" /></a><figcaption class="type-small">Tocca il microfono per dettare il testo; tieni premuto il controllo a forma d'onda per registrare un messaggio vocale. Seleziona l'immagine per ingrandirla.</figcaption></figure>

I messaggi vocali inviano audio, mentre **Detta testo** invia invece testo (vedi [Messaggi](/docs/using/messages/android)). Una registrazione si ferma dopo cinque minuti, e White Noise ti avvisa 30 secondi prima.

1. Tieni premuto **Tieni premuto per registrare** per iniziare a registrare. Se la registrazione è troppo breve, White Noise mostra **Tieni premuto più a lungo**.
2. Rilascia per riascoltare, scorri di lato per annullare o verso l’alto per bloccare la registrazione e continuare senza tenere premuto. Anche un tocco rapido o **Nota vocale** nel menu **Aggiungi allegato** avvia una registrazione bloccata. Mentre è **Bloccato**, puoi toccare **Metti in pausa la registrazione** e **Riprendi**, poi toccare **Interrompi registrazione** quando hai finito.
3. In **Rivedi il messaggio vocale**, tocca **Riproduci messaggio vocale** per riascoltare, poi tocca **Invia** o **Registra di nuovo**, oppure **Scarta** la registrazione.

**Scarta** elimina la registrazione, quindi White Noise chiede prima **Eliminare il messaggio vocale?**. Per inviare una registrazione appena rilasci il pulsante, vedi [Messaggi vocali](/docs/settings/android#voice-notes).

La registrazione continua anche se lasci la chat, e i relativi comandi restano sullo schermo. L’elenco delle chat indica le chat con una registrazione in corso o un messaggio vocale non inviato. Puoi registrare un solo messaggio alla volta.

Quando un'altra app sta usando il microfono, chiudila lì e riprova. Un'interruzione che ferma la registrazione lascia comunque l'audio acquisito da rivedere prima dell'invio. **Registrazione non disponibile** significa che la registrazione non ha potuto essere ripristinata, quindi tocca **Registra di nuovo**.

### Trascrivere un messaggio vocale ricevuto

Tocca **Trascrivi** accanto a un messaggio vocale ricevuto e scaricato, oppure scegli la voce dalle azioni del messaggio. Offline Speech to Text elabora la registrazione sul tuo dispositivo. Servono Android 13 o successivo e Offline Speech to Text 0.21.0 o successivo con un modello vocale configurato. Se l’app non è installata, tocca **Ottieni Offline Speech to Text**.

La trascrizione compare sotto il messaggio vocale con l’etichetta **Trascrizione generata · non è il testo del mittente**. Può contenere errori. Tocca di nuovo **Trascrivi** per nasconderla. Quando esci da White Noise, la trascrizione viene cancellata e non viene salvata con il messaggio. White Noise non registra il microfono né invia un messaggio. Per trascrivere automaticamente ogni messaggio vocale scaricato, vedi [Messaggi vocali](/docs/settings/android#voice-notes).

## Visualizzare e salvare i contenuti ricevuti

- Tocca **Tocca per scaricare** su un contenuto non ancora scaricato, poi toccalo per aprirlo. Il visualizzatore a schermo intero mostra **Contenuto multimediale 1 di 3** e offre **Salva**, **Condividi**, **Inoltra messaggio**, **Vai al messaggio** e **Altre opzioni**. Gli admin del gruppo possono vedere anche **Imposta come foto del gruppo**.
- Foto: usa **Ingrandisci**, **Riduci**, **Adatta immagine** o **Dimensioni reali (1:1)**. **Mostra o nascondi i controlli** attiva o disattiva la barra degli strumenti.
- Messaggi vocali: **Riproduci messaggio vocale**, con velocità di riproduzione regolabile.
- File: tocca **Apri**. White Noise non può verificare cosa fa un’altra app con il file, quindi chiede **Aprire in un’altra app?** e mostra il tipo di file. Tocca **Apri** solo per i file di cui ti fidi. Se vedi **Nessuna app installata per aprire questo file**, salva il file. I file di testo si aprono in un lettore con **Leggi ad alta voce**, **Copia testo**, **Salva** e **Apri in un’altra app**.
- I file PDF e HTML si aprono nel lettore di White Noise. Tocca **Condividi**, oppure apri **Altre opzioni** per **Salva** e **Apri in un’altra app**. Pizzica o tocca due volte una pagina PDF per ingrandirla. L'HTML si apre su **Anteprima**, senza immagini, stili o contenuti incorporati, e **Sorgente** mostra il codice del file. Un link nel file chiede conferma prima di aprirsi. Se un file non può essere visualizzato in anteprima, tocca **Riprova** o **Apri in un’altra app**.
- **Troppo grande per l'anteprima**: salva o condividi il file per vederlo in un'altra app.
- Le foto e i video salvati vanno nella galleria. I documenti salvati vanno in **Download/White Noise**, a meno che tu non cambi **Salva i documenti in** in **Impostazioni > Dati e archiviazione > Gestisci spazio di archiviazione**, scegliendo tra **Download**, **Scegli cartella…** e **Chiedi ogni volta**.
- File APK: installali solo da una fonte di cui ti fidi. Un’app installata può accedere al dispositivo e ai tuoi dati, quindi quando tocchi un APK compare **Installare un’app da questa chat?**. Tocca **Continua** per continuare. Se vedi **Questa versione non può installare allegati APK.**, salva il file e aprilo con un programma di installazione fidato.

## Sfogliare i contenuti condivisi

Apri i dettagli della conversazione e cerca **Condivisi nella chat**. Compaiono solo le categorie di elementi condivisi nella chat: **Foto e video**, **Link**, **Documenti** e **Voce**. Puoi filtrare foto e video per **Tutti**, **Immagini** o **Video**.

<figure><a href="/docs/android/shared-media-entry.svg"><img src="/docs/android/shared-media-entry.svg" alt="Categorie di Condivisi nella chat per foto e video, link, documenti e voce." loading="lazy" width="360" height="355" /></a><figcaption class="type-small">Apri una categoria di contenuti condivisi dai dettagli della conversazione. Compaiono solo le categorie condivise in questa chat. Seleziona l'immagine per ingrandirla.</figcaption></figure>

Vengono mostrati solo i messaggi già caricati in questa chat. Usa **Carica altro** per sfogliare gli allegati meno recenti quando il pulsante è disponibile, oppure **Riprova** dopo un errore di caricamento. Un risultato parziale o in caricamento significa che potrebbe restare altra cronologia, e **Fine della cronologia locale degli allegati** significa che su questo dispositivo non c'è altro. Apri un elemento per vederlo o riprodurlo, oppure tocca **Vai al messaggio** per raggiungerlo. Aprire un link esterno contatta quel sito.

In **Foto e video**, tocca **Vai a una data** per andare a un giorno con contenuti multimediali. Per condividere più foto, tienine premuta una, tocca le altre e poi **Condividi le foto selezionate**. La selezione multipla non è disponibile per i video.

## Trovare file e contenuti in tutte le chat

<figure><a href="/docs/android/search.svg"><img src="/docs/android/search.svg" alt="Ricerca nelle chat con le scelte Da me, Tutti, Foto e video e File evidenziate, e Audio tagliato al bordo." loading="lazy" width="1080" height="290" /></a><figcaption class="type-small">Le modalità di ricerca si trovano sotto la barra di ricerca. Scorri la riga di lato per Tutti gli allegati. Seleziona l'immagine per ingrandirla.</figcaption></figure>

Nell'elenco delle chat, apri la ricerca e scegli una modalità sotto la barra di ricerca: **Foto e video**, **File**, **Audio** o **Tutti gli allegati**. Ogni risultato mostra chi l'ha inviato e la chat da cui proviene. Scegli **Tutti** per tornare alla ricerca dei messaggi. Queste modalità elencano solo gli allegati, quindi alcuni altri filtri non possono essere combinati con esse ("Questi filtri non possono essere usati per sfogliare file e contenuti multimediali").

## Controlli di download

Mentre un download è in corso, tocca **Annulla il download**. Dopo **Download annullato. Tocca per scaricare di nuovo** o **Tocca per riprovare**, tocca di nuovo l'elemento. Le etichette **In coda per il download** e **Download in pausa** derivano dalle tue impostazioni di Dati e archiviazione, così come **Download bloccato dai criteri**. Toccare un elemento lo scarica anche quando i download automatici sono disattivati, purché la copia del mittente sia ancora disponibile.

Le schede dei file usano etichette più brevi, come **In coda**, **In pausa**, **Nuovo tentativo**, **Rimosso** o **Non disponibile**. **Mittente non tra le persone fidate. Scarica una volta.** indica che i download automatici sono riservati alle persone fidate. Tocca **Scarica una volta** per scaricare l’allegato. I download automatici restano in attesa anche quando la batteria è scarica o è attivo Risparmio energetico. Su una rete a consumo restano in attesa quando è attivo Risparmio dati.

## Impostazioni di Dati e archiviazione

<figure><a href="/docs/android/data-storage.svg"><img src="/docs/android/data-storage.svg" alt="Impostazioni di Dati e archiviazione con i download automatici per Foto, Video, Audio e File evidenziati." loading="lazy" width="1080" height="1970" /></a><figcaption class="type-small">Scegli le reti consentite per ogni tipo di contenuto. I valori mostrati sono le impostazioni di un profilo. Seleziona l'immagine per ingrandirla.</figcaption></figure>

Apri **Impostazioni**, poi **Dati e archiviazione**.

- **Download automatici**: per **Foto**, **Audio**, **Video** e **File**, scegli quali reti sono consentite (**Wi-Fi**, **Dati mobili**, **Roaming** o **Rete a consumo**), poi tocca **Fine**. Un download parte automaticamente solo se ogni regola che corrisponde alla tua connessione lo consente. **Ripristina impostazioni di download** ripristina il valore predefinito per ogni tipo di contenuto.
- **Coda di download**: **Interrompi i download automatici** svuota i download automatici in attesa per questo profilo, mentre i download attivi e manuali proseguono. **Riavvia i download automatici** riprende la coda.
- **Download automatici da**: **Tutti i mittenti** o **Solo persone fidate**. Vedi [Download e media](/docs/settings/android#downloads-and-media).
- **Contenuti inviati**: **Qualità dei contenuti** si applica alle foto e ai messaggi vocali nuovi e ai video registrati con la fotocamera di White Noise. Gli altri video e i file audio non vengono mai ricodificati. Le dimensioni delle foto sono **Bassa** (circa 150 KB), **Standard** (circa 500 KB), **Alta** (circa 1,5 MB) e **Originale** (piena risoluzione, file più grandi).
- **Anteprime delle immagini in chat** e **Carica automaticamente le GIF remote** sono disattivate per impostazione predefinita. Attivandole, chi ospita l’immagine o GIPHY può vedere il tuo indirizzo IP.
- **Modalità risparmio dati** sospende i download automatici, invia file multimediali più piccoli ed evita il precaricamento in background.

## Liberare spazio su questo dispositivo

<figure><a href="/docs/android/manage-storage.svg"><img src="/docs/android/manage-storage.svg" alt="Gestisci spazio di archiviazione con 2,4 GB usati, suddivisi in allegati, messaggi e dati delle chat, spazio inutilizzato del database, foto del profilo e dei gruppi e file temporanei, poi le opzioni di Libera spazio e Conserva contenuti multimediali impostato su Per sempre." loading="lazy" width="360" height="930" /></a><figcaption class="type-small">Gestisci spazio di archiviazione mostra cosa usa questo profilo su questo dispositivo e dove liberare spazio. Le dimensioni visualizzate sono esempi. Seleziona l'immagine per ingrandirla.</figcaption></figure>

Rimuovere gli allegati li elimina solo da questo dispositivo. I messaggi restano nelle loro chat, e puoi scaricare di nuovo un allegato solo finché la copia del mittente è ancora disponibile. Se non c'è più, non può essere recuperato.

Apri **Impostazioni**, poi **Dati e archiviazione** e **Gestisci spazio di archiviazione**. La schermata mostra lo spazio usato dal profilo sul dispositivo, suddiviso in **Allegati**, **Messaggi e dati delle chat**, **Spazio inutilizzato del database**, **Foto del profilo e dei gruppi** e **File temporanei**. Tutti i profili sul dispositivo condividono i file temporanei. Tocca un segmento della barra o una categoria per vederne le dimensioni e la quota sul totale.

Sotto **Libera spazio**:

- **Allegati più grandi**: scegli una chat, poi seleziona gli allegati, a partire dai più grandi, e tocca **Rimuovi**. Per controllare prima un allegato, toccalo per aprirlo. Per selezionarlo, tocca il segno di spunta oppure tienilo premuto. Un allegato condiviso in più chat conta in ognuna. In una chat, **Rimuovi tutti gli allegati** rimuove tutti gli allegati.
- **Rimuovi allegati meno recenti**: scegli **Più vecchi di 1 settimana**, **1 mese**, **3 mesi**, **6 mesi** o **1 anno**, e conferma. Si applica a ogni chat.
- **Cancella immagini e file temporanei**: libera spazio nella cache. Le immagini si scaricano di nuovo quando ti servono.

In **Pulizia automatica**, tocca **Conserva contenuti multimediali** e scegli **30 giorni**, **6 mesi**, **1 anno** o **Per sempre**. Gli allegati più vecchi del periodo scelto vengono rimossi dal dispositivo, subito e ogni volta che superano quella durata. Se scarichi un allegato di nuovo, rimane per l’intero periodo.

## Correlati

- [Messaggi](/docs/using/messages/android)
- [Contenuti multimediali e download su iOS](/docs/using/media/ios)
