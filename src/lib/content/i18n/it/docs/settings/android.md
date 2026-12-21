# Impostazioni di Android

Apri **Impostazioni** dalla schermata principale. Le voci sono divise in tre gruppi senza titolo. Il primo contiene **Profilo**, il secondo **Notifiche**, **Conversazioni**, **Aspetto**, **Voce e lingua**, **Privacy e sicurezza** e **Dati e archiviazione**, il terzo **Agenti IA** e **Aiuto e supporto**. Ogni impostazione indica se vale per il profilo attivo o per tutti i profili sul dispositivo. Alcune impostazioni delle chat si possono scegliere per ogni profilo in **Impostazioni predefinite delle chat** e per ogni chat nelle relative **Impostazioni chat**.

## Struttura delle impostazioni

Il tuo profilo e il tuo avatar compaiono in alto, con **Modifica immagine del profilo** e **Apri Condividi e connetti per [nome]**. Nello stesso gruppo trovi **Profilo** e **Aggiungi profilo**, che diventa **Cambia profilo** se hai almeno due profili. Seguono gli altri gruppi di impostazioni, poi **Esci** e la versione dell’app. Per cercare, usa l’icona **Cerca nelle impostazioni** nella barra degli strumenti.

<figure><a href="/docs/android/settings.svg"><img src="/docs/android/settings.svg" alt="Righe delle impostazioni da Profilo e Cambia profilo fino ad Aiuto e supporto, con Profilo evidenziato." loading="lazy" width="1080" height="1600" /></a><figcaption class="type-small">Le impostazioni si aprono con Profilo per primo, poi una riga per ogni area. Seleziona l'immagine per ingrandirla.</figcaption></figure>

### Cerca nelle impostazioni

<figure><a href="/docs/android/settings-search.svg"><img src="/docs/android/settings-search.svg" alt="Ricerca nelle impostazioni di carattere, con Dimensione del testo e Carattere dell'app, entrambi sotto Aspetto." loading="lazy" width="360" height="235" /></a><figcaption class="type-small">Cerca le impostazioni per nome. Ogni risultato indica la schermata a cui appartiene. Seleziona l'immagine per ingrandirla.</figcaption></figure>

Scrivi in **Cerca nelle impostazioni** per trovare un'impostazione per nome. Scegliendo un risultato si apre quella schermata. Se non c'è nessuna corrispondenza, l'app mostra **Nessuna impostazione trovata. Prova un’altra parola.**

### Aggiornamenti dell'app

Nelle build installate fuori da un app store, la riga **Aggiornamenti dell'app** mostra **Aggiornata**, un avviso che è disponibile una versione più recente su Zapstore, oppure **Controlla aggiornamenti**. Se un controllo non riesce, la riga mostra **Impossibile verificare la presenza di aggiornamenti. Tocca per riprovare.** Quando è disponibile una versione più recente, la riga sale sotto il gruppo del tuo profilo. Altrimenti resta in fondo, vicino alla versione.

### Aggiungere o cambiare profilo

**Aggiungi profilo** fa accedere un altro profilo su questo dispositivo. Con due o più profili la riga diventa **Cambia profilo**, che cambia il profilo attivo. Vedi [Profili](/docs/using/profiles/android).

### Esci

Uscendo, i tuoi gruppi, la cronologia dei messaggi e le bozze di testo restano su questo dispositivo. I messaggi vocali non inviati vengono eliminati. **Esci & cancella** è diverso. Elimina in modo permanente i messaggi di questo profilo e i dati di cifratura dei gruppi e rimuove la sua chiave da questo dispositivo. Rimuove dai relay anche le sue chiavi di invito. Esegui prima il backup della tua chiave privata. Vedi [Identità e chiavi](/docs/settings/identity).

## Profilo

<figure><a href="/docs/android/settings-account.svg"><img src="/docs/android/settings-account.svg" alt="Impostazioni del profilo con Profilo, Chiavi del profilo e Relay di rete." loading="lazy" width="1080" height="700" /></a><figcaption class="type-small">Mostrato dalla versione 2026.11.17: Profilo mostra Profilo, Chiavi del profilo e Relay di rete; la versione 2026.12.18 aggiunge Dispositivi e Impostazioni predefinite delle chat. Seleziona l'immagine per ingrandirla.</figcaption></figure>

**Profilo** contiene **Profilo**, **Chiavi del profilo**, **Relay di rete**, **Dispositivi** e **Impostazioni predefinite delle chat**.

### Profilo

Modifica il tuo nome, la tua immagine e gli altri dettagli del profilo. Vedi [Profili](/docs/using/profiles/android).

### Condividi e connetti

**Condividi e connetti** ha questi controlli.

| Controllo | Effetto |
|---|---|
| Condividi URL del profilo | Apre la condivisione di Android con un link al tuo profilo. |
| Condividi immagine del profilo | Condivide una scheda immagine che dice: Sei su White Noise? Scrivimi qui. |
| Salva nella galleria | Salva l’immagine della scheda del profilo. Se il salvataggio fallisce, l’app mostra **Impossibile salvare l'immagine**. |
| Copia chiave pubblica | Copia la tua chiave pubblica. |
| Codice QR del profilo | Qualcuno può inquadrare questo codice per connettersi con te. |
| Scansiona codice QR | Scansiona il codice di un’altra persona. Sono accettati solo i codici che contengono un profilo White Noise. |

### Chiavi del profilo

**Chiavi del profilo** mostra le tue chiavi pubblica e privata insieme allo stato della sessione dell'account. Le righe della chiave privata qui sotto compaiono solo per un profilo che firma con una chiave propria; per visualizzare, copiare o esportare la chiave viene richiesta la conferma tramite blocco schermo o dati biometrici del dispositivo, se impostati. Un profilo che ha effettuato l'accesso con Amber o con un'app di firma remota conserva la chiave in quell'app di firma.

- **Copia chiave privata** mette la chiave negli appunti. Qualsiasi app che legge gli appunti può vederla. White Noise la cancella dopo circa 60 secondi, anche se Android può ritardare la cancellazione.
- **Esporta chiave privata cifrata** e **Esporta nsec** salvano un backup. L'esportazione in testo semplice mostra prima un avviso, perché chiunque abbia la chiave controlla il tuo account.
- **Esci** e **Esci & cancella** sono descritti in [Esci](#sign-out).

Alcune di queste azioni sono permanenti, quindi leggi [Identità e chiavi](/docs/settings/identity) prima di usarle.

### Relay di rete

Questa schermata controlla dove il tuo profilo pubblica informazioni e riceve inviti. Vedi [Relay](/docs/settings/relays).

### Dispositivi

**Dispositivi** elenca i dispositivi collegati a questo profilo, gli accessi da verificare e lo stato di sincronizzazione di ogni chat. Un badge sulla riga indica che c’è un accesso da verificare o un avviso di sicurezza ancora aperto. Vedi [Dispositivi collegati](/docs/using/devices/android).

### Impostazioni predefinite delle chat

**Impostazioni predefinite delle chat** imposta per questo profilo i valori iniziali di **Messaggi di gruppo larghi**, **Comprimi i messaggi lunghi**, **Scorciatoie nell'intestazione della chat**, **Traduci automaticamente i messaggi**, **Lingua di destinazione**, **Campo del messaggio**, **Leggi i messaggi ad alta voce** e **Colori dei fumetti**. In ogni riga, accanto al valore, l’icona del telefono indica che si usa l’impostazione del dispositivo, mentre quella di una persona indica che il profilo sceglie un valore proprio. Tocca una riga e scegli **Predefinito** per tornare all’impostazione del dispositivo o scegli un valore per il profilo. Un conteggio come **Personalizzato in 2 chat** mostra quante chat hanno un proprio valore nelle **Impostazioni chat**.

## Conversazioni

**Conversazioni** contiene **Cartelle**, **Azioni di scorrimento**, **Campo del messaggio**, **Scorciatoie nell'intestazione della chat**, **Comportamento del tasto Invio**, **Emoji personalizzate**, **Messaggi di gruppo larghi**, **Comprimi i messaggi lunghi** e **Cambio rapido di account**.

| Controllo | Effetto |
|---|---|
| Comportamento del tasto Invio | **Invia messaggio** oppure **Nuova riga**. Con una tastiera fisica, Maiusc+Invio inserisce sempre una nuova riga. |
| Messaggi di gruppo larghi | Nasconde le foto dei mittenti accanto ai messaggi di gruppo in arrivo per allargare i fumetti. I nomi restano dentro i messaggi. |
| Comprimi i messaggi lunghi | Mostra un’anteprima dei messaggi lunghi. |
| Cambio rapido di account | Mostra gli altri tuoi profili accanto al tuo avatar, così puoi passare da uno all'altro con un tocco. |

### Campo del messaggio

**Campo del messaggio** è descritto come "Scorciatoie, ordine e disposizione". Stabilisce cosa fanno i pulsanti accanto alla casella del messaggio.

- **Disposizione** può essere **Automatica** oppure **Sempre espanso**.
- Ogni lato ha le proprie scorciatoie. Usa **Sposta prima**, **Sposta dopo**, **Aggiungi scorciatoia** e **Rimuovi scorciatoia** per disporle.
- Le scorciatoie disponibili sono Emoji, Incolla, Dettatura, Traduci, Nota vocale, Fotocamera, Galleria, File, Posizione, Persona, Contatto, Sondaggio e Sticker. Posizione invia la tua posizione una sola volta, come link a una mappa.
- **Nota vocale** imposta dove si trova il controllo vocale.
- **Ripristina valori predefiniti** ripristina la disposizione.

### Scorciatoie nell'intestazione della chat

**Scorciatoie nell'intestazione della chat** aggiunge pulsanti accanto al nome, in alto in ogni chat. All’inizio sono tutti disattivati. Seleziona le voci che vuoi tra **Cerca nella chat**, **Silenzia / riattiva**, **Leggi i messaggi ad alta voce**, **Messaggi effimeri**, **Membri** e **Aggiungi membri**. Nell’intestazione compaiono, nell’ordine in cui li selezioni, tutti quelli che trovano spazio accanto al nome.

I pulsanti compaiono solo nelle chat in cui si possono usare. **Membri** compare nei gruppi, **Messaggi effimeri** e **Aggiungi membri** compaiono dove puoi apportare quelle modifiche, e **Leggi i messaggi ad alta voce** richiede un motore vocale sul dispositivo. Per silenziare la chat, scegli per quanto tempo. Riattivare l’audio ha effetto immediato. Imposta qui il valore predefinito del dispositivo, oppure personalizzalo per profilo in **Impostazioni predefinite delle chat** e per singola chat in **Impostazioni chat**.

### Emoji personalizzate

Le immagini che aggiungi qui diventano emoji :shortcode: che puoi usare nei messaggi e nelle reazioni, e vengono salvate su questo dispositivo.

1. Apri **Impostazioni > Conversazioni > Emoji personalizzate**, poi tocca **Scegli dalle foto** oppure **Scegli dai file** per scegliere l'immagine che vuoi aggiungere.
2. Inserisci uno shortcode fatto di lettere, numeri e del simbolo _, poi tocca **Salva**. Se lo shortcode è già in uso, l'app avvisa che la nuova immagine sostituirà quella attuale. Le emoji integrate hanno la precedenza per i propri shortcode.

L'immagine deve essere PNG, GIF, WebP o JPEG e pesare al massimo 1 MB. Quando un messaggio, una risposta o una reazione usa un'emoji personalizzata, l'immagine viene cifrata e caricata in quella chat, così i suoi membri possono vederla. Una modifica invia solo lo shortcode. Rimuovere un'emoji la elimina da questo dispositivo, mentre i messaggi che hai già inviato conservano l’immagine allegata. Un'emoji contrassegnata come **Solo visualizzazione, non può essere inviata** si può toccare per rimuoverla.

I set di emoji possono aggiungere molte emoji in una volta. Caricare l'anteprima di un set o installarlo condivide il tuo indirizzo IP con i server che ospitano le immagini. Usa **Installa set**, **Aggiorna set** e **Cerca aggiornamenti** per gestirli.

### Azioni di scorrimento

Le sezioni **Messaggi** e **Conversazioni** hanno ciascuna una riga **Scorri a sinistra** e una riga **Scorri a destra**. Sinistra e destra indicano la direzione in cui si muove il dito, quindi una scelta esplicita resta la stessa quando cambi la lingua dell'app. **Predefinito** segue la direzione di risposta della tua lingua, e la riga mostra l'azione a cui corrisponde in quel momento, ad esempio Predefinito: Rispondi. Gli scorrimenti sulle chat sono disattivati per impostazione predefinita.

Le scelte sono Predefinito, Disattivato, Rispondi, Reagisci, Inoltra, Silenzia / riattiva, Fissa / rimuovi e Letto / non letto. L’azione scelta resta disponibile solo per i messaggi o le chat a cui può essere applicata. **Trascina verso il basso per mostrare le conversazioni non lette** è attiva per impostazione predefinita. Quando è attiva, trascinando verso il basso l'elenco delle chat si mostrano solo quelle non lette, e **Mostra tutte** riporta all'elenco completo. **Capovolgi per mostrare il codice QR** ti permette di inclinare il bordo superiore del telefono lontano da te per mostrare il codice QR del tuo profilo senza uscire da una chat. **Ripristina valori predefiniti** ripristina le impostazioni predefinite.

### Cartelle

<figure><a href="/docs/android/chat-folders.svg"><img src="/docs/android/chat-folders.svg" alt="Schermata Cartelle con le cartelle Non lette, Archiviate, Gruppi e Lavoro, maniglie di riordino, menu delle righe e Ripristina le cartelle predefinite." loading="lazy" width="360" height="505" /></a><figcaption class="type-small">Riordina, modifica o aggiungi cartelle. Ripristina le cartelle predefinite riporta le cartelle integrate mancanti. Seleziona l'immagine per ingrandirla.</figcaption></figure>

Le cartelle dividono il tuo elenco di chat in gruppi di chat, ed eliminare una cartella lascia le chat dove sono.

- **Nuova cartella** crea una cartella.
- **Sposta su** e **Sposta giù** cambiano l'ordine delle cartelle.
- **Ripristina le cartelle predefinite** aggiunge di nuovo le cartelle predefinite mancanti (Chat, Non lette, Archiviate e Gruppi) e mantiene le modifiche alle cartelle che hai già.

### Modificare una cartella

| Campo | Effetto |
|---|---|
| Nome cartella, Descrizione | Etichette della cartella. |
| Includi tutte le chat attive | Include ogni chat attiva. |
| Includi sempre le chat / Chat incluse | Le chat che aggiungi qui restano nella cartella anche se non rientrano nelle regole. |
| Chat escluse | Chat che hai rimosso dalla cartella. Deselezionane una per aggiungerla di nuovo. |
| Filtri | Le chat vengono abbinate automaticamente. Vedi sotto. |
| Mostra anche se vuota | Mantiene visibile la cartella quando nessuna chat corrisponde. |
| Ordina chat per | Attività più recente, Nome A–Z o Non lette prima. Gli inviti e le chat fissate compaiono sempre per primi, e le chat fissate mantengono l'ordine che hai impostato. |
| Anteprima | Mostra quali chat corrispondono prima di salvare. |
| Elimina cartella | Rimuove la cartella e mantiene le tue chat. |

Se esci con modifiche non salvate, l’app ti propone **Annulla modifiche** o **Continua a modificare**. Se il salvataggio non riesce, le tue modifiche restano sullo schermo così puoi riprovare.

**Filtri** può usare lo stato di lettura, le menzioni non lette, le persone (una, tutte o escluse), la presenza di bozze, i messaggi in uscita in attesa, lo stato silenziato o archiviato, le chat accettate, il tipo di conversazione, il testo contenuto nel titolo e lo stato fissato. Puoi aggiungere anche chiavi pubbliche come npub o in esadecimale. Puoi raggruppare le condizioni con **Tutti i criteri** o **Qualsiasi criterio**, e **Escludi corrispondenze (NON)** esclude le chat che corrispondono a una condizione o a un gruppo di condizioni. Un insieme di regole può avere fino a 4 livelli e 64 condizioni o gruppi. Le opzioni predefinite includono **Tutto letto** e **Menzioni non lette**. Tutto letto significa che tutti i messaggi sono stati letti e non indica se un agente ha finito il suo lavoro.

Alcune cartelle usano regole salvate più vecchie. Per queste, le chat che corrispondono a una qualsiasi persona o parola chiave devono anche soddisfare ogni categoria selezionata, e una chat rimossa che corrisponde ancora torna nella cartella. Se un insieme di regole non può essere letto, l'abbinamento automatico viene disattivato finché non sostituisci le regole. **Sostituisci regole** mantiene il nome della cartella e le chat incluse.

## Aspetto

**Aspetto** ha le sezioni **Tema e colori** e **Testo e lingua**, con **Data e ora** sotto Testo e lingua, e un'anteprima di leggibilità.

| Controllo | Opzioni | Ambito ed effetto |
|---|---|---|
| Tema | Predefinito di sistema, Chiaro, Scuro, AMOLED | Predefinito di sistema segue il tuo dispositivo. AMOLED usa sfondi neri puri con contorni dei fumetti personalizzabili. |
| Colore azione | Un'unica tonalità per tema | Si applica al profilo attivo e lascia invariati gli sfondi e le superfici neutre. È nascosto in AMOLED, dove i pulsanti di azione sono sempre bianchi. **Ripristina valori predefiniti** annulla la tua modifica. |
| Colori dei fumetti | **I tuoi messaggi**, **Altri messaggi** | Imposta i colori dei fumetti per il tema attivo sul dispositivo. In AMOLED questi colori si applicano ai contorni e l’interno resta nero puro. Ogni profilo può scegliere i propri in **Impostazioni predefinite delle chat** e ogni chat nelle proprie **Impostazioni chat**. Salvare **Predefinito** rimuove i colori scelti qui da tutti i temi. |
| Carattere dell'app | Sistema e altri caratteri | Imposta il carattere dell'app. |
| Dimensione del testo | Piccolo, Predefinito, Grande, Molto grande | Applicata in aggiunta all'impostazione della dimensione del carattere del tuo dispositivo. |
| Data e ora | Automatico, Data, Ora; 12 ore o 24 ore | **Automatico segue la lingua dell’app e la tua regione.** |

Il selettore dei colori ha cursori per Tonalità, Saturazione e Luminosità e un campo Colore esadecimale che accetta sei cifre esadecimali, ad esempio 1D4ED8 dopo il simbolo #.

L'anteprima di leggibilità mostra un testo di esempio. I suoi interruttori per la disposizione da destra a sinistra e per il testo più grande cambiano solo l'anteprima, e **Reimposta anteprima** li azzera.

<figure><a href="/docs/android/appearance.svg"><img src="/docs/android/appearance.svg" alt="Impostazioni di Aspetto con Tema evidenziato, poi Colore azione, Colori dei fumetti, Carattere dell'app, Dimensione del testo, Data e ora e Anteprima di leggibilità." loading="lazy" width="1080" height="1740" /></a><figcaption class="type-small">Tema apre la scelta tra Predefinito di sistema, Chiaro, Scuro o AMOLED. Seleziona l'immagine per ingrandirla.</figcaption></figure>

## Voce e lingua

**Voce e lingua** contiene **Lingua**, **Messaggi vocali**, **Leggi ad alta voce**, **Dettatura** e **Traduci**.

### Lingua

**Lingua** cambia la lingua di White Noise su questo dispositivo, e la modifica si applica subito. **Sistema** segue la lingua impostata nelle impostazioni di Android.

### Messaggi vocali

- **Invia il messaggio vocale al rilascio dopo una pressione prolungata** è disattivata per impostazione predefinita. Attivandola, un messaggio vocale registrato tenendo premuto il pulsante viene inviato appena lo rilasci.
- **Trascrivi automaticamente i messaggi vocali ricevuti** mostra le trascrizioni dei messaggi vocali scaricati mentre guardi la conversazione. Richiede Offline Speech to Text, che trascrive su questo dispositivo.

### Lettura ad alta voce

> **Privacy:** Un motore vocale separato può inviare al suo fornitore il testo decifrato dei messaggi. Per la voce sul dispositivo, l'app consiglia [RHVoice](https://f-droid.org/en/packages/com.github.olga_yakovleva.rhvoice.android/) oppure [eSpeak NG](https://f-droid.org/packages/com.reecedunn.espeak/).

1. Apri **Impostazioni > Voce e lingua > Leggi ad alta voce** e scegli un **Motore**.
2. Scegli una **Voce** offline installata, oppure usa **Voce offline automatica**. **Apri le impostazioni di Android** ti porta alle impostazioni vocali del sistema quando devi configurare il motore.
3. Torna in una conversazione, tieni premuto un messaggio e scegli **Leggi ad alta voce**. Vedi i [controlli di riproduzione](/docs/using/messages/android#read-a-message-aloud).

<figure><a href="/docs/android/read-aloud-settings.svg"><img src="/docs/android/read-aloud-settings.svg" alt="Impostazioni predefinite della lettura ad alta voce, Parla sopra i contenuti multimediali in riproduzione e volume della voce sui contenuti multimediali." loading="lazy" width="360" height="308" /></a><figcaption class="type-small">La lettura automatica e le preferenze di missaggio audio sono controlli separati. Controllali prima di attivare la lettura predefinita. Seleziona l'immagine per ingrandirla.</figcaption></figure>

**Leggi ad alta voce** ha questi controlli.

| Controllo | Effetto |
|---|---|
| Motore | Il motore vocale installato, indicato come **Motore sul dispositivo** oppure **Può usare la voce in rete**. |
| Voce | **Voce offline automatica** usa la migliore voce offline installata per la lingua del messaggio. Puoi selezionare una voce quando è installata e funziona offline. Se la voce salvata non è disponibile, l'app ti dice quale voce sta usando al suo posto. |
| Velocità del parlato | **Sistema** segue l'impostazione del tuo dispositivo. Puoi anche scegliere un preset, oppure scegliere **Personalizzata** e inserire una velocità da 0,1× a 10,0×. |
| Leggi i messaggi ad alta voce per impostazione predefinita | Quando si apre una chat, i messaggi non letti vengono letti ad alta voce, a meno che le **Impostazioni predefinite delle chat** del tuo profilo o le **Impostazioni chat** di quella chat non sostituiscano l'impostazione. |
| Parla sopra i contenuti multimediali in riproduzione | La voce viene riprodotta sopra gli altri audio in corso. |
| Volume della voce sui contenuti multimediali | Disponibile solo quando **Parla sopra i contenuti multimediali in riproduzione** è attivo. Basso, Medio o Alto: 35, 60 o 85 percento del volume del motore vocale. |
| Aggiorna | Cerca di nuovo motori e voci. |

### Traduci

Usa [Traduci i messaggi](/docs/settings/android/translation) per installare Offline Translator, scegliere le lingue e gestire la traduzione automatica.

### Dettatura

Usa [Detta testo](/docs/settings/android/dictation) per configurare un servizio vocale e scegliere come il testo riconosciuto entra nella tua bozza.

## Notifiche

Se l'autorizzazione per le notifiche è disattivata, tocca **Consenti le notifiche**. Puoi anche attivare le notifiche nelle impostazioni di Android.

- **Consegna e batteria** sceglie tra **Notifiche push** e **Notifiche** (locali). Le notifiche push usano i server di Google (Firebase Cloud Messaging) per risvegliare brevemente White Noise, che poi controlla in modo sicuro l'arrivo di messaggi. Le notifiche locali mantengono aperta una connessione persistente finché le notifiche sono attive. I criteri della batteria (Ottimizzata, Senza restrizioni, Limitata o Non disponibile) possono ritardare la consegna con entrambe le opzioni. Le notifiche push non sono disponibili quando la build non ha un server push, quando Firebase non è configurato o non può avviarsi, e sui dispositivi senza servizi Google Play compatibili.
- **Suoni e vibrazione** permette di ascoltare in anteprima le suonerie **White Noise Ding** e **White Noise Pulse** e ha **Aggiungi ai suoni di Android**. Scegli il suono di ogni categoria in Android. **Silenzioso durante i podcast** parte disattivato sulle nuove installazioni, e la scelta che salvi viene mantenuta. Quando è attivo, i messaggi arrivano in silenzio mentre è in riproduzione un podcast o un audiolibro. Le menzioni ti avvisano comunque.
- **Profili di notifica** sospende le notifiche secondo un programma o per un po’, con le eccezioni che scegli per chat, persone e altri casi. Vedi [Notifiche](/docs/using/notifications/android#notification-profiles).
- **Categorie di notifiche** comprende messaggi diretti, messaggi di gruppo, menzioni, reazioni, risposte degli agenti, attività completate dagli agenti, inviti, modifiche ai membri dei gruppi, aggiornamenti dell’app, accessi da esaminare e sicurezza dell’account. Android controlla il suono, la vibrazione e l’importanza di ogni categoria. **Impostazioni di notifica Android** le apre.

Le anteprime dei messaggi e le altre opzioni di notifica sono trattate in [Notifiche](/docs/using/notifications/android).

## Privacy e sicurezza

**Privacy e sicurezza** ha questi controlli.

| Controllo | Effetto |
|---|---|
| Sicurezza dello schermo | Blocca gli screenshot e le anteprime in Recenti. Disattivala per consentire gli screenshot. |
| Tastiera in incognito | Chiede alla tua tastiera di non imparare da ciò che scrivi. Alcune tastiere lo ignorano, quindi non si può garantire. |
| Cancella quando scollegato | Quando un altro dei tuoi dispositivi scollega questo, elimina dal dispositivo chat, media e chiavi del profilo appena riceve la notifica di scollegamento. Un dispositivo spento o offline li conserva fino alla prossima connessione. |
| Richiedi l’autenticazione del dispositivo | Ti chiede di autenticarti con il metodo di sblocco del dispositivo quando torni in White Noise. Imposta prima un blocco schermo, usando **Apri le impostazioni di sicurezza di Android**. |
| Blocco automatico | Imposta per quanto tempo White Noise può restare in background prima di richiedere di nuovo l’autenticazione, da subito a 15 minuti. |
| Persone bloccate | Elenca le persone che hai bloccato. Da lì puoi sbloccarle. |
| Messaggi effimeri predefiniti | Si applicano alle nuove chat e ai nuovi gruppi che questo profilo avvia. Le conversazioni esistenti mantengono la loro impostazione, e puoi cambiarla in seguito per ciascuna. |
| Diagnostica e miglioramenti | Condivisione facoltativa dei dati di utilizzo e log tecnici. Vedi [Diagnostica di Android](/docs/settings/android/diagnostics). |

Sicurezza dello schermo, tastiera in incognito, cancellazione allo scollegamento e autenticazione del dispositivo sono impostazioni del dispositivo. Vedi [Privacy](/docs/using/privacy/android).

## Dati e archiviazione

**Dati e archiviazione** gestisce i backup della cronologia, i download, la qualità dei media inviati e lo spazio occupato dagli allegati sul dispositivo. Contiene anche **Modalità risparmio dati** e **Cancella tutti i dati dell’app**.

### Backup della cronologia

**Backup della cronologia** salva la cronologia cifrata delle chat in uno spazio di archiviazione online (server Blossom). I tuoi relay conservano un registro cifrato che l’app usa per trovare i backup. Puoi ripristinare solo i messaggi delle chat di cui questo dispositivo fa già parte.

1. Apri **Impostazioni > Dati e archiviazione > Backup della cronologia** e attiva **Backup**.
2. Verifica che nessuno possa vedere lo schermo, tocca **Mostra** e annota le parole di recupero. Tienile in un posto sicuro, perché servono per ripristinare il backup. Poi tocca **Le ho salvate**.
3. Digita le due parole richieste dall’app per confermare.

Il dispositivo che ha attivato i backup ne salva uno circa una volta al giorno mentre è in carica e connesso al Wi-Fi. Per ripristinarlo, entra prima nelle chat dal nuovo dispositivo, poi inserisci tutte le parole di recupero e tocca **Ripristina cronologia**. **Ottieni nuove parole di recupero** fa sì che i nuovi backup usino le nuove parole. Per quelli precedenti servono ancora le vecchie. **Disattiva backup** interrompe i nuovi backup e lascia online quelli già salvati. Se compare **Questa versione di White Noise non può ancora creare o ripristinare backup della cronologia.**, la funzione non è ancora disponibile per il tuo profilo.

### Gestisci spazio di archiviazione

**Gestisci spazio di archiviazione** mostra quanto spazio usa ogni tipo di dato e ha una sezione **Libera spazio**.

- **Allegati più grandi** elenca i file più grandi così puoi rimuoverli.
- **Rimuovi allegati meno recenti** rimuove gli allegati più vecchi di 1 settimana, 1 mese, 3 mesi, 6 mesi o 1 anno.
- **Cancella immagini e file temporanei** rimuove le copie in cache.
- **Conserva contenuti multimediali** (in **Pulizia automatica**) può essere **Per sempre**, **1 anno**, **6 mesi** o **30 giorni**. Scegliendo un periodo più breve, ti viene chiesto prima di confermare.
- **Salva i documenti in** sceglie dove vanno i documenti salvati: **Download**, **Scegli cartella…** o **Chiedi ogni volta**.
- Ogni chat ha **Rimuovi tutti gli allegati**. Un allegato condiviso in più chat viene conteggiato in ciascuna.

I messaggi continuano a mostrare gli allegati rimossi dal dispositivo, e puoi scaricarli di nuovo finché la copia del mittente è ancora disponibile.

### Download e contenuti multimediali

I **Download automatici** ti permettono di impostare una regola separata per ogni tipo di contenuto: Foto, Audio, Video e File. Ogni regola copre Wi-Fi, Dati mobili, Roaming e Rete a consumo, oppure puoi scegliere Mai. Un download automatico parte solo se tutte le regole applicabili alla rete lo consentono. Puoi sempre avviare il download manualmente.

- **Download automatici da** permette di scegliere **Tutti i mittenti** o **Solo persone fidate**. Con **Solo persone fidate**, gli allegati vengono scaricati automaticamente solo dalle persone in **Gestisci persone fidate**, un elenco privato di questo profilo che resta sul dispositivo e non viene pubblicato. Se l’elenco è vuoto, i download automatici sono bloccati per tutti. Contrassegnare una persona come fidata abilita i download automatici dei suoi allegati e non ne verifica l’identità.
- **Coda di download**: **Interrompi i download automatici** svuota i download automatici in attesa per questo profilo, mentre i download attivi e quelli che hai avviato tu continuano. **Riavvia i download automatici** li riattiva.
- **Ripristina impostazioni di download** ripristina la regola predefinita per ogni tipo di contenuto.
- **Anteprime delle immagini in chat** è disattivata per impostazione predefinita. Quando è attiva, i link JPEG Blossom diretti in una chat mostrano un'anteprima dell'immagine. Caricare un'anteprima può rivelare il tuo indirizzo IP a chi ospita l'immagine. Quando è disattivata, il link resta un normale link.
- **Carica automaticamente le GIF remote** è disattivata per impostazione predefinita. Caricare una GIF condivide con GIPHY il tuo indirizzo IP e la GIF richiesta. Quando l’opzione è disattivata, tocca una GIF per caricarla.
- **Qualità dei contenuti** per i contenuti inviati: Bassa (circa 150 KB per foto), Standard (circa 500 KB), Alta (circa 1,5 MB) oppure Originale. La qualità si applica alle nuove foto, ai nuovi messaggi vocali e ai video registrati con la fotocamera di White Noise.

Dalle foto vengono sempre rimossi la posizione e i dettagli del dispositivo, anche con Originale. I video perdono i tag del file, e l'audio importato viene inviato invariato. Vedi [Contenuti multimediali](/docs/using/media/android).

**Modalità risparmio dati** sospende i download automatici dei media, limita a Bassa la qualità di foto, messaggi vocali e video della fotocamera, interrompe il caricamento in background delle immagini del profilo e rimanda la verifica automatica degli aggiornamenti. Quando disattivi la modalità, tornano le impostazioni di download e qualità salvate.

### Cancella tutti i dati dell’app

> **Attenzione:** questa operazione elimina definitivamente tutti i profili da questo dispositivo con chat, messaggi, media e chiavi salvate. Rimuove dai relay anche le chiavi di invito ed elimina impostazioni, bozze, notifiche, scorciatoie e contenuti del widget di White Noise. I file che hai salvato sul telefono rimangono. Esegui prima il backup della chiave privata di ogni profilo e verifica un metodo locale funzionante per decifrare eventuali backup cifrati `ncryptsec1`; vedi [Importare un backup cifrato](/docs/settings/identity#encrypted-backup-import). Se la cancellazione non termina del tutto, alcuni dati locali potrebbero restare sul dispositivo.

Tocca **Cancella tutti i dati dell’app**, controlla l’elenco, poi digita **ERASE** per confermare. Se l’autenticazione del dispositivo è attiva, l’app chiede prima il blocco schermo. White Noise si chiude al termine dell’operazione e la prossima volta si apre sulla schermata di benvenuto.

## Agenti IA

Usa **Agenti IA** per collegare un assistente che gira su un computer o server che controlli. Ogni agente ha un proprio account e puoi scrivergli come in qualsiasi chat con cifratura end-to-end. **Funziona con** mostra i programmi supportati dalla configurazione, come Claude Code, Codex, Cursor e OpenCode.

1. Tocca **Copia prompt di configurazione**. Il prompt viene copiato solo quando lo tocchi.
2. Incollalo nell’agente sul tuo computer. Il prompt condivide solo la tua chiave pubblica e chiede all’agente di spiegare il proprio piano e aspettare la tua approvazione prima di effettuare modifiche. Usalo solo con un agente di cui ti fidi.
3. Quando l’agente mostra la sua chiave pubblica o il link al profilo, tocca **Verifica la chiave dell’agente**, incollalo e tocca **Verifica chiave**. Confronta la chiave con quella mostrata dall’agente, poi tocca **Apri profilo** per avviare una chat. **Copia chiave pubblica** copia la tua chiave pubblica.

**Leggi la guida di configurazione** apre le istruzioni nel browser. Usa un gruppo separato per ogni progetto. Vedi [Chatta con gli agenti IA](/docs/using/agents/android).

## Aiuto e supporto

| Riga | Effetto |
|---|---|
| Scopri White Noise | Una breve introduzione all’app per argomento, dalla ricerca di persone e gruppi fino a privacy e agenti IA. La chat di prova non invia nulla. |
| Aiuto > Segnala un bug | Apre una schermata di revisione. Non viene allegato nulla, e le issue di GitHub sono pubbliche, quindi controlla ciò che aggiungi. Tocca **Apri GitHub** per aprire il modulo della issue nel browser. Vedi [Segnala un problema](/docs/troubleshooting/report-problem#android-bug-report-screen). |
| Aiuto > Informazioni e licenze | Mostra la versione, la build e la versione di MarmotKit, le licenze open source e l'informativa sulla privacy. |
| Parla con il team di White Noise | Apre **Assistenza White Noise**, dove **Avvia chat** avvia una chat con l’assistenza dal profilo attivo o apre quella esistente. La riga compare solo quando un profilo è attivo e quel profilo deve prima avere un relay di ricezione pubblicato. Se manca, tocca **Apri relay**. |
| Dona | Apre la pagina delle donazioni nel browser. Donare è facoltativo, e l'app non invia alcun dato a quella pagina. |
| Strumenti per sviluppatori | Vedi sotto. |

## Strumenti per sviluppatori

Gli **Strumenti per sviluppatori** servono solo per lo sviluppo e i test, perché possono esporre informazioni tecniche e cambiare il comportamento dell'app. Apri **Impostazioni > Aiuto e supporto > Strumenti per sviluppatori**. Per mostrare la riga **Sviluppatore** in **Informazioni e licenze**, tocca **Versione** sette volte. L'app conferma che gli strumenti sono sbloccati.

- **Modalità sviluppatore** è un interruttore. Quando è attivo, aggiunge **Gruppi in quarantena**, **Streaming debug**, **Diagnostica** e **Review environment**.
- **Gestione pacchetti chiavi** è sempre mostrata. Elenca le tue chiavi di invito pubblicate. Vedi [Identità e chiavi](/docs/settings/identity).
- **Gruppi in quarantena** elenca i gruppi che non è stato possibile caricare in modo sicuro. **Riprova recupero** mantiene la tua cronologia e lascia invariata la tua appartenenza al gruppo.
- **Streaming debug** mostra gli eventi dello stream dell'agente e della segnalazione MLS all'interno delle conversazioni.
- **Diagnostica** mostra lo stato dei relay e i dettagli interni di MLS. Vedi [Diagnostica di Android](/docs/settings/android/diagnostics).
- **Review environment** crea una conversazione di prova con un secondo profilo. L’operazione aggiunge il profilo e pubblica sui relay eventi reali di profilo, pacchetto di chiavi, gruppo e messaggi. **Clear saved demo setup** rimuove solo la configurazione salvata e lascia il profilo, la conversazione e gli eventi pubblicati.
