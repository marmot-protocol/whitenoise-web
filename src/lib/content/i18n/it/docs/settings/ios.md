# Impostazioni di iOS

## Struttura delle impostazioni

In alto, le Impostazioni mostrano il tuo profilo e fino a tre altri profili connessi, con un badge +numero quando ne hai di più. Qui ci sono anche **Cambia profilo** e **Aggiungi profilo**. In fondo alla schermata ci sono **Elimina profilo** ed **Esci**, e lì compare anche la versione dell'app (White Noise · versione).

<figure><a href="/docs/ios/settings.svg"><img src="/docs/ios/settings.svg" alt="Impostazioni di iOS con il profilo di esempio e le sezioni principali." loading="lazy" width="1206" height="2240" /></a><figcaption class="type-small">Il tuo profilo e Aggiungi profilo compaiono sopra le impostazioni principali. Questo esempio ha un solo profilo connesso. Seleziona l'immagine per ingrandirla.</figcaption></figure>

## Profili

- **Cambia profilo** ti permette di scegliere un profilo connesso o di aggiungerne uno nuovo.
- **Profilo** mostra il tuo Nome e il testo Informazioni, più un indirizzo Nostr verificato (un indirizzo come name@example.com). Tocca **Modifica** per cambiarli, poi **Fine** per salvare. Tocca **Riprova** se il salvataggio non riesce. Vedi [Profili](/docs/using/profiles/ios).
- Tocca la tua **scheda del profilo in cima alle Impostazioni** per aprire **Condividi e connetti**. **Condividi** mostra il tuo codice QR e le azioni di condivisione; **Connetti** inquadra il codice QR del profilo di un'altra persona. Non è una riga separata delle Impostazioni.
- **Chiavi del profilo** mostra il tuo `npub` pubblico e i controlli per il backup della chiave privata: **Backup con password** oppure **Backup senza password**. Mostrare o copiare la chiave privata richiede una conferma. Vedi [Identità e chiavi](/docs/settings/identity).
- **Relay** ha Relay dell’account e Relay della posta in arrivo. Vedi [Relay](/docs/settings/relays).

## Aspetto

| Controllo | Effetto |
|---|---|
| Tema | Segui l'aspetto del dispositivo, oppure usa sempre un tema chiaro o scuro. |
| Densità | Scegli una spaziatura **Compatta**, **Standard** o **Ampia**. |
| Lingua | **Sistema** segue la lingua del tuo dispositivo. Le altre scelte aggiornano subito White Noise. |
| Mostra anteprime dei link | Mostra il titolo e l'immagine dei link nelle chat. Caricare un'anteprima rivela il tuo indirizzo IP al sito collegato e al sito che ospita la sua immagine. |
| Tieni premuto per dettare | Su iOS 26 o successivo, tieni premuto il campo del messaggio con la tastiera nascosta e rilascia per inviare il testo riconosciuto. Attivo per impostazione predefinita; la sezione **Dettatura** mostra anche lo stato di **Modello vocale** e **Scarica modello vocale** quando serve. |

Invio aggiunge una nuova riga; in questa build non c'è un interruttore **Il tasto Invio invia**. La dettatura trascrive il parlato su questo dispositivo senza salvare né inviare il suo audio, ma iOS può scaricare un modello vocale da Apple. Vedi [Tieni premuto per dettare](/docs/using/messages/ios#hold-to-dictate) per l'annullamento, il blocco, le lingue supportate e il comportamento di invio al rilascio.

<figure><a href="/docs/ios/appearance.svg"><img src="/docs/ios/appearance.svg" alt="Impostazioni di Aspetto con tema Sistema, densità Standard, Lingua e Mostra anteprime dei link disattivato." loading="lazy" width="1206" height="2280" /></a><figcaption class="type-small">Scegli qui tema, densità e lingua. Le anteprime dei link sono disattivate; la sezione Dettatura segue più in basso. Seleziona l'immagine per ingrandirla.</figcaption></figure>

<figure><a href="/docs/ios/dictation.svg"><img src="/docs/ios/dictation.svg" alt="Impostazioni della dettatura con Tieni premuto per dettare attivo, Modello vocale Pronto e istruzioni per rilasciare e inviare, scorrere verso l'alto per bloccare o a sinistra per annullare." loading="lazy" width="1206" height="780" /></a><figcaption class="type-small">Aspetto include Tieni premuto per dettare e Modello vocale su iOS 26 o successivo. Pronto è lo stato del modello riportato dal simulatore, non una trascrizione vocale verificata. Seleziona l'immagine per ingrandirla.</figcaption></figure>

## Notifiche

| Controllo | Effetto |
|---|---|
| Notifiche locali | Sotto **Profilo attuale**, crea notifiche dei messaggi su questo iPhone per questo profilo. Senza Native Push, possono arrivare solo quando White Noise è attivo. |
| Native Push | Sotto **Profilo attuale**, usa un segnale di risveglio generico per controllare in background se ci sono nuovi messaggi. I dettagli dei messaggi restano su questo iPhone. |
| Menzioni nelle chat silenziate | Ricevi una notifica quando qualcuno ti menziona in una chat silenziata, comprese le chat impostate su Niente. Si applica a tutti i profili su questo dispositivo. |
| Anteprima delle notifiche | Sotto **Tutti i profili su questo dispositivo**, controlla quante informazioni sul messaggio mostra una notifica. Vedi le modalità qui sotto. |

| Modalità di anteprima | Esempio per un messaggio in una chat di gruppo |
|---|---|
| Mittente e messaggio | Captain Acorn: Porta degli snack di riserva. |
| Solo mittente | Captain Acorn ha inviato un messaggio |
| Generico | Formulazione generica che omette il mittente e il messaggio |

Se le notifiche sono disattivate, tocca **Consenti notifiche** oppure **Apri Impostazioni**, come offerto, e consentile nelle Impostazioni di iOS. I controlli di anteprima e menzioni richiedono che Notifiche locali sia attivo e autorizzato. **Riprova** sotto Native Push ritenta una configurazione push incompleta. Quando Strumenti di sviluppo è attivo compare una sezione Sviluppatore. Vedi [Notifiche](/docs/using/notifications/ios).

## Utilizzo dati

- **Download automatico**: imposta Foto, Audio, Video e File su **Mai**, **Solo Wi-Fi** oppure **Wi-Fi e cellulare**. Solo Wi-Fi esclude gli hotspot personali e la modalità Dati ridotti. **Ripristina le impostazioni di download automatico** compare dopo aver cambiato i valori predefiniti.
- **Carica automaticamente le GIF remote**: quando è attivo, aprire una conversazione può comunicare a GIPHY il tuo indirizzo IP e quale GIF è stata richiesta. Quando è disattivato, le GIF ricevute si caricano solo quando le tocchi.
- **Qualità dei media inviati**: scegli **Standard** oppure **Alta** per **Foto e messaggi vocali**. I metadati identificativi delle foto vengono rimossi a entrambi i livelli. I video vengono inviati invariati; controlla tu stesso che non contengano dettagli identificativi.

La build esaminata non offre più la vecchia schermata delle impostazioni **Archiviazione download**.

## Gestisci spazio

**Gestisci spazio** mostra ciò che questo profilo conserva su questo dispositivo sotto **Spazio utilizzato**. Gli altri profili sono conteggiati separatamente.

- **Conserva media**: conserva gli allegati **Per sempre**, oppure per **1 anno**, **6 mesi** o **30 giorni**. Con un periodo più breve, gli allegati che hanno già superato il periodo vengono rimossi subito. Gli altri vengono rimossi allo scadere di quel periodo.
- **Cache**: **Svuota cache** rimuove le immagini di profili e gruppi scaricate. Si scaricano di nuovo quando ti servono.
- **Libera spazio**: **Allegati più grandi** elenca gli allegati per dimensione, e **Rimuovi allegati meno recenti** rimuove gli allegati più vecchi dell'età che scegli. Apri una chat sotto **Chat** per toccare **Rimuovi tutti gli allegati** o rimuovere quelli più vecchi solo da quella chat. Scorri verso sinistra su un allegato per rimuoverlo.

I messaggi continuano a mostrare gli allegati rimossi dal dispositivo, e puoi scaricarli di nuovo finché sono ancora disponibili.

Vedi [Contenuti multimediali](/docs/using/media/ios).

## Privacy e sicurezza

| Controllo | Effetto |
|---|---|
| Nascondi contenuti sensibili | Nasconde il contenuto dell'app nel selettore delle app, e mentre iOS rileva la registrazione o la condivisione dello schermo. Gli screenshot normali funzionano comunque. |
| Richiedi Face ID / Touch ID / Optic ID / codice | Blocca White Noise quando esci. L'etichetta dell'interruttore indica il metodo disponibile, e il codice del tuo dispositivo funziona quando l'autenticazione biometrica non è disponibile. Imposta prima un codice sul dispositivo. |
| Blocco automatico | Compare mentre il blocco è attivo. Scegli subito, dopo 1 minuto, dopo 5 minuti o dopo 15 minuti. |
| Diagnostica e miglioramenti | Mostra un riepilogo della tua scelta di condivisione e apre i controlli della diagnostica. Vedi [Diagnostica di iOS](/docs/settings/ios/diagnostics). |
| Utenti bloccati | Elenca le persone che hai bloccato. Vedi sotto. |
| Cancella i dati dell’app | Disconnette ogni profilo e rimuove tutti i dati di White Noise da questo iPhone. |
| Informativa sulla privacy | Apre l'informativa sulla privacy di White Noise. |

> **Attenzione:** Cancella i dati dell’app è permanente. Rimuove da questo iPhone ogni profilo e tutte le chat, i contenuti multimediali, le bozze, le chiavi e le impostazioni locali. Per continuare, devi inserire esattamente tre parole di conferma. Esegui prima il backup della chiave privata di ogni profilo. Prima di cancellare, segui [Importare un backup cifrato](/docs/settings/identity#encrypted-backup-import) e verifica di poter recuperare ogni chiave. Se la cancellazione si ferma a metà, annota l'errore. Riprova o avvia il ripristino solo se l’app ti offre l’opzione; altrimenti contatta l'assistenza prima di eliminare l'app o di riprovare.

**Utenti bloccati**: bloccare nasconde i messaggi della persona e ti impedisce di scriverle nelle chat dirette, e la cronologia esistente viene mantenuta. Se sblocchi qualcuno, i suoi messaggi compaiono di nuovo e puoi scrivergli. Quando blocchi qualcuno dal suo profilo, **Blocca e segnala** avvisa anche il team di White Noise. Vedi [Privacy](/docs/using/privacy/ios).

## Agenti IA

Il tuo agente gira sul tuo computer o server come account Marmot separato, e qui ci chatti come con qualsiasi contatto. La schermata ha un elenco **Connettori** e **Configurazione manuale**. Qui c'è anche la **Documentazione del connettore per agenti**. Ogni prompt include il tuo npub, cioè la tua chiave pubblica, e la tua chiave privata resta fuori da ogni prompt. L'agente deve spiegare il connettore e chiedere la tua approvazione prima di installare qualsiasi cosa. Usa solo un agente che gestisci tu e di cui ti fidi.

## Supporto e donazioni

- **Chatta con il supporto** apre la tua chat con l'assistenza di White Noise. Se non riesce, tocca **Riprova**.
- **Dona** sostiene la Internet Privacy Foundation (IPF). Puoi donare **Una tantum** oppure **Mensile**. La schermata può mostrare l'attività di fatturazione recente, tutti i Pagamenti, le fatture e **Gestisci la donazione mensile**, e ti dice quando Apple Pay non è disponibile. Se l'accesso alla cronologia delle donazioni non è più disponibile su questo dispositivo, una nuova donazione non ripristinerà i pagamenti precedenti.

## Strumenti di sviluppo

Gli **Strumenti di sviluppo** servono solo per lo sviluppo e i test. L'interruttore **Strumenti di sviluppo** attiva strumenti tecnici per questo profilo.

- **Demo per la revisione dell’app** crea Johnny Appleseed come secondo profilo e pubblica attraverso i tuoi relay veri eventi di profilo, KeyPackage, gruppo e messaggio. **Cancella la configurazione salvata della demo** lascia al loro posto i profili e gli eventi già pubblicati.
- **Modalità debug** aggiunge dettagli tecnici alle conversazioni. Qui sono elencati anche **Eventi di debug** e **Diagnostica di avvio**.
- Qui ci sono anche **Pacchetti chiavi** e **Gruppi in quarantena**. In Gruppi in quarantena, **Riprova ripristino** mantiene al loro posto la tua cronologia e la convalida, e la tua appartenenza al gruppo resta invariata.
- **Log diagnostici** ti permette di esportare i log di audit. Vedi [Diagnostica di iOS](/docs/settings/ios/diagnostics).

## Esci ed elimina il profilo

Entrambe le azioni si trovano in fondo alla schermata principale delle Impostazioni e si applicano al profilo attivo.

- **Esci** apre una finestra. Con **Cancella dati locali** disattivato, il tuo profilo e le tue chat restano su questo dispositivo; tocca **Esci**. Con l'opzione attiva, le chat, i contenuti multimediali e la chiave segreta di questo profilo vengono cancellati da questo dispositivo e abbandoni i tuoi gruppi. Scrivi il nome del profilo sotto **Nome del profilo**, poi tocca **Esci ed elimina i dati**. Se l'uscita non riesce, la finestra dice Impossibile uscire. Riprova.
- **Elimina profilo** ti fa uscire e rimuove in modo permanente da questo dispositivo le chat, i contenuti multimediali, le bozze, la chiave segreta e le impostazioni locali di questo profilo. Abbandoni i tuoi gruppi, e gli altri tuoi profili non sono toccati. Scrivi il nome del profilo sotto **Nome del profilo** per abilitare il pulsante. Se non riesce, la schermata dice Impossibile eliminare il profilo.

Le copie dei messaggi e delle informazioni del profilo conservate da altre persone o da relay indipendenti possono restare. La pulizia può richiedere fino a un minuto: tieni aperto White Noise finché non ha finito. Controlla **Dettagli della pulizia** se una parte della pulizia non è stata completata. Se sono connessi altri profili, scegline uno per continuare; altrimenti usa **Accedi**. Un profilo salvato sotto **Pronto per accedere** richiede comunque la sua chiave privata.

Leggi [Identità e chiavi](/docs/settings/identity) prima di usare una delle due.

## Differenze tra iOS e Android

| Argomento | iOS | Android |
|---|---|---|
| Tema | Dispositivo, chiaro o scuro | Aggiunge AMOLED, colore azione e colori dei fumetti |
| Tasto Invio | Invio aggiunge una nuova riga | Scelta del comportamento del tasto Invio, e Maiusc+Invio aggiunge sempre una nuova riga |
| Dettatura | Tieni premuto il campo del messaggio su iOS 26+; interruttore e stato del modello in Aspetto | Impostazioni di dettatura separate |
| Emoji personalizzate e sticker | Menu **+** del campo del messaggio, con set di emoji e pacchetti di sticker | Controlli e impostazioni separati |
| Cartelle, lettura ad alta voce e traduzione | Nessuna impostazione corrispondente su iOS | Schermate di impostazioni separate |
| Privacy dello schermo | Nascondi contenuti sensibili, e gli screenshot funzionano comunque | Sicurezza dello schermo blocca gli screenshot |
| Blocco dell'app | Face ID/Touch ID/codice, con ritardo del Blocco automatico | Blocco schermo del dispositivo, con Blocco automatico |
| Rimozione dei dati | Esci (con Cancella dati locali facoltativo) ed Elimina profilo nelle Impostazioni, Cancella i dati dell’app in Privacy e sicurezza | Esci ed Esci & cancella in Chiavi del profilo |
| Segnalazioni di bug | Chatta con il supporto | Segnala un bug (GitHub pubblico) e Chatta con l'assistenza |
| Donazioni | Nell'app, una tantum o mensili | Apre una pagina di donazione |
