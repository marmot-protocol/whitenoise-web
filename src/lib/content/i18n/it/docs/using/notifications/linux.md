# Notifiche

Gestisci le notifiche desktop, i suoni e le anteprime dei messaggi in White Noise per Windows e Linux.

Le istruzioni si riferiscono alla versione `v2026.11.27-build.2` (vedi [compatibilità](/docs/compatibility#linux-and-windows)) e valgono per Windows e Linux, salvo dove specificato. Le schermate mostrano l'app per Linux alla versione `v2026.10.6-build.1` con dati fittizi e senza connessione. L'invio di messaggi tra client diversi e il recupero completo non sono stati verificati.

## Scegli cosa appare sul desktop

> Le notifiche del desktop vengono mostrate fuori dalla conversazione cifrata. Il centro notifiche o la schermata di blocco del tuo desktop possono esporle. Disattivare le anteprime dei messaggi nasconde il testo del messaggio, non il titolo della notifica.

1. Apri **Impostazioni > Notifiche**.
2. In **Notifiche sul desktop**, usa **Notifiche desktop** per attivare o disattivare gli avvisi dei messaggi.
3. Usa **Suono delle notifiche sul desktop** per gestire l'audio delle notifiche.
4. Disattiva **Anteprima dei messaggi** per mostrare **Nuovo messaggio** al posto del testo del messaggio.
5. Scegli **Invia prova** accanto a **Invia una notifica di prova** per verificare le impostazioni del suono e delle anteprime.

I comandi per il suono, le anteprime e la prova funzionano solo quando l'opzione **Notifiche desktop** è attiva. In una nuova installazione, le notifiche desktop, i suoni e le anteprime sono attivi. Controlla queste impostazioni prima di usare White Noise su uno schermo condiviso.

**Suoni dei messaggi**, in **Suoni nell’app**, è un'opzione separata che riproduce brevi toni quando invii o ricevi un messaggio o quando l'invio non riesce. Disattivala se vuoi silenziare anche questi suoni dell'app.

Su Windows, una notifica appare a partire da un'icona temporanea di White Noise nell'area di notifica e usa il suono di sistema Asterisco. Su Linux, gli avvisi vengono gestiti dal servizio di notifica dell'ambiente desktop.

<figure><a href="/docs/linux/notifications.svg"><img src="/docs/linux/notifications.svg" alt="Opzioni delle notifiche desktop, dei suoni e delle anteprime dei messaggi, con il pulsante Invia prova in una versione precedente." loading="lazy" width="1110" height="442" /></a><figcaption class="type-small">Impostazioni delle notifiche in una versione precedente. Nella versione attuale sono suddivise tra Notifiche sul desktop e Suoni nell’app. Seleziona l'immagine per ingrandirla.</figcaption></figure>

## Silenzia una conversazione

1. Fai clic con il tasto destro sulla riga della conversazione nell'elenco delle chat.
2. Scegli **Silenzia**.
3. Per ripristinare gli avvisi più tardi, fai clic con il tasto destro sulla riga e scegli **Riattiva**.

Silenziare cambia la tua preferenza locale, non l'appartenenza al gruppo né le impostazioni delle altre persone. È separato dalla disattivazione delle notifiche desktop per l'intera app.

La campanella nell'intestazione di una conversazione apre la sezione **Menzioni**. Per silenziare una chat o riattivare le notifiche, usa il menu nell'elenco delle chat.

## Capisci quando viene inviato un avviso

Un messaggio in arrivo può generare una notifica mentre guardi un'altra chat o mentre l'app è in background. White Noise non mostra una notifica se la sua finestra è in primo piano e stai già leggendo quella conversazione.

Le chat silenziate, i tuoi messaggi e i messaggi delle persone che hai bloccato non generano avvisi. Modifiche, reazioni, eliminazioni ed eventi di sistema non generano avvisi di nuovi messaggi. Gli account connessi possono ricevere messaggi in background mentre usi un altro account.

Per le notifiche desktop, White Noise deve essere in esecuzione e l'account deve essere connesso. **Blocca ora** interrompe il servizio di messaggistica finché non inserisci di nuovo la password della cassaforte. Quando l'app è chiusa, non c'è un servizio push che ti invia notifiche.

## Se mancano avvisi o suoni

1. Verifica che l'opzione **Notifiche desktop** sia attiva, poi scegli **Invia prova**. Su Linux l'app indica se il servizio di notifica ha accettato la prova. Su Windows ti chiede di controllare se ricevi la notifica di prova.
2. Controlla le impostazioni di notifica del sistema, la modalità Non disturbare o Concentrazione e l'uscita audio. Queste impostazioni possono nascondere o silenziare un avviso anche quando White Noise lo richiede.
3. Verifica che la conversazione non sia silenziata.
4. Per una verifica con un messaggio reale, esci dalla conversazione o sposta il focus su un'altra finestra. Un messaggio che arriva nella conversazione aperta e con il focus è volutamente silenzioso.
5. Se non hai ricevuto il messaggio, controlla la connessione e lo stato del firmatario, oltre alle impostazioni delle notifiche.

Se il problema continua, consulta [Diagnostica e log locali](/docs/settings/linux/diagnostics). Prima di condividere i log, rimuovi il contenuto dei messaggi e i dettagli dell'account che vuoi mantenere privati.

## Correlati

- [Impostazioni per Linux e Windows](/docs/settings/linux)
- [Gruppi](/docs/using/groups/linux)
- [Controlli della privacy](/docs/using/privacy/linux)
