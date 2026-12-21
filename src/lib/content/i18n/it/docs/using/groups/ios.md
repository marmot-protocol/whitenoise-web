# Gruppi

I gruppi ti permettono di chattare con più persone insieme.

## Creare un gruppo

<figure><a href="/docs/ios/new-group.svg"><img src="/docs/ios/new-group.svg" alt="Selettore dei membri di Nuovo gruppo senza persone, con campo di ricerca e Continua." loading="lazy" width="1206" height="2340" /></a><figcaption class="type-small">Scegli le persone prima di toccare Continua. Questo profilo di prova non ha contatti, quindi il selettore è vuoto. Seleziona l'immagine per ingrandirla.</figcaption></figure>

1. Nell'elenco delle chat, tocca **Nuovo messaggio**, poi **Nuovo gruppo**.
2. Scegli le persone che vuoi, poi tocca **Continua**. Le tue scelte compaiono sotto **Selezionato**.
3. In **Configura gruppo** puoi aggiungere una foto del gruppo, un nome e una descrizione, e impostare i **Messaggi effimeri**. La foto e la descrizione sono facoltative. Il nome è obbligatorio se inizi da solo; con dei membri selezionati, un gruppo senza nome mostra i suoi membri.
4. Tocca **Crea**.

Se White Noise non riesce a invitare qualcuno, per esempio perché non ha configurato White Noise o la sua app ha bisogno di un aggiornamento, il gruppo viene comunque creato per gli altri e un avviso **Impossibile aggiungere** indica le persone escluse. Se nessuna delle persone che hai scelto può essere aggiunta, non viene creato alcun gruppo e **Impossibile creare la chat** ne spiega il motivo.

Risultato atteso: il nuovo gruppo compare tra le tue chat. Toccalo per aprirlo. Un gruppo con solo te mostra **Solo tu sei qui**; tocca **Aggiungi membri** per invitare delle persone. Tocca **Riprova** se la chat non si avvia. **Chat non disponibile** può significare che la chat si sta ancora sincronizzando: attendi un momento e tocca **Riprova**.

<figure><a href="/docs/ios/group-setup.svg"><img src="/docs/ios/group-setup.svg" alt="Configura gruppo con nome e descrizione vuoti, messaggi effimeri disattivati e Crea disabilitato." loading="lazy" width="1206" height="2340" /></a><figcaption class="type-small">Qui Configura gruppo è un modulo incompleto. Un gruppo avviato da solo ha bisogno di un nome; durante l'acquisizione non è stato creato alcun gruppo. Seleziona l'immagine per ingrandirla.</figcaption></figure>

## Aprire le info del gruppo

Apri la conversazione e tocca la sua intestazione. **Info gruppo** mostra **Gruppo · N membri** e azioni rapide per **Silenzia**, **Effimeri** e **Cerca**. Sotto ci sono lo [stato della cifratura](#quantum-safe-encryption) della chat e lo stato dei suoi [dispositivi collegati](#linked-devices-in-a-chat). Chi non è admin vede **Solo gli amministratori possono aggiungere o gestire i membri.**

<figure><a href="/docs/ios/group-info.svg"><img src="/docs/ios/group-info.svg" alt="Info gruppo per il gruppo fittizio Acorn Council con Silenzia, Effimeri, Cerca, stato Quantum-safe e Impostazioni." loading="lazy" width="1206" height="2380" /></a><figcaption class="type-small">Info gruppo per il gruppo fittizio con un solo membro Acorn Council, con le azioni rapide, lo stato Quantum-safe e le impostazioni della chat. Seleziona l'immagine per ingrandirla.</figcaption></figure>

**Media condivisi** mostra un'anteprima delle foto e dei video recenti; tocca **Vedi media condivisi** per vedere tutto. Se la chat non ha foto o video, la riga può mostrare invece un conteggio come **3 file**, **2 link** o **4 messaggi vocali**. La sezione è nascosta quando non è stato condiviso nulla.

Con **Strumenti di sviluppo** attivo, Info gruppo offre anche **Strumenti di sviluppo della chat**. Il suo **Copia elenco membri** copia negli appunti, in formato CSV, l'npub, i nomi e lo stato di amministratore di ogni membro.

## Modificare i dettagli del gruppo

Solo gli admin possono modificare, e tutti nel gruppo vedono il nome e la descrizione.

1. Tocca **Modifica**, oppure tocca **Aggiungi descrizione**.
2. In **Modifica info gruppo**, cambia il nome o la descrizione. Lascia vuota la descrizione per rimuoverla.
3. Tocca **Salva**.

Per cambiare l'immagine, tocca la foto del gruppo. Se un aggiornamento non riesce, controlla la connessione e riprova.

## Gestire membri e admin

> I membri rimossi perdono l'accesso ai nuovi messaggi. La rimozione non può cancellare i messaggi che hanno già ricevuto.

> Gli admin invitati possono gestire i membri, modificare le info del gruppo e cambiare le impostazioni del gruppo.

- **Aggiungere:** tocca **Aggiungi persone**, seleziona le persone, poi tocca **Avanti**. In **Verifica invito**, imposta il **Ruolo** di ogni persona su **Membro** o **Amministratore**, poi tocca **Invita**. Scorri una persona e tocca **Rimuovi** per toglierla dall'elenco.
- **Rimuovere:** apri le azioni di un membro e scegli **Rimuovi**.
- **Cambiare i ruoli:** nelle stesse azioni, scegli **Rendi amministratore** o **Rimuovi amministratore**.
- **Dimettersi:** tocca **Dimettiti dalla carica di amministratore**. Se sei l'unico admin, rendi prima admin qualcun altro.
- **Da un profilo:** sotto **Gruppi in comune**, tocca **Aggiungi al gruppo**. Vedrai i gruppi che amministri e a cui la persona non partecipa ancora. Scegli un gruppo, scegli un **Ruolo**, poi tocca **Invita**.

Gli admin sono indicati con **Amministratore** e compaiono per primi. Se un'azione non riesce, controlla la connessione e riprovala. Quando avvii una seconda chat con qualcuno tramite **Inizia una nuova conversazione**, siete entrambi admin di quella chat.

Se la chat si sta ancora sincronizzando, o l'ultima modifica del gruppo non è arrivata a tutti i suoi relay, White Noise ti avvisa prima che tu modifichi il gruppo o inviti delle persone. L'avviso dice **Questa chat potrebbe non essere aggiornata** oppure **Ultima modifica del gruppo non consegnata**. Tocca **Attendi** e riprova più tardi. Se tocchi **Continua comunque**, la modifica può dividere il gruppo, oppure alcuni membri potrebbero non riuscire a seguirlo.

## Vedere i relay del gruppo

Nei dettagli della conversazione, apri **Relay** per vedere i server usati da questa conversazione. L'elenco è di sola lettura. Cambiare l'elenco dei relay del tuo account non cambia l'instradamento di un gruppo esistente.

<figure><a href="/docs/ios/group-relays.svg"><img src="/docs/ios/group-relays.svg" alt="Elenco dei Relay del gruppo con i relay di sola lettura usati dal gruppo fittizio Acorn Council." loading="lazy" width="1206" height="860" /></a><figcaption class="type-small">Schermata Relay di sola lettura per il gruppo fittizio Acorn Council. Seleziona l'immagine per ingrandirla.</figcaption></figure>

## Esaminare le segnalazioni del gruppo

Gli admin attivi del gruppo possono aprire **Moderazione** da Info gruppo. Ogni voce mostra la segnalazione e il messaggio, quando è disponibile. Tocca **Ignora** per chiudere la segnalazione senza eliminare il messaggio, oppure **Elimina** per vedere la conferma **Elimina messaggio**.

> L'eliminazione riguarda i membri che usano client compatibili. I client meno recenti possono conservare il messaggio, e le copie salvate restano fuori dal tuo controllo.

Tocca **Riprova** se l'elenco non si carica, oppure **Carica altro** per vedere altre segnalazioni. **Salvato; conferma di consegna in attesa.** significa che l'azione è ancora in attesa di conferma.

<figure><a href="/docs/ios/group-moderation.svg"><img src="/docs/ios/group-moderation.svg" alt="Schermata Moderazione del gruppo che mostra Nessuna segnalazione da esaminare." loading="lazy" width="1206" height="660" /></a><figcaption class="type-small">Moderazione per gli admin del gruppo quando non ci sono segnalazioni in sospeso. Seleziona l'immagine per ingrandirla.</figcaption></figure>

## Notifiche e messaggi effimeri

Tocca **Notifiche**. Sotto **Notificami per**, scegli **Tutti i messaggi**, **Solo menzioni** o **Niente**. Tocca **Silenzia** per silenziare la chat e **Riattiva audio** per ripristinarla. Tocca **Riprova** se le impostazioni non si caricano.

> Gli admin impostano il timer dei messaggi effimeri per tutti, e i messaggi scaduti vengono rimossi definitivamente. Il timer non può impedire copie salvate o screenshot.

1. Tocca **Messaggi effimeri**.
2. Scegli un'opzione predefinita o **Personalizzato**, poi tocca **Salva**.
3. Tocca **Imposta timer** per confermare.

Chi non è admin vede il timer attuale in sola lettura, con un lucchetto e **Solo gli amministratori possono modificare questa impostazione.**

## Lasciare o rimuovere un gruppo

> Dopo l'uscita dal gruppo non ricevi più i nuovi messaggi. La cronologia resta su questo dispositivo finché non la elimini.

- **Lasciare:** in Info gruppo, tocca **Lascia il gruppo**, poi conferma con **Lascia** in **Lasciare questo gruppo?** Se sei l'unico admin, l'uscita è bloccata finché non rendi admin un altro membro; se un'uscita è già bloccata per questo motivo, tocca **Annulla uscita**. Se sei l'unico membro rimasto, Info gruppo suggerisce **Termina gruppo** e poi **Elimina copia locale**, oppure **Archivia** quando non puoi terminare il gruppo. Nell'elenco delle chat puoi anche scegliere **Esci dalla chat**. La riga mostra poi **Chat abbandonata**, oppure **Rimosso dalla chat** se qualcuno ti ha rimosso. **Filtro** trova queste chat.
- **Archiviare:** tocca **Archivia**. Nasconde la chat dall'elenco principale e non avvisa nessuno.

> L'eliminazione rimuove definitivamente la chat e i suoi messaggi da questo dispositivo. Accedere di nuovo non li ripristinerà.

- **Eliminare:** dopo che hai lasciato il gruppo, sei stato rimosso o il gruppo è terminato, Info gruppo offre **Elimina copia locale**; non invia una richiesta di uscita. Nell'elenco delle chat, scegli **Elimina chat**. Per eliminarne diverse, tocca **Seleziona chat** e scegli **Elimina chat**.

> Terminare un gruppo rimuove tutti in modo definitivo. Dopo nessuno può inviare messaggi o fare modifiche.

- **Terminare (admin):** tocca **Termina gruppo** e conferma in **Terminare questo gruppo?** Durante l'elaborazione compare **Chiusura del gruppo…**, poi **Gruppo terminato**. La chat mostra **Hai terminato il gruppo**, e gli altri membri vedono che l'hai terminato tu.

**Termina gruppo** resta non disponibile finché alcuni membri usano una versione precedente di White Noise, per esempio con **Membri che devono aggiornare White Noise prima che tu possa terminare questo gruppo: 2**. **In attesa di:** indica i loro nomi. Se compare **Uno dei tuoi dispositivi deve aggiornare White Noise.**, aggiorna prima White Noise sull'altro dispositivo.

## Crittografia quantum-safe

Info gruppo, e Info chat in una chat diretta, mostrano lo stato della cifratura della chat:

- **Quantum-safe**: la chat usa la crittografia quantum-safe, o è stata aggiornata a questa crittografia.
- **Crittografia standard**: la chat non è ancora stata aggiornata. Si aggiorna automaticamente quando tutti aggiornano White Noise.
- **Aggiornamento a quantum-safe…**: la chat è in attesa che arrivi la chat aggiornata.
- **Aggiornata alla crittografia quantum-safe**: questa chat è stata sostituita da una chat aggiornata, oppure la chat aggiornata non è arrivata.

Dopo un aggiornamento, la cronologia mostra **Questa chat è stata aggiornata alla crittografia quantum-safe**. La chat precedente diventa di sola lettura: **Questa chat è stata aggiornata alla crittografia quantum-safe. I nuovi messaggi sono disattivati qui.** Se la chat aggiornata non arriva, la conversazione mostra **Upgraded chat didn’t arrive** (la chat aggiornata non è arrivata) e la cronologia salvata resta di sola lettura. Tocca **Ignora** per nascondere l'avviso.

### Avvisi sulla chiave di sicurezza

Quando la chiave quantum-safe di un contatto manca o è cambiata, la chat e il profilo del contatto mostrano **La chiave quantum-safe di Nome manca** o **Name’s security key changed** (la chiave di sicurezza di Nome è cambiata). Una chiave cambiata può significare che qualcun altro ha la sua chiave, oppure che ha reimpostato il dispositivo. Gli inviti da o verso quel contatto restano in pausa finché non confermi.

> Conferma solo dopo aver verificato con il contatto tramite un altro canale di cui ti fidi.

1. Chiedi al contatto se ha reimpostato il dispositivo o perso la sua chiave.
2. Tocca **Confirm Without Key** (conferma senza chiave) o **Confirm New Key** (conferma la nuova chiave), poi conferma.

Altrimenti tocca **Ignora** per chiudere l'avviso. Se compare **Couldn’t update key alert** (impossibile aggiornare l'avviso sulla chiave), riprova.

## Dispositivi collegati in una chat

Quando colleghi un altro dispositivo in [Impostazioni > Dispositivi](/docs/settings/ios#devices), può entrare solo nelle chat in cui i dispositivi collegati sono attivati. Info gruppo mostra lo stato di ogni chat sotto **Dispositivi collegati**:

- **Attive**: i membri possono aggiungere i loro altri dispositivi a questa chat.
- **Attivazione automatica in corso**: le app di tutti sono pronte, e i dispositivi collegati si attiveranno a breve.
- **In attesa di aggiornamenti dell’app**: alcuni membri devono aggiornare White Noise.
- **Un dispositivo deve rientrare**: un dispositivo deve lasciare la chat ed essere aggiunto di nuovo.
- **Limite di dispositivi raggiunto**: un membro ha troppi dispositivi in questa chat. Rimuovere un dispositivo in più permette di attivare i dispositivi collegati.
- **Dispositivi collegati non disponibili**: questa chat meno recente non può usare i dispositivi collegati. Avvia una nuova chat con contatti che hanno aggiornato l'app per usarvi i tuoi dispositivi collegati.

Se il problema è dalla tua parte, la sezione lo indica, per esempio con **Uno dei tuoi dispositivi deve aggiornare White Noise.** Gli admin vedono anche quali membri stanno bloccando l'attivazione, con un motivo per ciascuno; se sono più di tre, tocca **In attesa di**.

> L'attivazione dei dispositivi collegati non può essere annullata.

Mentre lo stato è **Attivazione automatica in corso**, un admin può toccare **Attiva ora**, poi di nuovo **Attiva ora** in **Attivare i dispositivi collegati ora?** **Dispositivi collegati in sospeso** significa che la modifica è salvata ma non ancora confermata.

Per vedere tutte le chat in cui i tuoi dispositivi collegati non possono ancora entrare, apri **Impostazioni > Dispositivi > Chat non ancora pronte per i dispositivi collegati**. La schermata **Chat non sincronizzate** le raggruppa per motivo, come **Formato chat precedente** o **Limite di 20 dispositivi raggiunto**. Tocca una chat per aprirla. Tocca il pulsante delle informazioni per **Come funzionano le chat multi-dispositivo**.

Quando i messaggi precedenti arrivano dall'altro tuo dispositivo, la conversazione mostra **Stiamo portando i messaggi precedenti dall’altro dispositivo…**, poi un separatore come **I messaggi sopra provengono da un altro dispositivo**.

## Avanzate: recuperare un gruppo

Usa questi passaggi solo quando un gruppo smette di sincronizzarsi. Per altre diagnostiche, vedi [Impostazioni](/docs/settings/ios).

**Rientrare.** Dopo **Impossibile ripristinare la sincronizzazione del gruppo.**, l'app riprova automaticamente a inviare alcuni inviti. Da Info gruppo, invita ancora chi non è rientrato. Poi tocca **Esamina l’invito a rientrare**; **Invitato da** indica chi ti ha invitato.

> Rientrare sostituisce lo stato del gruppo di questo dispositivo con la copia dell'invito. La cronologia salvata viene mantenuta. Rientra solo se ti fidi di chi ti ha invitato; una versione più recente del gruppo da sola non garantisce che l'invito sia affidabile.

Tocca **Rientra nel gruppo** o **Rifiuta invito**, oppure **Annulla** per decidere più tardi. Se la verifica non riesce, tocca **Riprova**.

**Eliminare il gruppo locale.**

> L'operazione elimina da questo dispositivo la cronologia locale del gruppo, lo stato, la bozza e i contenuti multimediali scaricati. Gli altri membri non subiscono effetti. Per rientrare serve un nuovo invito da qualcuno che fa ancora parte del gruppo.

In Info gruppo, apri **Strumenti di sviluppo della chat**, tocca **Elimina gruppo locale** e conferma.

**Gruppi in quarantena.** White Noise mette in quarantena un gruppo memorizzato quando non riesce a caricarne in sicurezza lo stato di cifratura. Apri **Impostazioni > Strumenti di sviluppo**, attiva **Strumenti di sviluppo**, poi apri **Gruppi in quarantena**. Nella maggior parte dei casi, tocca **Riprova ripristino**. Tocca **Riprova caricamento** quando compare **Caricamento non riuscito**. Un nuovo tentativo mantiene la cronologia, e lo stato di convalida e l'appartenenza al gruppo restano invariati. Se compare **Nuovo tentativo di ripristino non riuscito**, riprova più tardi. Per **Ripristino dopo il riavvolgimento non riuscito** non c'è un nuovo tentativo. Riavvia l'app per ripristinare il gruppo. La schermata segnala quando tutti i gruppi memorizzati si caricano.

## Correlati

- [Messaggi](/docs/using/messages/ios)
- [Impostazioni](/docs/settings/ios)
- [Gruppi su Android](/docs/using/groups/android)
