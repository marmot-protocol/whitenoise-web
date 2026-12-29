# Installa e configura White Noise

White Noise per Android funziona su Android 11 o versioni successive. Dopo l'installazione puoi creare un nuovo profilo o accedere con un'identità Nostr che hai già.

## Scarica l'app

1. Scarica White Noise da [Zapstore](https://zapstore.dev/apps/dev.ipf.whitenoise.android), che ti consigliamo, oppure da [Google Play](https://play.google.com/store/apps/details?id=dev.ipf.whitenoise.android) o [GitHub](https://github.com/marmot-protocol/whitenoise-android/releases/latest).
2. Zapstore e Google Play: installa l'app dalla scheda di White Noise. Se lo store non ha una versione per il tuo telefono, usa un'altra opzione.
3. GitHub: scarica il file che termina con `.apk` e aprilo. Android potrebbe chiederti di consentire le installazioni dal tuo browser.
4. Apri White Noise.

**Risultato atteso:** la prima volta che usi l’app, si apre su una schermata accogliente con un nome casuale già pronto per te, come “Scarlet Penguin”. Vedi [La prima volta che apri White Noise](#first-time-opening-white-noise). Se hai ancora l’accesso attivo, le tue chat si aprono subito. Se hai già usato l’app o sul tuo telefono ci sono già dati dell’app, ma non hai effettuato l’accesso, vedi una schermata di benvenuto con **Registrati** e **Accedi**. Se l’app segnala un problema di connessione, connettiti al Wi-Fi o ai dati mobili e tocca **Riprova**.

<figure><a href="/docs/android/welcome.svg"><img src="/docs/android/welcome.svg" alt="Schermata di benvenuto con le scelte Accedi e Registrati." loading="lazy" width="360" height="160" /></a><figcaption class="type-small">Scegli Registrati per un nuovo profilo o Accedi per un'identità esistente. Seleziona l'immagine per ingrandirla.</figcaption></figure>

## La prima volta che apri White Noise

Quando apri White Noise per la prima volta, trovi già un nome casuale pronto per te, come “Scarlet Penguin”. Lo schermo mostra **Puoi già chattare. Sì, tutto qui.** Non viene ancora creato o pubblicato nulla.

**Il nome diventa parte del tuo profilo pubblico non appena White Noise crea il tuo account.** Per cambiarlo prima, tocca il saluto per aprire **Cambia nome**, modifica **Nome** o chiedi un altro suggerimento, poi tocca **Salva**. Finché l’account non viene creato, il nome è salvato solo su questo dispositivo.

Queste azioni creano il tuo account, pubblicano il nome e poi proseguono con l’opzione che hai toccato:

- **Condividi il tuo contatto**
- **Nuovo gruppo**
- **Chatta con il team**
- **Cerca per nome** nella pagina **Trova persone**
- Aprire un contatto che hai incollato o scansionato nella pagina **Trova persone**

**Trova persone**, **Fai un breve tour**, il pulsante delle impostazioni e **Usa un account esistente** non creano nulla. In **Trova persone**, inserisci un npub o un link di contatto nel campo **Link del contatto o chiave pubblica** oppure tocca **Scansiona codice QR**. Se inserisci una chiave privata, il campo la rifiuta e mostra **Tieni riservati i dati di accesso. Usa una chiave pubblica o un link del contatto.**

Mentre crea l’account, White Noise mostra **Configurazione dell’account…**. Se la creazione non riesce, mostra **Impossibile creare l’account. Riprova o accedi a un account che hai già.** Tocca **Riprova** per completare l’azione scelta oppure accedi.

Per usare un account che hai già, tocca **Usa un account esistente**. Vedi [Accedi con un’identità esistente](#sign-in-with-an-existing-identity).

## Crea un nuovo profilo

**Prima di registrarti, tieni presente che il tuo profilo è pubblico.** Tutti sulla rete possono vedere i dettagli che pubblichi, compresa la tua foto, quindi valuta di usare un soprannome al posto del tuo nome reale.

1. Tocca **Registrati** nella schermata di benvenuto per aprire il modulo **Registrati**.
2. Controlla il **Nome** che vedranno le altre persone. White Noise ne inserisce uno generato. Modificalo oppure tocca **Suggerisci nome** per averne un altro. Se svuoti il campo, White Noise pubblica un nome generato.
3. Se vuoi, aggiungi un testo in **Informazioni**, oppure tocca **Aggiungi foto** e scegli **Scegli dalle foto** o **Scegli dai file**. **Cerca immagine sul web** invia la tua ricerca e il tuo indirizzo IP a DuckDuckGo e ai siti che ospitano le immagini, quindi scegli un'immagine dal tuo dispositivo per evitarlo. Usa **Cambia foto** o **Rimuovi foto** per modificarla.
4. Tocca **Registrati**, poi attendi mentre White Noise mostra **Creazione identità**, **Caricamento…** e **Pubblicazione del profilo…**.

<figure><a href="/docs/android/sign-up.svg"><img src="/docs/android/sign-up.svg" alt="Il modulo Registrati mostra Aggiungi foto, un campo Nome compilato con “Scarlet Penguin” e un pulsante Suggerisci nome." loading="lazy" width="1080" height="1400" /></a><figcaption class="type-small">White Noise suggerisce un nome casuale. Puoi tenerlo o scrivere il nome che preferisci. In ogni caso, è il nome che vedranno le altre persone. Seleziona l'immagine per ingrandirla.</figcaption></figure>

Se la creazione dell'identità si interrompe, controlla la connessione e tocca di nuovo **Registrati**. Se l'identità è stata creata ma il caricamento della foto o la pubblicazione del profilo si sono fermati a metà, tocca **Riprova**: l'identità resta la stessa. Puoi anche scegliere **Continua senza queste modifiche**, che mantiene l'identità; modifica il profilo più tardi da [Profili](/docs/using/profiles/android).

## Accedi con un'identità esistente

Per un backup cifrato, segui prima [Importazione del backup cifrato](/docs/settings/identity#encrypted-backup-import).

Un'identità Nostr ha due chiavi: la tua chiave pubblica (npub) è l'indirizzo che condividi con le persone, mentre la tua chiave privata (nsec) ti fa accedere. Tieni privata la tua nsec, perché chiunque ne entri in possesso può agire al tuo posto.

1. Tocca **Accedi** nella schermata di benvenuto o **Usa un account esistente** dopo una nuova installazione, per aprire il modulo della chiave privata.
2. Incolla o digita la tua nsec in **Inserisci la chiave privata**. Per scansionarla invece, tocca **Scansiona codice QR** e consenti l'accesso alla fotocamera.
3. Tocca **Accedi** e attendi mentre compare **Accesso in corso…**. Poi White Noise termina la configurazione del tuo account. Quando l'accesso riesce, svuota il campo della chiave e gli appunti.

<figure><a href="/docs/android/sign-in.svg"><img src="/docs/android/sign-in.svg" alt="Modulo Accedi con un campo della chiave privata vuoto e il pulsante dello scanner QR." loading="lazy" width="360" height="235" /></a><figcaption class="type-small">Il campo della chiave privata accetta la tua nsec. Il pulsante QR apre lo scanner. Seleziona l'immagine per ingrandirla.</figcaption></figure>

**Accedi con Amber** compare solo quando l'app di firma Amber è installata. Toccalo, approva la richiesta di identità nella tua app di firma (passo 1 di 2), poi firma la prova di identità (passo 2 di 2). Se Amber segnala che l'accesso è stato annullato, ricomincia dalla schermata di benvenuto.

Se hai profili salvati su questo dispositivo, la schermata di benvenuto offre **Continua come [nome del profilo]**, oppure **Scegli profilo**.

Se un altro dei tuoi dispositivi ha scollegato da questo dispositivo un profilo salvato, la schermata di benvenuto ti propone di rimuoverlo. La rimozione elimina chat e dati del profilo solo da questo dispositivo. Gli altri dispositivi conservano i propri dati. Se inserisci la chiave privata di quel profilo per accedere, White Noise ti chiede prima conferma e propone **Rimuovi e accedi**. Vedi [Dispositivi collegati](/docs/using/devices/android#when-this-device-is-unlinked).

### Accedi con un’app di firma remota

Un’app di firma remota conserva la chiave privata in un’app di firma o su un altro dispositivo, e White Noise le chiede di approvare ogni azione. Un link `bunker://` funziona come una password, quindi tienilo riservato. White Noise non lo mostra né lo conserva.

1. Nel modulo della chiave privata, tocca **Usa un’app di firma remota**. Se inserisci un link `bunker://` nel campo della chiave e tocchi **Accedi**, White Noise apre **App di firma remota** con quel link.
2. Scegli **Usa un link Bunker** per incollare o scansionare il link fornito dall’app di firma, poi tocca **Continuare**. Oppure scegli **Mostra un codice di connessione** per permettere all’app di firma di scansionarlo da questa schermata. Il codice di connessione raggiunge l’app di firma attraverso i relay `relay.nsec.app` e `nos.lol`.
3. In **Consentire questa app di firma**, controlla le autorizzazioni che White Noise chiederà all’app di firma. Tocca **Mostra tutte le autorizzazioni** per vederle una per una. Sono tutte necessarie e l’app di firma deve comunque approvarle. Tocca **Accetta e connette**.
4. Approva la richiesta nell’app di firma. Se usi un link Bunker, White Noise mostra **Connettersi alla tua app di firma...** e può impiegare fino a 90 secondi. Se usi un codice di connessione, scansiona quello mostrato in **Scansione con la tua app di firma**, oppure tocca **Copia del codice di connessione** e incollalo nell’app di firma. Dopo un minuto White Noise elimina il codice copiato dagli appunti.
5. Se White Noise mostra **La tua app di firma richiede un’ulteriore verifica**, tocca **Pagina aperta di approvazione**, completa la verifica nel browser e poi tocca **Ho finito .**

**Risultato atteso:** White Noise mostra **Accesso in corso…**, poi prosegue con la configurazione dell’account.

Se l’app di firma rifiuta la richiesta, non risponde in tempo o non è raggiungibile, tocca **Prova di nuovo .** Se ha risposto per un altro account, non può eseguire le azioni richieste da White Noise o ha interrotto la connessione, non viene salvato nulla. Tocca **Inizia da capo .** e ripeti l’associazione.

Messaggi di accesso e cosa fare:

- **Questa è una chiave pubblica. Inserisci la tua chiave segreta (nsec) per accedere.** Sostituisci l'npub con la tua nsec.
- **Non sembra una chiave nsec o npub valida.** Cerca errori di battitura o caratteri mancanti.
- **Impossibile accedere con questa chiave. Controllala e riprova.** Compare anche per una chiave cifrata che inizia con `ncryptsec1`, che questa schermata non può importare.
- **La configurazione dell’account non è stata completata. Tocca di nuovo Accedi per riprenderla.** oppure **La configurazione dell’account è ancora in corso. Tocca di nuovo Accedi per completarla.** Tocca di nuovo **Accedi**.
- **Stato dell’account inatteso, quindi l’accesso è stato interrotto. Non è stato modificato nulla.** Consulta [Problemi di accesso](/docs/troubleshooting/access).

Senza connessione, White Noise dice **Nessuna connessione Internet** e ti chiede di riconnetterti e riprovare.

## Completa la configurazione dell'account

Se dopo l’accesso si apre **Configura account**, White Noise sta controllando il tuo account a fasi. La barra di avanzamento mostra la fase corrente e la pagina presenta una decisione alla volta. I controlli riguardano profilo, lista dei seguiti, relay di lettura e scrittura, relay di ricezione, uso del dispositivo e chiavi di messaggistica. Vedi **Verifica del tuo account…**, la fase corrente (**Fase X di Y**) e quante fasi sono complete. Alcuni controlli richiedono più tempo. Tocca **Dettagli** per vedere ogni controllo sotto **Controlli di configurazione**, con uno stato come **In attesa**, **Verifica in corso**, **Pronto**, **Richiede attenzione**, **Riprova**, **In attesa dell’app di firma** o **Saltato**. **Altre opzioni** elenca altre azioni.

Se la configurazione ti chiede di decidere quali relay usare, tocca **Esamina le modifiche suggerite** o **Modifica relay**, poi controlla le liste di lettura e scrittura proposte. I consigli mantengono le voci di relay esistenti, mentre un elenco personalizzato rimuove le voci che lasci fuori. Le modifiche possono influire sulle tue altre app Nostr, quindi controlla le liste prima di scegliere **Salva**. Scegli **Scarta la proposta** se non vuoi pubblicarle. Se alcuni relay non sono utilizzabili, **Rimuovi i relay non utilizzabili** li toglie dall’elenco. White Noise pubblica le modifiche solo dopo che hai salvato.

<figure><a href="/docs/android/setup-relays.svg"><img src="/docs/android/setup-relays.svg" alt="Configurazione dell'account, fase 3 di 6, Relay di lettura e scrittura, con elenchi di relay di esempio, Salva e Scarta la proposta." loading="lazy" width="360" height="665" /></a><figcaption class="type-small">Controlla i relay di lettura e scrittura proposti, poi salvali o annulla le modifiche. Seleziona l'immagine per ingrandirla.</figcaption></figure>

Alla domanda **Aggiungere un profilo?** puoi scegliere **Aggiungi profilo** o **Non ora**. Aggiungere un profilo aggiorna il tuo profilo nelle altre app Nostr.

<figure><a href="/docs/android/setup-checklist.svg"><img src="/docs/android/setup-checklist.svg" alt="Configurazione dell'account alla fase 1 di 6, Profilo, con Continua senza un profilo e Modifica il profilo." loading="lazy" width="360" height="380" /></a><figcaption class="type-small">La configurazione dell'account chiede se aggiungere un profilo. Puoi continuare senza e aggiungerlo più tardi. Seleziona l'immagine per ingrandirla.</figcaption></figure>

Poi viene **Chat su questo dispositivo**. Qui White Noise indica se ha trovato tracce di un accesso precedente all’account su un altro dispositivo o in un’altra app. Se le ha trovate, dopo l’accesso puoi collegare questo dispositivo per ricevere le chat dagli altri dispositivi. Vedi [Dispositivi collegati](/docs/using/devices/android). Se non ha potuto completare la verifica, ti avvisa che le chat di un’altra app non compariranno qui automaticamente. Conferma di aver capito per continuare.

<figure><a href="/docs/android/setup-device.svg"><img src="/docs/android/setup-device.svg" alt="Configurazione dell'account, fase 5 di 6, Chat su questo dispositivo, che spiega che le chat nell'altra app restano lì, con pulsanti per confermare e continuare o vedere i Dettagli." loading="lazy" width="360" height="500" /></a><figcaption class="type-small">Mostrato dalla versione 2026.11.17: la configurazione avvisa che le chat di un'altra app non compaiono automaticamente; nella versione 2026.12.18 puoi collegare questo dispositivo subito dopo. Seleziona l'immagine per ingrandirla.</figcaption></figure>

Se un relay non è raggiungibile o serve un’app di firma, scegli **Prova un altro relay di ricerca** o **Riconnetti Amber**. Se la configurazione si ferma, tocca **Riprendi le verifiche**. Per fermarla, scegli **Annulla la configurazione**.

Quando ogni controllo è pronto, White Noise mostra **Apertura delle chat…**; tocca **Apri le chat** se resta in attesa. Per uscire prima, scegli **Completa più tardi**: i tuoi progressi vengono salvati e scegli di nuovo questo account per finire. Tutto ciò che è già stato pubblicato resta sui relay.

<figure><a href="/docs/android/setup-ready.svg"><img src="/docs/android/setup-ready.svg" alt="Messaggio Apertura delle chat con un pulsante Apri le chat." loading="lazy" width="360" height="135" /></a><figcaption class="type-small">Dopo tutte e sei le fasi, la configurazione apre le tue chat. Seleziona l'immagine per ingrandirla.</figcaption></figure>

Se White Noise ha trovato lo stesso account su un altro dispositivo, dopo la configurazione chiede **Collegare questo dispositivo?**. Vedi [Collega un nuovo dispositivo](/docs/using/devices/android#link-a-new-device).

## Scegli se condividere la diagnostica

Dopo che inizi a usare White Noise, nell’elenco delle chat compare **Aiutaci a correggere i bug più in fretta**. Tocca **Rivedi e condividi** per aprire **Aiuta a migliorare White Noise**, dove entrambi gli interruttori di condivisione sono inizialmente disattivati:

- **Condividi dati di utilizzo**: quali funzioni vengono usate e quanto rapidamente rispondono.
- **Condividi log diagnostici**: registri di invio, ricezione e sincronizzazione che aiutano a risolvere i problemi di consegna.

Non c'è un pulsante di conferma. Quando chiudi il pannello, l'app salva le tue scelte. Se non hai scelto nulla, entrambe le opzioni restano disattivate. Dopo una nuova installazione, White Noise conserva i log diagnostici locali per un massimo di 24 ore senza caricarli finché non rispondi, e attivare **Condividi log diagnostici** può caricare anche i log idonei già presenti sul dispositivo (vedi [Quando White Noise te lo chiede per la prima volta](/docs/settings/android/diagnostics#when-white-noise-first-asks)). Puoi cambiare questa scelta più tardi in **Impostazioni** > **Privacy e sicurezza** > **Diagnostica e miglioramenti**; consulta [Privacy](/docs/using/privacy/android#diagnostics).

## Recupera una configurazione non terminata

White Noise offre due opzioni di recupero, e nessuna delle due ripristina la cronologia delle conversazioni precedenti.

- **Recupera** compare nella richiesta **Recuperare questo account?** quando un accesso precedente si è interrotto a metà. Il recupero cancella la configurazione non terminata e prova di nuovo ad accedere. Le chiavi di invito già pubblicate possono restare sui relay. **Annulla** chiude la richiesta e non cambia nulla.
- **Recupera configurazione** compare sotto **Recuperare la configurazione di accesso?** su un profilo salvato la cui configurazione va riparata. Disconnette quel profilo e cancella la configurazione rimasta a metà, quindi devi accedere di nuovo tu stesso con la chiave privata del profilo. Tutto ciò che è già stato pubblicato sui relay resta lì e non viene pubblicato nulla di nuovo. White Noise dice poi **Configurazione cancellata. Accedi di nuovo con la chiave privata di questo profilo.**

Se l'accesso si interrompe a causa di uno stato dell'account inatteso, White Noise dice che non è stato modificato nulla. Per altro aiuto consulta [Problemi di accesso](/docs/troubleshooting/access).
