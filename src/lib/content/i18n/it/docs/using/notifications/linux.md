# Notifiche

Controlla gli avvisi sul desktop, i suoni e le anteprime dei messaggi in White Noise per Linux.

Il testo segue la [fonte Linux verificata](/docs/compatibility#linux). Gli screenshot mostrano `v2026.10.6-build.1` con dati sintetici offline. I controlli possono differire; la messaggistica tra client diversi e il ripristino completo non sono stati verificati.

## Scegli cosa appare sul desktop

> Le notifiche del desktop vengono mostrate fuori dalla conversazione cifrata. Il centro notifiche o la schermata di blocco del tuo desktop possono esporle. Disattivare le anteprime dei messaggi nasconde il testo del messaggio, non il titolo della notifica.

1. Apri **Impostazioni > Notifiche**.
2. In **Messaggi in arrivo**, imposta **Notifiche desktop** per attivare o disattivare gli avvisi dei messaggi.
3. Imposta **Riproduci un suono** per l'audio delle notifiche.
4. Disattiva **Mostra anteprima del messaggio** se vuoi che il corpo dica **Nuovo messaggio** invece di mostrare il testo del messaggio.
5. Usa **Invia prova** sotto **Invia una notifica di prova** per controllare le scelte attuali di suono e anteprima.

Il pulsante di prova invia un avviso anche quando l'opzione Notifiche desktop è disattivata, così puoi provare un avviso prima di attivarla. Le anteprime dei messaggi e i suoni delle notifiche sono attivi in una nuova configurazione; rivedili prima di usare White Noise su uno schermo condiviso.

**Suoni dell'interfaccia** è un interruttore separato per brevi toni quando un messaggio parte, arriva o non riesce a essere inviato. Disattivalo anche tu se vuoi silenziare quei suoni dell'app.

<figure><a href="/docs/linux/notifications.svg"><img src="/docs/linux/notifications.svg" alt="Interruttori per notifiche desktop, suono e anteprima del messaggio con il pulsante Invia prova." loading="lazy" width="1110" height="442" /></a><figcaption class="type-small">Avvisi desktop, suoni delle notifiche, suoni dell'interfaccia e anteprime dei messaggi hanno interruttori separati. Seleziona l'immagine per ingrandirla.</figcaption></figure>

## Silenzia una conversazione

1. Fai clic con il tasto destro sulla riga della conversazione nell'elenco delle chat.
2. Scegli **Silenzia**.
3. Per ripristinare gli avvisi più tardi, fai clic con il tasto destro sulla riga e scegli **Riattiva**.

Silenziare cambia la tua preferenza locale, non l'appartenenza al gruppo né le impostazioni delle altre persone. È separato dalla disattivazione delle notifiche desktop per l'intera app.

La campanella nell'intestazione di una conversazione apre la sua casella delle menzioni; non è l'interruttore per silenziare. Usa il menu dell'elenco delle chat per Silenzia e Riattiva.

## Capisci quando viene inviato un avviso

Un messaggio in arrivo può inviare una notifica quando stai guardando un'altra chat o l'app è in background. White Noise sopprime l'avviso quando la sua finestra ha il focus e stai già guardando quella conversazione.

Le chat silenziate, i tuoi messaggi e i messaggi di persone che hai bloccato non producono avvisi desktop in arrivo. Modifiche, reazioni, eliminazioni e voci di sistema non generano avvisi di nuovo messaggio. Gli account connessi possono ricevere messaggi in background anche quando stai usando un altro account.

Gli avvisi desktop richiedono che l'app e la connessione del suo account siano in esecuzione. Bloccare White Noise chiude il suo runtime di messaggistica finché non lo sblocchi; non è un servizio di notifiche push mobile che funziona indipendentemente dall'app.

## Se mancano avvisi o suoni

1. Fai clic su **Invia prova**. Controlla la visualizzazione sul desktop e le scelte attuali di anteprima e suono senza richiedere un nuovo messaggio.
2. Controlla le impostazioni di notifica del tuo desktop, la modalità Non disturbare e l'uscita audio. Le regole del desktop possono nascondere o silenziare un avviso anche quando White Noise ne richiede uno.
3. Controlla che la conversazione non sia silenziata e che Notifiche desktop sia attivo.
4. Per una verifica con un messaggio reale, esci dalla conversazione o sposta il focus su un'altra finestra. Un messaggio che arriva nella conversazione aperta e con il focus è volutamente silenzioso.
5. Se il messaggio stesso non è arrivato, controlla la connessione e lo stato del firmatario, non solo gli interruttori delle notifiche.

Se il problema continua, usa [Diagnostica e log locali di Linux](/docs/settings/linux/diagnostics). Rimuovi il contenuto dei messaggi e i dettagli dell'account che non vuoi rivelare prima di condividere i log.

## Correlati

- [Impostazioni di Linux](/docs/settings/linux)
- [Gruppi](/docs/using/groups/linux)
- [Controlli della privacy](/docs/using/privacy/linux)
