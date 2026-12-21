# Invia un messaggio

Entrambe le persone devono avere White Noise o un altro client Marmot compatibile, con un account connesso e le chiavi di invito pubblicate. Una chiave pubblica Nostr, che inizia con `npub`, identifica la persona; un profilo Nostr da solo non significa che sia pronta a ricevere inviti a chat cifrate.

Le istruzioni si riferiscono alla versione `v2026.11.27-build.2` (vedi [compatibilità](/docs/compatibility#linux-and-windows)) e valgono per Windows e Linux. Le schermate mostrano l'app per Linux alla versione `v2026.10.6-build.1` con dati fittizi e senza connessione. L'invio di messaggi tra client diversi e il recupero completo non sono stati verificati.

## Controlla la configurazione

Prima che tu apra la prima chat, la schermata Chat mostra alcuni passaggi da completare. Controlla prima **Connettiti ai relay** e **Pubblica il tuo pacchetto chiavi**. Usa **Verifica ora** per riprovare la connessione ai relay, **Cerca un pacchetto chiavi** per cercarne uno esistente e **Pubblica** se non ne hai già pubblicato uno. A operazione completata vedrai **Pacchetto chiavi pubblicato**.

Tieni aperto un firmatario remoto e approva lì le richieste, se il tuo account ne usa uno. Un firmatario disconnesso può ritardare le operazioni anche quando i relay sono connessi.

<a id="start-with-a-nostr-address-instead"></a>

## Avvia una chat diretta

1. Scegli **Nuova chat** dalla schermata Chat o dall'elenco dei passaggi.
2. In **Cerca per nome o indirizzo Nostr, oppure incolla una chiave pubblica...**, digita il nome del contatto, un indirizzo Nostr come `name@example.com` oppure incolla la sua chiave `npub`.
3. Seleziona la persona. Quando incolli una chiave o trovi un indirizzo, compare **Avvia chat**, oppure **Apri chat** se hai già una chat con quella persona. White Noise crea e apre la conversazione.

Se la ricerca mostra **Questa chiave contiene un errore di battitura.**, confronta ogni carattere con la chiave originale. Puoi anche aprire la scheda del contatto e scegliere **Avvia chat**. Per salvare un contatto, vedi [Contatti](/docs/using/contacts/linux).

Verifica la chiave pubblica attraverso un canale di cui ti fidi prima di usarla per aprire una chat. Chiunque può pubblicare un profilo con un nome e una foto che ti sono familiari.

## Crea una chat di gruppo

1. In **Nuova chat** (New chat), scegli **Nuovo gruppo** (New group).
2. Inserisci un **Nome del gruppo**. La foto, la **Descrizione** e i **Messaggi effimeri** sono facoltativi.
3. In **Membri**, cerca i contatti oppure incolla una o più chiavi pubbliche e scegli **Aggiungi**. Per un indirizzo Nostr, scegli **Cerca** e verifica che la persona trovata sia quella giusta.
4. Scegli **Crea gruppo**.

Un gruppo richiede almeno un membro oltre a te. Per gestirlo, vedi [Gruppi](/docs/using/groups/linux).

Se non puoi creare il gruppo perché alla persona manca una chiave per gli inviti, chiedile di aprire il proprio client compatibile, connettersi ai relay e pubblicare un pacchetto chiavi.

## Invia il tuo primo messaggio

1. Apri la conversazione. Una chat vuota mostra **Ancora nessun messaggio**.
2. Scrivi in **Invia un messaggio...**.
3. Premi **Invio** (Enter) per inviare. Usa **Maiusc+Invio** (Shift+Enter) per andare a capo.

Il testo compare nella conversazione. Lo stato di invio sul tuo dispositivo non garantisce che l'altra persona abbia ricevuto o letto il messaggio. I messaggi scritti senza connessione restano in attesa di invio su questo dispositivo finché non si riconnette. Eliminare la cassaforte o rimuovere l'account non risolve un problema di connessione ed elimina i messaggi ancora in attesa.

Se vedi **Non puoi inviare messaggi a qualcuno che hai bloccato.**, verifica l'identità della persona e scegli **Sblocca** solo se vuoi scambiare di nuovo messaggi diretti. Per altri problemi, conserva i dettagli dell'errore e vedi [Problemi di consegna](/docs/troubleshooting/delivery) e [diagnostica](/docs/settings/linux/diagnostics).

<figure><a href="/docs/linux/composer.svg"><img src="/docs/linux/composer.svg" alt="Campo per scrivere il messaggio, con la bozza fittizia Gli scoiattoli hanno preso in prestito l'ordine del giorno e i comandi per allegare file e usare il microfono." loading="lazy" width="692" height="107" /></a><figcaption class="type-small">Una bozza fittizia nel campo per scrivere il messaggio in una versione precedente. La graffetta serve ad aggiungere allegati e il microfono avvia la registrazione. Non è stato inviato alcun messaggio. Seleziona l'immagine per ingrandirla.</figcaption></figure>

## Rispondi a un invito

Per una conversazione in attesa compare **Hai ricevuto un invito a questa chat.** o **Hai ricevuto un invito a questo gruppo.** Scegli **Accetta** per partecipare o **Rifiuta** per rifiutare l'invito. Se lo rifiuti, la chat sparisce dall'elenco. Per partecipare più tardi ti servirà un nuovo invito. Leggi l'invito prima di accettare. Per rifiutarlo usa il pulsante dedicato, evitando di rimuovere l'account.

Per condividere il tuo indirizzo, apri **Impostazioni > Account e dispositivi**, poi usa **Copia** accanto a **Chiave pubblica (npub)**. Condividi la chiave npub e tieni per te la chiave segreta `nsec` e la password del backup.
