# Impostazioni di privacy e sicurezza

La maggior parte di questi controlli si trova in Impostazioni sotto **Privacy e sicurezza**.

## Sicurezza dell'app

- **Nascondi contenuti sensibili** nasconde il contenuto dell'app nel selettore delle app e mentre iOS rileva una registrazione o una condivisione dello schermo. Gli screenshot normali restano possibili.
- **Richiedi Face ID**, **Richiedi Touch ID**, **Richiedi Optic ID** o **Richiedi codice** blocca White Noise quando lo lasci. L'interruttore indica il metodo che ha il tuo iPhone, e il codice del tuo iPhone è l'alternativa. Imposta prima un codice sull'iPhone, altrimenti l'interruttore non è disponibile.
- **Blocco automatico** compare quando il blocco è attivo e imposta quando White Noise si blocca. Per i ritardi disponibili consulta le [impostazioni di iOS](/docs/settings/ios#privacy--security).

<figure><a href="/docs/ios/privacy.svg"><img src="/docs/ios/privacy.svg" alt="Privacy e sicurezza con gli interruttori di Sicurezza dell’app, i controlli di Media &amp; External Content, Utenti bloccati e Diagnostica." loading="lazy" width="1206" height="2340" /></a><figcaption class="type-small">Privacy e sicurezza controlla Sicurezza dell’app, Media &amp; External Content, Utenti bloccati e Diagnostica. In questo esempio non sono attivi né Nascondi contenuti sensibili né il blocco dell'app. Seleziona l'immagine per ingrandirla.</figcaption></figure>

## Contenuti multimediali ed esterni

Caricare un'immagine, un'anteprima di un link o una GIF dal server di qualcun altro può rivelare il tuo indirizzo IP a quel server. In **Privacy e sicurezza > Media & External Content** (contenuti multimediali ed esterni), scegli chi può attivare il caricamento automatico:

| Riga | Cosa controlla |
|---|---|
| Chat Avatars (avatar delle chat) | Le foto del profilo, e quando le immagini dei profili e dei gruppi compaiono senza un tocco. I profili bloccati e gli inviti non accettati restano nascosti. |
| Chat Attachments (allegati delle chat) | Le persone le cui foto, audio, video e file seguono le tue impostazioni di Download automatico in **Data & Storage** (dati e archiviazione). |
| Link Previews (anteprime dei link) | Le persone le cui anteprime dei link si caricano automaticamente nelle chat. Un'anteprima condivide il tuo indirizzo IP con il sito collegato e con chi ospita l'immagine. |
| Remote GIFs (GIF remote) | Le persone le cui GIF si caricano automaticamente. Caricare una GIF condivide con GIPHY il tuo indirizzo IP e la GIF richiesta. |

Ogni riga offre **Disattivato** (tocca per caricare manualmente), **Contacts** (contatti: le persone che segui e le chat dirette accettate) o **Accepted Chats** (chat accettate: i contatti, più tutte le chat e i gruppi accettati). Negli inviti in sospeso, i contenuti si caricano solo quando li tocchi. Una modifica si applica subito. **Reset to Defaults** (ripristina i valori predefiniti) compare dopo che modifichi una riga e le ripristina tutte e quattro. Se avevi attivato o disattivato la vecchia impostazione delle anteprime dei link o delle GIF remote, quella scelta viene mantenuta come **Accepted Chats** o **Disattivato**.

## Modalità di isolamento

Quando la modalità di isolamento (Lockdown Mode) di iOS è attiva, White Noise imposta su **Disattivato** il valore predefinito di tutte e quattro le righe e mostra sopra di esse un banner **Lockdown Mode Is On** (la modalità di isolamento è attiva). Le righe che non hai modificato caricano allora immagini, allegati, anteprime dei link e GIF solo quando le tocchi. Senza la modalità di isolamento, il valore predefinito è **Accepted Chats**.

Una riga che hai impostato tu mantiene la tua scelta sia con la modalità di isolamento attiva sia senza, quindi attivare la modalità di isolamento non annulla una scelta fatta in precedenza. Mentre la modalità di isolamento è attiva, il pulsante di ripristino dice **Reset to Lockdown Mode Defaults** (ripristina i valori predefiniti della modalità di isolamento). Anche **Data & Storage** indica che, mentre la modalità di isolamento è attiva, i download automatici sono disattivati per impostazione predefinita.

## Dispositivi collegati

Ogni dispositivo collegato al tuo profilo può leggere e inviare messaggi a tuo nome. Approva un collegamento solo se l'hai avviato tu e il nuovo dispositivo è con te. White Noise non ti contatta mai per chiederti di collegare un dispositivo o di confrontare delle emoji. Se nell'elenco delle chat o in **Impostazioni > Dispositivi** compare **Qualcun altro potrebbe avere la tua chiave privata**, controlla lì **Accessi da controllare**. Vedi [Dispositivi](/docs/settings/ios#devices).

## Diagnostica

Apri **Diagnostica e miglioramenti** per scegliere cosa condividere, impostare per quanto tempo vengono conservati i log o cancellare i log diagnostici su questo dispositivo. Finché non viene registrata una scelta, nell'elenco delle chat compare un pannello **Aiuta a migliorare White Noise**. All'inizio entrambe le opzioni sono disattivate. Se tocchi **Fine** senza modificarle, la condivisione resta disattivata. Consulta [Diagnostica e log locali di iOS](/docs/settings/ios/diagnostics).

## Utenti bloccati

Bloccare nasconde i messaggi di una persona e ti impedisce di scriverle nelle chat dirette. La cronologia esistente viene mantenuta. **Utenti bloccati** mostra solo le iniziali, quindi aprirlo non carica le immagini del profilo delle persone bloccate.

1. Apri **Utenti bloccati** da **Privacy e sicurezza**.
2. Scorri la riga della persona e tocca **Sblocca**.
3. Conferma **Sbloccare questo utente?** con **Sblocca utente**.

Risultato atteso: i suoi messaggi compaiono di nuovo e puoi scriverle.

## Notifiche e anteprime dei link

- In **Notifiche**, **Native Push** usa un segnale di risveglio generico per controllare i nuovi messaggi. I dettagli dei messaggi restano su questo iPhone. Se usi solo le **Notifiche locali**, le notifiche potrebbero arrivare solo quando White Noise è attivo.
- Le anteprime dei link mostrano il titolo e l'immagine di un link. Caricare un'anteprima rivela il tuo indirizzo IP al sito collegato e al sito che ospita la sua immagine. Scegli di chi si caricano le anteprime in **Privacy e sicurezza > Media & External Content**; vedi [Contenuti multimediali ed esterni](#media-and-external-content).

## Il tuo profilo è pubblico

Chiunque può vedere il tuo nome, la tua foto e la tua bio, comprese le persone che usano altre app sulla stessa rete. Un soprannome va benissimo. Le foto possono restare online dopo che le rimuovi.

## Cancella i dati dell'app

> **Avviso:** Cancella i dati dell’app disconnette ogni profilo e rimuove definitivamente da questo iPhone tutti i dati di White Noise, comprese chat, media, bozze, chiavi e impostazioni. È irreversibile. Esegui prima il backup della chiave privata di ogni profilo e conferma che ogni backup sia stato salvato. Le attuali schermate di accesso richiedono una chiave privata decifrata, indicata come `nsec` in queste guide. Prima di cancellare, segui [Importare un backup cifrato](/docs/settings/identity#encrypted-backup-import). Lascia ogni profilo connesso e verifica che un metodo affidabile di decifratura locale restituisca la chiave `nsec` corrispondente. Tieni a disposizione ogni backup cifrato e la sua passphrase.

1. In **Privacy e sicurezza**, sotto **Dati del dispositivo**, tocca **Cancella i dati dell’app**.
2. Inserisci le tre parole mostrate, esattamente come scritte.
3. Conferma.

Se vedi «La cancellazione non è stata completata. Alcuni dati potrebbero essere rimasti.», lascia quel messaggio sullo schermo e annota i suoi dettagli. Se la schermata offre un'opzione per riprovare o recuperare i dati, usa quell'opzione. Altrimenti, contatta l'assistenza con i dettagli prima di fare altro, come eliminare l'app.

## Correlati

- [Esegui il backup e recupera il tuo account](/docs/using/recovery/ios)
