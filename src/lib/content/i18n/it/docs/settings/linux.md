# Impostazioni per Linux e Windows

Apri **Impostazioni** dalla barra di navigazione. Le pagine delle impostazioni sono divise per categoria. Usa **Cerca nelle impostazioni** per trovare un comando in base al nome. I percorsi qui sotto riportano le diciture dell'app in italiano.

Le istruzioni si riferiscono alla versione `v2026.11.27-build.2` (vedi [compatibilità](/docs/compatibility#linux-and-windows)) e valgono per Windows e Linux, salvo dove specificato. Le schermate mostrano l'app per Linux alla versione `v2026.10.6-build.1` con dati fittizi e senza connessione. L'invio di messaggi tra client diversi e il recupero completo non sono stati verificati.

<figure><a href="/docs/linux/settings-overview.svg"><img src="/docs/linux/settings-overview.svg" alt="Categorie delle impostazioni in una versione precedente, tra cui Aspetto, Generale, Notifiche, Chiavi e identità, Archiviazione e Avanzate." loading="lazy" width="1036" height="580" /></a><figcaption class="type-small">Impostazioni in una versione precedente. Nella versione attuale le categorie sono Account e dispositivi, Aspetto, Notifiche, Chat, Lingua e voce, Privacy e archiviazione, Connessione, Avanzate e Aiuto e informazioni. Seleziona l'immagine per ingrandirla.</figcaption></figure>

<a id="linux-settings"></a>
<a id="network-and-identity"></a>

## Account e dispositivi

- **Profilo e dispositivi**: **Modifica profilo** e **Dispositivi collegati**. Vedi [Il tuo profilo](/docs/using/profiles/linux).
- **Chiavi e identità**: copia o mostra la tua **Chiave pubblica (npub)**.
- **Cassaforte del dispositivo**: **Cambia la password della cassaforte** e, per gli account con chiave locale, **Esporta chiave crittografata (ncryptsec)**.
- **Pacchetti chiavi**: **Pubblica** e **Aggiorna** le chiavi di invito che consentono alle persone di aggiungerti alle chat.
- **Azioni di sicurezza**: **Sostituisci ora il pacchetto chiavi** invalida il pacchetto attuale e ne carica uno nuovo. Il pacchetto non è un backup dell'account. **Mostra chiave segreta (nsec)** mostra la chiave segreta di un account locale.

Da qui non puoi mostrare o esportare le chiavi segrete di un firmatario remoto. Leggi [Esegui il backup e recupera il tuo account](/docs/using/recovery/linux) prima di cambiare password, collegare dispositivi o rimuovere account. Dal profilo puoi cambiare account o scegliere **Disconnetti** o **Disconnetti e cancella**.

<a id="general-and-appearance"></a>
<a id="appearance--theme"></a>
<a id="appearance--interface"></a>
<a id="appearance--avatars"></a>

## Aspetto

- **Tema**: scegli **Sistema**, **Chiaro** o **Scuro**, oppure **Sfoglia i temi**. Passa il puntatore sopra un tema per vederne l'anteprima. Sposta il puntatore o premi Esc per tornare alla scelta salvata.
- **Testo e dimensioni**: **Dimensione del testo dei messaggi** e **Zoom dell'interfaccia**.
- **Colore accento**.
- **Interfaccia**: **Filtro disegnato a mano**, **Carattere del tema**, **Stile delle emoji** e **Velocità di scorrimento**.
- **Disposizione**: **Centra la conversazione**, **Limite di righe dei messaggi** e forma delle immagini del profilo. Con **Mai** i messaggi restano espansi.
- **Condivisione**: **Condividi questo tema** invia un tema personalizzato a una chat.
- **Accessibilità**: **Riduci animazioni** e **Aumenta il contrasto**.

## Notifiche

In **Notifiche sul desktop** trovi **Notifiche desktop**, **Suono delle notifiche sul desktop**, **Anteprima dei messaggi** e **Invia una notifica di prova**. I comandi per il suono, le anteprime e la prova funzionano solo quando l'opzione **Notifiche desktop** è attiva. In **Suoni nell’app** trovi **Suoni dei messaggi**. Vedi [Notifiche](/docs/using/notifications/linux).

<a id="general--messaging"></a>

## Chat

- **Personalizza il compositore** permette di scegliere i comandi che compaiono accanto alla bozza.
- **Reazioni rapide** permette di configurare fino a 16 **Reazioni con un tocco**.
- **Emoji personalizzate** gestisce le emoji caricate e offre **Sfoglia i set di emoji**. Quando visualizzi l'anteprima di un set o lo importi, l'app contatta i server delle immagini.
- **Pulsante GM** configura il messaggio che invia il pulsante GM.
- **Cartelle** organizza le chat e le regole per aggiungerle automaticamente alle cartelle. Vedi [Messaggi](/docs/using/messages/linux).

Invio spedisce il messaggio. Maiusc+Invio va a capo.

<a id="general--language"></a>
<a id="speech"></a>

## Lingua e voce

- **Lingua e formati**: **Lingua interfaccia**, **Formato ora** e **Formato data**. Il testo dell'app è disponibile in inglese, italiano, tedesco, giapponese e coreano.
- **Traduzione dei messaggi** traduce i messaggi ricevuti sul tuo dispositivo dopo un download di circa 2,5 GB. Attivando **Abilita la traduzione locale** accetti i termini e le norme sugli usi vietati di Gemma. L'opzione è presente solo nelle build native di Linux come AppImage e Flatpak. Su Windows e negli archivi portatili, la pagina indica **La traduzione dei messaggi è disponibile nelle versioni native per Linux.**
- **Su questo dispositivo**: **Da voce a testo** e **Leggi ad alta voce**. Attivando **Da voce a testo** compare **Modello di trascrizione**, e attivando **Leggi ad alta voce** compare **Modello vocale**. Ciascuna funzione gira sul tuo dispositivo dopo che ne hai scaricato il modello lì. Vedi [Foto, file e messaggi vocali](/docs/using/media/linux).

<a id="storage"></a>

## Privacy e archiviazione

- **Messaggi effimeri**: **Timer predefinito per i messaggi effimeri** imposta la durata nelle nuove chat che crei con l'account attuale. Le chat esistenti conservano la propria durata.
- **Dati di utilizzo**: **Condividi utilizzo e diagnostica** è inizialmente disattivato. Vedi [Diagnostica](/docs/settings/linux/diagnostics).
- **Cache multimediale**: **Allegati in cache** con **Svuota cache**.
- **Cartella dei dati**: **Posizione** con **Copia** e **Apri cartella**. Su Windows è `%LOCALAPPDATA%\whitenoise`.
- **Backup cifrati**: **Esegui il backup dei dati locali**, **Importa un backup** e **Ultimo backup**.

> **Prima di svuotare la cache o importare un backup:** svuotare la cache rimuove gli allegati salvati nella cache locale. Importare un backup sostituisce le impostazioni, le bozze, le emoji personalizzate e i temi su questo dispositivo. I backup non contengono le chiavi degli account, lo stato di cifratura dei gruppi o la cronologia dei messaggi. Conserva un backup separato dell'identità e leggi prima la [guida al recupero](/docs/using/recovery/linux).

Su Linux, la cartella dei dati può contenere solo una parte dei file dell'app. Le impostazioni possono trovarsi in una cartella di configurazione separata.

## Connessione

**Stato dei relay** mostra lo stato della connessione. **Relay in uscita pubblicati** e **Relay in entrata pubblicati** sono gli elenchi di relay che hai pubblicato. Puoi pubblicarli di nuovo con **Ripubblica elenchi relay**. I **Relay per il recupero degli eventi** servono ad aprire i link agli eventi Nostr. I relay delle chat sono distinti. Vedi [Relay](/docs/settings/relays).

La pagina include anche **Anteprime dei link**, **Siti affidabili per i link**, **Mappe delle posizioni**, **Apri le posizioni in**, **Apri eventi in** e **Apri patch git in**. Vedi [Controlli della privacy](/docs/using/privacy/linux).

**Proxy SOCKS5**: attiva **Usa un proxy SOCKS5**, inserisci un indirizzo IP numerico e una porta, scegli **Salva** e riavvia White Noise. **Usa nome utente e password** salva le credenziali nella cassaforte. Il proxy risolve i nomi dei relay, mentre i controlli sui server multimediali usano ancora il DNS locale. I browser esterni e le altre app non usano questa impostazione. Su Windows, neanche i controlli degli aggiornamenti la usano. Su Linux, i controlli degli aggiornamenti dell'AppImage sono disattivati mentre è configurato un proxy.

<a id="general--startup"></a>
<a id="advanced-ai-agents-and-about"></a>

## Avanzate

- **Log di audit** registra file di audit dei gruppi su questo dispositivo. È inizialmente disattivato. Vedi [Diagnostica](/docs/settings/linux/diagnostics).
- **Grafica**: **Renderer**. Se la finestra non viene visualizzata correttamente, prova OpenGL o CPU, poi riavvia White Noise.
- **Avvio**: **Avvia all'accesso**, **Avvia ridotto a icona nell'area di notifica**, **Chiudi nell'area di notifica** e **Ripristina l'ultima chat selezionata all'avvio**. L'avvio ridotto a icona ha effetto dal prossimo avvio. Con **Chiudi nell'area di notifica**, White Noise continua a funzionare nell'area di notifica quando chiudi la finestra.
- **Agenti IA** offre istruzioni di configurazione da fornire a un agente per usare un connettore. Leggi le istruzioni prima di incollarle in un agente che gestisci e di cui ti fidi. Contengono la chiave npub pubblica dell'account attivo e lasciano fuori la chiave segreta. White Noise non installa il connettore per te.
- **Sviluppatore**: **Modalità sviluppatore** aggiunge **Debug** e l'**Ispettore KP**. Non serve per inviare o ricevere messaggi normalmente.

Su Windows, **Avvia all'accesso** aggiunge una voce `WhiteNoise` ai programmi di avvio del tuo account utente. Se sposti la cartella portatile, disattiva e riattiva l'impostazione per aggiornare il percorso.

## Aiuto e informazioni

- **Assistenza**: **Contatta l'assistenza** apre una chat privata con l'assistenza di White Noise. **Scorciatoie da tastiera** elenca le scorciatoie.
- **Risoluzione dei problemi** contiene link per risolvere i problemi più comuni.
- La versione dell'app e **Aggiornamenti**. Su Windows e nell'AppImage, **Aggiornamenti** mostra lo stato degli aggiornamenti e il comando **Verifica ora**. L'AppImage offre anche **Scarica automaticamente gli aggiornamenti**. Gli altri pacchetti per Linux non mostrano comandi di aggiornamento. Vedi [Aggiorna White Noise](/docs/get-started/install/linux#keep-white-noise-up-to-date).
