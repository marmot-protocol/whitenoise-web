# Impostazioni di iOS

## Struttura delle impostazioni

La scheda del tuo profilo è in cima alle Impostazioni. Tocca la scheda o l'icona del codice QR accanto a essa per aprire **Condividi e connetti**. Accanto alla scheda compare un badge con un lucchetto quando questo dispositivo è pronto per le chat con crittografia quantum-safe. Tocca il badge per vedere una breve nota che lo conferma. Vedi [Crittografia quantum-safe](/docs/using/groups/ios#quantum-safe-encryption).

Sotto la scheda, **Aggiungi profilo** compare quando è connesso un solo profilo. Con più profili, **Cambia profilo** mostra fino a tre degli altri tuoi profili, con un badge +numero quando ne hai di più.

Le altre righe sono divise in quattro gruppi:

1. **Profilo**, **Chiavi del profilo** e **Dispositivi**
2. **Notifiche** e **Aspetto**
3. **Privacy e sicurezza**, **Data & Storage** (dati e archiviazione), **Relay** e **Agenti IA**
4. **Chatta con il supporto**, **Dona** e **Strumenti di sviluppo**

**Elimina profilo** ed **Esci** sono in fondo, seguiti dalla versione dell'app (White Noise · versione). Su iPad le Impostazioni si aprono nella barra laterale, mentre **Condividi e connetti** e **Dispositivi** si aprono nell'area principale.

<figure><a href="/docs/ios/settings.svg"><img src="/docs/ios/settings.svg" alt="Impostazioni di iOS con il profilo sintetico con il badge Quantum-safe e le impostazioni raggruppate tra cui Dispositivi, Data &amp; Storage e Agenti IA." loading="lazy" width="1206" height="2420" /></a><figcaption class="type-small">Impostazioni raggruppate per controlli dell'account e dell'app, con il badge Quantum-safe accanto al profilo sintetico. Seleziona l'immagine per ingrandirla.</figcaption></figure>

## Profili

- **Cambia profilo** ti permette di scegliere un profilo connesso o di aggiungerne uno nuovo.
- **Profilo** mostra il tuo Nome e il testo Informazioni, più un indirizzo Nostr verificato (un indirizzo come name@example.com). Tocca **Modifica** per cambiarli, poi **Fine** per salvare. Tocca **Riprova** se il salvataggio non riesce. Vedi [Profili](/docs/using/profiles/ios).
- Tocca la tua **scheda del profilo in cima alle Impostazioni**, o l'icona del codice QR accanto a essa, per aprire **Condividi e connetti**. **Condividi** mostra il tuo codice QR e le azioni di condivisione; **Connetti** inquadra il codice QR del profilo di un'altra persona. Non è una riga separata delle Impostazioni.
- **Chiavi del profilo** mostra il tuo `npub` pubblico e i controlli per il backup della chiave privata: **Backup con password** oppure **Backup senza password**. Mostrare o copiare la chiave privata richiede una conferma. Vedi [Identità e chiavi](/docs/settings/identity).
- **Dispositivi** elenca i dispositivi collegati a questo profilo e ne collega di nuovi. Vedi [Dispositivi](#devices).
- **Relay** ha Relay dell’account e Relay della posta in arrivo. Vedi [Relay](/docs/settings/relays).

## Dispositivi

Un dispositivo collegato riceve le tue chat e può leggere e inviare messaggi a tuo nome. Collega solo un dispositivo che stai configurando tu e che hai davanti. White Noise non ti contatta mai per chiederti di collegare un dispositivo o di confrontare delle emoji, quindi se qualcuno ti chiede di fare una di queste cose, è una truffa.

Apri **Impostazioni > Dispositivi**. **Questo dispositivo** è elencato per primo, poi **I tuoi altri dispositivi**. Ogni riga mostra il nome del dispositivo, l'app, quando è stato attivo l'ultima volta ed eventuali stati, come **Inattivo** o **Non visto da 30 giorni**. Se questo dispositivo non è ancora collegato, la schermata dice **Questo dispositivo non è collegato ad altri dispositivi.**

<figure><a href="/docs/ios/devices.svg"><img src="/docs/ios/devices.svg" alt="Impostazioni di Dispositivi con Aggiungi un nuovo dispositivo, Collega a un altro dispositivo, Accessi da controllare e Device Group Repair." loading="lazy" width="1206" height="2200" /></a><figcaption class="type-small">Dispositivi mostra le azioni di collegamento, Accessi da controllare e Device Group Repair. Nessun dispositivo è stato collegato durante la cattura. Seleziona l'immagine per ingrandirla.</figcaption></figure>

### Collega un nuovo dispositivo

Entrambi i dispositivi devono avere una versione aggiornata di White Noise ed essere online. Sul dispositivo che ha già le tue chat deve essere impostato un codice, altrimenti non può mostrare le emoji. Un profilo può avere fino a 20 dispositivi.

1. Sul nuovo dispositivo, installa White Noise e accedi con la chiave privata di questo profilo. Se il nuovo dispositivo è ancora nella prima configurazione, propone subito il collegamento; vedi [Collega questo iPhone](/docs/get-started/install/ios#link-this-iphone) e prosegui dal passaggio 3.
2. Sul nuovo dispositivo, apri **Impostazioni > Dispositivi**, tocca **Collega a un altro dispositivo**, poi tocca **Avvia collegamento**. La richiesta scade dopo 10 minuti.
3. Sul dispositivo che ha le tue chat, tocca il banner **Un dispositivo vuole collegarsi** nell'elenco delle chat, oppure la richiesta sotto **Richieste di collegamento** in **Impostazioni > Dispositivi**.
4. **L’hai avviato tu?** ti chiede di confermare che hai avviato tu il collegamento e che il nuovo dispositivo è davanti a te. Se entrambe le cose sono vere, tocca **Il nuovo dispositivo è con me**. Questo pulsante diventa disponibile dopo qualche secondo, o dopo un'attesa più lunga se sei in una telefonata.
5. Tocca il pulsante per mostrare le emoji e autenticati con Face ID, Touch ID o il codice.
6. Controlla che entrambi i dispositivi mostrino le stesse emoji, nello stesso ordine. Sul nuovo dispositivo, tocca **Corrispondono**.
7. Sul dispositivo che ha le tue chat, puoi cambiare il nome del nuovo dispositivo e gli interruttori **Aggiungi a tutte le mie chat** e **Trasferisci la cronologia chat**. Entrambi sono attivi per impostazione predefinita. Poi conferma che le emoji corrispondono per collegare il dispositivo.

Il nuovo dispositivo mostra allora **Dispositivo collegato**, e lì puoi dargli un nome con **Salva nome**. Le chat compaiono su di esso man mano che l'altro dispositivo lo aggiunge. Le chat che richiedono un aggiornamento si attivano quando tutti i loro partecipanti aggiornano White Noise. Vedi [Dispositivi collegati in una chat](/docs/using/groups/ios#linked-devices-in-a-chat).

**Aggiungi un nuovo dispositivo** in **Impostazioni > Dispositivi** mostra questi passaggi sul dispositivo che ha le tue chat e attende la richiesta. Se questo dispositivo è già collegato ad altri, collegarlo a un altro dispositivo lo sposta nell'elenco di quel dispositivo.

Se le emoji sono diverse, tocca **Non corrispondono**. I dispositivi non vengono collegati. Se non ti aspettavi emoji diverse, qualcun altro potrebbe avere la tua chiave privata.

Se non hai avviato tu una richiesta, o se qualcuno ti ha chiesto di approvarla, tocca **Non l’ho avviato io** o **Qualcuno mi ha chiesto di farlo**. White Noise interrompe il collegamento e segna quell'accesso come non tuo.

Se più dispositivi chiedono di collegarsi nello stesso momento, nessuno di essi può essere collegato. Annulla sul nuovo dispositivo e riprova.

### Modifica un dispositivo collegato

Tocca un dispositivo in **Impostazioni > Dispositivi** per aprirne i dettagli.

- **Nome**: i tuoi dispositivi vedono questo nome. Modificalo, poi tocca **Salva**.
- **Aggiungi a tutte le mie chat**: permette ai tuoi dispositivi di aggiungere questo alle chat di cui non fa ancora parte. Disattivarlo non lo rimuove da nessuna chat.
- **Trasferisci la cronologia chat**: gli invia i messaggi precedenti quando viene aggiunto a una chat.
- **Mantieni anche se inattivo**: impedisce ai tuoi dispositivi di rimuoverlo dopo un lungo periodo di assenza. Questo interruttore non viene mostrato per il dispositivo che stai usando.

I tuoi dispositivi segnano un dispositivo come **Inattivo** quando non ne hanno notizie da circa un mese. A meno che tu non tocchi **Mantieni questo dispositivo**, viene rimosso dopo circa tre mesi.

### Rimuovi un dispositivo

Rimuovere un dispositivo lo toglie dal tuo elenco dei dispositivi e da ogni chat da cui può essere rimosso, e il dispositivo smette di ricevere i messaggi in quelle chat. Un amministratore di una chat può rimuoverlo da qualsiasi chat che lo include ancora. Per usare di nuovo quel dispositivo devi accedere su di esso e collegarlo di nuovo.

Apri **Impostazioni > Dispositivi**, tocca il dispositivo, tocca **Rimuovi dispositivo**, poi conferma con **Rimuovi**.

Per il dispositivo che stai usando, esci con **Cancella dati locali** attivato. Vedi [Esci ed elimina il profilo](#sign-out-and-delete-profile).

Se un altro dei tuoi dispositivi rimuove questo, compare **Dispositivo scollegato**, e questo dispositivo smette di ricevere i messaggi di quel profilo. Tocca **Rimuovi da questo dispositivo** per eliminare qui i dati di questo profilo, oppure **Più tardi**.

### Controlla gli accessi

**Accessi da controllare** elenca gli accessi a questo profilo che questo dispositivo non riconosce. Tocca **Controlla ora** per cercare di nuovo.

- Se un accesso è tuo, toccalo oppure scegli nel suo menu delle azioni l'opzione per confermare e collegare il dispositivo. Poi segui i passaggi su quel dispositivo.
- **Non ora** lo lascia per dopo.
- **Non ero io** chiede **Segnare l’accesso come non tuo?**. I tuoi dispositivi rifiuteranno allora di collegare quell'accesso e ti avviseranno al riguardo. È difficile da annullare, quindi usalo solo se non hai effettuato tu quell'accesso.
- **No, ricomincia da zero** smette di chiedere degli accessi precedenti. Dopo, su questo dispositivo compaiono solo le chat a cui vieni invitato da quel momento in poi. Puoi comunque collegarlo più tardi a uno degli altri tuoi dispositivi.

Se compare **Qualcun altro potrebbe avere la tua chiave privata**, White Noise ha rilevato attività del tuo profilo che non è riuscito ad attribuire ai tuoi dispositivi. Chiunque abbia la tua chiave privata può usare il tuo profilo. Vedi [Identità e chiavi](/docs/settings/identity).

### Risolvi i problemi di collegamento

- **Questo dispositivo non è sincronizzato** significa che questo dispositivo non riesce più a mettersi in pari con gli altri tuoi dispositivi. Tocca **Reimposta e collega di nuovo**, poi collegalo di nuovo a un altro dispositivo.
- Sotto **Device Group Repair** (riparazione del gruppo dei dispositivi), **Reset Device Group** (reimposta il gruppo dei dispositivi) scarta solo la copia, presente su questo dispositivo, del gruppo nascosto che collega i tuoi dispositivi. Non ti disconnette, non elimina le chat e non rimuove le tue chiavi. Dopo, collega di nuovo i tuoi dispositivi.

## Aspetto

| Controllo | Effetto |
|---|---|
| Tema | Segui l'aspetto del dispositivo, oppure usa sempre un tema chiaro o scuro. |
| Densità | Scegli una spaziatura **Compatta**, **Standard** o **Ampia**. |
| Lingua | **Sistema** segue la lingua del tuo dispositivo. Le altre scelte aggiornano subito White Noise. |
| Reazione al doppio tocco | Scegli l'emoji inviata quando tocchi due volte un messaggio. Il valore predefinito è 👍. |
| Tieni premuto per dettare | Su iOS 26 o successivo, tieni premuto il campo del messaggio con la tastiera nascosta e rilascia per inviare il testo riconosciuto. Attivo per impostazione predefinita; la sezione **Dettatura** mostra anche lo stato di **Modello vocale** e **Scarica modello vocale** quando serve. |

Invio aggiunge una nuova riga; in questa build non c'è un interruttore **Il tasto Invio invia**. Le anteprime dei link sono state spostate in **Privacy e sicurezza**; vedi [Privacy e sicurezza](#privacy--security). La dettatura trascrive il parlato su questo dispositivo senza salvare né inviare il suo audio, ma iOS può scaricare un modello vocale da Apple. Vedi [Tieni premuto per dettare](/docs/using/messages/ios#hold-to-dictate) per l'annullamento, il blocco, le lingue supportate e il comportamento di invio al rilascio.

<figure><a href="/docs/ios/appearance.svg"><img src="/docs/ios/appearance.svg" alt="Impostazioni di Aspetto con Tema, Densità, Lingua, Reazione al doppio tocco e Dettatura." loading="lazy" width="1206" height="2280" /></a><figcaption class="type-small">Aspetto controlla Tema, Densità, Lingua, Reazione al doppio tocco e Dettatura. Seleziona l'immagine per ingrandirla.</figcaption></figure>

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

Apri **Impostazioni > Data & Storage** (dati e archiviazione). Sostituisce le righe separate Utilizzo dati e Gestisci spazio.

- **Chat Attachments** (allegati delle chat): scegli le persone le cui foto, audio, video e file si scaricano automaticamente: **Disattivato**, **Contacts** (contatti: le persone che segui e le chat dirette accettate) o **Accepted Chats** (chat accettate: i contatti, più tutte le chat e i gruppi accettati). Il valore predefinito è **Accepted Chats**, oppure **Disattivato** mentre la modalità di isolamento (Lockdown Mode) di iOS è attiva. Puoi sempre toccare un contenuto multimediale per scaricarlo. La stessa impostazione compare in **Privacy e sicurezza**.
- **Download automatico**: imposta Foto, Audio, Video e File su **Mai**, **Solo Wi-Fi** oppure **Wi-Fi e cellulare**. Solo Wi-Fi esclude gli hotspot personali e la modalità Dati ridotti. Queste righe mostrano Disattivato e non si possono modificare mentre **Chat Attachments** è su **Disattivato**. **Ripristina le impostazioni di download automatico** compare dopo aver cambiato i valori predefiniti.
- **Qualità dei media inviati**: sotto **Media inviati**, scegli **Standard** oppure **Alta** per **Foto e messaggi vocali**. I metadati identificativi delle foto, compresa la posizione, vengono rimossi a entrambi i livelli. I video mantengono la qualità originale, ma prima dell'invio ne vengono rimossi i metadati di posizione, dispositivo e data, anche se questa schermata dice che i video vengono inviati invariati.
- **Gestisci spazio**: sotto **Storage** (spazio). Vedi [Gestisci spazio](#manage-storage).

Il caricamento automatico delle GIF remote ora si imposta in **Privacy e sicurezza**; vedi [Privacy e sicurezza](#privacy--security). La build esaminata non offre più la vecchia schermata delle impostazioni **Archiviazione download**.

## Gestisci spazio

Apri **Impostazioni > Data & Storage** (dati e archiviazione), poi tocca **Gestisci spazio** sotto **Storage** (spazio). Mostra ciò che questo profilo conserva su questo dispositivo sotto **Spazio utilizzato**. Gli altri profili sono conteggiati separatamente.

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
| Chat Avatars (avatar delle chat) | Sotto **Media & External Content** (contenuti multimediali ed esterni), sceglie di chi si scaricano automaticamente le foto del profilo e quando le immagini dei profili e dei gruppi compaiono senza un tocco. I profili bloccati e gli inviti non accettati restano nascosti. |
| Chat Attachments (allegati delle chat) | Sceglie le persone le cui foto, audio, video e file seguono le tue impostazioni di Download automatico in **Data & Storage**. |
| Link Previews (anteprime dei link) | Sceglie le persone le cui anteprime dei link si caricano automaticamente nelle chat. Caricare un'anteprima condivide il tuo indirizzo IP con il sito collegato e con chi ospita l'immagine. |
| Remote GIFs (GIF remote) | Sceglie le persone le cui GIF si caricano automaticamente. Caricare una GIF condivide con GIPHY il tuo indirizzo IP e la GIF richiesta. Se la riga è su Disattivato, tocca una GIF per caricarla. |
| Utenti bloccati | Elenca le persone che hai bloccato. Vedi sotto. |
| Informativa sulla privacy | Apre l'informativa sulla privacy di White Noise. |
| Diagnostica e miglioramenti | Mostra un riepilogo della tua scelta di condivisione e apre i controlli della diagnostica. Vedi [Diagnostica di iOS](/docs/settings/ios/diagnostics). |
| Cancella i dati dell’app | Sotto **Dati del dispositivo**, disconnette ogni profilo e rimuove tutti i dati di White Noise da questo iPhone. |

Ogni riga di **Media & External Content** offre **Disattivato**, **Contacts** o **Accepted Chats**. I contatti sono le persone che segui e le chat dirette accettate. Negli inviti in sospeso, i contenuti si caricano solo quando li tocchi. Tutte e quattro le righe hanno come valore predefinito **Accepted Chats**, oppure **Disattivato** mentre la modalità di isolamento di iOS è attiva. Una scelta che fai resta valida sia con la modalità di isolamento attiva sia senza. **Reset to Defaults** (ripristina i valori predefiniti) compare dopo che ne modifichi una. Vedi [Modalità di isolamento](/docs/using/privacy/ios#lockdown-mode).

> **Attenzione:** Cancella i dati dell’app è permanente. Rimuove da questo iPhone ogni profilo e tutte le chat, i contenuti multimediali, le bozze, le chiavi e le impostazioni locali. Per continuare, devi inserire esattamente tre parole di conferma. Esegui prima il backup della chiave privata di ogni profilo. Prima di cancellare, segui [Importare un backup cifrato](/docs/settings/identity#encrypted-backup-import) e verifica di poter recuperare ogni chiave. Se la cancellazione si ferma a metà, annota l'errore. Riprova o avvia il ripristino solo se l’app ti offre l’opzione; altrimenti contatta l'assistenza prima di eliminare l'app o di riprovare.

**Utenti bloccati**: bloccare nasconde i messaggi della persona e ti impedisce di scriverle nelle chat dirette, e la cronologia esistente viene mantenuta. L'elenco mostra solo le iniziali e non carica le immagini del profilo. Se sblocchi qualcuno, i suoi messaggi compaiono di nuovo e puoi scrivergli. Quando blocchi qualcuno dal suo profilo, **Blocca e segnala** avvisa anche il team di White Noise. Vedi [Privacy](/docs/using/privacy/ios).

## Agenti IA

Il tuo agente gira sul tuo computer o server come account Marmot separato, e qui ci chatti come con qualsiasi contatto. Usa solo un agente che gestisci tu e di cui ti fidi.

1. Sotto **Prompt di configurazione**, tocca **Prompt di configurazione dell'agente** per mostrare il prompt, oppure tocca il pulsante di copia per copiarlo.
2. Incolla il prompt nel tuo agente. Include il tuo npub, cioè la tua chiave pubblica. La tua chiave privata resta fuori dal prompt.
3. L'agente spiega come funziona e chiede la tua approvazione prima di modificare qualsiasi cosa.
4. Quando l'agente condivide il suo npub, aggiungilo come contatto da **Nuova chat** e inizia a chattare.

**Agenti supportati** elenca gli agenti con cui funziona il prompt. **Configurazione manuale** mostra il tuo npub con un pulsante di copia e rimanda alla **Documentazione del connettore per agenti**.

<figure><a href="/docs/ios/ai-agents.svg"><img src="/docs/ios/ai-agents.svg" alt="Impostazioni di Agenti IA con Informazioni sugli agenti IA, il Prompt di configurazione dell'agente e Agenti supportati." loading="lazy" width="1206" height="2380" /></a><figcaption class="type-small">Agenti IA contiene il Prompt di configurazione dell'agente e l'elenco Agenti supportati. Seleziona l'immagine per ingrandirla.</figcaption></figure>

## Supporto e donazioni

- **Chatta con il supporto** apre la tua chat con l'assistenza di White Noise. Se non riesce, tocca **Riprova**.
- **Dona** sostiene la Internet Privacy Foundation (IPF). Puoi donare **Una tantum** oppure **Mensile**. La schermata può mostrare l'attività di fatturazione recente, tutti i Pagamenti, le fatture e **Gestisci la donazione mensile**, e ti dice quando Apple Pay non è disponibile. Se l'accesso alla cronologia delle donazioni non è più disponibile su questo dispositivo, una nuova donazione non ripristinerà i pagamenti precedenti.

## Strumenti di sviluppo

Gli **Strumenti di sviluppo** servono solo per lo sviluppo e i test. L'interruttore **Strumenti di sviluppo** attiva strumenti tecnici per questo profilo.

- **Demo per la revisione dell’app** crea Johnny Appleseed come secondo profilo e pubblica attraverso i tuoi relay veri eventi di profilo, KeyPackage, gruppo e messaggio. **Cancella la configurazione salvata della demo** lascia al loro posto i profili e gli eventi già pubblicati.
- **Modalità debug chat** aggiunge dettagli tecnici alle conversazioni. **Simulate Lockdown Mode** (simula la modalità di isolamento) applica su questo dispositivo, a scopo di test, le impostazioni predefinite della modalità di isolamento per contenuti multimediali, avatar, anteprime dei link e GIF.
- **Pacchetti chiavi** contrassegna ogni chiave pubblicata come **Quantum-safe** o **Classica**. Qui ci sono anche **Diagnostica di avvio** e **Gruppi in quarantena**. In Gruppi in quarantena, **Riprova ripristino** mantiene al loro posto la tua cronologia e la convalida, e la tua appartenenza al gruppo resta invariata.
- **Log diagnostici** ti permette di esportare i log di audit. Vedi [Diagnostica di iOS](/docs/settings/ios/diagnostics).

## Esci ed elimina il profilo

Entrambe le azioni si trovano in fondo alla schermata principale delle Impostazioni e si applicano al profilo attivo.

- **Esci** apre una finestra. Con **Cancella dati locali** disattivato, il tuo profilo e le tue chat restano su questo dispositivo; tocca **Esci**. Con l'opzione attiva, le chat, i contenuti multimediali e la chiave segreta di questo profilo vengono cancellati da questo dispositivo. Se hai dispositivi collegati, questi mantengono le chat di cui fanno parte e completano la rimozione di questo dispositivo da quelle chat, mentre abbandoni tutte le altre chat. Senza dispositivi collegati, abbandoni i tuoi gruppi. Scrivi il nome del profilo sotto **Nome del profilo**, poi tocca **Esci ed elimina i dati**. Se l'uscita non riesce, la finestra dice Impossibile uscire. Riprova.
- **Elimina profilo** ti fa uscire e rimuove in modo permanente da questo dispositivo le chat, i contenuti multimediali, le bozze, la chiave segreta e le impostazioni locali di questo profilo. Se hai dispositivi collegati, questi mantengono le chat di cui fanno parte e completano la rimozione di questo dispositivo da quelle chat, mentre abbandoni tutte le altre chat. Senza dispositivi collegati, abbandoni i tuoi gruppi. Gli altri tuoi profili non sono toccati. Scrivi il nome del profilo sotto **Nome del profilo** per abilitare il pulsante. Se non riesce, la schermata dice Impossibile eliminare il profilo.

Le copie dei messaggi e delle informazioni del profilo conservate da altre persone o da relay indipendenti possono restare. Tieni aperto White Noise finché la pulizia non è terminata. Abbandonare le chat può richiedere fino a un minuto; con i dispositivi collegati, gli altri tuoi dispositivi completano la rimozione di questo in circa 30 secondi. Controlla **Dettagli della pulizia** se una parte della pulizia non è stata completata. Può anche indicare che non è stato possibile raggiungere gli altri tuoi dispositivi: in quel caso potrebbero continuare a elencare questo dispositivo finché non lo rimuovi da uno di essi. Se sono connessi altri profili, scegline uno per continuare; altrimenti usa **Accedi**. Un profilo salvato sotto **Pronto per accedere** richiede comunque la sua chiave privata.

Leggi [Identità e chiavi](/docs/settings/identity) prima di usare una delle due.

## Differenze tra iOS e Android

| Argomento | iOS | Android |
|---|---|---|
| Tema | Dispositivo, chiaro o scuro | Aggiunge AMOLED, colore azione e colori dei fumetti |
| Tasto Invio | Invio aggiunge una nuova riga | Scelta del comportamento del tasto Invio, e Maiusc+Invio aggiunge sempre una nuova riga |
| Dettatura | Tieni premuto il campo del messaggio su iOS 26+; interruttore e stato del modello in Aspetto | Impostazioni di dettatura separate |
| Emoji personalizzate e sticker | Menu **+** del campo del messaggio, con set di emoji e pacchetti di sticker | Controlli e impostazioni separati |
| Cartelle, lettura ad alta voce e traduzione | **Leggi ad alta voce** è nelle azioni del messaggio (nessuna schermata di impostazioni separata); nessuna impostazione per cartelle o traduzione | Schermate di impostazioni separate |
| Privacy dello schermo | Nascondi contenuti sensibili, e gli screenshot funzionano comunque | Sicurezza dello schermo blocca gli screenshot |
| Blocco dell'app | Face ID/Touch ID/codice, con ritardo del Blocco automatico | Blocco schermo del dispositivo, con Blocco automatico |
| Rimozione dei dati | Esci (con Cancella dati locali facoltativo) ed Elimina profilo nelle Impostazioni, Cancella i dati dell’app in Privacy e sicurezza | Esci ed Esci & cancella in Chiavi del profilo |
| Segnalazioni di bug | Chatta con il supporto | Segnala un bug (GitHub pubblico) e Chatta con l'assistenza |
| Donazioni | Nell'app, una tantum o mensili | Apre una pagina di donazione |
