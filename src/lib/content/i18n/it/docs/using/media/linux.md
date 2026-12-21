# Foto, file e messaggi vocali

Come inviare e aprire allegati e messaggi vocali in White Noise per Windows e Linux.

Le istruzioni si riferiscono alla versione `v2026.11.27-build.2` (vedi [compatibilità](/docs/compatibility#linux-and-windows)) e valgono per Windows e Linux, salvo dove specificato. Le schermate mostrano l'app per Linux alla versione `v2026.10.6-build.1` con dati fittizi e senza connessione. L'invio di messaggi tra client diversi e il recupero completo non sono stati verificati.

## Inviare foto o file

1. Apri la conversazione e fai clic sulla graffetta nel campo messaggio.
2. Scegli uno o più file nel selettore di file.
3. Controlla gli allegati preparati sopra il campo messaggio. Fai clic sul controllo di rimozione di un allegato se hai scelto il file sbagliato.
4. Premi Invio per inviare. Puoi inviare allegati anche senza aggiungere testo.

Puoi anche incollare un'immagine o dei file nel campo del messaggio con Ctrl+V. Le immagini e i file in un formato supportato vengono aggiunti alla bozza come allegati.

Marmot cifra i contenuti allegati alle chat. Le immagini del profilo vengono pubblicate e sono visibili a tutti. Vedi [Il tuo profilo](/docs/using/profiles/linux).

<figure><a href="/docs/linux/composer.svg"><img src="/docs/linux/composer.svg" alt="Campo per scrivere il messaggio, con la bozza fittizia Gli scoiattoli hanno preso in prestito l'ordine del giorno e i comandi per allegare file e usare il microfono." loading="lazy" width="692" height="107" /></a><figcaption class="type-small">Una bozza fittizia nel campo per scrivere il messaggio in una versione precedente. La graffetta serve ad aggiungere allegati e il microfono avvia la registrazione. Non è stato inviato alcun messaggio. Seleziona l'immagine per ingrandirla.</figcaption></figure>

## Registrare un messaggio vocale

Il pulsante del microfono avvia la registrazione con il dispositivo di ingresso predefinito del sistema. Nell'app desktop basta fare clic. Nell'app mobile occorre tenere premuto.

1. Fai clic sul microfono nel campo messaggio.
2. Attendi che **Avvio del microfono…** lasci il posto al timer **Registrazione**, poi controlla il timer e l'indicatore del livello di ingresso mentre parli.
3. Fai clic su **Invia** o premi Invio per fermare e inviare la registrazione come allegato WAV.
4. Per scartarla, fai invece clic su **Annulla** o premi Esc.

Con **Invia**, la registrazione parte subito senza passare dalla bozza. Se White Noise non riesce ad aprire il microfono, controlla il dispositivo di ingresso e l'accesso al microfono nelle impostazioni di sistema, poi riprova. Nelle impostazioni di Windows, verifica che l'opzione **Consenti alle app desktop di accedere al microfono** sia attiva in **Privacy e sicurezza > Microfono** (**Privacy > Microfono** su Windows 10).

## Riprodurre e visualizzare in anteprima gli allegati

Le immagini possono comparire come album, mentre video e audio hanno controlli di riproduzione nella conversazione. Apri un allegato per usare la sua anteprima. Le anteprime supportate includono PDF, archivi, file sorgente con evidenziazione della sintassi e modelli STL, OBJ, FBX e GLB.

I riquadri e le anteprime dei PDF offrono **Schermo intero**. Riempie la finestra dell'app, non il desktop. Usa i controlli di pagina per scorrere il documento; **Esci da schermo intero** torna all'anteprima, ed Esc la chiude.

Le anteprime GLB mostrano scene statiche che puoi ruotare e ingrandire e includono un ispettore. Le animazioni e alcune caratteristiche dei modelli compressi o avanzati non sono supportate. Il visualizzatore non scarica le risorse esterne del modello. Il file originale può contenere elementi che non compaiono nell'anteprima.

Un tipo di file non supportato può comunque essere salvato. Un'anteprima non garantisce che un file sia sicuro da eseguire in un altro programma.

Su Linux, le app webxdc (`.xdc`) si aprono in un visualizzatore separato. Su Windows compaiono come riquadri e non si avviano. Il resto degli allegati funziona come su Linux.

## Salvare un file fuori da White Noise

> Un allegato salvato è una copia leggibile fuori dall'archivio cifrato della chat. Altri programmi e chiunque abbia accesso alla destinazione potrebbero poterlo leggere. I messaggi effimeri e l'eliminazione successiva non rimuovono quella copia.

Fai clic su **Salva** nell'anteprima di un allegato, oppure fai clic con il tasto destro sul messaggio e scegli **Salva** seguito dal nome del file dell'allegato. Scegli una destinazione nella finestra di salvataggio.

Il controllo **File** dell'intestazione della chat apre il browser dei file della conversazione. Anche le impostazioni del gruppo mostrano i contenuti condivisi. Queste viste aiutano a trovare un allegato senza scorrere manualmente la conversazione.

## Trascrivere audio o dettare una bozza

1. Apri **Impostazioni > Lingua e voce** e trova **Da voce a testo**.
2. Attivalo e seleziona un **Modello di trascrizione** da scaricare. Attendi che diventi disponibile.
3. Su un allegato audio, usa **Trascrivi** per trasformare il parlato in testo in locale.

Gli allegati M4A usano la scheda audio e il suo controllo Trascrivi, compresi i file che un altro client etichetta come `video/mp4`. Il download dei modelli richiede una connessione di rete; il riconoscimento vocale vero e proprio viene eseguito sul tuo dispositivo.

Quando la conversione da voce a testo è attiva, nel campo del messaggio compare **Detta**. Trasforma ciò che dici in una bozza senza inviarla. Rileggi il testo prima di inviarlo. Per inviare la registrazione della tua voce, segui i passaggi per il microfono qui sopra.

## Link a immagini e privacy

> Le anteprime automatiche dei link contattano host esterni, che possono vedere il tuo indirizzo IP. Il link a un'immagine non equivale a un allegato cifrato inviato tramite la chat.

I link diretti a file JPG, PNG, GIF e WebP possono mostrare un'anteprima dell'immagine nella chat. Per interrompere le nuove richieste automatiche, disattiva **Anteprime dei link** in **Impostazioni > Connessione**. Questo non interrompe il download degli allegati della chat.

I link a mappe possono mostrare riquadri con una posizione. Il primo riquadro chiede il permesso di caricare i dati della mappa. Leggi la richiesta prima di consentire connessioni esterne. Ricevere una mappa non condivide la tua posizione. Per inviare una posizione, usa **Invia posizione** in **Altri strumenti** nel campo del messaggio. Vedi [Controlli della privacy](/docs/using/privacy/linux#locations).

## Se un file non arriva o non si apre

Fai clic su un'immagine non caricata o sull'avviso che invita a riprovare per riavviare il download. Per un messaggio in uscita indicato come **Non riuscito**, scegli **Riprova**. Controlla la connessione e leggi lo stato prima di inviare un'altra copia.

Per problemi ripetuti di download, vedi [Diagnostica e log locali](/docs/settings/linux/diagnostics). Evita di includere allegati privati o testo decifrato dei messaggi in una segnalazione pubblica.

## Correlati

- [Messaggi](/docs/using/messages/linux)
- [Controlli della privacy](/docs/using/privacy/linux)
- [Impostazioni per Linux e Windows](/docs/settings/linux)
