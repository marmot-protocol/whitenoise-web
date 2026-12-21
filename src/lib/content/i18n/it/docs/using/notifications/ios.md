# Notifiche

Consenti gli avvisi, scegli come White Noise controlla i messaggi e decidi cosa appare nelle notifiche. Apri **Impostazioni**, poi **Notifiche**.

## Consenti le notifiche

Se iOS non l'ha ancora chiesto, la schermata mostra **Consenti le notifiche per usare queste opzioni** con un pulsante **Consenti notifiche**.

1. Tocca **Consenti notifiche**.
2. Accetta la richiesta di autorizzazione di iOS.

Risultato atteso: le scelte per le notifiche diventano disponibili.

Se la schermata mostra **Le notifiche sono disattivate**, tocca **Apri Impostazioni**, attiva le notifiche per White Noise nelle Impostazioni di iOS, poi torna indietro.

<figure><a href="/docs/ios/notifications.svg"><img src="/docs/ios/notifications.svg" alt="Le notifiche sono disattivate, con Apri Impostazioni e le scelte di Anteprima delle notifiche attenuate." loading="lazy" width="1206" height="2340" /></a><figcaption class="type-small">Quando le notifiche di iOS sono disattivate, usa Apri Impostazioni per consentirle. Le scelte dell'anteprima restano non disponibili finché non è possibile consegnare le notifiche locali. Questa immagine non dimostra la consegna push. Seleziona l'immagine per ingrandirla.</figcaption></figure>

## Scegli come arrivano i messaggi

In **Profilo attuale**, ogni profilo ha le proprie scelte:

- **Notifiche locali** mostra le notifiche dei messaggi su questo iPhone. Con Native Push disattivato, la consegna può attendere che White Noise sia attivo.
- **Native Push** usa un segnale di risveglio generico così White Noise può controllare i nuovi messaggi in background, e aiuta le notifiche ad arrivare quando White Noise è chiuso. I dettagli dei messaggi restano su questo iPhone.

Per essere avvisato mentre White Noise è in background, attiva entrambi gli interruttori. Se compare **La configurazione delle notifiche push native è incompleta.**, tocca **Riprova** sotto di essa.

## Menzioni nelle chat silenziate

Con **Menzioni nelle chat silenziate** attivo, continui a ricevere notifiche quando ti menzionano nelle chat silenziate, comprese quelle impostate su **Niente**. L'impostazione vale per tutti i profili su questo dispositivo. Disattivala per non ricevere alcun avviso dalle chat silenziate.

## Anteprime nella schermata di blocco

In **Tutti i profili su questo dispositivo**, **Anteprima delle notifiche** vale per ogni profilo. Scegli **Mittente e messaggio**, **Solo mittente** o **Generico**; la riga di esempio mostra cosa visualizza ciascuna modalità. Scegli un'anteprima con meno dettagli se altre persone possono vedere il tuo telefono. Una menzione in un'anteprima mostra il nome della persona, o un npub abbreviato quando il nome non è noto.

Quando questo iPhone viene scollegato da un profilo, White Noise rimuove le notifiche di quel profilo da questo iPhone. Le notifiche degli altri tuoi profili restano.

Le scelte dell'anteprima e delle menzioni restano non disponibili finché **Notifiche locali** non è attivo e le notifiche di iOS non sono consentite.

## Strumenti di sviluppo

Dopo aver attivato **Strumenti di sviluppo** in **Impostazioni > Strumenti di sviluppo**, la schermata delle notifiche mostra anche una sezione **Sviluppatore**. Riporta lo stato del token APNS e del server push, con **Richiedi token APNS**, **Aggiorna token APNS** e **Sincronizza la registrazione nativa** per diagnosticare la registrazione push. La normale configurazione delle notifiche richiede solo le scelte sopra.

## Se le notifiche sono in ritardo o mancano

1. Conferma che le notifiche siano consentite per White Noise nelle Impostazioni di iOS.
2. Controlla che **Notifiche locali** sia attivo per il profilo attuale.
3. Attiva **Native Push** così i controlli possono essere eseguiti in background.
4. Apri White Noise. I messaggi in attesa arrivano mentre l'app è attiva.

## Correlati

- [Media e download su iOS](/docs/using/media/ios)
- [Notifiche su Android](/docs/using/notifications/android)
