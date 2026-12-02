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

Apri la conversazione e tocca la sua intestazione. **Info gruppo** mostra **Gruppo · N membri** e azioni rapide per **Informazioni**, **Silenzia**, **Effimeri** e **Cerca**. Chi non è admin vede **Solo gli amministratori possono aggiungere o gestire i membri.**

## Modificare i dettagli del gruppo

Solo gli admin possono modificare, e tutti nel gruppo vedono il nome e la descrizione.

1. Tocca **Modifica**, oppure tocca **Aggiungi descrizione**.
2. In **Modifica info gruppo**, cambia il nome o la descrizione. Lascia vuota la descrizione per rimuoverla.
3. Tocca **Salva**.

Per cambiare l'immagine, tocca la foto del gruppo. Se un aggiornamento non riesce, controlla la connessione e riprova.

## Gestire membri e admin

> I membri rimossi perdono l'accesso ai nuovi messaggi. La rimozione non può cancellare i messaggi che hanno già ricevuto.

- **Aggiungere:** tocca **Aggiungi persone**, poi tocca **Invita** dopo aver selezionato le persone.
- **Rimuovere:** apri le azioni di un membro e scegli **Rimuovi**.
- **Cambiare i ruoli:** nelle stesse azioni, scegli **Rendi amministratore** o **Rimuovi amministratore**.
- **Dimettersi:** tocca **Dimettiti dalla carica di amministratore**. Se sei l'unico admin, rendi prima admin qualcun altro.
- **Da un profilo:** sotto **Gruppi in comune**, tocca **Aggiungi a un gruppo**. Vedrai i gruppi che amministri e a cui la persona non partecipa ancora.

Gli admin sono indicati con **Amministratore** e compaiono per primi. Se un'azione non riesce, controlla la connessione e riprovala.

Se la chat si sta ancora sincronizzando, o l'ultima modifica del gruppo non è arrivata a tutti i suoi relay, White Noise ti avvisa prima che tu modifichi il gruppo o inviti delle persone. L'avviso dice **Questa chat potrebbe non essere aggiornata** oppure **Ultima modifica del gruppo non consegnata**. Tocca **Attendi** e riprova più tardi. Se tocchi **Continua comunque**, la modifica può dividere il gruppo, oppure alcuni membri potrebbero non riuscire a seguirlo.

## Vedere i relay del gruppo

Nei dettagli della conversazione, apri **Relay** per vedere i server usati da questa conversazione. L'elenco è di sola lettura. Cambiare l'elenco dei relay del tuo account non cambia l'instradamento di un gruppo esistente.

## Esaminare le segnalazioni del gruppo

Gli admin attivi del gruppo possono aprire **Moderazione** da Info gruppo. Ogni voce mostra la segnalazione e il messaggio, quando è disponibile. Tocca **Ignora** per chiudere la segnalazione senza eliminare il messaggio, oppure **Elimina** per vedere la conferma **Elimina messaggio**.

> L'eliminazione riguarda i membri che usano client compatibili. I client meno recenti possono conservare il messaggio, e le copie salvate restano fuori dal tuo controllo.

Tocca **Riprova** se l'elenco non si carica, oppure **Carica altro** per vedere altre segnalazioni. **Salvato; conferma di consegna in attesa.** significa che l'azione è ancora in attesa di conferma.

## Notifiche e messaggi effimeri

Tocca **Notifiche**. Sotto **Notificami per**, scegli **Tutti i messaggi**, **Solo menzioni** o **Niente**. Tocca **Silenzia** per silenziare la chat e **Riattiva audio** per ripristinarla. Tocca **Riprova** se le impostazioni non si caricano.

> Gli admin impostano il timer dei messaggi effimeri per tutti, e i messaggi scaduti vengono rimossi definitivamente. Il timer non può impedire copie salvate o screenshot.

1. Tocca **Messaggi effimeri**.
2. Scegli un'opzione predefinita o **Personalizzato**, poi tocca **Salva**.
3. Tocca **Imposta timer** per confermare.

## Lasciare o rimuovere un gruppo

> Dopo l'uscita dal gruppo non ricevi più i nuovi messaggi. La cronologia resta su questo dispositivo finché non la elimini.

- **Lasciare:** in Info gruppo, tocca **Lascia il gruppo**, poi conferma con **Lascia** in **Lasciare questo gruppo?** Se sei l'unico admin, l'uscita è bloccata finché non rendi admin un altro membro; se un'uscita è già bloccata per questo motivo, tocca **Annulla uscita**. Nell'elenco delle chat puoi anche scegliere **Esci dalla chat**. La riga mostra poi **Chat abbandonata**, oppure **Rimosso dalla chat** se qualcuno ti ha rimosso. **Filtro** trova queste chat.
- **Archiviare:** tocca **Archivia**. Nasconde la chat dall'elenco principale e non avvisa nessuno.

> L'eliminazione rimuove definitivamente la chat e i suoi messaggi da questo dispositivo. Accedere di nuovo non li ripristinerà.

- **Eliminare:** dopo che hai lasciato il gruppo, sei stato rimosso o il gruppo è terminato, Info gruppo offre **Elimina copia locale**; non invia una richiesta di uscita. Nell'elenco delle chat, scegli **Elimina chat**. Per eliminarne diverse, tocca **Seleziona chat** e scegli **Elimina chat**.

> Terminare un gruppo rimuove tutti in modo definitivo. Dopo nessuno può inviare messaggi o fare modifiche.

- **Terminare (admin):** tocca **Termina gruppo** e conferma. Durante l'elaborazione compare **Chiusura del gruppo…**, poi **Gruppo terminato**.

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
