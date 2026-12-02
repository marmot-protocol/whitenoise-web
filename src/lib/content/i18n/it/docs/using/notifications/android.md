# Notifiche

Scegli cosa mostrano le notifiche, come White Noise le riceve in background e quali suoni usano. Apri **Impostazioni**, poi **Notifiche**. La schermata ha una scelta **Anteprima notifiche** e tre link: **Suoni e vibrazione**, **Consegna e batteria** e **Impostazioni di notifica Android**.

## Consenti le notifiche

1. Tocca **Consenti le notifiche**.
2. Accetta la richiesta di autorizzazione di Android.

Se rifiuti, White Noise mostra **Autorizzazione di notifica negata**. La schermata mostra poi **Le notifiche sono disattivate**. Tocca quell'avviso per aprire le impostazioni di Android, attiva le notifiche per White Noise, poi torna indietro.

<figure><a href="/docs/android/notifications.svg"><img src="/docs/android/notifications.svg" alt="Impostazioni delle notifiche con le scelte Nome e messaggio, Solo nome e Nascosto evidenziate." loading="lazy" width="1080" height="1730" /></a><figcaption class="type-small">Anteprima notifiche controlla se gli avvisi includono i nomi e il testo dei messaggi. Seleziona l'immagine per ingrandirla.</figcaption></figure>

## Scegli cosa mostrano le notifiche

In **Anteprima notifiche**, scegline una:

- **Nome e messaggio** mostra il mittente e il testo del messaggio.
- **Solo nome** mostra il mittente e la conversazione, e nasconde il testo del messaggio e le emoji di reazione.
- **Nascosto** mostra il nome White Noise e una riga generica **Nuova notifica**.

Finché non accetti l'invito a un gruppo, ti avvisa solo l'invito. Dice **Invito a** e il nome del gruppo, oppure **Apri White Noise per visualizzare l’invito** quando il gruppo non ha un nome, e non nomina mai chi ti ha invitato. I messaggi, le reazioni e le modifiche amministrative in quel gruppo restano silenziosi finché non accetti.

La scelta dell'anteprima vale per ogni account su questo dispositivo. Se il salvataggio non riesce, compare una riga **Riprova** con la nota **Le modifiche potrebbero andare perse dopo il riavvio.** Tocca **Riprova** finché non scompare. Tieni premuta un'impostazione di notifica per vederne una breve spiegazione.

## Immagini nelle notifiche

Con **Nome e messaggio** o **Solo nome**, una notifica può mostrare l'immagine del contatto o del gruppo. Se non ce n'è una, ripiega su un badge con una lettera. Un messaggio con foto dice «ha inviato una foto» con Nome e messaggio, e **Nuovo messaggio** con Solo nome. Con **Nascosto**, una notifica mostra solo il nome White Noise e **Nuova notifica**.

## Scegli un metodo di consegna

Apri **Consegna e batteria**. In **Consegna**, scegline uno:

- **Notifiche push** usa i server di Google (Firebase Cloud Messaging) per svegliare brevemente White Noise, che poi controlla in modo sicuro se ci sono messaggi.
- **Notifiche** mantiene una connessione persistente finché le notifiche sono attive e le crea su questo dispositivo.

Le notifiche push possono non essere disponibili. La schermata ne mostra allora il motivo: **Non disponibile: questa build non ha un server push configurato.**, **Richiede servizi Google Play compatibili.** o **Non disponibile: Firebase non è configurato o non si è avviato.** In questi casi usa **Notifiche**. La riga **Consegna e batteria** nella schermata principale mostra il metodo attivo come **Push** o **Locale**.

## Controlla i controlli di Android

In **Controlli Android**, **Consegna e batteria** mostra:

- **Autorizzazione notifiche**: **Consentita** o **Bloccata**. Gli avvisi compaiono solo se hai concesso l'autorizzazione.
- **Criteri batteria**: **Ottimizzata**, **Senza restrizioni**, **Limitata** o **Non disponibile**. I criteri della batteria possono ritardare la consegna in entrambe le modalità.

Tocca una voce per aprire le impostazioni di Android corrispondenti. Se White Noise segnala **Impossibile aprire le impostazioni delle notifiche**, apri le Impostazioni di Android e trova White Noise da solo. I valori si aggiornano quando torni indietro.

## Suoni e vibrazione

Apri **Suoni e vibrazione**. Android imposta suono, vibrazione e importanza per ogni categoria di notifica, quindi tocca una categoria per aprirne le impostazioni di Android. Le categorie sono Messaggi diretti, Messaggi di gruppo, Menzioni, Reazioni, Inviti, Modifiche all’appartenenza ai gruppi, Attività dell’agente, Aggiornamenti dell'app e Riepilogo delle notifiche. Android permette anche di impostare un suono per una singola conversazione o persona.

In **Suoni White Noise**:

- **White Noise Ding** e **White Noise Pulse**: toccane uno per ascoltarlo e toccalo di nuovo per fermarlo. L'anteprima segue il volume delle notifiche, la modalità Silenzioso e Non disturbare, e non cambia alcun avviso.
- **Aggiungi ai suoni di Android** aggiunge entrambi i toni al selettore dei suoni di Android. Poi apri una categoria e scegli **Suono**. Alcuni dispositivi li elencano in I miei suoni. L'aggiunta non cambia alcun avviso. Le conversazioni e le persone con un proprio suono lo mantengono.

### Silenzioso durante i podcast

**Silenzioso durante i podcast** è disattivato per impostazione predefinita, e White Noise mantiene una scelta che hai già fatto. Quando lo attivi, i messaggi arrivano in silenzio mentre è in riproduzione un podcast o un audiolibro, così non viene interrotto. Le menzioni continuano ad avvisare.

## Correlati

- [Media e download su Android](/docs/using/media/android)
- [Notifiche su iOS](/docs/using/notifications/ios)
