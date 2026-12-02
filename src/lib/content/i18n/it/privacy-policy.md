# Informativa sulla privacy

**Ultimo aggiornamento: 13 ottobre 2026**

---

## 1. Panoramica

La presente Informativa sulla privacy spiega come la Internet Privacy Foundation («IPF», «noi», «ci» o «nostro») raccoglie, usa e divulga informazioni in relazione a White Noise (il «Servizio»).

White Noise funziona come interfaccia verso il protocollo Marmot — un protocollo di messaggistica privata con crittografia end-to-end costruito su Nostr. A differenza dei client Nostr generici, White Noise è progettato specificamente per la messaggistica di gruppo privata e cifrata. I messaggi inviati tramite il Servizio sono cifrati con il protocollo Messaging Layer Security (MLS) e non sono leggibili da IPF né dai gestori dei relay.

La presente Informativa sulla privacy si applica solo alle informazioni elaborate tramite l’infrastruttura controllata da IPF. Ai fini della normativa applicabile sulla protezione dei dati, la Internet Privacy Foundation agisce come titolare del trattamento per le informazioni elaborate tramite l’infrastruttura controllata da IPF, salvo diversa indicazione. IPF è una società senza scopo di lucro del Wyoming.

---

## 2. Definizioni

**«Crittografia end-to-end»** indica il processo crittografico per cui i messaggi vengono cifrati sul dispositivo del mittente e possono essere decifrati solo dai destinatari previsti. IPF non può leggere il contenuto dei messaggi cifrati trasmessi tramite il Servizio.

**«Contenuti ospitati esternamente»** indica qualsiasi contenuto multimediale a cui rimanda un evento Nostr e che è archiviato su un’infrastruttura di terze parti.

**«Infrastruttura controllata da IPF»** indica le app, i siti web, le API, i relay, l’archiviazione multimediale e gli altri sistemi di White Noise posseduti o controllati da IPF.

**«Protocollo Marmot»** indica il protocollo di messaggistica di gruppo cifrata basato su MLS e costruito su Nostr, usato dal Servizio per le comunicazioni private.

**«MLS»** indica il protocollo Messaging Layer Security (RFC 9420), uno standard IETF per la messaggistica di gruppo con crittografia end-to-end. MLS offre forward secrecy e sicurezza post-compromissione, il che significa che la compromissione delle chiavi attuali non espone i messaggi passati e limita l’esposizione di quelli futuri.

**«Nostr»** indica il protocollo decentralizzato noto come «Notes and Other Stuff Transmitted by Relays», che permette agli utenti di pubblicare, recuperare e verificare contenuti usando coppie di chiavi crittografiche e messaggi firmati.

**«Evento Nostr»** indica un oggetto di dati firmato crittograficamente e pubblicato tramite il protocollo Nostr. Un evento Nostr può includere una chiave pubblica, un timestamp, un tipo di evento, un contenuto, tag, metadati e una firma digitale. Una volta trasmessi, gli eventi Nostr possono essere archiviati o replicati su più relay indipendenti, compresi relay che IPF non possiede né controlla.

**«Coppia di chiavi Nostr»** indica la coppia di chiavi crittografiche pubblica/privata usata per creare, firmare e autenticare gli eventi Nostr. La chiave pubblica funge da identificatore dell’utente in tutto il protocollo Nostr e la chiave privata è necessaria per firmare gli eventi e dimostrarne la paternità.

**«Relay»** indica un server che implementa il protocollo Nostr per ricevere, archiviare, indicizzare o ridistribuire eventi Nostr. Alcuni relay sono gestiti da IPF; altri sono gestiti da terzi indipendenti.

**«Contenuti dell’utente»** indica qualsiasi evento Nostr, messaggio cifrato, contenuto multimediale, metadato, informazione del profilo o altro materiale inviato, pubblicato o altrimenti reso disponibile da un utente tramite il Servizio.

**«Utilizzo e telemetria»** indica la condivisione opzionale di analisi del prodotto e telemetria descritta nella Sezione 6. È disattivata per impostazione predefinita ed è controllata da un’unica scelta nell’app.

**«Log diagnostico di gruppo»** indica un file diagnostico locale opzionale che registra le operazioni di gruppo e di messaggio a livello di protocollo, usato per indagare su problemi di consegna o di stato del gruppo. La registrazione dei log diagnostici di gruppo è disattivata per impostazione predefinita, ha un proprio consenso separato ed è descritta nella Sezione 7.

---

## 3. Progettazione non custodial

White Noise è progettato come applicazione non custodial. IPF non archivia la tua chiave privata Nostr e non mantiene un account tradizionale per tuo conto. Le tue interazioni con il Servizio sono associate alla tua chiave pubblica e agli eventi Nostr che pubblichi o recuperi.

La tua chiave privata Nostr viene generata e archiviata localmente sul tuo dispositivo. Sei responsabile di eseguire il backup e di custodire la tua chiave privata. Se perdi l’accesso alla tua chiave privata, IPF non può recuperarla.

Tutti i messaggi di gruppo sono cifrati end-to-end con il protocollo Marmot. IPF non può leggere il contenuto dei tuoi messaggi.

---

## 4. Come funziona l’app

White Noise viene eseguito localmente sul tuo dispositivo. Le tue chiavi private non lasciano mai il dispositivo e tutta la cifratura e la decifratura dei messaggi avviene sul dispositivo. L’app comunica con i seguenti sistemi esterni:

**Relay Nostr.** L’app include un insieme di relay predefiniti, ma puoi aggiungerli, rimuoverli o sostituirli in qualsiasi momento. I relay archiviano e inoltrano gli eventi Nostr. IPF gestisce relay che accettano solo i tipi di evento necessari al funzionamento di White Noise. Gli altri relay sono gestiti da terzi indipendenti. Gli eventi pubblici pubblicati sui relay gestiti da IPF sono accessibili pubblicamente; le comunicazioni private sono archiviate e trasmesse come eventi cifrati. Quando ti connetti a un relay, il suo gestore, compresa IPF per i relay che gestisce, può osservare il tuo indirizzo IP, le informazioni di connessione, i metadati degli eventi e gli eventi pubblici o cifrati che pubblichi o recuperi. Il contenuto dei messaggi è cifrato end-to-end e illeggibile per i gestori dei relay. Inoltre, gli eventi dei messaggi di gruppo vengono pubblicati con coppie di chiavi Nostr effimere anziché con la tua coppia di chiavi di identità, il che riduce il collegamento diretto alla tua chiave pubblica di identità ma non elimina le informazioni disponibili dai metadati di connessione.

**Server Blossom.** L’app usa i server Blossom per ospitare i file multimediali (come immagini e allegati). Puoi configurare un tuo server Blossom oppure usarne uno qualsiasi disponibile pubblicamente. IPF non gestisce alcun server Blossom. Quando carichi o recuperi contenuti multimediali, il gestore del server Blossom può osservare il tuo indirizzo IP.

I file multimediali rientrano in due categorie rispetto alla privacy. Le immagini del profilo e gli altri contenuti multimediali pubblici del profilo vengono caricati non cifrati, poiché sono destinati a essere visibili pubblicamente sulla rete Nostr. I contenuti multimediali condivisi nelle conversazioni di gruppo cifrate sono cifrati end-to-end prima del caricamento — i gestori dei server Blossom che archiviano tali file vedono solo testo cifrato e non hanno alcuna possibilità di visualizzarne il contenuto.

**Transponder (notifiche push).** Se attivi le notifiche push, l’app si connette a Transponder, un servizio di relay per le notifiche gestito da IPF. Transponder instrada gli eventi di notifica cifrati verso il tuo dispositivo. Le richieste di notifica vengono inviate con coppie di chiavi Nostr effimere, il che significa che IPF non può collegare una richiesta di notifica alla tua chiave pubblica di identità. IPF può decifrare i token di notifica per ottenere il token push Apple o Google sottostante necessario per la consegna, ma non ha alcun modo di associare quel token alla tua identità Nostr. Il contenuto delle notifiche è cifrato e non è leggibile da IPF.

**Utilizzo e telemetria (solo con adesione volontaria).** La condivisione di utilizzo e telemetria è disattivata per impostazione predefinita e richiede una scelta esplicita e affermativa nell’app. Se la attivi, l’app invia due flussi indipendenti a server gestiti da IPF: analisi del prodotto a un’istanza Aptabase ospitata da IPF (`aptabase.ipf.dev`) e telemetria a un collector OpenTelemetry ospitato da IPF (`otlp.ipf.dev`). IPF non usa alcun servizio di analisi, attribuzione o pubblicità di terze parti per questo scopo e l’app non contiene identificatori pubblicitari né SDK per la segnalazione dei crash. L’analisi del prodotto usa eventi predefiniti e valori raggruppati in fasce. La telemetria riporta misurazioni aggregate delle prestazioni e include un identificatore di installazione reimpostabile, informazioni sull’app e sul dispositivo e gli indirizzi dei relay. Nessuno dei due flussi include contenuto dei messaggi, contatti, identificatori di account o gruppi, chiavi pubbliche, nomi di file o termini di ricerca. Puoi disattivare la condivisione in qualsiasi momento nelle impostazioni dell’app. La Sezione 6 descrive esattamente cosa viene raccolto, cosa osservano i nostri server e per quanto tempo viene conservato.

**Log diagnostici di gruppo (solo con adesione volontaria).** La registrazione dei log diagnostici di gruppo è disattivata per impostazione predefinita ed è una scelta separata rispetto a utilizzo e telemetria. Su iOS, **Condividi log diagnostici dei gruppi** registra e carica automaticamente i log di ogni profilo presente sul dispositivo, compresi i log idonei già archiviati localmente. Su Android, **Condividi i log diagnostici dei gruppi** registra i file diagnostici localmente e carica automaticamente i file idonei, con una conferma aggiuntiva prima di attivare la condivisione. Entrambi inviano i log al servizio Goggles di IPF; la condivisione automatica non richiede l’approvazione per ogni file. Altri client possono offrire la registrazione locale e un’esportazione manuale separata; segui i controlli e l’informativa mostrati dal tuo client. I log diagnostici di gruppo sono più sensibili di utilizzo e telemetria: registrano gli identificatori di gruppi e messaggi e gli indirizzi dei relay coinvolti, ma mai il contenuto dei messaggi né il materiale delle chiavi. La Sezione 7 lo descrive in dettaglio.

**Blocco.** White Noise nasconde i messaggi e gli inviti degli utenti che blocchi e l’utente bloccato non riceve alcuna notifica. I tuoi blocchi sono archiviati come voci cifrate nella tua lista di silenziamento Nostr e pubblicati sui tuoi relay, quindi i relay e gli altri utenti possono vedere che hai una lista di silenziamento ma non chi vi compare. Le voci aggiunte pubblicamente da altre app Nostr restano pubbliche. Il blocco non impedisce a quegli utenti di pubblicare eventi sui relay o di contattarti tramite un’altra identità o applicazione. Il blocco da solo non invia nulla a IPF.

**Moderazione dei gruppi.** Le segnalazioni di messaggi all’interno del gruppo, compresi i loro motivi e identificatori, restano all’interno del gruppo cifrato e sono visibili a tutti i membri del gruppo. Solo gli amministratori dei gruppi possono intervenire su tali segnalazioni tramite i controlli di moderazione del gruppo. IPF non può leggere le segnalazioni nel gruppo né il contenuto dei messaggi segnalati. L’eliminazione da parte di un amministratore nasconde un messaggio nei client che collaborano; non rimuove l’evento cifrato dai relay né garantisce la cancellazione delle copie conservate dai destinatari.

**Segnalazioni a White Noise.** Quando scegli Segnala in una chat diretta, lasci attivo «Invia a White Noise» quando segnali in un gruppo, oppure scegli Blocca e segnala, White Noise invia a IPF una segnalazione di moderazione. È cifrata end-to-end verso IPF e pubblicata sui relay gestiti da IPF tramite una connessione che non accede come il tuo account. La Sezione 5 elenca cosa contiene una segnalazione. IPF usa le segnalazioni solo per esaminare gli abusi e far rispettare i Termini di servizio.

**Dettatura e lettura ad alta voce su Android.** La dettatura è opzionale. Il servizio di riconoscimento vocale di Android che hai selezionato riceve l’audio del microfono e può inviarlo al proprio provider per la trascrizione, secondo l’informativa di quel provider. White Noise mostra un’informativa prima che il riconoscimento esterno venga attivato e inserisce il testo restituito nella tua bozza; l’invio automatico è un’opzione esplicita separata. La lettura ad alta voce su Android usa le voci offline installate e non seleziona le voci contrassegnate come bisognose di una connessione di rete. Queste funzioni opzionali sono separate dall’analisi dell’utilizzo e dalla condivisione dei log diagnostici.

**Agenti IA che colleghi (opzionale).** White Noise non include, non gestisce e non fornisce alcun modello di intelligenza artificiale (IA), agente di IA o funzione di IA, e IPF non invia i tuoi messaggi né altri contenuti ad alcun servizio di IA. White Noise può offrire istruzioni di configurazione o un prompt che puoi copiare per collegare un agente o un harness per agenti che già utilizzi, per esempio uno in esecuzione sul tuo computer. L’unica informazione personale nel prompt copiato è la tua chiave pubblica (npub) e White Noise non invia nulla all’agente né ad alcun provider di IA. Un agente collegato partecipa a una conversazione come qualsiasi altro membro: i messaggi nelle conversazioni che includono l’agente sono decifrati dal connettore che installi e passati a quell’agente o harness, che a sua volta può inviarli al provider di IA che usa. Tali agenti, harness e provider di IA non sono gestiti da IPF e trattano le tue informazioni secondo i propri termini e le proprie informative sulla privacy. IPF non riceve, non esamina e non archivia nulla di ciò che scambi con loro. Se un altro membro aggiunge un agente a un gruppo di cui fai parte, i messaggi di quel gruppo vengono condivisi con quell’agente allo stesso modo.

**Giphy (ricerca di GIF, dove disponibile).** Se usi il selettore di GIF, l’app interroga Giphy, un servizio di terze parti che IPF non gestisce. I tuoi termini di ricerca e il tuo indirizzo IP sono visibili a Giphy e vengono trattati secondo l’informativa sulla privacy di Giphy. Una GIF che invii viene consegnata all’interno della tua conversazione cifrata come qualsiasi altro contenuto multimediale.

**Ricerca di immagini sul web su iOS.** Quando usi la ricerca di immagini sul web per un’immagine del profilo o del gruppo, i tuoi termini di ricerca vengono inviati a DuckDuckGo. Nel selettore dell’immagine del profilo, le ricerche partono mentre digiti dopo una breve pausa; il selettore dell’immagine del gruppo cerca quando invii una query. Il caricamento delle miniature dei risultati, delle anteprime o di un’immagine selezionata contatta anche i provider che ospitano tali immagini. DuckDuckGo e gli eventuali provider di immagini contattati possono vedere il tuo indirizzo IP e trattano le richieste secondo le proprie informative sulla privacy. Anche il caricamento di un URL diretto di un’immagine contatta il suo host. Queste richieste sono separate dal consenso a utilizzo e telemetria e dalla condivisione dei log diagnostici.

**Donazioni con Apple Pay su iOS.** Se scegli di donare nell’app iOS, Apple Pay presenta il pagamento per la tua autorizzazione e Stripe lo elabora per conto di IPF. Questo flusso di donazione è opzionale e separato dall’uso di White Noise per la messaggistica. La Sezione 5 descrive le informazioni del donatore coinvolte.

IPF non può leggere i tuoi messaggi. Se condividi i log diagnostici di gruppo, IPF può vedere i metadati limitati di gruppi e messaggi descritti nella Sezione 7, ma non il contenuto dei tuoi messaggi né i membri del gruppo per nome o chiave pubblica. Tieni presente che la tua lista di contatti Nostr è un evento pubblico sulla rete Nostr e può essere visibile a chiunque, compresi i gestori dei relay — questa è una proprietà del protocollo Nostr, non specifica di White Noise. IPF inoltre non ha alcuna visibilità sulla tua attività sui relay o sui server Blossom che non gestisce, salvo le informazioni che scegli di condividere: la qualità di connessione aggregata etichettata per indirizzo del relay nella Sezione 6 e i metadati diagnostici di gruppo più dettagliati nella Sezione 7.

---

## 5. Informazioni che raccogliamo

IPF può raccogliere ed elaborare categorie limitate di informazioni in relazione al Servizio.

**Informazioni che fornisci direttamente:** gli eventi pubblici che pubblichi sui relay gestiti da IPF, compresi i metadati del profilo Nostr (come nome visualizzato, immagine del profilo e biografia), e le comunicazioni o le segnalazioni di assistenza che invii direttamente a IPF. Le segnalazioni di moderazione che invii a IPF sono descritte di seguito. Le segnalazioni di messaggi all’interno del gruppo sono diverse: i loro motivi e identificatori restano all’interno del gruppo cifrato e non vengono inviati a IPF.

**Segnalazioni di moderazione:** se segnali un utente a IPF, IPF riceve la chiave pubblica dell’utente segnalato, il motivo che hai scelto, l’eventuale spiegazione che aggiungi (fino a 1.000 caratteri), se hai anche bloccato quell’utente, la tua chiave pubblica come segnalante e l’ora in cui la segnalazione è arrivata. Il relay che la riceve può vedere il tuo indirizzo IP, come con qualsiasi connessione a un relay. Una segnalazione non include mai il contenuto dei messaggi, gli identificatori di messaggi o conversazioni, né informazioni sugli altri membri del gruppo. Una segnalazione che non può essere inviata subito resta sul tuo dispositivo e l’app ne ritenta l’invio per un massimo di sette giorni.

**Informazioni raccolte automaticamente:** IPF raccoglie solo le informazioni minime necessarie al funzionamento del Servizio. Quando ti connetti all’infrastruttura controllata da IPF (come relay o API), raccogliamo l’indirizzo IP e i log di connessione necessari per gestire tali sistemi. Fatta eccezione per l’analisi del sito web descritta subito sotto, queste informazioni non vengono usate per il tracciamento o per analisi oltre quanto necessario a mantenere l’affidabilità e la sicurezza del servizio.

**Analisi del sito web:** il sito web di White Noise usa un servizio di analisi self-hosted e privo di cookie gestito da IPF (`analytics.ipf.dev`) per contare le visualizzazioni di pagina. Registra la pagina visitata, la pagina di provenienza, il browser e il sistema operativo, le dimensioni dello schermo e un paese approssimativo ricavato dal tuo indirizzo IP. Non imposta cookie né identificatori di tracciamento tra siti e raggruppa le visite ripetute con un valore a rotazione derivato dal tuo indirizzo IP e dal tuo browser anziché con un identificatore persistente. L’analisi del sito web è separata dall’utilizzo e dalla telemetria nell’app descritti nella Sezione 6 e non è collegata al tuo uso dell’app.

Se attivi utilizzo e telemetria, raccogliamo inoltre le misurazioni di utilizzo delle funzioni e di affidabilità, raggruppate in fasce, descritte nella Sezione 6, insieme alle informazioni sull’app e sul dispositivo, agli identificatori di sessione temporanei e all’identificatore di installazione casuale ivi descritti. Il nostro server di analisi ricava inoltre un valore giornaliero di raggruppamento dei dispositivi e un paese o una regione approssimativi dall’indirizzo IP della richiesta. Queste informazioni non contengono contenuto dei messaggi, chiavi private né alcun identificatore che le colleghi alla tua identità Nostr, al tuo account o ai tuoi gruppi.

**Token delle notifiche push:** se attivi le notifiche push, il Servizio può trasmettere un token di notifica all’infrastruttura controllata da IPF (il servizio Transponder) per consegnare le notifiche. Transponder usa il token push della piattaforma sottostante per instradare le notifiche al tuo dispositivo. Le richieste di notifica usano chiavi di protocollo effimere anziché una chiave pubblica di identità, come descritto nella Sezione 4. Il contenuto delle notifiche è cifrato e non è leggibile da IPF.

**Dati di utilizzo e telemetria (adesione volontaria):** se attivi utilizzo e telemetria, il Servizio raccoglie le informazioni di utilizzo e affidabilità, raggruppate in fasce, descritte nella Sezione 6. Il Servizio non raccoglie segnalazioni di crash e non contiene alcun SDK per la segnalazione dei crash.

**Dati dei log diagnostici di gruppo (adesione volontaria):** se attivi la condivisione automatica dei log diagnostici di gruppo su iOS o la condivisione dei log tecnici su Android, oppure invii manualmente un log a IPF da un client che supporta l’esportazione, il Servizio trasmette le informazioni diagnostiche a livello di protocollo descritte nella Sezione 7. La condivisione automatica dei log tecnici è una scelta separata rispetto a utilizzo e telemetria.

**Informazioni sulle donazioni con Apple Pay (solo iOS):** se autorizzi una donazione nell’app iOS, IPF raccoglie il nome e l’indirizzo email che fornisci per quella donazione. IPF riceve inoltre una registrazione della donazione, compresi importo, valuta, data, stato e riferimento della transazione. Stripe, il nostro fornitore di pagamenti, riceve le informazioni di pagamento e di transazione necessarie per elaborare la donazione. Possono includere il tuo nome e il tuo indirizzo email, a seconda dei dati di pagamento forniti tramite il flusso di donazione. Stripe tratta le informazioni di pagamento secondo la propria [Informativa sulla privacy](https://stripe.com/privacy).

Usiamo le informazioni del donatore per elaborare e confermare le donazioni, fornire ricevute, rispondere a domande su donazioni o pagamenti, gestire rimborsi o contestazioni e adempiere agli obblighi contabili e legali. Nome e indirizzo email non sono necessari per usare White Noise per la messaggistica e fare una donazione non crea un account di messaggistica né dà accesso a funzioni a pagamento. Questo flusso di donazione non dipende dalle scelte separate di condividere utilizzo, telemetria o log diagnostici di gruppo.

Fornire determinate informazioni può essere necessario per usare specifiche funzioni del Servizio. Se scegli di non fornire tali informazioni, alcune funzioni potrebbero non funzionare come previsto.

---

## 6. Utilizzo e telemetria (adesione volontaria)

White Noise può condividere, in modo opzionale, informazioni su come viene usata l’app e su quanto è affidabile il suo funzionamento. Questa sezione descrive tale condivisione per intero.

**È disattivata per impostazione predefinita.** Nulla di ciò che è descritto in questa sezione viene raccolto o trasmesso a meno che tu non faccia una scelta esplicita e affermativa di attivare utilizzo e telemetria nell’app. Se non acconsenti, puoi continuare a usare tutte le funzioni. Se l’ambito di ciò che verrebbe condiviso cambia in modo sostanziale, l’app ti chiede di nuovo il consenso anziché mantenere la scelta precedente senza conferma.

**Una scelta, due flussi.** Una singola impostazione nell’app controlla due flussi indipendenti, entrambi inviati a server gestiti da IPF. Su iOS è **Condividi dati di utilizzo e telemetria** e si applica a ogni profilo presente sul dispositivo:

- **L’analisi del prodotto,** inviata a un’istanza Aptabase ospitata da IPF (`aptabase.ipf.dev`), registra quali funzioni vengono usate e se riescono.
- **La telemetria,** inviata a un collector OpenTelemetry ospitato da IPF (`otlp.ipf.dev`), registra misurazioni aggregate di prestazioni e affidabilità.

IPF non usa alcun servizio di analisi, attribuzione o pubblicità di terze parti per questo scopo. L’app non contiene identificatori pubblicitari né SDK per la segnalazione dei crash e non invia segnalazioni di crash.

**Cosa contiene l’analisi del prodotto.** L’analisi del prodotto è limitata a un catalogo fisso di nomi di eventi e valori di proprietà. Gli eventi non possono contenere testo libero: ogni proprietà è un valore scelto da un elenco predefinito, un indicatore vero o falso, una fascia di conteggio (per esempio `1`, `2`, `3–5`, `11–20`, `1001+`) o una fascia di durata (per esempio «fino a 250 ms» o «fino a 5 secondi»). Conteggi esatti, tempi esatti e testo grezzo degli errori non vengono trasmessi. Un evento trasmesso contiene:

- Il nome dell’evento e i suoi valori di proprietà predefiniti — per esempio che è stata aperta una schermata di conversazione, che un passaggio della configurazione iniziale è stato completato con successo, che il caricamento di un contenuto multimediale è fallito o che l’invio di un messaggio ha richiesto meno di un secondo
- La versione dell’app, il nome e la versione principale del sistema operativo, una classe di dispositivo («telefono» o «tablet»), la sezione dell’app interessata e l’indicazione che si tratti o meno di una build di sviluppo
- La versione del kit di sviluppo Marmot sottostante
- Un identificatore di sessione temporaneo casuale, che scade dopo 30 minuti di inattività e comunque non oltre un’ora
- Per le misurazioni aggregate, un nuovo identificatore casuale per ogni finestra di 15 minuti

**L’analisi del prodotto non contiene mai** il contenuto dei messaggi né alcuna sua parte; la tua chiave pubblica o privata Nostr; identificatori di account, gruppi, messaggi o eventi; liste di contatti o appartenenza ai gruppi; indirizzi di relay, server o contenuti multimediali; nomi di file multimediali o dimensioni esatte dei file; termini di ricerca; scelte di emoji o reazioni; token delle notifiche push; né testo grezzo degli errori.

**Cosa contiene la telemetria.** La telemetria consiste in contatori aggregati e istogrammi a fasce fisse accumulati sul tuo dispositivo nel corso di un intervallo di segnalazione — per esempio quante pubblicazioni di messaggi sono riuscite, o la distribuzione del tempo che intercorre tra la consegna di un messaggio da parte di un relay e la consegna dello stesso messaggio da parte di un altro relay. Non contiene registrazioni per singolo messaggio o evento. Viene trasmessa con:

- Un identificatore di installazione casuale, creato quando attivi la condivisione. Non deriva dalla tua identità Nostr, dal tuo account né dal tuo dispositivo e viene scartato e sostituito se disattivi la condivisione e poi la riattivi.
- Il tipo e la versione del sistema operativo e l’identificatore del modello del dispositivo (per esempio il modello hardware del tuo telefono)
- La versione dell’app e l’ambiente di distribuzione

La telemetria include anche gli **indirizzi dei relay**, che permettono a IPF di ricevere informazioni aggregate sulle prestazioni dei relay che usi, compresi i relay di terze parti. Questo è separato dalle informazioni di connessione e dagli eventi che IPF osserva quando usi i propri relay. Per scegliere buoni relay predefiniti e individuare quelli che non funzionano, le misurazioni delle prestazioni dei relay sono etichettate con il relay a cui si riferiscono. Per un’installazione con la condivisione attivata, ciò significa che IPF può vedere la qualità di connessione aggregata dei relay usati da quell’installazione — ma non quali account, gruppi o messaggi fossero coinvolti, né il contenuto di ciò che vi è stato inviato. La telemetria non contiene identificatori di account, membri, gruppi, sottoscrizioni o messaggi, né chiavi pubbliche, né campi derivati dall’IP.

**Cosa osservano i nostri server.** Poiché questi flussi sono normali richieste di rete, i nostri server ricevono il tuo indirizzo IP in transito, come qualsiasi server a cui ti connetti.

Il nostro server di analisi esegue Aptabase nella sua configurazione standard, il che comporta due cose oltre al contenuto degli eventi descritto sopra. Ricava un valore di raggruppamento giornaliero dall’indirizzo IP e dallo user agent della richiesta, in modo che sessioni distinte dello stesso dispositivo nello stesso giorno possano essere contate come un unico dispositivo attivo. Aggiunge inoltre un paese e una regione approssimativi ricavati dall’indirizzo IP. L’indirizzo IP in sé non viene archiviato come campo degli eventi; come per qualsiasi server, l’infrastruttura di acquisizione può registrare log di connessione, che IPF riduce al minimo e conserva per un periodo limitato.

L’effetto pratico è che il nostro server di analisi può raggruppare l’attività di un giorno proveniente da un dispositivo e può dire da quale paese o regione provenisse. Non può collegare quell’attività alla tua chiave pubblica Nostr, al tuo account, ai tuoi gruppi, ai tuoi contatti né ad alcun messaggio, perché nessun identificatore di questo tipo viene mai trasmesso. Questi raggruppamenti stimano l’attività senza verificare l’identità delle persone. IPF non tenta di ricostruire le identità tra le sessioni e non combina queste informazioni con alcun altro insieme di dati.

Siamo inoltre volutamente chiari sui limiti dell’anonimizzazione: gli identificatori temporanei riducono, ma non eliminano, la possibilità che un evento raro, un andamento temporale insolito o i log a livello di infrastruttura possano distinguere un dispositivo da un altro.

**Revoca e conservazione.** Puoi disattivare utilizzo e telemetria in qualsiasi momento nelle impostazioni dell’app. In questo modo si interrompono entrambi i flussi, si scarta tutto ciò che è in coda sul tuo dispositivo e non ancora inviato e si sostituisce l’identificatore di installazione della telemetria. Disattivare la condivisione non elimina i dati già ricevuti dai nostri server.

I record di analisi dell’utilizzo sono programmati per la cancellazione automatica 180 giorni dopo la raccolta. La telemetria viene conservata per 90 giorni.

IPF tratta queste informazioni sulla base del tuo consenso. Poiché questi record non contengono alcun identificatore che IPF possa collegare a te, IPF in genere non può individuare i tuoi singoli record in risposta a una richiesta di accesso, rettifica o cancellazione; disattivare la condivisione è il modo efficace per esercitare il controllo su di essa. Le domande possono essere indirizzate a privacy@ipf.dev.

---

## 7. Log diagnostici di gruppo (adesione volontaria)

Indipendentemente dalla condivisione di utilizzo e telemetria, White Noise può registrare un log diagnostico di gruppo dettagliato per aiutare a indagare su problemi di protocollo difficili — messaggi che non arrivano, o un gruppo il cui stato crittografico è divergente tra i dispositivi.

**La registrazione dei log diagnostici di gruppo è disattivata per impostazione predefinita e ha un proprio consenso separato.** Attivare utilizzo e telemetria non attiva la registrazione dei log diagnostici di gruppo e attivare la registrazione dei log diagnostici di gruppo non attiva utilizzo e telemetria.

**Condivisione automatica dei log diagnostici di gruppo su iOS.** Attivare **Condividi log diagnostici dei gruppi** abilita la registrazione locale e i caricamenti automatici sul servizio Goggles di IPF per ogni profilo presente sul dispositivo. Può caricare i log idonei già archiviati localmente. Non approvi ogni file separatamente. Disattivare la condivisione interrompe la nuova registrazione e impedisce nuovi lotti di caricamento automatico; un lotto già in corso può terminare. Non elimina i log esistenti, locali o caricati.

**Condivisione automatica dei log tecnici su Android.** Il controllo **Condividi i log diagnostici dei gruppi** di Android aggiunge nuove voci a un file locale senza modificare quelle precedenti e invia automaticamente i file idonei dei log diagnostici di gruppo a Goggles, gestito da IPF. Ciò riguarda ogni profilo di quell’installazione e può includere file registrati prima dell’ultima adesione. Una conferma identifica il destinatario e i dati sensibili prima che la condivisione venga attivata. Le build Android aggiornate richiedono una nuova presa d’atto anziché considerare una precedente scelta di registrazione locale come autorizzazione ai caricamenti automatici. Annullare lascia la condivisione disattivata. Disattivare la condivisione interrompe la nuova registrazione e impedisce nuovi lotti di caricamento. Un lotto già in corso può terminare il caricamento dei propri file. Disattivare la condivisione non elimina i file già archiviati localmente o caricati.

**Esportazione manuale e altri client.** Un client può anche permetterti di creare una copia dei log diagnostici di gruppo locali e di scegliere il destinatario tramite i controlli di condivisione del sistema operativo. Tale esportazione è un’azione separata. Nei client che offrono la sola registrazione locale, i file restano sul dispositivo finché non li esporti esplicitamente.

**I log diagnostici di gruppo sono più sensibili delle informazioni descritte nella Sezione 6 e non sono anonimizzati.** Per ogni operazione di protocollo, un log può registrare l’operazione e il suo esito, i timestamp, gli identificatori di gruppo, gli identificatori di messaggi ed eventi, i numeri di epoch del gruppo, gli indirizzi dei relay e le sottoscrizioni coinvolti, un identificatore dell’installazione dell’app e un riferimento hash derivato dall’identificatore del tuo account anziché l’identificatore dell’account stesso. I log possono anche descrivere le modifiche all’appartenenza usando riferimenti hash. I caricamenti da iOS includono il modello hardware, la piattaforma e la versione dell’app.

**I log diagnostici di gruppo non contengono** il contenuto decifrato di alcun messaggio, valori in chiaro dello stato del gruppo, la tua chiave privata o altro materiale di chiavi, né la tua identità completa dell’account.

Quando un log diagnostico di gruppo raggiunge IPF tramite condivisione automatica o esportazione manuale, IPF può vedere i metadati dei tuoi gruppi: che esistono determinati gruppi e messaggi, quando sono avvenute le operazioni su di essi e quali relay erano coinvolti. IPF continua a non poter vedere cosa ha detto qualcuno e il log non identifica i membri del gruppo per nome o chiave pubblica. I log diagnostici di gruppo caricati sono trattati come sensibili, l’accesso è limitato al personale che indaga sul problema segnalato e vengono eliminati dai nostri server dopo 30 giorni.

**Cancellare i log e richiedere la cancellazione.** Su iOS, **Cancella i log diagnostici** elimina i file diagnostici locali di tutti i profili sul dispositivo. Non elimina le copie caricate né disattiva la registrazione e i caricamenti automatici. Per richiedere la cancellazione dei log caricati detenuti da IPF, scrivi a [privacy@ipf.dev](mailto:privacy@ipf.dev) con l’oggetto «White Noise data deletion», come descritto nella [Sezione 14](#section-14). Cancellare localmente, disattivare la condivisione e richiedere la cancellazione sul server sono azioni distinte.

---

## 8. Dati pubblici, controllati da IPF e di terze parti

Poiché il Servizio funziona su Nostr, è importante capire come vengono trattate le diverse categorie di dati.

**Dati Nostr pubblici:** i metadati del profilo Nostr e alcuni eventi a livello di protocollo (come i key package usati per l’impostazione dei gruppi MLS) vengono pubblicati sui relay Nostr e sono in genere pubblici. Una volta pubblicati, tali dati possono essere archiviati o replicati su relay indipendenti al di fuori del controllo di IPF.

**Dati dei messaggi cifrati:** il contenuto dei messaggi trasmesso tramite il Servizio è cifrato end-to-end. I testi cifrati possono essere archiviati sui relay Nostr, ma il contenuto non può essere letto dai gestori dei relay né da IPF.

**Dati controllati da IPF:** le informazioni elaborate o archiviate sull’infrastruttura controllata da IPF, come log, token di notifica e dati dei relay, sono soggette alla presente Informativa.

**Dati di terze parti:** il Servizio può mostrare contenuti ospitati su server, relay o provider di archiviazione di terze parti o includere link a tali contenuti. IPF non possiede né controlla tali sistemi e non è responsabile delle loro pratiche di trattamento dei dati. Per esempio, i risultati della ricerca di GIF sono forniti da Giphy, che riceve i tuoi termini di ricerca e il tuo indirizzo IP quando usi quella funzione. Allo stesso modo, se colleghi un agente di IA o un harness per agenti, i messaggi che riceve sono trattati da quell’agente e dall’eventuale provider di IA che usa, non da IPF, come descritto nella Sezione 4.

---

## 9. Come usiamo le informazioni

IPF elabora le informazioni nella misura ragionevolmente necessaria per gestire, proteggere, mantenere e migliorare il Servizio. Ciò include:

- Trasmettere e instradare gli eventi Nostr
- Consegnare le notifiche push al tuo dispositivo
- Mantenere l’affidabilità, le prestazioni e la sicurezza dell’infrastruttura controllata da IPF
- Individuare e prevenire abusi, frodi o attività illecite
- Esaminare le segnalazioni di moderazione e far rispettare i nostri Termini di servizio, compresa la rimozione di contenuti dall’infrastruttura controllata da IPF e la limitazione dell’accesso a tale infrastruttura
- Rispondere alle richieste di assistenza
- Capire quali funzioni vengono usate e dove l’app non funziona o ha prestazioni scarse, quando hai attivato la condivisione di utilizzo e telemetria
- Indagare su problemi di consegna o di stato del gruppo a partire dai log diagnostici di gruppo che accetti esplicitamente di condividere
- Elaborare le donazioni opzionali e fornire ricevute e assistenza ai donatori
- Rispettare la legge applicabile

Le informazioni di utilizzo e telemetria sono usate solo per capire e migliorare il funzionamento del Servizio. Non vengono mai usate per la pubblicità, mai vendute né condivise per la pubblicità comportamentale cross-context e mai usate per costruire il profilo di un singolo utente.

IPF non ha mai accesso al contenuto dei messaggi. Poiché tutti i messaggi sono cifrati end-to-end sul tuo dispositivo prima della trasmissione, IPF non può leggere, usare o elaborare il contenuto dei messaggi per alcuno scopo.

---

## 10. Basi giuridiche del trattamento

Ove applicabile ai sensi della normativa sulla protezione dei dati, IPF tratta i dati personali sulle seguenti basi giuridiche:

- **Per gestire e fornire il Servizio,** compresa la trasmissione di eventi Nostr e la consegna delle notifiche: legittimo interesse
- **Per mantenere la sicurezza e prevenire gli abusi:** legittimo interesse e obblighi di legge
- **Per esaminare le segnalazioni di moderazione e far rispettare i nostri Termini di servizio:** legittimo interesse (tenere al sicuro gli utenti e l’infrastruttura controllata da IPF libera da abusi) e, ove applicabile, obblighi di legge
- **Per elaborare una donazione opzionale che richiedi e fornire una ricevuta:** esecuzione della transazione di donazione
- **Per rispettare la legge applicabile,** compresa la risposta a richieste legittime: obblighi di legge
- **Ove richiesto, sulla base del consenso dell’utente** (per esempio, attivare utilizzo e telemetria, abilitare la condivisione automatica dei log tecnici o inviare manualmente a IPF un log diagnostico di gruppo): consenso

Quando IPF si basa sul legittimo interesse, lo fa dopo aver considerato il potenziale impatto sugli utenti e sui loro diritti. Poiché il contenuto dei messaggi è cifrato end-to-end con MLS, IPF è tecnicamente impossibilitata a decifrare o a fornire il contenuto in chiaro dei messaggi in qualsiasi circostanza, anche in risposta a richieste legali.

---

## 11. Divulgazione delle informazioni

IPF può divulgare informazioni a fornitori di servizi che elaborano dati per nostro conto e secondo le nostre istruzioni a supporto del funzionamento dell’infrastruttura controllata da IPF, per adempiere a obblighi di legge o a richieste conformi alla legge, oppure per tutelare i diritti, la sicurezza e l’integrità del Servizio e dei suoi utenti.

IPF può condividere una segnalazione di moderazione, e le chiavi pubbliche in essa contenute, con le forze dell’ordine o con il National Center for Missing & Exploited Children (NCMEC) dove la legge lo richiede. IPF non condivide altrimenti le segnalazioni di moderazione né dice agli utenti segnalati chi li ha segnalati.

Per le donazioni con Apple Pay nell’app iOS, Stripe elabora i pagamenti per conto di IPF. Stripe riceve le informazioni di pagamento e di transazione come descritto nella Sezione 5. Stripe può anche usare queste informazioni per le proprie finalità di sicurezza, prevenzione delle frodi, conformità e gestione delle contestazioni, come descritto nell’[Informativa sulla privacy di Stripe](https://stripe.com/privacy).

Poiché il contenuto dei messaggi è cifrato end-to-end con MLS, IPF è tecnicamente impossibilitata a decifrare o a fornire il contenuto in chiaro dei messaggi a terzi in qualsiasi circostanza, anche in risposta a un procedimento legale.

Poiché il Servizio interagisce con sistemi decentralizzati, le informazioni contenute negli eventi Nostr — compresi i testi cifrati dei messaggi e gli eventi pubblici dei key package — possono essere accessibili a relay indipendenti e a sistemi di terze parti al di fuori del controllo di IPF.

IPF non vende informazioni personali.

---

## 12. Trasferimenti internazionali di dati

IPF opera a livello globale e le informazioni possono essere elaborate in giurisdizioni al di fuori del tuo paese di residenza, compresi gli Stati Uniti. Ove richiesto, IPF si affida a garanzie adeguate per i trasferimenti internazionali di dati, come le clausole contrattuali standard o altri meccanismi leciti.

---

## 13. Conservazione dei dati

IPF conserva le informazioni per il tempo ragionevolmente necessario a gestire il Servizio, adempiere agli obblighi di legge e prevenire gli abusi.

I token di notifica vengono conservati solo per il tempo necessario alla consegna. Disattivare le notifiche o rimuovere un’installazione avvia la rimozione dove supportato; la sola disinstallazione dell’app non garantisce la rimozione immediata dei record lato server. I token possono anche scadere o essere invalidati dal fornitore della piattaforma. I log dei server e altri dati diagnostici operativi vengono conservati per un periodo limitato per finalità di sicurezza e operative.

I record di analisi dell’utilizzo sono programmati per la cancellazione automatica 180 giorni dopo la raccolta. La telemetria viene conservata per 90 giorni. I log diagnostici di gruppo caricati vengono eliminati dai nostri server dopo 30 giorni. Cancellare i log locali o rimuovere un profilo dal tuo dispositivo non elimina questi record lato server; puoi richiederne la cancellazione come descritto nella [Sezione 14](#section-14).

Le segnalazioni di moderazione vengono eliminate 60 giorni dopo che IPF le riceve, a meno che la legge non imponga a IPF di conservare una segnalazione più a lungo. Se IPF limita un utente in seguito a una segnalazione, IPF conserva la chiave pubblica di quell’utente e una registrazione dell’azione per tutto il tempo in cui la limitazione resta in vigore, senza la chiave pubblica né la spiegazione di chi ha segnalato.

I record delle donazioni, comprese le informazioni di contatto del donatore, vengono conservati per il tempo necessario a fornire ricevute, gestire rimborsi e contestazioni, tenere le registrazioni finanziarie e adempiere agli obblighi contabili e legali applicabili. Eliminare l’app o un profilo locale non elimina i record delle donazioni. Puoi richiederne la cancellazione come descritto nella [Sezione 14](#section-14), anche se potremmo dover conservare i record richiesti dalla legge o necessari per risolvere una contestazione di pagamento. Le pratiche di conservazione e cancellazione di Stripe sono descritte nella sua [Informativa sulla privacy](https://stripe.com/privacy).

IPF non ha alcun obbligo di conservare i contenuti dell’utente e può rimuovere o smettere di archiviare i contenuti a propria discrezione, nel rispetto della legge applicabile.

---

## 14. I tuoi diritti e la cancellazione dei dati

### Richiedi la cancellazione dei dati o rimuovi un profilo

Per richiedere la cancellazione dei dati di White Noise detenuti dalla Internet Privacy Foundation, scrivi a [privacy@ipf.dev](mailto:privacy@ipf.dev) con l’oggetto «White Noise data deletion». Descrivi i dati, la donazione o l’interazione di assistenza che vuoi cancellare. Se la tua richiesta riguarda una donazione, includi l’indirizzo email usato per essa, così da poter individuare il record; non inviare i dati della carta di pagamento. Puoi fare questa richiesta senza reinstallare l’app. Non inviare mai la tua chiave privata, il segreto di recupero o il contenuto dei messaggi. Ti spiegheremo le informazioni necessarie per individuare i record e gli eventuali record che devono essere conservati per motivi di sicurezza o di legge.

Per rimuovere un’identità dall’app Android, apri le impostazioni del suo account e scegli **Esci & cancella**, poi segui la conferma. Questo rimuove da quell’installazione il database locale dei messaggi, lo stato crittografico dei gruppi e la chiave archiviata di quell’identità e tenta di rimuovere i suoi key package pubblicati. Salva qualsiasi backup che intendi conservare prima di cancellare. Accedere di nuovo non ripristina la cronologia locale eliminata.

Per rimuovere un’identità dall’app iOS, apri **Impostazioni → Esci**, lascia attivata l’opzione **Cancella i dati da questo dispositivo**, inserisci esattamente il nome del profilo mostrato e conferma **Esci**. Questo rimuove in modo permanente quel profilo e i suoi dati locali dal dispositivo; le chat precedenti non torneranno quando accederai di nuovo. Prima salva qualsiasi backup che intendi conservare. Uscire con l’opzione di cancellazione disattivata mantiene sul dispositivo il profilo e i suoi dati locali. La rimozione locale non invia una richiesta di cancellazione dei dati già caricati su IPF. Per richiedere la cancellazione, usa la procedura via email descritta sopra.

Un’identità Nostr è una coppia di chiavi crittografiche che può essere usata anche in altre app. Rimuoverla da White Noise non distrugge le copie della chiave su altri dispositivi né cancella gli eventi e i contenuti multimediali cifrati detenuti da relay, server o destinatari indipendenti. IPF non può garantire la cancellazione da quei sistemi indipendenti. Possiamo elaborare le richieste relative a record identificabili sull’infrastruttura che controlliamo, comprese la corrispondenza di assistenza, i log diagnostici di gruppo inviati e le segnalazioni di moderazione. Puoi chiedere a IPF di eliminare una segnalazione di moderazione che hai inviato. IPF può conservarla fino al termine del suo periodo di conservazione di 60 giorni se è ancora necessaria per esaminare la segnalazione o far rispettare i nostri Termini di servizio. L’analisi dell’utilizzo scade dopo 180 giorni; poiché i suoi record non sono collegati alla tua identità Nostr, in genere non possiamo individuare singoli record da eliminare. Disattivare la condivisione dell’utilizzo interrompe la raccolta futura. Gli altri limiti di conservazione sono descritti nelle Sezioni 6, 7 e 13.

A seconda della tua giurisdizione, puoi avere il diritto di:

- Accedere ai dati personali detenuti su di te
- Richiedere la rettifica di dati inesatti o incompleti
- Richiedere la cancellazione dei dati personali
- Richiedere la limitazione del trattamento
- Opporti al trattamento basato sul legittimo interesse
- Richiedere la portabilità dei dati
- Revocare il consenso quando il trattamento si basa sul consenso

Questi diritti possono essere limitati nei casi che riguardano obblighi di legge o la natura decentralizzata del Servizio. Poiché il contenuto dei messaggi è cifrato end-to-end, IPF non può accedere al contenuto dei messaggi, rettificarlo o cancellarlo per tuo conto.

Anche i record di utilizzo e telemetria sono soggetti a un limite analogo. Non contengono alcun identificatore che IPF possa collegare a te, quindi IPF in genere non può individuare «i tuoi» record per fornirti l’accesso, rettificarli o eliminarli singolarmente. La stessa caratteristica che protegge la tua privacy ci impedisce anche di identificare i tuoi dati. Puoi revocare il consenso in qualsiasi momento nelle impostazioni dell’app, il che interrompe la raccolta futura di utilizzo e telemetria. La condivisione dei log diagnostici di gruppo ha un proprio controllo e un proprio comportamento di revoca, descritti nella Sezione 7.

Hai inoltre il diritto di presentare un reclamo a un’autorità di controllo della tua giurisdizione se ritieni che i tuoi dati siano stati trattati in violazione della legge applicabile.

Le richieste possono essere inviate a: privacy@ipf.dev

---

## 15. Processo decisionale automatizzato

IPF non effettua processi decisionali automatizzati né profilazione che producano effetti giuridici o analogamente significativi sugli utenti ai sensi della normativa applicabile sulla protezione dei dati.

---

## 16. Sicurezza

IPF adotta misure tecniche e organizzative ragionevoli per proteggere le informazioni elaborate sull’infrastruttura controllata da IPF. Tutto il contenuto dei messaggi è protetto dalla crittografia end-to-end con il protocollo MLS (RFC 9420), che offre forward secrecy e sicurezza post-compromissione. IPF non ha alcuna possibilità di leggere il contenuto dei messaggi.

Tuttavia nessun sistema è completamente sicuro e IPF non garantisce che le informazioni a livello di infrastruttura (come log o token di notifica) siano esenti da accessi non autorizzati, perdita o alterazione.

---

## 17. Minori

Per usare White Noise devi avere almeno 13 anni. Gli utenti tra i 13 e i 15 anni devono avere il coinvolgimento e il consenso di un genitore o tutore legale. Tutti gli utenti devono inoltre soddisfare gli eventuali requisiti aggiuntivi previsti dalla legge applicabile.

La capacità di IPF di far rispettare queste restrizioni è limitata dall’architettura decentralizzata e non custodial del Servizio. IPF non rilascia account tradizionali né verifica l’età degli utenti. IPF può limitare l’accesso all’infrastruttura che gestisce, compresi i suoi relay, ove tecnicamente possibile, ma non può imporre un divieto a livello di rete né eliminare i dati detenuti su infrastrutture che non gestisce.

Quando IPF viene a conoscenza dell’uso da parte di una persona con meno di 13 anni, o di una persona tra i 13 e i 15 anni senza il coinvolgimento e il consenso dei genitori, IPF può intervenire nell’ambito dell’infrastruttura che controlla, compresa la limitazione dell’accesso ai servizi gestiti da IPF ove tecnicamente possibile.

Utenti e genitori devono sapere che la natura decentralizzata del Servizio fa sì che gli eventi Nostr pubblicati tramite l’app possano persistere su relay indipendenti al di fuori del controllo di IPF e non possano essere eliminati da IPF. Questa proprietà architetturale si applica allo stesso modo a tutti gli utenti ed è una protezione deliberata della privacy, non una limitazione specifica per i minori.

---

## 18. Avviso sul sistema decentralizzato

Poiché il Servizio interagisce con reti decentralizzate, alcuni dati — compresi i metadati del profilo Nostr e gli eventi key package a livello di protocollo — possono persistere su relay indipendenti, archivi o sistemi di terze parti anche dopo la rimozione dall’infrastruttura controllata da IPF. IPF non può garantire la cancellazione o il controllo di tali contenuti.

I testi cifrati dei messaggi archiviati sui relay Nostr restano cifrati ovunque siano archiviati e non possono essere letti senza le appropriate chiavi del gruppo MLS detenute dai membri del gruppo.

---

## 19. Modifiche alla presente Informativa

IPF può aggiornare la presente Informativa sulla privacy di volta in volta. Le versioni aggiornate saranno pubblicate con una data di «Ultimo aggiornamento» rivista. In caso di modifiche sostanziali, IPF fornirà un avviso tramite il Servizio o con altri mezzi appropriati. Gli aggiornamenti della presente Informativa non sostituiscono alcun consenso separato richiesto per utilizzo e telemetria opzionali o per la condivisione dei log diagnostici di gruppo.

---

## 20. Diritti sulla privacy in California

Se risiedi in California, puoi avere determinati diritti ai sensi del California Consumer Privacy Act (CCPA), come modificato dal California Privacy Rights Act (CPRA), fatte salve le soglie e le limitazioni applicabili.

Questi diritti possono includere la possibilità di richiedere l’accesso alle categorie e agli elementi specifici di informazioni personali che abbiamo raccolto su di te, richiedere la cancellazione delle informazioni personali fatte salve determinate eccezioni, richiedere la rettifica di informazioni personali inesatte e opporti alla vendita o alla condivisione delle informazioni personali ove applicabile.

IPF non vende informazioni personali e non condivide informazioni personali per la pubblicità comportamentale cross-context.

Puoi presentare richieste relative alle tue informazioni personali contattando privacy@ipf.dev. IPF risponderà in conformità alla legge applicabile.

Poiché il Servizio interagisce con sistemi decentralizzati, alcune informazioni potrebbero non rientrare nel controllo di IPF e potrebbero non poter essere eliminate o modificate da IPF.

---

## 21. Contatti

Per domande sulla presente Informativa sulla privacy, contatta:

Internet Privacy Foundation\
30 N Gould St #57037\
Sheridan, WY 82801\
privacy@ipf.dev\
https://ipf.dev
