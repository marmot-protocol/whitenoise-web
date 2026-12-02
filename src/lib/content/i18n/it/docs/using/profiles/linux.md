# Il tuo profilo

Modifica il tuo profilo Nostr pubblico e scegli quale account usare in White Noise per Linux.

Il testo segue la [fonte Linux verificata](/docs/compatibility#linux). Gli screenshot mostrano `v2026.10.6-build.1` con dati sintetici offline. I controlli possono differire; la messaggistica tra client diversi e il ripristino completo non sono stati verificati.

> I dettagli e l'immagine del tuo profilo sono pubblici. L'immagine del profilo viene caricata pubblicamente su Blossom, non inviata come allegato di una chat cifrata. Pubblica solo le informazioni che vuoi che gli altri vedano.

## Modifica i tuoi dati

1. Apri **Il tuo profilo** dalla barra di navigazione.
2. Controlla l'account contrassegnato **ATTIVO** nell'elenco degli account.
3. Fai clic su **Modifica profilo**.
4. Compila **NOME VISUALIZZATO** e, facoltativamente, **INFORMAZIONI**, **NIP-05** (`name@example.com`) e **LIGHTNING** (`you@wallet.com`). Per pubblicare serve un nome visualizzato.
5. Fai clic su **Pubblica modifiche** oppure premi Invio.

Usa Tab per spostarti tra i campi. Scegli **Annulla** o premi Esc per chiudere il modulo senza pubblicare la bozza.

<figure><a href="/docs/linux/profile.svg"><img src="/docs/linux/profile.svg" alt="Profilo inventato Tame Badger con Modifica profilo e un codice QR della chiave pubblica." loading="lazy" width="1050" height="758" /></a><figcaption class="type-small">Modifica del profilo e condivisione della chiave pubblica su un account inventato e offline. Questo non dimostra la pubblicazione del profilo. Seleziona l'immagine per ingrandirla.</figcaption></figure>

## Cambia la tua immagine

Mentre modifichi il profilo, fai clic su **Cambia immagine** o sull'avatar del profilo, poi scegli un'immagine dal tuo computer. L'app carica e pubblica l'immagine separatamente dal modulo di testo; annullare le modifiche al testo non annulla quel caricamento. Attendi che il caricamento indicato da **Caricamento dell'immagine** termini.

Se il file non può essere letto o decodificato, scegli un'altra immagine. Copie di un'immagine già pubblicata possono restare su altri server anche dopo che l'hai cambiata.

## Condividi la tua chiave pubblica

Nella scheda **IDENTITÀ** del profilo, fai clic su **Copia** accanto a `npub`, oppure lascia che qualcuno scansioni il codice QR mostrato. La chiave pubblica identifica questo account anche se ne cambi il nome o l'immagine.

Condividi la `npub` pubblica, non una `nsec` privata. Per i controlli della chiave privata, consulta le [impostazioni di Linux](/docs/settings/linux).

## Cambia account

Fai clic su un altro account nell'elenco degli account del profilo. Puoi anche fare clic sull'avatar nella barra a sinistra per aprire il selettore **Account** e scegliere lì un account.

Gli account con chiave locale e con firmatario remoto possono essere usati affiancati. Gli account connessi continuano a ricevere messaggi in background. L'app di norma apre l'account che hai usato per ultimo; se quell'account usa un firmatario remoto, parte da un account locale mentre il firmatario si riconnette.

Controlla l'account attivo prima di modificare un profilo o inviare un messaggio. Cambiare account cancella la query e i risultati della ricerca in tutte le chat.

## Aggiungi un altro account

1. Fai clic su **Aggiungi account** nell'elenco degli account del profilo o nel selettore Account.
2. Scegli **Ho un nsec**, **Genera una nuova chiave**, **Connettiti con un link bunker** o **Abbina un firmatario remoto**.
3. Completa il flusso di accesso. Per un firmatario remoto, tienilo aperto e approva lì la connessione e le firme richieste.

La [guida alla configurazione di Linux](/docs/get-started/install/linux) spiega la creazione dell'account e l'accesso. La chiave privata di un firmatario remoto resta in quel firmatario e non può essere mostrata né esportata da White Noise.

## Disconnetti o rimuovi un account

**Disconnetti** nella pagina del profilo mantiene le chiavi di un account locale nella cassaforte di questo dispositivo. Per un firmatario remoto, rimuove la sessione del firmatario salvata e tenta la disconnessione remota; tieni il firmatario disponibile per connetterti di nuovo. Leggi la conferma prima di procedere.

> **Rimuovi account** è diverso: il pulsante del cestino elimina da questo dispositivo le chiavi e le chat di quell'account. Non si può annullare. Gli altri membri del gruppo continuano a vedere l'account come membro; rimuoverlo dal dispositivo non lo fa uscire dai gruppi. Leggi [Esegui il backup e recupera il tuo account](/docs/using/recovery/linux) prima di rimuovere qualsiasi cosa che ti serve conservare.

Per rimuovere un account, fai clic sul suo pulsante del cestino nell'elenco degli account o nel selettore Account, poi conferma con **Rimuovi**.

## Correlati

- [Contatti](/docs/using/contacts/linux)
- [Impostazioni di Linux](/docs/settings/linux)
- [Esegui il backup e recupera il tuo account](/docs/using/recovery/linux)
