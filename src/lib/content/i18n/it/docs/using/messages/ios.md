# Messaggi

Avvia chat e invia testo, emoji personalizzate, sticker, messaggi vocali, profili e sondaggi.

## Avviare una chat

1. Nell'elenco delle chat, tocca **Nuovo messaggio** per aprire la schermata della nuova chat.
2. Cerca una persona o tocca **Scansiona codice QR**, e tieni presente che un indirizzo confermato mostra **Verificato**.
3. Scegli la persona e, se hai già delle chat con lei, scegline una per continuare oppure tocca **Inizia una nuova conversazione**.

Una nuova chat mostra **Invia il primo messaggio per iniziare.** In un gruppo che mostra **Solo tu sei qui**, tocca **Aggiungi membri**. Se qualcuno non è ancora su White Noise, tocca **Invita su White Noise**, poi **Condividi invito**.

## Scrivere e inviare

Tocca il campo del messaggio per scrivere, poi tocca **Invia**. Invio va a capo. Per rispondere, scegli **Rispondi** dalle azioni del messaggio; sopra il campo compare un'anteprima della risposta, e **Annulla risposta** la rimuove. Per foto, video, GIF e file, vedi [Contenuti multimediali e download](/docs/using/media/ios).

Se il testo è troppo lungo per essere inviato, il campo messaggio mostra quanti caratteri togliere, per esempio **12 caratteri in eccesso**. Accorcia il messaggio, poi invialo.

I messaggi possono includere la formattazione Markdown. Un blocco di codice in un messaggio ha un pulsante **Copia** che ne copia il codice.

### Tieni premuto per dettare

Su **iOS 26 o versioni successive**, puoi trasformare la voce in un messaggio di testo senza aprire la tastiera. È diverso dall'inviare una registrazione della tua voce.

> **Il rilascio invia:** quando smetti di tenere premuto, l’app invia il testo riconosciuto insieme a testo, allegati o risposte già presenti nel campo messaggio. Per rivederlo prima di inviare, tocca invece per scrivere. Scorri a sinistra durante la pressione per annullare.

1. Con la tastiera nascosta, tocca e tieni premuto il campo con l'etichetta **Tocca per scrivere, tieni premuto per dettare**, e consenti l'accesso al microfono se richiesto.
2. Parla mentre tieni premuto il campo. Per continuare la dettatura senza tenere premuto lo schermo, scorri verso l’alto per bloccarla.
3. Rilascia per inviare, oppure, dopo il blocco, tocca **Invia**. **Annulla dettatura** scarta la dettatura. Tenendo premuto, puoi dettare al massimo per due minuti.

<figure><a href="/docs/ios/composer.svg"><img src="/docs/ios/composer.svg" alt="Campo messaggio di iOS con il più, Tocca per scrivere, tieni premuto per dettare, e la forma d'onda del messaggio vocale." loading="lazy" width="1206" height="220" /></a><figcaption class="type-small">Tocca il campo del messaggio per scrivere, oppure tienilo premuto con la tastiera nascosta per dettare. Quando rilasci il campo, l’app invia il testo della dettatura completata. Questa immagine mostra il controllo inattivo, non una trascrizione. Seleziona l'immagine per ingrandirla.</figcaption></figure>

Il testo riconosciuto resta nella bozza quando il riconoscimento si ferma in anticipo, quando stai modificando un messaggio o quando il campo messaggio cambia durante la pressione. Controllalo, poi invialo o salvalo tu stesso. **La dettatura si è interrotta prima del previsto** ti chiede di controllare il messaggio prima di inviarlo. Se quando rilasci gli allegati nella bozza sono ancora in preparazione, compare **Messaggio non ancora inviato**; invia il messaggio quando sono pronti.

In **Impostazioni > Aspetto > Dettatura**, **Tieni premuto per dettare** è attivo per impostazione predefinita. **Modello vocale** mostra se il modello è pronto; usa **Scarica modello vocale** se offerto. iOS potrebbe dover prima scaricare un modello da Apple. Attendi che finisca, poi riprova. Non tutte le lingue sono supportate; la funzione non è offerta sulle versioni di iOS meno recenti.

Il parlato viene trascritto su questo dispositivo. L'audio della dettatura non viene salvato né inviato; il testo risultante viene inviato come tuo messaggio. Il download di un modello vocale contatta comunque Apple. Se l'accesso al microfono è negato, consentilo per White Noise nelle Impostazioni di iOS.

<figure><a href="/docs/ios/dictation.svg"><img src="/docs/ios/dictation.svg" alt="Impostazioni di dettatura con Tieni premuto per dettare attivo, Modello vocale Pronto e istruzioni per rilasciare e inviare, scorrere verso l'alto per bloccare o a sinistra per annullare." loading="lazy" width="1206" height="780" /></a><figcaption class="type-small">Aspetto include Tieni premuto per dettare e Modello vocale su iOS 26 o versioni successive. Pronto è lo stato del modello riportato dal simulatore, non una trascrizione vocale verificata. Seleziona l'immagine per ingrandirla.</figcaption></figure>

## Emoji personalizzate

1. Tocca **+** accanto al campo messaggio, poi **Emoji personalizzate**.
2. Scegli un'immagine sotto **Personalizzato**, come la marmotta integrata o il logo di White Noise. Inserisce un `:shortcode:` nella tua bozza. Puoi anche scrivere lo shortcode di un'emoji disponibile.
3. Aggiungi del testo se vuoi, poi tocca **Invia**. Le emoji personalizzate compaiono in linea con il testo; un messaggio che contiene solo un'emoji personalizzata la mostra più grande.

<figure><a href="/docs/ios/custom-emoji.svg"><img src="/docs/ios/custom-emoji.svg" alt="Selettore delle emoji personalizzate con marmotte integrate, logo di White Noise, ricerca e il pulsante Set di emoji." loading="lazy" width="1206" height="550" /></a><figcaption class="type-small">Emoji personalizzate apre questo selettore. Scegliere un'emoji inserisce il suo shortcode nella bozza; il pulsante a griglia accanto alla ricerca apre Set di emoji. Seleziona l'immagine per ingrandirla.</figcaption></figure>

Il selettore include emoji integrate, set di emoji installati ed emoji personalizzate utilizzabili già ricevute in questa chat. Uno shortcode sconosciuto può restare come testo semplice. Invia le emoji personalizzate separatamente da foto e file: se le combini, l'app mantiene la bozza e ti chiede di separarle.

### Aggiungere un set di emoji

> I set di emoji sono pubblici e non vengono esaminati da White Noise. Aprire o installare un set scarica immagini da server scelti dal suo autore. Quei server possono vedere il tuo indirizzo IP. Installare un set non cambia il tuo elenco pubblico di emoji.

Apri **Set di emoji** accanto al campo di ricerca del selettore. Sfoglia **Scopri**, cerca un set o incolla l'`npub` di un autore. **Aggiungi tramite link** accetta l'`naddr` o l'indirizzo di un set di emoji; tocca **Apri link**. **Dal tuo elenco di emoji** mostra suggerimenti quando disponibili.

Apri un set e tocca **Installa**. Le sue emoji diventano disponibili nel selettore dopo l'installazione. Puoi annullare un'installazione con **Annulla** e rimuovere un set con **Rimuovi**. **Aggiorna** compare quando è disponibile una versione più recente del set. Un'anteprima di immagine non riuscita ha **Riprova**.

## Sticker

Tocca **+**, poi **Sticker**. Scegli un pacchetto installato. **Toccare uno sticker lo invia subito**; non resta in attesa nella bozza. Gli sticker non sono offerti mentre modifichi un messaggio.

I pacchetti predefiniti possono arrivare dopo la prima sincronizzazione con i relay di White Noise. Se il selettore mostra **Nessuno sticker**, tocca **Sfoglia pacchetti di sticker**; altrimenti usa **Pacchetti di sticker** nella barra degli strumenti del selettore. Sfoglia **Scopri** o cerca un pacchetto. Per aggiungerne uno da un link, usa **Aggiungi tramite link > Apri link** con il link di un pacchetto di sticker Sonar o un `naddr`. Apri un pacchetto e tocca **Aggiungi**. Scorri un pacchetto installato per rimuoverlo, oppure usa **Rimuovi** nei suoi dettagli.

> Gli sticker vengono caricati da server scelti dall'autore di ogni pacchetto. Quei server possono vedere il tuo indirizzo IP. Sfogliare nomi e conteggi non carica le immagini, ma aprire l'anteprima di un pacchetto o caricare uno sticker sì.

<figure><a href="/docs/ios/stickers.svg"><img src="/docs/ios/stickers.svg" alt="Selettore di sticker di iOS con il pacchetto Marmot, Annulla, il pulsante per aggiungere pacchetti e l'informativa sulla privacy dei server di immagini." loading="lazy" width="1206" height="1350" /></a><figcaption class="type-small">Il pacchetto di sticker Marmot installato. Toccare uno sticker lo invia subito; il più apre Pacchetti di sticker. Per questa acquisizione non è stato inviato alcuno sticker. Seleziona l'immagine per ingrandirla.</figcaption></figure>

Gli sticker ricevuti possono mostrare **Tocca per caricare lo sticker** o **Tocca per riprovare**. Il caricamento automatico dipende dal fatto che il pacchetto sia installato e dalle tue impostazioni di download automatico per le foto e gli allegati delle chat; vedi [Contenuti multimediali e download](/docs/using/media/ios#data-usage-settings).

## Condividere un profilo

**Quando selezioni una persona, la sua scheda del profilo viene inviata subito.** Tocca **+**, poi **User** (utente). Scegli qualcuno sotto **Persone**, oppure cerca con **Name, npub, or NIP-05** (nome, npub o NIP-05). La scheda contiene il nome del suo profilo pubblico e il suo `npub`; i soprannomi che hai impostato privatamente non sono inclusi. Tocca una scheda del profilo in una chat per aprire quel profilo.

Una scheda contatto (vCard) che qualcuno invia mostra nel messaggio il nome e i dettagli del contatto. Toccala per vedere i numeri di telefono e gli indirizzi email che contiene. Per condividere un contatto dal tuo telefono, tocca **+**, poi **Contatto**, e scegli il contatto. La sua scheda viene aggiunta alla bozza finché non invii.

## Registrare un messaggio vocale

> **Il rilascio invia:** un messaggio vocale invia l'audio registrato, non il testo dettato. Rilasciare invia la registrazione insieme a tutto ciò che è già nel campo messaggio.

1. Tocca e tieni premuto **Messaggio vocale**, il pulsante a forma d'onda a destra del campo messaggio. La registrazione inizia dopo una breve pressione; un tocco rapido non avvia la registrazione.
2. Rilascia per inviare. Per una registrazione più lunga, scorri verso l’alto per continuare a registrare anche dopo aver rilasciato il pulsante. Tocca **Invia**, la freccia rivolta verso l'alto, per inviarla. Per ascoltarla prima, tocca **Interrompi**; la registrazione passa nella bozza.
3. Scorri a sinistra per annullare durante la pressione, oppure tocca **Annulla registrazione** dopo aver attivato il blocco.

Una registrazione può durare fino a 10 minuti. Raggiunto quel limite, la registrazione si ferma e resta nella bozza. Se stai modificando o il campo messaggio cambia durante la registrazione, anche la registrazione resta nella bozza. Riascoltala, poi inviala oppure tocca **Rimuovi allegato** per scartarla.

### Ascoltare i messaggi vocali

Tocca un messaggio vocale per riprodurlo. Quando finisce, viene riprodotto anche il messaggio vocale subito sotto, se quella registrazione è già scaricata o se le tue impostazioni di download lo consentono. La riproduzione si ferma al primo messaggio che non è un messaggio vocale.

Su **iOS 26 o versioni successive**, puoi trasformare in testo un messaggio vocale che qualcuno ti ha inviato. Tienilo premuto e scegli **Trascrivi**. La trascrizione compare sotto la registrazione, contrassegnata con **Trascrizione**. Usa **Nascondi trascrizione**, **Mostra trascrizione** o **Copia trascrizione** dalle stesse azioni.

- La trascrizione avviene su questo dispositivo e richiede che sia già installato un modello vocale per la lingua della registrazione. Senza un modello, l'app mostra **Sul dispositivo non è disponibile un modello di riconoscimento vocale per questa lingua.**
- Scarica prima la registrazione. **Scarica la registrazione prima di trascriverla.** significa che non è ancora su questo dispositivo.
- Le trascrizioni non vengono inviate né salvate. Vengono cancellate quando esci dalla chat o quando White Noise passa in background.

## Azioni sui messaggi

Tocca e tieni premuto un messaggio per aprire le sue azioni. L'elenco dipende dal messaggio e dal suo stato, oltre che dal tuo ruolo, quindi vedi solo le azioni che si applicano. Possono includere:

- **Reagisci**: tocca una delle tue reazioni rapide, oppure tocca **Altre reazioni** per scegliere un'altra emoji, comprese le emoji personalizzate disponibili. In **Personalizza le reazioni**, tocca una reazione per sostituirla; queste sei compaiono per prime nelle azioni del messaggio. **Ripristina** ripristina i valori predefiniti, e **Fine** salva le tue scelte.
- **Rispondi** aggiunge un'anteprima della risposta al campo messaggio, e **Copia** copia il testo del messaggio.
- **Modifica**: cambia il testo e tocca **Salva**, dopodiché il messaggio mantiene una **Cronologia modifiche** con le versioni **Originale** e **Attuale**.
- **Inoltra**: scegli una chat a cui inviare una copia, e tocca **Riprova** se le chat non si caricano.
- **Informazioni sul messaggio**: mostra **Stato**, **Inviato**, **Ricevuto** e **Scade**, insieme alle **Reazioni** del messaggio.
- **Leggi ad alta voce**: su un messaggio di testo che qualcuno ti ha inviato, il dispositivo lo legge ad alta voce. **Interrompi lettura** lo ferma.
- **Trascrivi**: su un messaggio vocale che qualcuno ti ha inviato, lo trasforma in testo su questo dispositivo. Vedi [Ascoltare i messaggi vocali](#listen-to-voice-messages).

Con più messaggi selezionati sono disponibili **Elimina i messaggi selezionati** e **Copia i messaggi selezionati**, e **Inoltra i messaggi selezionati** li invia a un'altra chat.

Toccare un link in un messaggio apre un menu di opzioni, quindi controlla dove porta il link prima di aprirlo; **Annulla** chiude il menu.

## Reazioni

Tocca due volte un messaggio per reagire con la tua reazione predefinita, 👍 a meno che tu non la cambi. Tocca di nuovo due volte per rimuoverla. Se a quel messaggio hai aggiunto anche altre reazioni, il secondo doppio tocco apre invece i dettagli delle reazioni. Per scegliere un'altra emoji predefinita, apri **Impostazioni > Aspetto > Reazione al doppio tocco**; vedi [Impostazioni](/docs/settings/ios).

Le reazioni compaiono come piccole etichette sotto il messaggio. Tocca un'etichetta per vedere chi ha reagito. Tieni premuta un'etichetta per aprire il selettore delle reazioni. Nei dettagli delle reazioni, **Rimuovi tutte le mie reazioni** rimuove tutte le reazioni che hai aggiunto a quel messaggio.

## Messaggi non letti e menzioni

Quando una chat ha messaggi non letti che ti menzionano, sopra il pulsante per scorrere in fondo compare un pulsante **@** con il numero di menzioni. Toccalo per passare alla menzione non letta più vecchia; toccalo di nuovo per la successiva.

Per tornare a una chat più tardi, scorrila nell'elenco delle chat e tocca **Segna come non letta**. La chat resta contrassegnata finché non la apri.

## Creare un sondaggio

> **Prima di inviare o votare:** i voti non sono anonimi, e ogni membro del gruppo può vedere chi ha votato per ciascuna opzione.

1. Tocca **+** accanto al campo messaggio, poi **Sondaggio**. Si apre la schermata **Nuovo sondaggio**.
2. Inserisci una **Domanda**, poi tocca **Aggiungi opzione** una volta per ogni scelta che vuoi offrire.
3. Imposta **Consenti più risposte** e **Termina** in base al sondaggio, poi tocca **Invia**.

<figure><a href="/docs/ios/poll-composer.svg"><img src="/docs/ios/poll-composer.svg" alt="Pannello Nuovo sondaggio con Domanda, Opzione 1, Opzione 2, Aggiungi opzione, Consenti più risposte e Termina." loading="lazy" width="1206" height="1640" /></a><figcaption class="type-small">Il pannello Nuovo sondaggio con Domanda, opzioni, interruttore per le risposte multiple e selettore di scadenza. Nessun sondaggio è stato inviato durante la cattura. Seleziona l'immagine per ingrandirla.</figcaption></figure>

**Termina** offre **Mai**, **1 ora**, **1 giorno**, **1 settimana** e **Durata personalizzata**. Con **Durata personalizzata**, inserisci una **Durata** e scegli un'unità; un sondaggio può durare da 1 secondo a 30 giorni.

Sotto un sondaggio, il piè di pagina mostra il numero di voti, **Scegli una risposta** o **Scegli una o più risposte**, e quando termina il sondaggio. Un sondaggio chiuso mostra **Sondaggio chiuso**. **Voti** elenca chi ha scelto ciascuna opzione. Mostra **Ancora nessun voto** finché qualcuno non vota, e **Sondaggio non disponibile** se il sondaggio è stato eliminato.

## Segnalare un messaggio

Scegli **Segnala** nelle azioni del messaggio. Seleziona un **Motivo** e aggiungi una **Spiegazione (facoltativa)**, poi controlla l'avviso sulla destinazione prima di toccare **Segnala messaggio**.

> In un gruppo, i membri possono leggere la tua segnalazione e la tua spiegazione. Quando **Invia a White Noise** è disponibile, parte attivo: disattivalo se vuoi escludere la copia per il team. Una segnalazione al team include la tua segnalazione e la chiave pubblica del mittente; il messaggio in sé non viene condiviso con il team, e il mittente non riceve alcuna notifica.

Le destinazioni disponibili dipendono dalla conversazione e dal tuo ruolo. In una chat diretta, una segnalazione può andare al team di White Noise senza una copia al gruppo. Leggi l'avviso nel modulo. **Salvato e in attesa di invio.** o **Salvato; conferma di consegna in attesa.** significa che la consegna non è terminata; segui le istruzioni della schermata prima di inviare di nuovo.

Gli admin del gruppo esaminano le segnalazioni del gruppo in [Moderazione](/docs/using/groups/ios#review-group-reports). La sezione **Segnalazioni** di un messaggio mostra le segnalazioni che puoi leggere; **Riprova** la ricarica e **Carica altro** mostra altre voci.

## Eliminare un messaggio

> **Prima di eliminare:** rimuovere un messaggio per tutti non può cancellare le copie che altri hanno già salvato, inoltrato o catturato. **I client meno recenti potrebbero conservare questo messaggio.** I messaggi a scadenza hanno gli stessi limiti.

L'avviso di eliminazione chiede se rimuovere il messaggio solo da questo dispositivo o per tutti. Alcuni messaggi possono essere rimossi solo da questo dispositivo, mentre gli admin del gruppo possono rimuovere un messaggio per tutti.

## Chattare con un agente

Un agente IA può entrare in una chat dopo che ne hai configurato uno; vedi [Agenti IA](/docs/settings/ios#ai-agents). Scrivigli come a qualsiasi altro membro della chat. I suoi passaggi, piani e risultati compaiono come elementi nella chat.

- **Comandi slash:** scrivi `/` nel campo del messaggio per vedere i comandi dell'agente, poi toccane uno per inserirlo.
- **Controlli dell'agente:** dopo che l'agente avvia una sessione, tocca il pulsante con i cursori in alto a destra nella chat per aprire **Sessione agente**. Elenca le **Impostazioni** e i **Comandi slash** dell'agente. **Nuova sessione** ricomincia da capo. Sotto **Permessi**, **Chi può chiedere** e **Chi può approvare** stabiliscono quali membri possono affidare lavoro all'agente e approvarne le azioni. Solo il **Proprietario** della sessione può modificarli.
- **Barra delle attività:** mentre l'agente lavora, una barra sopra il campo del messaggio ne mostra lo stato. Tocca **Interrompi** per terminare il turno in corso.
- **Approvazioni e domande:** un elemento contrassegnato con **Richiede la tua azione** attende la tua risposta. Tocca una delle scelte che offre, oppure scrivi in **Inserisci la tua risposta…** e tocca **Invia risposta**. Una domanda segreta mostra **Inserisci una risposta segreta…** in una chat con solo te e l'agente. La risposta non viene mostrata nella chat. In un gruppo, l'app mostra invece **Rispondi dal terminale**.
- **Subagenti:** quando l'agente passa del lavoro a un subagente, tocca **Apri thread** per seguirne i passaggi. I messaggi che invii da un thread vanno nella chat principale. Tocca **Torna alla chat principale** per tornare.

## Usare White Noise su iPad

Su iPad l'elenco delle chat resta accanto alla chat aperta. **Seleziona una chat** compare finché non ne scegli una. Con una tastiera fisica, Comando-N avvia un nuovo messaggio, Comando-F cerca nelle chat, Opzione-Freccia su e Opzione-Freccia giù passano alla chat precedente o successiva, e Comando-W chiude la chat.

## Quando qualcosa va storto

- **Non recapitato. Tocca per le opzioni.**: tocca il messaggio, poi **Riprova**; **Elimina** scarta il messaggio non inviato.
- **Nessuno dei relay di questa chat può essere usato, quindi non è stato inviato nulla.**: riprova più tardi. Il tuo messaggio non è stato inviato a nessuno.
- **Questa chat è stata aggiornata alla crittografia quantum-safe. I nuovi messaggi sono disattivati qui.**: questa è la vecchia copia di una chat aggiornata. Continua nella chat aggiornata. Vedi [Crittografia quantum-safe](/docs/using/groups/ios#quantum-safe-encryption).
- Conflitto di bozza: la bozza salvata è cambiata mentre scrivevi, e il tuo testo viene mantenuto. Scegli **Mantieni la mia bozza**, oppure tocca **Usa la bozza salvata** per sostituire il tuo testo.
- **Hai bloccato questo utente. Sbloccalo per inviare messaggi.**: tocca **Sblocca**, oppure tocca **Visualizza profilo**.
- **Impossibile caricare la conversazione**: tocca **Riprova**.
- **Impossibile caricare le reazioni** o **Impossibile caricare i voti**: tocca **Riprova** per caricarli di nuovo.

## Correlati

- [Contenuti multimediali e download](/docs/using/media/ios)
- [Gruppi](/docs/using/groups/ios)
- [Messaggi su Android](/docs/using/messages/android)
