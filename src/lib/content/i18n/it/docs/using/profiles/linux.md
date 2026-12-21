# Il tuo profilo

Modifica il tuo profilo Nostr pubblico e scegli quale account usare in White Noise per Windows e Linux.

Le istruzioni si riferiscono alla versione `v2026.11.27-build.2` (vedi [compatibilità](/docs/compatibility#linux-and-windows)) e valgono per Windows e Linux. Le schermate mostrano l'app per Linux alla versione `v2026.10.6-build.1` con dati fittizi e senza connessione. L'invio di messaggi tra client diversi e il recupero completo non sono stati verificati.

> Le informazioni e la foto del profilo sono pubbliche. L'app carica la foto del profilo su un server pubblico Blossom. Gli allegati delle chat sono cifrati. Pubblica solo le informazioni che vuoi rendere visibili.

## Modifica i tuoi dati

> **Prima di pubblicare:** la pubblicazione rende visibili sui relay Nostr il nome visualizzato, il testo del campo Informazioni, l'indirizzo verificato e l'indirizzo Lightning.

1. Apri **Il tuo profilo** dalla barra di navigazione.
2. Controlla l'account contrassegnato **ATTIVO** nell'elenco degli account.
3. Fai clic su **Modifica profilo**.
4. Compila **NOME VISUALIZZATO** e, se vuoi, **INFORMAZIONI**, **INDIRIZZO VERIFICATO** (un indirizzo Nostr NIP-05, ad esempio `name@example.com`) e **LIGHTNING** (`you@wallet.com`). Per pubblicare serve un nome visualizzato.
5. Leggi la nota sopra il pulsante, poi scegli **Pubblica modifiche al testo**.

Premi Tab per passare da un campo all'altro. **Annulla modifica del testo** elimina la bozza senza pubblicarla.

<figure><a href="/docs/linux/profile.svg"><img src="/docs/linux/profile.svg" alt="Profilo fittizio di Tame Badger in una versione precedente, con il comando Modifica profilo e il codice QR della chiave pubblica." loading="lazy" width="1050" height="758" /></a><figcaption class="type-small">Modifica del profilo e condivisione della chiave pubblica in una versione precedente, con un account fittizio e senza connessione. La schermata non mostra la pubblicazione del profilo. Seleziona l'immagine per ingrandirla.</figcaption></figure>

## Cambia la tua immagine

> **Prima di cambiare la foto:** la nuova foto viene caricata e pubblicata appena la scegli, indipendentemente dal modulo per il testo. **Annulla modifica del testo** non annulla il caricamento.

Mentre modifichi il profilo, fai clic su **Cambia immagine** o sulla foto del profilo, poi scegli un'immagine dal computer. Attendi che **Caricamento e pubblicazione dell'immagine…** termini.

Se il file non può essere letto o decodificato, scegli un'altra immagine. Copie di un'immagine già pubblicata possono restare su altri server anche dopo che l'hai cambiata.

## Condividi la tua chiave pubblica

Nella scheda **IDENTITÀ** del profilo, fai clic su **Copia** accanto a `npub`, oppure lascia che qualcuno scansioni il codice QR mostrato. La chiave pubblica identifica questo account anche se ne cambi il nome o l'immagine.

Condividi la chiave pubblica `npub` e tieni per te la chiave privata `nsec`. Per i comandi della chiave privata, vedi [Impostazioni per Linux e Windows](/docs/settings/linux#account--devices).

## Cambia account

Fai clic su un altro account nell'elenco degli account del profilo. Puoi anche fare clic sull'avatar nella barra a sinistra per aprire il selettore **Account** e scegliere lì un account.

Gli account con chiave locale e con firmatario remoto possono essere usati affiancati. Gli account connessi continuano a ricevere messaggi in background. L'app di norma apre l'account che hai usato per ultimo; se quell'account usa un firmatario remoto, parte da un account locale mentre il firmatario si riconnette.

Controlla l'account attivo prima di modificare un profilo o inviare un messaggio. Cambiare account cancella la query e i risultati della ricerca in tutte le chat.

## Aggiungi un altro account

1. Fai clic su **Aggiungi account** nell'elenco degli account del profilo o nel selettore Account.
2. Scegli **Crea un account** per una nuova identità oppure **Usa un account esistente** per accedere con **Importa una chiave segreta (nsec)**, **Connettiti con un link bunker** o **Abbina un firmatario remoto**.
3. Completa il flusso di accesso. Per un firmatario remoto, tienilo aperto e approva lì la connessione e le firme richieste.

Consulta [Installa e configura White Noise](/docs/get-started/install/linux#add-an-account) per creare un account o accedere. La chiave privata di un firmatario remoto resta nel firmatario. White Noise non può mostrarla né esportarla.

<a id="sign-out-or-remove-an-account"></a>

## Disconnetti o rimuovi un account dal dispositivo

> **Prima di disconnetterti:** **Disconnetti** elimina da questo dispositivo le note e le foto private dei contatti dell'account.

**Disconnetti**, nella pagina del profilo, chiede **Disconnettersi da questo account?** Per un account locale, la chiave e le chat restano nella cassaforte del dispositivo e puoi accedere di nuovo senza la chiave segreta. Per un account con firmatario remoto, le chat restano sul dispositivo e devi connettere di nuovo il firmatario per accedere.

> **Prima di rimuovere l'account:** **Disconnetti e cancella** elimina le chiavi e le chat dell'account da questo dispositivo. L'operazione non può essere annullata. Se non hai dispositivi collegati, questo dispositivo tenta prima di abbandonare le chat. Se hai dispositivi collegati, gli altri dispositivi conservano le proprie chat. Leggi [Esegui il backup e recupera il tuo account](/docs/using/recovery/linux) ed esegui prima il backup dell'identità.

Per rimuovere un account dal dispositivo, scegli **Disconnetti e cancella** nella pagina del profilo, leggi **Disconnettersi e cancellare il tuo profilo?**, poi conferma con **Disconnetti e cancella**.

## Correlati

- [Contatti](/docs/using/contacts/linux)
- [Impostazioni per Linux e Windows](/docs/settings/linux)
- [Esegui il backup e recupera il tuo account](/docs/using/recovery/linux)
