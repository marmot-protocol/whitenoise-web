# Foto, file e messaggi vocali

Allega file, registra audio e apri i contenuti ricevuti in White Noise per Linux.

Il testo segue la [fonte Linux esaminata](/docs/compatibility#linux). Le schermate mostrano `v2026.10.6-build.1` con dati sintetici offline. I controlli possono differire; la messaggistica tra client diversi e il recupero completo non sono stati verificati.

## Inviare foto o file

1. Apri la conversazione e fai clic sulla graffetta nel campo messaggio.
2. Scegli uno o più file nel selettore di file.
3. Controlla gli allegati preparati sopra il campo messaggio. Fai clic sul controllo di rimozione di un allegato se hai scelto il file sbagliato.
4. Premi Invio per inviare. Puoi inviare allegati anche senza aggiungere testo.

Puoi anche incollare nel campo messaggio un'immagine copiata o dei file copiati con Ctrl+V. Un'immagine o un file supportato negli appunti diventa un allegato preparato invece di testo incollato.

Marmot cifra i contenuti allegati alle chat. Le immagini del profilo vengono pubblicate e sono visibili a tutti. Vedi [Il tuo profilo](/docs/using/profiles/linux).

<figure><a href="/docs/linux/composer.svg"><img src="/docs/linux/composer.svg" alt="Campo messaggio con la bozza fittizia Gli scoiattoli hanno preso in prestito l'ordine del giorno della riunione, con i controlli per gli allegati e il microfono." loading="lazy" width="692" height="107" /></a><figcaption class="type-small">Una bozza fittizia nel vero campo messaggio. La graffetta aggiunge allegati; il microfono avvia la registrazione. Non è stato inviato nulla. Seleziona l'immagine per ingrandirla.</figcaption></figure>

## Registrare un messaggio vocale

Il pulsante del microfono avvia la registrazione con il dispositivo di ingresso predefinito del tuo sistema. A differenza dei controlli mobili a pressione prolungata, su Linux si inizia con un clic.

1. Fai clic sul microfono nel campo messaggio.
2. Controlla il timer **Registrazione** e l'indicatore del livello di ingresso mentre parli.
3. Fai clic su **Invia** o premi Invio per fermare e inviare la registrazione come allegato WAV.
4. Per scartarla, fai invece clic su **Annulla** o premi Esc.

**Invia** invia la registrazione; non inserisce un'anteprima nella bozza per rivederla. Se White Noise non riesce ad aprire il microfono, controlla il dispositivo di ingresso e l'accesso al microfono nelle impostazioni del desktop, poi riprova.

## Riprodurre e visualizzare in anteprima gli allegati

Le immagini possono comparire come album, mentre video e audio hanno controlli di riproduzione nella conversazione. Apri un allegato per usare la sua anteprima. Le anteprime supportate includono PDF, archivi, file sorgente con evidenziazione della sintassi e modelli STL, OBJ, FBX e GLB.

I riquadri e le anteprime dei PDF offrono **Schermo intero**. Riempie la finestra dell'app, non il desktop. Usa i controlli di pagina per scorrere il documento; **Esci da schermo intero** torna all'anteprima, ed Esc la chiude.

Le anteprime GLB mostrano scene statiche. Puoi ruotare la visuale, usare lo zoom e consultare l’ispettore. L'animazione e alcune funzioni di modello compresse o avanzate non sono supportate, e il visualizzatore non recupera le risorse esterne di un modello. Un file che si apre senza queste funzioni non significa che il file originale ne sia privo.

Un tipo di file non supportato può comunque essere salvato. Un'anteprima non garantisce che un file sia sicuro da eseguire in un altro programma.

## Salvare un file fuori da White Noise

> Un allegato salvato è una copia leggibile fuori dall'archivio cifrato della chat. Altri programmi e chiunque abbia accesso alla destinazione potrebbero poterlo leggere. I messaggi effimeri e l'eliminazione successiva non rimuovono quella copia.

Fai clic su **Salva** nell'anteprima di un allegato, oppure fai clic con il tasto destro sul messaggio e scegli **Salva** seguito dal nome del file dell'allegato. Scegli una destinazione nella finestra di salvataggio.

Il controllo **File** dell'intestazione della chat apre il browser dei file della conversazione. Anche le impostazioni del gruppo mostrano i contenuti condivisi. Queste viste aiutano a trovare un allegato senza scorrere manualmente la conversazione.

## Trascrivere audio o dettare una bozza

1. Apri Impostazioni e trova **Da voce a testo**.
2. Attivalo e seleziona un **Modello di trascrizione** da scaricare. Attendi che diventi disponibile.
3. Su un allegato audio, usa **Trascrivi** per trasformare il parlato in testo in locale.

Gli allegati M4A usano la scheda audio e il suo controllo Trascrivi, compresi i file che un altro client etichetta come `video/mp4`. Il download dei modelli richiede una connessione di rete; il riconoscimento vocale vero e proprio viene eseguito sul tuo dispositivo.

Quando il riconoscimento vocale è attivo, **Detta** compare nel campo messaggio. Produce testo di bozza invece di inviare una registrazione vocale. Rivedi quel testo prima di inviarlo. Per inviare la tua voce vera e propria, usa i passaggi di registrazione con il microfono descritti sopra.

## Link a immagini e privacy

> Le anteprime automatiche dei link contattano host esterni, che possono vedere il tuo indirizzo IP. Il link a un'immagine non equivale a un allegato cifrato inviato tramite la chat.

I link diretti JPG, PNG, GIF e WebP possono mostrare schede di immagini in linea. Per interrompere le nuove richieste automatiche di anteprima, disattiva **Anteprime dei link** in **Impostazioni > Avanzate > Privacy**. Questo non interrompe il download degli allegati delle chat.

I link alle mappe possono mostrare anche schede di posizione. La prima scheda chiede conferma prima di caricare i dati della mappa; leggi quella richiesta prima di consentire richieste esterne. Ricevere una scheda mappa non fa sì che l'app Linux condivida la tua posizione. Vedi [Controlli della privacy](/docs/using/privacy/linux).

## Se un file non arriva o non si apre

Se il download di un’immagine o di un altro contenuto non riesce, fai clic sull’immagine o sul banner per riprovare. Per una riga in uscita **non riuscito · tocca per riprovare**, fai clic per riprovare l'invio. Controlla la connessione e leggi il messaggio di stato prima di inviare un'altra copia.

Per problemi di download ripetuti, vedi [Diagnostica di Linux e log locali](/docs/settings/linux/diagnostics). Evita di includere allegati privati o testo decifrato dei messaggi in una segnalazione di bug pubblica.

## Correlati

- [Messaggi](/docs/using/messages/linux)
- [Controlli della privacy](/docs/using/privacy/linux)
- [Impostazioni di Linux](/docs/settings/linux)
