# Installa e configura White Noise

White Noise per macOS richiede un Mac con chip Apple e macOS 15.6 o versione successiva. Puoi creare un profilo o accedere con un’identità Nostr che usi già.

Il testo si basa sul [codice sorgente esaminato per macOS](/docs/compatibility#macos). Gli screenshot mostrano una build locale di `v2026.12.21` (build 34) con profili sintetici.

## Ottieni l’app

1. Scarica l’immagine disco notarizzata (`White-Noise-macOS-arm64.dmg`) da [Scarica](/download) o da [GitHub Releases](https://github.com/marmot-protocol/whitenoise-mac/releases/latest).
2. Apri il file `.dmg` e trascina **White Noise** nella cartella **Applicazioni**.
3. Apri **White Noise** da **Applicazioni**. Le build DMG dirette verificano automaticamente la presenza di aggiornamenti; puoi controllare anche manualmente da **White Noise > Verifica aggiornamenti…**.

Se invece preferisci compilare l’app in autonomia, segui le [istruzioni di compilazione su GitHub](https://github.com/marmot-protocol/whitenoise-mac/blob/master/README.md#building-and-running). Per la prima compilazione servono Xcode con gli strumenti Swift 6 e una connessione a Internet.

> **Prima di compilare dal codice sorgente:** avviando il progetto da Xcode ottieni un’app di sviluppo chiamata **White Noise Dev**. I suoi dati sono separati da quelli dell’app White Noise normale. I profili e le chat che crei in una non compaiono nell’altra. Se provi ad accedere con un’identità che usi davvero, fai prima un backup della sua chiave privata.

**Risultato atteso:** White Noise apre una schermata di benvenuto con i pulsanti **Accedi** e **Registrati**.

<figure><a href="/docs/macos/welcome.svg"><img src="/docs/macos/welcome.svg" alt="Schermata di benvenuto di White Noise per macOS con i pulsanti Accedi e Registrati." loading="lazy" width="480" height="680" /></a><figcaption class="type-small">La schermata di benvenuto di macOS con Accedi e Registrati. Seleziona l’immagine per ingrandirla.</figcaption></figure>

## Crea un profilo

**Il tuo profilo è pubblico.** Chiunque può vedere nome, foto e informazioni del profilo, anche usando un’altra app sulla stessa rete. Come nome puoi usare un soprannome. Le foto potrebbero restare online anche dopo averle rimosse dal profilo.

1. Fai clic su **Registrati** nella schermata di benvenuto.
2. In **Crea il tuo profilo**, inserisci un **Nome**. Il campo **Informazioni** e la foto sono facoltativi.
3. Per aggiungere una foto, fai clic su **Aggiungi foto**, poi scegli **Scegli file…** o **Trova un'immagine sul web…**. La ricerca sul web invia i termini di ricerca a Openverse. L’immagine che scegli viene copiata su un server multimediale pubblico prima di essere usata.
4. Fai clic su **Crea profilo**.

Se esci prima di finire, White Noise chiede **Scartare questo profilo?** Fai clic su **Scarta** per eliminare i dati inseriti oppure su **Annulla** per continuare a modificarli.

<figure><a href="/docs/macos/sign-up.svg"><img src="/docs/macos/sign-up.svg" alt="Schermata Crea il tuo profilo in White Noise per macOS con Nome, Informazioni, Aggiungi foto, l’avviso sulla visibilità pubblica e Crea profilo." loading="lazy" width="480" height="680" /></a><figcaption class="type-small">Crea il tuo profilo con un nome sintetico e un testo in Informazioni. Seleziona l’immagine per ingrandirla.</figcaption></figure>

## Accedi con una chiave privata

La chiave pubblica (`npub`) è l’indirizzo che condividi. Con la chiave privata (`nsec`) accedi al profilo. Chiunque abbia il tuo `nsec` può usare il tuo profilo. Se lo perdi, White Noise non può recuperarlo.

1. Fai clic su **Accedi** nella schermata di benvenuto.
2. Incolla la chiave nel campo **Chiave privata**. Inizia con `nsec`.
3. Fai clic su **Accedi**.

Se White Noise mostra **Questa chiave privata non è valida. Controllala e riprova.**, verifica di aver copiato tutta la chiave. La schermata di accesso richiede un `nsec`, non un backup cifrato `ncryptsec1`; vedi [Importare un backup cifrato](/docs/settings/identity#encrypted-backup-import).

<figure><a href="/docs/macos/sign-in.svg"><img src="/docs/macos/sign-in.svg" alt="Schermata Accedi in White Noise per macOS con il campo Chiave privata vuoto e il pulsante Usa un firmatario remoto." loading="lazy" width="480" height="680" /></a><figcaption class="type-small">Accedi accetta una chiave privata nsec oppure passa a Usa un firmatario remoto. Seleziona l’immagine per ingrandirla.</figcaption></figure>

## Accedi con un firmatario remoto

Con un firmatario remoto, la chiave privata resta nell’app del firmatario e White Noise le chiede di firmare. Ti serve un link bunker NIP-46 fornito dal firmatario.

1. Nella schermata **Accedi**, fai clic su **Usa un firmatario remoto**.
2. Incolla il link nel campo **Link bunker**. Inizia con `bunker://`. Fai clic su **Continua**.
3. In **Consenti questo firmatario**, controlla le autorizzazioni richieste da White Noise. La connessione parte solo dopo che le hai approvate. Fai clic su **Approva e connetti**.
4. Approva la richiesta di connessione nell’app del firmatario. Se compare **Approvazione del firmatario richiesta**, fai clic su **Apri pagina di approvazione**, completa la procedura nel browser e fai clic su **Ho finito**.

## Completa la configurazione

Dopo l’accesso, White Noise esegue questi controlli: **Il tuo profilo**, **Persone che segui**, **I tuoi relay**, **Posta in arrivo**, **Chat su questo Mac** e **Messaggi sicuri**. Accanto a ogni voce vedi **In attesa**, **Controllo…**, **Fine** o **Saltato**. Le voci con **Controlla o salta** o **Risolvi per continuare** richiedono un intervento. Per aprirle, fai clic su **Controlla e continua**.

**Prima di salvare un elenco di relay:** il nuovo elenco diventa il tuo elenco pubblico di relay e sostituisce quello precedente. Le voci che ometti vengono rimosse. Controlla ogni indirizzo prima di confermare.

- **Il tuo profilo**. Se White Noise non trova un profilo, ti chiede di crearne uno. Fai clic su **Salva** per pubblicarlo o su **Non ora** per saltare il passaggio.
- **I tuoi relay** e **Posta in arrivo**. I relay della posta in arrivo ricevono gli inviti a nuove chat e gruppi. Se non viene trovato un elenco utilizzabile, scegli **Usa i relay predefiniti** o **Trova i miei relay** per cercare un relay che hai già usato con questo profilo. La ricerca non pubblica nulla. Le funzioni di lettura e scrittura si impostano per ogni relay. Mantieni almeno un relay di scrittura. Fai clic su **Rivedi modifiche** per controllare l’elenco prima della pubblicazione.
- **Chat su questo Mac**. Accedere non basta per recuperare chat e messaggi esistenti. Se usi un altro dispositivo, conserva l’app e i dati finché non hai controllato le chat sul Mac. Per trasferirle, vedi [Collega questo Mac a un altro dispositivo](/docs/using/recovery/macos#link-this-mac-to-another-device).
- **Messaggi sicuri**. Questa voce deve essere pronta prima di poter aprire le chat.

Quando compare **Puoi iniziare a chattare**, fai clic su **Apri le chat**. Se un passaggio non riesce, fai clic su **Riprova**. Se la configurazione non riesce a ripristinare una sessione di accesso salvata, usa **Recupera configurazione di accesso** come descritto in [Accedi con la tua chiave](/docs/using/recovery/macos#sign-in-with-your-key). Per interrompere la procedura, fai clic su **Annulla accesso**. Su questo Mac il profilo resta disconnesso. Le modifiche già apportate al profilo vengono conservate.

## Scegli cosa condividere

La prima volta che apri le chat, la finestra **Aiutaci a migliorare White Noise** ti propone due opzioni di condivisione. Entrambe sono disattivate. Se chiudi la finestra senza attivarne una, White Noise registra il rifiuto. Vedi [Diagnostica di macOS e log locali](/docs/settings/macos/diagnostics).

Prima di rimuovere l’app o passare a un altro Mac, [fai un backup della tua chiave privata](/docs/using/recovery/macos). Poi segui [Invia un messaggio](/docs/get-started/first-message/macos).
