# Impostazioni di Linux

Apri **Impostazioni** dalla barra di navigazione. La pagina iniziale offre attività e categorie; una categoria può avere più pagine. I percorsi qui sotto riportano le etichette dell'app, anche quando restano in inglese.

Il testo segue il [sorgente Linux esaminato](/docs/compatibility#linux). Gli screenshot mostrano `v2026.10.6-build.1` con dati sintetici offline. I controlli possono differire; la messaggistica tra client diversi e il ripristino completo non sono stati verificati.

<figure><a href="/docs/linux/settings-overview.svg"><img src="/docs/linux/settings-overview.svg" alt="Categorie delle impostazioni di Linux, tra cui Aspetto, Generale, Notifiche, Chiavi e identità, Archiviazione e Avanzate." loading="lazy" width="1036" height="580" /></a><figcaption class="type-small">Scegli una categoria delle impostazioni, poi un'attività o una pagina. Seleziona l'immagine per ingrandirla.</figcaption></figure>

## Generale e aspetto

### Generale > Avvio

Scegli **Avvia all'accesso**, **Avvia ridotto a icona nell'area di notifica**, **Chiudi nell'area di notifica** e **Ripristina l'ultima chat selezionata all'avvio**. L'avvio ridotto a icona ha effetto al prossimo avvio. Chiudere nell'area di notifica nasconde la finestra invece di uscire.

### Generale > Lingua

Imposta **Lingua interfaccia**, **Formato ora** e **Formato data**. Sono disponibili inglese, italiano, tedesco e giapponese.

### Generale > Messaggistica

Configura **Reazioni con un tocco** ed **Emoji personalizzate**, compresa l'importazione dei set di emoji Nostr. Quando visualizzi l'anteprima o importi un set, l'app contatta i server che ospitano le immagini.

### Aspetto > Tema

Sfoglia i temi **Dark** (scuro) e **Light** (chiaro). Passandoci sopra con il mouse si vede l'anteprima di un tema; uscendo o premendo Esc si ripristina la scelta salvata. Fai clic per mantenere un tema.

### Aspetto > Interfaccia

Regola i controlli di lettura e di conversazione:

- **Zoom dell'interfaccia** e **Dimensione del testo dei messaggi**.
- **Stile delle emoji** e **Velocità di scorrimento**.
- **Riduci animazioni** e **Conversazione centrata**.
- **Message line limit** (limite di righe del messaggio). Un limite di righe pari a 0 mantiene i messaggi espansi.

### Aspetto > Avatar

Cambia l'aspetto degli avatar.

**Cartelle** organizza le chat e le loro regole di archiviazione automatica. Vedi [Messaggi](/docs/using/messages/linux) per i controlli quotidiani delle chat. Invio invia i messaggi e Maiusc+Invio inserisce una nuova riga; queste guide non presuppongono che su Linux esista la preferenza mobile per il tasto Invio.

## Notifiche

Apri **Impostazioni > Notifiche**:

- **Notifiche desktop** ti avvisa dei nuovi messaggi fuori dalla conversazione che stai guardando attivamente.
- **Riproduci un suono** controlla il suono delle notifiche.
- **Suoni dell'interfaccia** riproduce brevi toni quando un messaggio parte, arriva o non riesce a essere inviato.
- **Mostra anteprima del messaggio** controlla il corpo della notifica. Se disattivi l'opzione, il testo diventa **Nuovo messaggio**. Il titolo della notifica resta visibile.
- **Invia prova** invia una prova con le scelte attuali di suono e anteprima, anche se Notifiche desktop è disattivato.

L'app deve restare in esecuzione e sbloccata per ricevere messaggi. **Chiudi nell'area di notifica** la mantiene in esecuzione; il blocco chiude le connessioni finché non sblocchi. La visualizzazione delle notifiche desktop dipende anche dal tuo servizio di notifiche di Linux. Vedi [Notifiche](/docs/using/notifications/linux).

## Voce

**Voce > Dettatura** contiene i controlli della trascrizione vocale, e **Voce > Leggi ad alta voce** contiene i controlli di lettura. La trascrizione vocale elabora l'audio in locale dopo che la abiliti; i modelli vocali richiesti potrebbero dover essere scaricati. Vedi [Foto, file e messaggi vocali](/docs/using/media/linux).

## Rete e identità

**Rete e relay > Relay** mostra la connettività e i tuoi elenchi pubblicati di relay in uscita e in entrata. **Eventi collegati** imposta i relay per il recupero degli eventi e il client web usato per aprire gli eventi Nostr. Sono elenchi diversi: i relay per il recupero degli eventi non sono le impostazioni dei relay delle tue chat. Vedi [Relay](/docs/settings/relays).

I controlli del **SOCKS5 proxy** (proxy SOCKS5) richiedono **Salva** e un riavvio dell'app. Usa un indirizzo IP numerico e una porta, non un URL o un nome host. Le credenziali, quando abilitate, sono memorizzate nella cassaforte. I nomi dei relay vengono risolti dal proxy, ma i controlli degli host dei contenuti multimediali usano comunque il DNS locale, e i browser esterni e le altre app non usano questa impostazione.

**Chiavi e identità** ha tre pagine:

- **Identità**: visualizza e copia la tua **Chiave pubblica (npub)**.
- **Pacchetti chiavi**: **Pubblica**, **Aggiorna** e **Sostituisci** le chiavi di invito. La sostituzione invalida il pacchetto attuale; non è un backup dell'account.
- **Sicurezza**: **Cambia la password della cassaforte**, più **Esporta chiave crittografata (ncryptsec)** e **Mostra chiave privata (nsec)** per gli account con chiave locale. Le chiavi private dei firmatari remoti non possono essere mostrate né esportate qui.

Leggi [Esegui il backup e recupera il tuo account](/docs/using/recovery/linux) prima di cambiare le password o rimuovere gli account. Il cambio di account e **Disconnetti** si trovano nelle schermate dell'account e del profilo, non in una pagina Chiavi del profilo come sul mobile.

## Archiviazione

**Impostazioni > Archiviazione** mostra **Allegati in cache** e un'azione **Svuota cache**, più **Posizione**, **Crea backup...**, **Importa...** e **Ultimo backup**.

> **Prima di svuotare o importare:** svuotare la cache rimuove gli allegati salvati localmente in cache. Importare un backup sostituisce le impostazioni salvate e gli altri file inclusi. Il backup di Archiviazione non contiene le chiavi dell'account, lo stato di cifratura dei gruppi né la cronologia dei messaggi, nonostante l'etichetta **Esegui il backup di tutto** della riga. Tieni un backup dell'identità separato e leggi prima la [guida al ripristino](/docs/using/recovery/linux).

Usa **Posizione > Copia** oppure **Apri cartella** per trovare la cartella dei dati dell'app. La cartella delle impostazioni è separata, quindi questa posizione non è un inventario completo dei file dell'app.

## Avanzate, agenti IA e Informazioni

**Avanzate > Privacy** contiene **Anteprime dei link**, **Location maps** (mappe delle posizioni), **Open locations in** (apri le posizioni con), **Condividi utilizzo e diagnostica** e **Siti affidabili per i link**. **Avanzate > Log di audit** gestisce i file di log registrati. La condivisione della diagnostica e la registrazione dei log di audit sono disattivate per impostazione predefinita. Vedi [Controlli della privacy](/docs/using/privacy/linux) e [Diagnostica di Linux e log locali](/docs/settings/linux/diagnostics).

**Avanzate > Sviluppatore > Modalità sviluppatore** espone **Debug** e gli strumenti tecnici dei pacchetti di chiavi. Non serve per la normale messaggistica.

**AI agents** (Agenti IA) offre prompt di configurazione per i connettori. Controlla un prompt prima di copiarlo in un agente che gestisci tu e di cui ti fidi. Include il npub pubblico dell'account attivo, non la sua chiave privata; White Noise non installa il connettore per te.

**Informazioni** mostra la versione dell'app e le informazioni di sessione. Non dare per scontato che i controlli di aggiornamento automatico di Windows siano disponibili su Linux; usa le istruzioni sulla versione o sul pacchetto Linux per la tua installazione.
