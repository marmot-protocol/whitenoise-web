# Invia un messaggio

Entrambe le persone devono avere White Noise o un altro client Marmot compatibile, con un account connesso e le chiavi di invito pubblicate. Una chiave pubblica Nostr, che inizia con `npub`, identifica la persona; un profilo Nostr da solo non significa che sia pronta a ricevere inviti a chat cifrate.

Il testo segue la [fonte Linux verificata](/docs/compatibility#linux). Gli screenshot mostrano `v2026.10.6-build.1` con dati sintetici offline. I controlli possono differire; la messaggistica tra client diversi e il ripristino completo non sono stati verificati.

## Controlla la configurazione

Se Chat mostra **Inizia** (Get started), controlla prima **Connettiti ai relay** (Connect to relays) e **Pubblica il tuo pacchetto chiavi** (Publish your key package). Usa **Verifica ora** (Check now) per aggiornare un controllo in attesa, poi **Pubblica** (Publish) se serve. A pubblicazione completata, la riga del pacchetto chiavi mostra **Pacchetto chiavi pubblicato** (Key package published).

Tieni aperto un firmatario remoto e approva lì le richieste, se il tuo account ne usa uno. Un firmatario disconnesso può ritardare le operazioni anche quando i relay sono connessi.

## Avvia una chat diretta

1. Scegli **Nuova chat** (New chat) da Chat o dall'elenco **Inizia** (Get started).
2. Usa **Cerca contatti...** (Search contacts...) per trovare un contatto salvato.
3. Seleziona il contatto. White Noise crea e apre la conversazione.

Puoi anche aprire la pagina di un contatto e scegliere **Avvia chat** (Start chat). Se la persona non è nella tua lista contatti, consulta [Contatti](/docs/using/contacts/linux).

## Parti invece da un indirizzo Nostr

La ricerca contatti di una nuova chat è un selettore di contatti, non la schermata di inserimento indirizzo dell'app mobile. Per creare un gruppo con qualcuno che non è salvato come contatto:

1. In **Nuova chat** (New chat), scegli **Nuovo gruppo** (New group).
2. Inserisci un **Nome del gruppo** (Group name). La foto è facoltativa.
3. In **First member** (primo membro), incolla l'npub della persona, oppure cerca e seleziona un contatto.
4. Scegli **Create group** (crea gruppo). Se inserisci un indirizzo che richiede una ricerca, il pulsante può mostrare prima **Cerca** (Look up). Verifica che il profilo trovato appartenga alla persona giusta prima di creare il gruppo.

Un gruppo ha bisogno di un primo membro oltre a te. Questo crea un gruppo, non una ricerca speciale per chat diretta. Per gestirlo, consulta [Gruppi](/docs/using/groups/linux).

Se la creazione non riesce perché la persona non ha una chiave di invito, chiedile di aprire il suo client compatibile, connettersi ai relay e pubblicare un pacchetto chiavi (key package). Conferma la sua chiave pubblica attraverso un canale di cui ti fidi prima di riprovare.

## Invia il tuo primo messaggio

1. Apri la conversazione. Una chat vuota dice **Ancora nessun messaggio** e ti invita a inviare il primo messaggio.
2. Scrivi in **Invia un messaggio...**.
3. Premi **Invio** (Enter) per inviare. Usa **Maiusc+Invio** (Shift+Enter) per andare a capo.

Risultato atteso: il testo compare nella conversazione. Un esito di invio locale non dimostra che l'altra persona l'abbia ricevuto o letto. I messaggi scritti offline restano nella coda di invio del dispositivo finché non torna la connessione; non eliminare la cassaforte né rimuovere l'account per risolvere un problema di connessione.

Se vedi **You can't send messages to someone you blocked** (non puoi inviare messaggi a qualcuno che hai bloccato), controlla l'identità della persona e scegli **Sblocca** (Unblock) solo se vuoi riprendere i messaggi diretti. Per altri errori, conserva i dettagli dell'errore e consulta [Problemi di consegna](/docs/troubleshooting/delivery) e [Diagnostica Linux](/docs/settings/linux/diagnostics).

<figure><a href="/docs/linux/composer.svg"><img src="/docs/linux/composer.svg" alt="Campo di composizione del messaggio con la bozza inventata Gli scoiattoli hanno preso in prestito l'ordine del giorno della riunione, con i controlli per allegati e microfono." loading="lazy" width="692" height="107" /></a><figcaption class="type-small">Una bozza inventata nel vero campo di composizione. La graffetta aggiunge allegati; il microfono avvia la registrazione. Non è stato inviato nulla. Seleziona l'immagine per ingrandirla.</figcaption></figure>

## Rispondi a un invito

Una conversazione in sospeso mostra **Hai ricevuto un invito a questo gruppo.** Scegli **Accetta** per partecipare o **Rifiuta** per declinare. Leggi l'invito prima di accettare; non usare la rimozione dell'account come modo per rifiutarlo.

Per condividere il tuo indirizzo, apri **Impostazioni > Chiavi e identità > Identità**, poi usa **Copia** accanto a **Chiave pubblica (npub)**. Condividi l'npub, mai la tua chiave privata `nsec` né una password di backup.
