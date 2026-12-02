# Installa e configura White Noise

White Noise per iOS funziona su iOS 18 o versioni successive. Dopo l'installazione puoi creare un nuovo profilo o accedere con un'identità Nostr che hai già.

## Scarica l'app

1. Vai su [Download](/download) e segui l'opzione per iOS indicata in quella pagina.
2. Apri White Noise. La prima volta, la schermata di benvenuto rimanda ai Termini di servizio e alla Politica di utilizzo accettabile. Leggili, poi tocca **Accetta e continua** per accettarli.

**Risultato atteso:** la schermata di benvenuto mostra **Registrati** e **Accedi**.

<figure><a href="/docs/ios/welcome.svg"><img src="/docs/ios/welcome.svg" alt="Ti diamo il benvenuto su White Noise con Accetta e continua." loading="lazy" width="1206" height="1620" /></a><figcaption class="type-small">Leggi i termini collegati prima di scegliere Accetta e continua. Seleziona l'immagine per ingrandirla.</figcaption></figure>

## Crea un nuovo profilo

**Prima di registrarti, tieni presente che il tuo profilo è pubblico.** Chiunque può vedere il tuo nome e la tua foto insieme alla tua bio, comprese le persone che usano altre app sulla stessa rete. Le foto possono restare online anche dopo che le rimuovi, quindi valuta di usare un soprannome e un'immagine che ti va bene condividere.

1. Tocca **Registrati** nella schermata di benvenuto per aprire il modulo del profilo.
2. Mantieni il **Nome** suggerito o inserisci il tuo. Il testo in **Informazioni** e una foto sono facoltativi.
3. Tocca **Registrati** per creare il tuo profilo.

<figure><a href="/docs/ios/sign-up.svg"><img src="/docs/ios/sign-up.svg" alt="Modulo Registrati con il nome inventato Emerald Flounder e il campo Informazioni vuoto." loading="lazy" width="1206" height="2340" /></a><figcaption class="type-small">Basta un soprannome. Il pulsante Registrati richiede un nome. Il tuo nome, la tua foto e la tua bio sono pubblici. Seleziona l'immagine per ingrandirla.</figcaption></figure>

Se il salvataggio dei progressi della registrazione non riesce, libera spazio sul dispositivo e riprova. Se il ripristino di una registrazione non terminata non riesce, tocca **Riprova** o **Elimina bozza**. Eliminare la bozza rimuove solo il modulo di registrazione salvato da questo dispositivo e mantiene i tuoi account, insieme a tutto ciò che è già stato caricato o pubblicato.

## Accedi con un'identità esistente

Per un backup cifrato, segui prima [Importazione del backup cifrato](/docs/settings/identity#encrypted-backup-import).

La tua chiave pubblica (npub) è l'indirizzo che condividi con le persone, mentre la tua chiave privata (nsec) ti fa accedere. Tieni privata la tua nsec, perché chiunque ne entri in possesso può agire al tuo posto.

**Prima di approvare qualsiasi lista di relay:** quando salvi una lista di relay, questa diventa la tua lista pubblica e sostituisce quella precedente e rimuove le voci che lasci fuori, quindi controlla ogni indirizzo prima di approvarla.

1. Tocca **Accedi** nella schermata di benvenuto per aprire il modulo della chiave privata.
2. Inserisci la tua **Chiave privata**, che inizia con nsec. Puoi anche scansionare un codice QR che la contiene.
3. Tocca **Accedi** e attendi mentre White Noise prepara il tuo account.

<figure><a href="/docs/ios/sign-in.svg"><img src="/docs/ios/sign-in.svg" alt="Pannello Accedi con un campo della chiave privata vuoto e il controllo per la scansione QR." loading="lazy" width="1158" height="780" /></a><figcaption class="type-small">In questo esempio il campo della chiave privata è vuoto. Non condividere mai uno screenshot che contiene la tua chiave privata. Seleziona l'immagine per ingrandirla.</figcaption></figure>

Dopo l'accesso, un elenco **Preparazione per la chat** controlla il tuo profilo, le persone che segui, i relay, la casella dei messaggi, le chat su questo dispositivo e la messaggistica sicura. Tocca **Controlla e continua** per ogni voce che richiede la tua attenzione e controlla ogni proposta prima di approvarla. Quando tutto è pronto, tocca **Apri le chat**.

**Il tuo profilo.** Se White Noise non trova alcun profilo, o ne trova uno che ti chiede di rivedere, mostra un modulo **Il tuo profilo**. Tocca **Salva** per pubblicarlo, oppure **Non ora** per saltare. Se il passaggio non riesce, tocca **Riprova**. Quando non può continuare, qui compare anche **Annulla accesso**.

**Relay.** I relay di ricezione ricevono gli inviti a nuove chat e gruppi. Se White Noise non trova una lista di relay utilizzabile, offre i relay predefiniti o la ricerca su un relay che hai usato con questo profilo. La ricerca legge soltanto da quel relay. Se scegli **Sostituisci con i relay predefiniti**, l'app ti chiede prima di confermare. Se hai già una lista di relay di ricezione, quelli predefiniti la sostituiscono e i relay che lasci fuori smettono di ricevere i tuoi inviti. Puoi controllare la modifica prima della pubblicazione.

**Chat su questo dispositivo.** Ogni accesso ha la propria cronologia delle chat. Le chat in un'altra app o su un altro dispositivo restano lì e non compaiono qui. Quando qualcuno avvia una nuova chat con te, può arrivare in una delle due app. Tocca **Continua** per accettarlo, o **Continua comunque** se White Noise ha trovato chiavi di messaggistica di un'altra app o non è riuscito a controllare.

La configurazione può fermarsi in alcuni punti:

- **Un passaggio richiede un altro controllo:** tocca **Controlla di nuovo** per ripetere i controlli, o **Controlla e continua** per sistemare la voce mostrata.
- **La configurazione si ferma con un errore:** tocca **Riprova**.
- **Questo accesso non può continuare:** tocca **Annulla accesso**, poi conferma. Dopo accedi di nuovo; le modifiche già pubblicate vengono mantenute.
- **La tua chiave viene rifiutata:** controlla che non ci siano caratteri mancanti o in più.
- **Un codice scansionato contiene qualcosa di diverso da una chiave privata:** tocca **Riprova** e scansiona il codice giusto.

## Recupera una configurazione non terminata

White Noise offre due opzioni di recupero. Entrambe riparano solo la configurazione, e in nessuno dei due casi viene ripristinata la cronologia delle conversazioni precedenti.

- **Recupera identità** compare quando un accesso precedente si è interrotto prima della fine della configurazione. Rimuove da questo dispositivo quella configurazione incompleta e poi riprova l'accesso. Un KeyPackage del tentativo fallito può restare pubblicato sui relay.
- **Recupera configurazione** compare nella schermata **Recupero accesso** quando White Noise non riesce a ripristinare la configurazione di accesso salvata di un profilo. Disconnette il profilo e ne reimposta la configurazione, quindi devi accedere di nuovo tu stesso con la chiave privata. Sui relay non cambia nulla. La stessa schermata ha **Rimuovi profilo da questo dispositivo**, che elimina la chiave salvata e le chat locali di quel profilo.

Dopo una disconnessione normale, il flusso di benvenuto elenca il profilo sotto **Pronto per accedere**. Il suo pulsante **Accedi** chiede comunque la chiave privata del profilo. Tocca **Accedi con un altro account** per usare una chiave diversa.

Per altro aiuto consulta [Problemi di accesso](/docs/troubleshooting/access), oppure segui [Segnala un problema](/docs/troubleshooting/report-problem) se il problema continua. Una volta completata la configurazione, passa a [Invia un messaggio](/docs/get-started/first-message/ios).
