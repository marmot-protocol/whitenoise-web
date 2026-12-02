# Installa e configura White Noise

White Noise per Android funziona su Android 11 o versioni successive. Dopo l'installazione puoi creare un nuovo profilo o accedere con un'identità Nostr che hai già.

## Scarica l'app

1. Su Android, ti consigliamo di installare White Noise da [Zapstore](https://zapstore.dev/apps/dev.ipf.whitenoise.android).
2. Nella scheda di White Noise, scegli **Scarica** e segui le istruzioni di installazione di Zapstore. Se Zapstore non ha una build per il tuo telefono, usa un'altra opzione di download.
3. Se preferisci Google Play o scaricare da GitHub, consulta [Download](/download) per queste opzioni.
4. Apri White Noise per arrivare alla schermata di benvenuto.

**Risultato atteso:** la schermata di benvenuto mostra **Registrati** e **Accedi**. Se l'app segnala un problema di connessione, connettiti al Wi-Fi o ai dati mobili e tocca **Riprova**.

<figure><a href="/docs/android/welcome.svg"><img src="/docs/android/welcome.svg" alt="Schermata di benvenuto con le scelte Accedi e Registrati." loading="lazy" width="360" height="160" /></a><figcaption class="type-small">Scegli Registrati per un nuovo profilo o Accedi per un'identità esistente. Seleziona l'immagine per ingrandirla.</figcaption></figure>

## Crea un nuovo profilo

**Prima di registrarti, tieni presente che il tuo profilo è pubblico.** Tutti sulla rete possono vedere i dettagli che pubblichi, compresa la tua foto, quindi valuta di usare un soprannome al posto del tuo nome reale.

1. Tocca **Registrati** nella schermata di benvenuto per aprire il modulo **Registrati**.
2. Controlla il **Nome** che vedranno le altre persone. White Noise ne inserisce uno generato. Modificalo oppure tocca **Suggerisci nome** per averne un altro. Se svuoti il campo, White Noise pubblica un nome generato.
3. Se vuoi, aggiungi un testo in **Informazioni**, oppure tocca **Aggiungi foto** e scegli **Scegli foto** o **Scegli file**. **Cerca immagine sul web** invia la tua ricerca e il tuo indirizzo IP a DuckDuckGo e ai siti che ospitano le immagini, quindi scegli un'immagine dal tuo dispositivo per evitarlo. Usa **Cambia foto** o **Rimuovi foto** per modificarla.
4. Tocca **Registrati**, poi attendi mentre White Noise mostra **Creazione identità**, **Caricamento…** e **Pubblicazione del profilo…**.

<figure><a href="/docs/android/sign-up.svg"><img src="/docs/android/sign-up.svg" alt="Modulo Registrati con Aggiungi foto e un campo Nome vuoto." loading="lazy" width="360" height="365" /></a><figcaption class="type-small">Aggiungi una foto del profilo se vuoi, poi inserisci il nome che vedranno le altre persone. Seleziona l'immagine per ingrandirla.</figcaption></figure>

Se la creazione dell'identità si interrompe, controlla la connessione e tocca di nuovo **Registrati**. Se l'identità è stata creata ma il caricamento della foto o la pubblicazione del profilo si sono fermati a metà, tocca **Riprova**: l'identità resta la stessa. Puoi anche scegliere **Continua senza queste modifiche**, che mantiene l'identità; modifica il profilo più tardi da [Profili](/docs/using/profiles/android).

## Accedi con un'identità esistente

Per un backup cifrato, segui prima [Importazione del backup cifrato](/docs/settings/identity#encrypted-backup-import).

Un'identità Nostr ha due chiavi: la tua chiave pubblica (npub) è l'indirizzo che condividi con le persone, mentre la tua chiave privata (nsec) ti fa accedere. Tieni privata la tua nsec, perché chiunque ne entri in possesso può agire al tuo posto.

1. Tocca **Accedi** nella schermata di benvenuto per aprire il modulo della chiave privata.
2. Incolla o digita la tua nsec in **Inserisci la chiave privata**. Per scansionarla invece, tocca **Scansiona codice QR** e consenti l'accesso alla fotocamera.
3. Tocca **Accedi** e attendi mentre compare **Accesso…**. Poi White Noise termina la configurazione del tuo account. Quando l'accesso riesce, svuota il campo della chiave e gli appunti.

<figure><a href="/docs/android/sign-in.svg"><img src="/docs/android/sign-in.svg" alt="Modulo Accedi con un campo della chiave privata vuoto e il pulsante dello scanner QR." loading="lazy" width="360" height="235" /></a><figcaption class="type-small">Il campo della chiave privata accetta la tua nsec. Il pulsante QR apre lo scanner. Seleziona l'immagine per ingrandirla.</figcaption></figure>

**Accedi con Amber** compare solo quando l'app di firma Amber è installata. Toccalo, approva la richiesta di identità nella tua app di firma (passo 1 di 2), poi firma la prova di identità (passo 2 di 2). Se Amber segnala che l'accesso è stato annullato, ricomincia dalla schermata di benvenuto.

Se hai profili salvati su questo dispositivo, la schermata di benvenuto offre **Continua come** con il nome di un profilo, oppure **Scegli profilo**.

Messaggi di accesso e cosa fare:

- **Questa è una chiave pubblica. Inserisci la tua chiave segreta (nsec) per accedere.** Sostituisci l'npub con la tua nsec.
- **Non sembra una chiave nsec o npub valida.** Cerca errori di battitura o caratteri mancanti.
- **Impossibile accedere con questa chiave. Controllala e riprova.** Compare anche per una chiave cifrata che inizia con `ncryptsec1`, che questa schermata non può importare.
- **La configurazione dell’account non è stata completata. Tocca di nuovo Accedi per riprenderla.** oppure **La configurazione dell’account è ancora in corso. Tocca di nuovo Accedi per completarla.** Tocca di nuovo **Accedi**.
- **Stato dell’account inatteso, quindi l’accesso è stato interrotto. Non è stato modificato nulla.** Consulta [Problemi di accesso](/docs/troubleshooting/access).

Senza connessione, White Noise dice **Nessuna connessione Internet** e ti chiede di riconnetterti e riprovare.

## Completa la configurazione dell'account

Se **Accedi** resta aperto dopo l'accesso, White Noise sta controllando il tuo account a fasi. La barra di avanzamento mostra la fase corrente e la pagina presenta una decisione alla volta. I controlli riguardano profilo, lista dei seguiti, relay di lettura e scrittura, relay di ricezione, uso del dispositivo e chiavi di messaggistica. Vedi **Verifica del tuo account…**, la fase corrente (**Fase X di Y**) e quante fasi sono complete. Alcuni controlli richiedono più tempo. Tocca **Dettagli** per vedere ogni controllo sotto **Controlli di configurazione**, con uno stato come **In attesa**, **Verifica in corso**, **Pronto**, **Richiede attenzione**, **Riprova**, **In attesa dell’app di firma** o **Saltato**. **Altre opzioni** elenca altre azioni.

Se la configurazione ti chiede di decidere quali relay usare, tocca **Esamina le modifiche suggerite** o **Controlla relay**, poi controlla le liste di lettura e scrittura proposte. I consigli mantengono le voci di relay esistenti, mentre un elenco personalizzato rimuove le voci che lasci fuori. Le modifiche possono influire sulle tue altre app Nostr, quindi controlla le liste prima di scegliere **Salva**. Scegli **Scarta la proposta** se non vuoi pubblicarle.

<figure><a href="/docs/android/setup-relays.svg"><img src="/docs/android/setup-relays.svg" alt="Configurazione dell'account, fase 3 di 6, Relay di lettura e scrittura, con elenchi di relay di esempio, Salva e Scarta la proposta." loading="lazy" width="360" height="665" /></a><figcaption class="type-small">Controlla i relay di lettura e scrittura proposti, poi salvali o annulla le modifiche. Seleziona l'immagine per ingrandirla.</figcaption></figure>

Alla domanda **Aggiungere un profilo?** puoi scegliere **Modifica il profilo** o **Continua senza un profilo**. Aggiungere un profilo aggiorna il tuo profilo nelle altre app Nostr.

<figure><a href="/docs/android/setup-checklist.svg"><img src="/docs/android/setup-checklist.svg" alt="Configurazione dell'account alla fase 1 di 6, Profilo, con Continua senza un profilo e Modifica il profilo." loading="lazy" width="360" height="380" /></a><figcaption class="type-small">La configurazione dell'account chiede se aggiungere un profilo. Puoi continuare senza e aggiungerlo più tardi. Seleziona l'immagine per ingrandirla.</figcaption></figure>

Subito dopo viene **Chat su questo dispositivo** (mostrato anche come **Un telefono per account**). Le chat non si sincronizzano tra telefoni, quindi usa questo account su un solo telefono alla volta. Se White Noise trova chiavi di messaggistica di un'altra app o di un altro dispositivo, questo dispositivo mantiene un elenco di chat separato, le chat nell'altra app restano lì e una nuova chat con te può arrivare in una delle due app. Se non riesce a controllare, lo dice e dà lo stesso avviso. Leggi l'avviso, poi tocca il pulsante di conferma per continuare.

<figure><a href="/docs/android/setup-device.svg"><img src="/docs/android/setup-device.svg" alt="Configurazione dell'account, fase 5 di 6, Chat su questo dispositivo, che spiega che le chat nell'altra app restano lì, con pulsanti per confermare e continuare o vedere i Dettagli." loading="lazy" width="360" height="500" /></a><figcaption class="type-small">La configurazione spiega che questo dispositivo mantiene le proprie chat quando l'account ha già chiavi di messaggistica di un'altra app o di un altro dispositivo. Seleziona l'immagine per ingrandirla.</figcaption></figure>

Se un relay non è raggiungibile o serve un’app di firma, scegli **Prova un altro relay di ricerca** o **Riconnetti l’app di firma**. Se la configurazione si ferma, tocca **Riprendi le verifiche**. Per fermarla, scegli **Annulla la configurazione**.

Quando ogni controllo è pronto, White Noise mostra **Apertura delle chat…**; tocca **Apri le chat** se resta in attesa. Per uscire prima, scegli **Completa più tardi**: i tuoi progressi vengono salvati e scegli di nuovo questo account per finire. Tutto ciò che è già stato pubblicato resta sui relay.

<figure><a href="/docs/android/setup-ready.svg"><img src="/docs/android/setup-ready.svg" alt="Messaggio Apertura delle chat con un pulsante Apri le chat." loading="lazy" width="360" height="135" /></a><figcaption class="type-small">Dopo tutte e sei le fasi, la configurazione apre le tue chat. Seleziona l'immagine per ingrandirla.</figcaption></figure>

## Scegli se condividere la diagnostica

Al termine della configurazione, **Aiuta a migliorare White Noise** compare sopra le tue chat con due interruttori, entrambi disattivati finché non li attivi:

- **Condividi dati di utilizzo**: uso delle funzioni e prestazioni dell'app.
- **Condividi log diagnostici**: dati tecnici sulla messaggistica.

Non c'è un pulsante di conferma. Quando chiudi il pannello, l'app salva le tue scelte. Se non hai scelto nulla, entrambe le opzioni restano disattivate. Puoi cambiare questa scelta più tardi in **Impostazioni** > **Privacy e sicurezza** > **Diagnostica e miglioramenti**; consulta [Privacy](/docs/using/privacy/android#diagnostics).

## Recupera una configurazione non terminata

White Noise offre due opzioni di recupero, e nessuna delle due ripristina la cronologia delle conversazioni precedenti.

- **Recupera** compare nella richiesta **Recuperare questo account?** quando un accesso precedente si è interrotto a metà. Il recupero cancella la configurazione non terminata e prova di nuovo ad accedere. Le chiavi di invito già pubblicate possono restare sui relay. **Annulla** chiude la richiesta e non cambia nulla.
- **Recupera configurazione** compare sotto **Recuperare la configurazione di accesso?** su un profilo salvato la cui configurazione va riparata. Disconnette quel profilo e cancella la configurazione rimasta a metà, quindi devi accedere di nuovo tu stesso con la chiave privata del profilo. Tutto ciò che è già stato pubblicato sui relay resta lì e non viene pubblicato nulla di nuovo. White Noise dice poi **Configurazione cancellata. Accedi di nuovo con la chiave privata di questo profilo.**

Se l'accesso si interrompe a causa di uno stato dell'account inatteso, White Noise dice che non è stato modificato nulla. Per altro aiuto consulta [Problemi di accesso](/docs/troubleshooting/access).
