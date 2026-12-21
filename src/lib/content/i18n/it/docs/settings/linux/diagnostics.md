# Diagnostica e log locali per Linux e Windows

<a id="linux-diagnostics-and-local-logs"></a>

White Noise per Linux e Windows ha un'opzione per condividere la diagnostica e un'opzione separata per registrare i log di audit. Per impostazione predefinita sono entrambe disattivate. Puoi attivarle indipendentemente l'una dall'altra.

Le istruzioni si riferiscono alla versione `v2026.11.27-build.2` (vedi [compatibilità](/docs/compatibility#linux-and-windows)) e valgono per Windows e Linux. Le schermate mostrano l'app per Linux alla versione `v2026.10.6-build.1` con dati fittizi e senza connessione. L'invio di messaggi tra client diversi e il recupero completo non sono stati verificati. Questi comandi e le informazioni sulla conservazione dei dati differiscono da quelli delle guide per Android e iOS.

## Condividi utilizzo e diagnostica

Apri **Impostazioni > Privacy e archiviazione**, poi trova **Condividi utilizzo e diagnostica** in **Dati di utilizzo**.

Quando è abilitato, condivide misurazioni aggregate dei tempi di esecuzione e diagnostica dei relay. L'informativa elenca:

- Un identificatore di installazione casuale usato finché non disattivi la condivisione.
- Dettagli sull'app e sul dispositivo, tra cui la versione dell'app e le informazioni sul sistema operativo.
- Le etichette dei relay.

Il servizio di raccolta riceve anche il tuo indirizzo IP. Il contenuto dei messaggi e gli identificatori di account e gruppi sono esclusi da questo flusso di dati diagnostici. In questa versione, l'esportazione degli eventi di utilizzo non è configurata. Dal nome dell'opzione non si può dedurre quali tipi di dati sull'uso dell'app vengano raccolti.

Il servizio di raccolta delle metriche predefinito è `https://otlp.ipf.dev/v1/metrics`. Una configurazione personalizzata in `observability.toml` può cambiare la destinazione. L'app indica che la politica di conservazione non è stata verificata. I periodi indicati nelle guide per dispositivi mobili non offrono garanzie per l'app desktop.

Disattiva l'interruttore per interrompere i futuri caricamenti della diagnostica. Una volta inviati, i dati non possono essere ritirati. Se la modifica dell'impostazione non riesce, l'app mostra **Impossibile modificare la condivisione della diagnostica. Riprova.** Non considerare una modifica non riuscita come la conferma che la condivisione sia abilitata.

## Registrare e ispezionare i log di audit

Apri **Impostazioni > Avanzate** e trova **Log di audit**. Attiva **Log di audit** solo se devi registrare l'attività diagnostica dei gruppi. La pagina indica che gli identificatori sono sottoposti a hashing. L'hashing da solo non rende sicura la pubblicazione dei log.

Scegli **Aggiorna** per ricaricare i **File dei log di audit**. Ogni riga mostra un nome di file, la dimensione e, quando disponibile, l'ora di modifica. Un elenco vuoto dice **Nessun file di log di audit.**

La pagina offre un interruttore di registrazione e l'eliminazione dei file, non i controlli mobili **Esporta i registri di audit recenti** o **Condividi i log diagnostici dei gruppi**. Disattivare la condivisione delle metriche non disattiva questo registratore.

Il client configura anche un servizio di raccolta dei log di audit all'indirizzo `https://otlp.whitenoise.chat/v1/logs`, salvo configurazione diversa. Le schermate dell'app non indicano in quali circostanze i log vengano trasmessi o per quanto tempo il servizio li conservi. I log nell'elenco locale potrebbero essere trasmessi. Le regole di esclusione degli identificatori dalle metriche non si applicano automaticamente ai log di audit.

<figure><a href="/docs/linux/audit-logs.svg"><img src="/docs/linux/audit-logs.svg" alt="Impostazioni dei log di audit in una versione precedente, con registrazione disattivata, il comando Aggiorna e un elenco di file vuoto." loading="lazy" width="1036" height="340" /></a><figcaption class="type-small">Schermata di una versione precedente (v2026.10.6-build.1), in cui Avanzate usava le schede. Nella versione attuale Log di audit si trova direttamente in Impostazioni &gt; Avanzate. La registrazione dei log di audit è separata dalla condivisione della diagnostica e per questo account isolato non sono stati registrati file di audit. Seleziona l'immagine per ingrandirla.</figcaption></figure>

## Eliminare un log

> **Prima di eliminare:** l'eliminazione rimuove in modo permanente il file locale selezionato. Conservalo se l'assistenza ne ha bisogno. Eliminare un file locale non ritira le copie che hai già condiviso altrove.

1. In **File dei log di audit**, scegli **Elimina** accanto al file.
2. Controlla di nuovo il nome del file, poi scegli **Conferma eliminazione**.
3. Leggi lo stato risultante. Se il file era in corso di registrazione, White Noise avvia un nuovo file e la registrazione continua.

Disattiva anche **Log di audit** se vuoi che la registrazione si fermi. L'elenco dei file può poi essere aggiornato senza abilitare di nuovo la registrazione.

## Preparare una segnalazione utile

Indica la versione dell'app riportata in **Impostazioni > Aiuto e informazioni**, il pacchetto in uso (programma di installazione o ZIP portatile per Windows, AppImage, Flatpak o archivio portatile), la versione di Windows o la distribuzione Linux e una breve descrizione di ciò che hai fatto. Includi il testo dell'errore e indica se l'account usa una chiave locale o un firmatario remoto. Per i problemi di connessione, annota il numero di relay connessi in **Impostazioni > Connessione > Stato dei relay**.

**Impostazioni > Avanzate > Modalità sviluppatore** aggiunge **Debug** e l'**Ispettore KP**. Le schermate tecniche possono mostrare informazioni su account e gruppi. Controlla schermate e log prima di inviarli. Non includere mai una chiave nsec, la password della cassaforte, il segreto di abbinamento con il firmatario o la password del backup.

Queste guide non includono una procedura verificata per esportare i log. Prima di copiare file dalle cartelle dell'app, chiedi all'assistenza quale file serve e come inviarlo. Vedi [Segnala un problema](/docs/troubleshooting/report-problem) e l'[informativa sulla privacy](/privacy).
