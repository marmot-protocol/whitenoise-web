# Diagnostica di Linux e log locali

Linux ha un interruttore per la condivisione della diagnostica e un controllo separato per registrare i log di audit. Entrambi sono disattivati finché non li abiliti. Attivare l'uno non equivale ad attivare l'altro.

Il testo segue il [sorgente Linux esaminato](/docs/compatibility#linux). Gli screenshot mostrano `v2026.10.6-build.1` con dati sintetici offline. I controlli possono differire; la messaggistica tra client diversi e il ripristino completo non sono stati verificati. I controlli di Linux e le informazioni sulla conservazione differiscono dalle guide di Android e iOS.

## Condividi utilizzo e diagnostica

Apri **Impostazioni > Avanzate > Privacy**, poi trova **Condividi utilizzo e diagnostica**.

Quando è abilitato, condivide misurazioni aggregate dei tempi di esecuzione e diagnostica dei relay. L'informativa elenca:

- Un identificatore di installazione casuale usato finché non disattivi la condivisione.
- Dettagli sull'app e sul dispositivo, tra cui la versione dell'app e le informazioni sul sistema operativo.
- Le etichette dei relay.

Il collettore riceve anche il tuo indirizzo IP. I contenuti dei messaggi e gli identificatori di account o di gruppo sono esclusi da questo flusso di diagnostica. L'esportazione degli eventi di utilizzo non è configurata nel sorgente esaminato; il nome dell'interruttore non va letto come una promessa che venga raccolto ogni tipo di analisi di prodotto.

Il collettore di metriche predefinito è `https://otlp.ipf.dev/v1/metrics`. Una configurazione `observability.toml` personalizzata può cambiare la destinazione. La sua politica di conservazione non è verificata dal sorgente Linux esaminato, quindi i periodi di conservazione delle guide mobili non stabiliscono una garanzia di conservazione su Linux.

Disattiva l'interruttore per interrompere i futuri caricamenti della diagnostica. Una volta inviati, i dati non possono essere ritirati. Se la modifica dell'impostazione non riesce, l'app mostra **Impossibile modificare la condivisione della diagnostica. Riprova.** Non considerare una modifica non riuscita come la conferma che la condivisione sia abilitata.

## Registrare e ispezionare i log di audit

Apri **Impostazioni > Avanzate > Log di audit**. Attiva **Log di audit** solo se ti serve registrare l'attività diagnostica dei gruppi. La pagina indica che gli identificatori sono rappresentati da hash. Il solo uso di hash non rende sicura la pubblicazione di un log.

Scegli **Aggiorna** per ricaricare i **File dei log di audit**. Ogni riga mostra un nome di file, la dimensione e, quando disponibile, l'ora di modifica. Un elenco vuoto dice **Nessun file di log di audit.**

La pagina offre un interruttore di registrazione e l'eliminazione dei file, non i controlli mobili **Esporta i registri di audit recenti** o **Condividi i log diagnostici dei gruppi**. Disattivare la condivisione delle metriche non disattiva questo registratore.

Il client configura anche un servizio di audit-tracker all'indirizzo `https://goggles.ipf.dev/api/v1/audit-logs/`, salvo sostituzione. L'interfaccia esaminata non stabilisce il comportamento di caricamento né la politica di conservazione di quel servizio. Non dare per scontato che la presenza di un elenco di log locale significhi che i log non possano mai essere trasmessi, né applicare ai log di audit le esclusioni degli identificatori del flusso di metriche.

<figure><a href="/docs/linux/audit-logs.svg"><img src="/docs/linux/audit-logs.svg" alt="Scheda Log di audit con la registrazione disattivata, Aggiorna e un elenco di file di log vuoto." loading="lazy" width="1036" height="340" /></a><figcaption class="type-small">La registrazione di audit è separata dalla condivisione della diagnostica. Questo account isolato non ha file di audit registrati. Seleziona l'immagine per ingrandirla.</figcaption></figure>

## Eliminare un log

> **Prima di eliminare:** l'eliminazione rimuove in modo permanente il file locale selezionato. Conservalo se l'assistenza ne ha bisogno. Eliminare un file locale non ritira le copie che hai già condiviso altrove.

1. In **File dei log di audit**, scegli **Elimina** accanto al file.
2. Controlla di nuovo il nome del file, poi scegli **Conferma eliminazione**.
3. Leggi lo stato risultante. Se il file era in corso di registrazione, White Noise avvia un nuovo file e la registrazione continua.

Disattiva anche **Log di audit** se vuoi che la registrazione si fermi. L'elenco dei file può poi essere aggiornato senza abilitare di nuovo la registrazione.

## Preparare una segnalazione utile

Parti dalla versione dell'app in **Impostazioni > Informazioni**, dal formato del tuo pacchetto (AppImage, Flatpak o tarball), dalla distribuzione Linux e da una breve descrizione di ciò che hai fatto. Includi il testo dell'errore e se l'account usa una chiave locale o un firmatario remoto. Per i problemi di connessione, annota il numero di relay connessi sotto **Rete e relay**.

**Avanzate > Sviluppatore > Modalità sviluppatore** aggiunge **Debug** e gli strumenti di ispezione dei pacchetti di chiavi. Le schermate tecniche possono esporre informazioni sull'account e sui gruppi. Controlla screenshot e log prima di inviarli; non includere mai un nsec, la password della cassaforte, il segreto di abbinamento del firmatario o la password del backup.

Nelle guide non c'è una procedura verificata per tutti i passaggi dell'esportazione dei log su Linux. Chiedi all'assistenza quale file serve e come inviarlo prima di copiare file dalle cartelle dell'app. Vedi [Segnala un problema](/docs/troubleshooting/report-problem) e l'[informativa sulla privacy](/privacy).
