# Impostazioni di Android

Apri **Impostazioni** dalla schermata principale. Le sue righe sono divise in tre gruppi senza titolo. Il primo contiene **Profilo**, il secondo **Notifiche**, **Conversazioni**, **Aspetto**, **Voce e lingua**, **Privacy e sicurezza** e **Dati e archiviazione**, il terzo **Agenti IA** e **Aiuto e supporto**. Ogni impostazione indica se vale per il profilo attivo o per tutti i profili su questo dispositivo.

## Struttura delle impostazioni

In alto compaiono il tuo profilo e il tuo avatar, con **Modifica immagine del profilo** e **Apri Condividi e connetti**. Lo stesso gruppo contiene **Profilo** e **Aggiungi profilo**, che diventa **Cambia profilo** quando hai due o più profili. Le altre impostazioni seguono in gruppi, poi **Esci** e la versione dell'app. Per cercare, tocca l’icona **Cerca nelle impostazioni** nella barra degli strumenti.

<figure><a href="/docs/android/settings.svg"><img src="/docs/android/settings.svg" alt="Righe delle impostazioni da Profilo e Cambia profilo fino ad Aiuto e supporto, con Profilo evidenziato." loading="lazy" width="1080" height="1600" /></a><figcaption class="type-small">Le impostazioni si aprono con Profilo per primo, poi una riga per ogni area. Seleziona l'immagine per ingrandirla.</figcaption></figure>

### Cerca nelle impostazioni

<figure><a href="/docs/android/settings-search.svg"><img src="/docs/android/settings-search.svg" alt="Ricerca nelle impostazioni di carattere, con Dimensione del testo e Carattere dell'app, entrambi sotto Aspetto." loading="lazy" width="360" height="235" /></a><figcaption class="type-small">Cerca le impostazioni per nome. Ogni risultato indica la schermata a cui appartiene. Seleziona l'immagine per ingrandirla.</figcaption></figure>

Scrivi in **Cerca nelle impostazioni** per trovare un'impostazione per nome. Scegliendo un risultato si apre quella schermata. Se non c'è nessuna corrispondenza, l'app mostra **Nessuna impostazione trovata. Prova un’altra parola.**

### Aggiornamenti dell'app

Nelle build installate fuori da un app store, la riga **Aggiornamenti dell'app** mostra **Aggiornata**, un avviso che è disponibile una versione più recente su Zapstore, oppure **Controlla aggiornamenti**. Se un controllo non riesce, la riga mostra **Impossibile verificare la presenza di aggiornamenti. Tocca per riprovare.** Quando è disponibile una versione più recente, la riga sale sotto il gruppo del tuo profilo. Altrimenti resta in fondo, vicino alla versione.

### Aggiungere o cambiare profilo

**Aggiungi profilo** fa accedere un altro profilo su questo dispositivo. Con due o più profili la riga diventa **Cambia profilo**, che cambia il profilo attivo. Vedi [Profili](/docs/using/profiles/android).

### Esci

Uscendo, i tuoi gruppi, la cronologia dei messaggi e le bozze restano su questo dispositivo. **Esci & cancella** è diverso. Elimina in modo permanente i messaggi di questo profilo e i dati di cifratura dei gruppi e rimuove la sua chiave da questo dispositivo. Rimuove dai relay anche le sue chiavi di invito. Esegui prima il backup della tua chiave privata. Vedi [Identità e chiavi](/docs/settings/identity).

## Profilo

<figure><a href="/docs/android/settings-account.svg"><img src="/docs/android/settings-account.svg" alt="Impostazioni del profilo con Profilo, Chiavi del profilo e Relay di rete." loading="lazy" width="1080" height="700" /></a><figcaption class="type-small">Profilo contiene Profilo, Chiavi del profilo e Relay di rete. Seleziona l'immagine per ingrandirla.</figcaption></figure>

**Profilo** contiene **Profilo**, **Chiavi del profilo** e **Relay di rete**.

### Profilo

Modifica il tuo nome, la tua immagine e gli altri dettagli del profilo. Vedi [Profili](/docs/using/profiles/android).

### Condividi e connetti

**Condividi e connetti** ha questi controlli.

| Controllo | Effetto |
|---|---|
| Condividi URL del profilo | Apre la condivisione di Android con un link al tuo profilo. |
| Condividi immagine del profilo | Condivide una scheda immagine che dice: Sei su White Noise? Scrivimi qui. |
| Salva nella galleria | Salva l'immagine della scheda del profilo. In caso di errore l'app mostra: Impossibile salvare l'immagine. |
| Copia chiave pubblica | Copia la tua chiave pubblica. |
| Codice QR del profilo | Qualcuno può inquadrare questo codice per connettersi con te. |
| Scansiona codice QR | Scansiona il codice di un'altra persona. Vengono accettati solo i codici che contengono un profilo White Noise. |

### Chiavi del profilo

**Chiavi del profilo** mostra le tue chiavi pubblica e privata insieme allo stato della sessione dell'account. Le righe della chiave privata qui sotto compaiono solo per un profilo che firma con una chiave propria. Un profilo che ha effettuato l'accesso con Amber tiene la sua chiave in Amber.

- **Copia chiave privata** mette la chiave negli appunti. Qualsiasi app che legge gli appunti può vederla, e l'app svuota gli appunti dopo circa 60 secondi, anche se Android può eseguire lo svuotamento in ritardo.
- **Esporta chiave privata cifrata** e **Esporta nsec** salvano un backup. L'esportazione in testo semplice mostra prima un avviso, perché chiunque abbia la chiave controlla il tuo account.
- **Esci** ed **Esci & cancella**, descritti in [Esci](#sign-out).

Alcune di queste azioni sono permanenti, quindi leggi [Identità e chiavi](/docs/settings/identity) prima di usarle.

### Relay di rete

Questa schermata controlla dove il tuo profilo pubblica informazioni e riceve inviti. Vedi [Relay](/docs/settings/relays).

## Conversazioni

**Conversazioni** contiene **Cartelle**, **Azioni di scorrimento**, **Campo del messaggio**, **Scorciatoie nell'intestazione della chat**, **Comportamento del tasto Invio**, **Emoji personalizzate** e **Cambio rapido di account**.

| Controllo | Effetto |
|---|---|
| Comportamento del tasto Invio | **Invia messaggio** oppure **Nuova riga**. Con una tastiera fisica, Maiusc+Invio inserisce sempre una nuova riga. |
| Cambio rapido di account | Mostra gli altri tuoi profili accanto al tuo avatar, così puoi passare da uno all'altro con un tocco. |

### Campo del messaggio

**Campo del messaggio** è descritto come "Scorciatoie, ordine e disposizione". Stabilisce cosa fanno i pulsanti accanto alla casella del messaggio.

- **Disposizione** può essere **Automatica** oppure **Sempre espanso**.
- Ogni lato ha le proprie scorciatoie. Usa **Sposta prima**, **Sposta dopo**, **Aggiungi scorciatoia** e **Rimuovi scorciatoia** per disporle.
- Le scorciatoie disponibili sono Emoji, Incolla, Dettatura, Traduci, Nota vocale, Fotocamera, Galleria, File, Posizione, Persona, Contatto, Sondaggio e Sticker. Posizione invia la tua posizione una sola volta, come link a una mappa.
- **Nota vocale** imposta dove si trova il controllo vocale.
- **Ripristina valori predefiniti** ripristina la disposizione.

### Scorciatoie nell'intestazione della chat

**Scorciatoie nell'intestazione della chat** aggiunge pulsanti accanto al nome della chat, in cima a ogni chat. All'inizio nessuno è attivo. Seleziona uno qualsiasi tra **Cerca nella chat**, **Silenzia / riattiva**, **Leggi i messaggi ad alta voce**, **Messaggi effimeri**, **Membri** e **Aggiungi membri**. L'intestazione ne mostra quanti ne entrano accanto al nome della chat, nell'ordine in cui li selezioni.

Un pulsante compare solo nelle chat in cui è applicabile. **Membri** compare nei gruppi, **Messaggi effimeri** e **Aggiungi membri** compaiono dove puoi modificarli, e **Leggi i messaggi ad alta voce** richiede un motore vocale sul dispositivo. Silenziare chiede per quanto tempo, mentre riattivare si applica subito. La scelta vale solo per questo dispositivo.

### Emoji personalizzate

Le immagini che aggiungi qui diventano emoji :shortcode: che puoi usare nei messaggi e nelle reazioni, e vengono salvate su questo dispositivo.

1. Apri **Impostazioni > Conversazioni > Emoji personalizzate**, poi tocca **Scegli da Foto** oppure **Scegli da File** per scegliere l'immagine che vuoi aggiungere.
2. Inserisci uno shortcode fatto di lettere, numeri e del simbolo _, poi tocca **Salva**. Se lo shortcode è già in uso, l'app avvisa che la nuova immagine sostituirà quella attuale. Le emoji integrate hanno la precedenza per i propri shortcode.

L'immagine deve essere PNG, GIF, WebP o JPEG e pesare al massimo 1 MB. Quando un messaggio, una risposta o una reazione usa un'emoji personalizzata, l'immagine viene cifrata e caricata in quella chat, così i suoi membri possono vederla. Una modifica invia solo lo shortcode. Rimuovere un'emoji la elimina da questo dispositivo, mentre i messaggi che hai già inviato conservano l’immagine allegata. Un'emoji contrassegnata come **Solo visualizzazione, non può essere inviata** si può toccare per rimuoverla.

I set di emoji possono aggiungere molte emoji in una volta. Caricare l'anteprima di un set o installarlo condivide il tuo indirizzo IP con i server che ospitano le immagini. Usa **Installa set**, **Aggiorna set** e **Cerca aggiornamenti** per gestirli.

### Azioni di scorrimento

Le sezioni **Messaggi** e **Conversazioni** hanno ciascuna una riga **Scorri a sinistra** e una riga **Scorri a destra**. Sinistra e destra indicano la direzione in cui si muove il dito, quindi una scelta esplicita resta la stessa quando cambi la lingua dell'app. **Predefinito** segue la direzione di risposta della tua lingua, e la riga mostra l'azione a cui corrisponde in quel momento, ad esempio Predefinito: Rispondi. Gli scorrimenti sulle chat sono disattivati per impostazione predefinita.

Le scelte sono Predefinito, Disattivato, Rispondi, Reagisci, Inoltra, Silenzia / riattiva, Fissa / rimuovi e Letto / non letto. L’azione scelta resta disponibile solo per i messaggi o le chat a cui può essere applicata. **Trascina verso il basso per mostrare le conversazioni non lette** è attiva per impostazione predefinita. Quando è attiva, trascinando verso il basso l'elenco delle chat si mostrano solo quelle non lette, e **Mostra tutte** riporta all'elenco completo. **Ripristina valori predefiniti** ripristina le impostazioni predefinite.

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
| Includi sempre le chat / Chat incluse | Le chat che aggiungi qui restano nella cartella anche quando non rispettano le regole. |
| Regole automatiche o Filtri | Le chat vengono abbinate automaticamente. Vedi sotto. |
| Mostra anche se vuota | Mantiene visibile la cartella quando nessuna chat corrisponde. |
| Ordina chat per | Attività più recente, Nome A–Z o Non lette prima. Gli inviti e le chat fissate compaiono sempre per primi, e le chat fissate mantengono l'ordine che hai impostato. |
| Anteprima | Mostra quali chat corrispondono prima di salvare. |
| Elimina cartella | Rimuove la cartella e mantiene le tue chat. |

Se esci con modifiche non salvate, l’app ti propone **Annulla modifiche** o **Continua a modificare**. Se il salvataggio non riesce, le tue modifiche restano sullo schermo così puoi riprovare.

I **Filtri** possono usare lo stato di lettura, le menzioni non lette, le persone (qualsiasi, tutte o escluse), la bozza, i messaggi in uscita in attesa, silenziata, archiviata, le chat accettate, il tipo di conversazione, il titolo contiene e fissata. Puoi anche aggiungere chiavi pubbliche come npub o hex. Le condizioni possono essere raggruppate con **Tutti i criteri** oppure **Qualsiasi criterio**, e **NON** esclude le chat che corrispondono a un gruppo. Un insieme di regole può avere fino a 4 livelli e 64 condizioni o gruppi. I preset includono **Tutto letto** e **Menzioni non lette**. Tutto letto significa che ogni messaggio è stato letto, il che non dice nulla sul fatto che un agente abbia finito il suo lavoro.

Alcune cartelle usano regole salvate più vecchie. Per queste, le chat che corrispondono a una qualsiasi persona o parola chiave devono anche soddisfare ogni categoria selezionata, e una chat rimossa che corrisponde ancora torna nella cartella. Se un insieme di regole non può essere letto, l'abbinamento automatico viene disattivato finché non sostituisci le regole. **Sostituisci regole** mantiene il nome della cartella e le chat incluse.

## Aspetto

**Aspetto** ha le sezioni **Tema e colori** e **Testo e lingua**, con **Data e ora** sotto Testo e lingua, e un'anteprima di leggibilità.

| Controllo | Opzioni | Ambito ed effetto |
|---|---|---|
| Tema | Predefinito di sistema, Chiaro, Scuro, AMOLED | Predefinito di sistema segue il tuo dispositivo. AMOLED usa sfondi neri puri con contorni dei fumetti personalizzabili. |
| Colore azione | Un'unica tonalità per tema | Si applica al profilo attivo e lascia invariati gli sfondi e le superfici neutre. È nascosto in AMOLED, dove i pulsanti di azione sono sempre bianchi. **Ripristina valori predefiniti** annulla la tua modifica. |
| Colori dei fumetti | I tuoi messaggi, Gli altri messaggi | Si applica al profilo attivo e imposta i colori predefiniti dei fumetti per il tema attuale. In AMOLED questi colori si applicano ai contorni, e l'interno dei fumetti resta nero puro. Una singola chat può sostituire questi colori in ogni tema, e **Ripristina i colori globali** rimuove la sostituzione. |
| Carattere dell'app | Sistema e altri caratteri | Imposta il carattere dell'app. |
| Dimensione del testo | Piccolo, Predefinito, Grande, Molto grande | Applicata in aggiunta all'impostazione della dimensione del carattere del tuo dispositivo. |
| Data e ora | Automatico, Data, Ora; 12 ore o 24 ore | **Automatico segue la lingua dell’app e la tua regione.** |

Il selettore dei colori ha cursori per Tonalità, Saturazione e Luminosità e un campo Colore esadecimale che accetta sei cifre esadecimali, ad esempio 1D4ED8 dopo il simbolo #.

L'anteprima di leggibilità mostra un testo di esempio. I suoi interruttori per la disposizione da destra a sinistra e per il testo più grande cambiano solo l'anteprima, e **Reimposta anteprima** li azzera.

<figure><a href="/docs/android/appearance.svg"><img src="/docs/android/appearance.svg" alt="Impostazioni di Aspetto con Tema evidenziato, poi Colore azione, Colori dei fumetti, Carattere dell'app, Dimensione del testo, Data e ora e Anteprima di leggibilità." loading="lazy" width="1080" height="1740" /></a><figcaption class="type-small">Tema apre la scelta tra Predefinito di sistema, Chiaro, Scuro o AMOLED. Seleziona l'immagine per ingrandirla.</figcaption></figure>

## Voce e lingua

**Voce e lingua** contiene **Lingua**, **Leggi ad alta voce**, **Dettatura** e **Traduci**.

### Lingua

**Lingua** cambia la lingua di White Noise su questo dispositivo, e la modifica si applica subito. **Sistema** segue la lingua impostata nelle impostazioni di Android.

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
| Leggi i messaggi ad alta voce per impostazione predefinita | Quando si apre una chat, i messaggi non letti vengono letti ad alta voce, a meno che quella chat abbia una propria impostazione. |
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
- Le **Categorie di notifiche** sono Messaggi diretti, Messaggi di gruppo, Menzioni, Reazioni, Inviti, Modifiche all’appartenenza ai gruppi, Attività dell’agente, Aggiornamenti dell'app e Riepilogo delle notifiche. Android controlla suono, vibrazione e importanza di ciascuna. **Impostazioni di notifica Android** le apre.

Le anteprime dei messaggi e le altre opzioni di notifica sono trattate in [Notifiche](/docs/using/notifications/android).

## Privacy e sicurezza

**Privacy e sicurezza** ha questi controlli.

| Controllo | Effetto |
|---|---|
| Sicurezza dello schermo | Blocca gli screenshot e le anteprime in Recenti. Disattivala per consentire gli screenshot. |
| Tastiera in incognito | Chiede alla tua tastiera di non imparare da ciò che scrivi. Alcune tastiere lo ignorano, quindi non si può garantire. |
| Richiedi l’autenticazione del dispositivo | Ti chiede di autenticarti con il metodo di sblocco del dispositivo quando torni in White Noise. Imposta prima un blocco schermo, usando **Apri le impostazioni di sicurezza di Android**. |
| Blocco automatico | Imposta per quanto tempo White Noise può restare in background prima di richiedere di nuovo l’autenticazione, da subito a 15 minuti. |
| Persone bloccate | Elenca le persone che hai bloccato. Da lì puoi sbloccarle. |
| Messaggi effimeri predefiniti | Si applicano alle nuove chat e ai nuovi gruppi che questo profilo avvia. Le conversazioni esistenti mantengono la loro impostazione, e puoi cambiarla in seguito per ciascuna. |
| Diagnostica e miglioramenti | Condivisione facoltativa dell'uso e log tecnici. Vedi [Diagnostica di Android](/docs/settings/android/diagnostics). |

Sicurezza dello schermo, Tastiera in incognito e autenticazione del dispositivo sono impostazioni del dispositivo. Vedi [Privacy](/docs/using/privacy/android).

## Dati e archiviazione

**Dati e archiviazione** controlla i download, la qualità dei contenuti inviati e lo spazio usato dagli allegati su questo dispositivo.

### Gestisci spazio di archiviazione

**Gestisci spazio di archiviazione** mostra quanto spazio usa ogni tipo di dato e ha una sezione **Libera spazio**.

- **Allegati più grandi** elenca i file più grandi così puoi rimuoverli.
- **Rimuovi allegati meno recenti** rimuove gli allegati più vecchi di 1 settimana, 1 mese, 3 mesi, 6 mesi o 1 anno.
- **Cancella immagini e file temporanei** rimuove le copie in cache.
- **Conserva contenuti multimediali** può essere **Per sempre**, **1 anno**, **6 mesi** o **30 giorni**. Scegliendo un periodo più breve, ti viene chiesto prima di confermare.
- Ogni chat ha **Rimuovi tutti gli allegati**. Un allegato condiviso in più chat viene conteggiato in ciascuna.

I messaggi continuano a mostrare gli allegati rimossi dal dispositivo, e puoi scaricarli di nuovo finché la copia del mittente è ancora disponibile.

### Download e contenuti multimediali

I **Download automatici** ti permettono di impostare una regola separata per ogni tipo di contenuto: Foto, Audio, Video e File. Ogni regola copre Wi-Fi, Dati mobili, Roaming e Rete a consumo, oppure puoi scegliere Mai. Un download automatico parte solo se tutte le regole applicabili alla rete lo consentono. Puoi sempre avviare il download manualmente.

- **Coda di download**: **Interrompi i download automatici** svuota i download automatici in attesa per questo profilo, mentre i download attivi e quelli che hai avviato tu continuano. **Riavvia i download automatici** li riattiva.
- **Ripristina impostazioni di download** ripristina la regola predefinita per ogni tipo di contenuto.
- **Anteprime delle immagini in chat** è disattivata per impostazione predefinita. Quando è attiva, i link JPEG Blossom diretti in una chat mostrano un'anteprima dell'immagine. Caricare un'anteprima può rivelare il tuo indirizzo IP a chi ospita l'immagine. Quando è disattivata, il link resta un normale link.
- **Qualità dei contenuti** per i contenuti inviati: Bassa (circa 150 KB per foto), Standard (circa 500 KB), Alta (circa 1,5 MB) oppure Originale. La qualità si applica alle nuove foto e ai nuovi messaggi vocali.

Dalle foto vengono sempre rimossi la posizione e i dettagli del dispositivo, anche con Originale. I video perdono i tag del file, e l'audio importato viene inviato invariato. Vedi [Contenuti multimediali](/docs/using/media/android).

## Agenti IA

Usa **Agenti IA** per collegare un assistente che gira su un computer o un server che controlli tu. Ogni agente ha il proprio account, e ci chatti come con qualsiasi altra chat con cifratura end-to-end. **Connettori** elenca le opzioni.

1. Scegli un connettore, poi tocca **Copia prompt**. Non viene copiato nulla finché non lo tocchi.
2. Incolla il prompt in quell'agente. Condivide solo la tua chiave pubblica e chiede all'agente di ottenere la tua approvazione prima di installare. Usalo solo con un agente di cui ti fidi.
3. Quando l'agente ti dà il suo npub, aggiungilo come contatto e avvia una chat. **Copia chiave pubblica** copia la tua.

**Documentazione del connettore per agenti** apre nel browser gli script di installazione, i controlli di stato e la risoluzione dei problemi. Usa un gruppo separato per ogni progetto.

## Aiuto e supporto

| Riga | Effetto |
|---|---|
| Aiuto > Segnala un bug | Apre una schermata di revisione. Non viene allegato nulla, e le issue di GitHub sono pubbliche, quindi controlla ciò che aggiungi. Tocca **Apri GitHub** per aprire il modulo della issue nel browser. Vedi [Segnala un problema](/docs/troubleshooting/report-problem#android-bug-report-screen). |
| Aiuto > Informazioni e licenze | Mostra la versione, la build e la versione di MarmotKit, le licenze open source e l'informativa sulla privacy. |
| Chatta con l'assistenza | Avvia una chat con l'assistenza di White Noise. Compare solo mentre un profilo è attivo, e quel profilo ha bisogno prima di un relay di ricezione pubblicato. Se non ce l'ha, tocca **Apri relay**. |
| Dona | Apre la pagina delle donazioni nel browser. Donare è facoltativo, e l'app non invia alcun dato a quella pagina. |
| Strumenti per sviluppatori | Vedi sotto. |

## Strumenti per sviluppatori

Gli **Strumenti per sviluppatori** servono solo per lo sviluppo e i test, perché possono esporre informazioni tecniche e cambiare il comportamento dell'app. Apri **Impostazioni > Aiuto e supporto > Strumenti per sviluppatori**. Per mostrare la riga **Sviluppatore** in **Informazioni e licenze**, tocca **Versione** sette volte. L'app conferma che gli strumenti sono sbloccati.

- **Modalità sviluppatore** è un interruttore. Attivandola si aggiungono **Gruppi in quarantena**, **Debug dello streaming** e **Diagnostica**.
- **Gestione pacchetti chiavi** è sempre mostrata. Elenca le tue chiavi di invito pubblicate. Vedi [Identità e chiavi](/docs/settings/identity).
- **Gruppi in quarantena** elenca i gruppi che non è stato possibile caricare in modo sicuro. **Riprova recupero** mantiene la tua cronologia e lascia invariata la tua appartenenza al gruppo.
- **Debug dello streaming** mostra gli eventi dello stream dell'agente e della segnalazione MLS all'interno delle conversazioni.
- **Diagnostica** mostra lo stato dei relay e i log delle prestazioni. Vedi [Diagnostica di Android](/docs/settings/android/diagnostics).
