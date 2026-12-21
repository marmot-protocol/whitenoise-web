# Diagnostica di macOS e log locali

White Noise per macOS ha due impostazioni di condivisione facoltative, valide per tutti gli account su questo Mac. Il caricamento dei dati parte solo quando attivi la condivisione. Puoi anche scegliere per quanto tempo conservare i log sul Mac, cancellarli ed esportare quelli di audit. Vedi l’[informativa sulla privacy](/privacy).

Il testo si basa sul [codice sorgente esaminato per macOS](/docs/compatibility#macos).

La prima volta che apri le chat, la finestra **Aiutaci a migliorare White Noise** ti propone le stesse due impostazioni. Entrambe sono disattivate. Se chiudi la finestra senza attivarne una, White Noise le registra entrambe come disattivate. Puoi cambiarle in seguito.

<figure><a href="/docs/macos/diagnostics-consent.svg"><img src="/docs/macos/diagnostics-consent.svg" alt="Finestra Aiutaci a migliorare White Noise in White Noise per macOS con entrambi gli interruttori di condivisione facoltativa disattivati." loading="lazy" width="1040" height="700" /></a><figcaption class="type-small">La finestra Aiutaci a migliorare White Noise al primo avvio, con entrambe le opzioni di condivisione disattivate per impostazione predefinita. Seleziona l’immagine per ingrandirla.</figcaption></figure>

## Apri le impostazioni

Apri Impostazioni, poi **Privacy e sicurezza**. Le opzioni di condivisione si trovano sotto **Diagnostica e miglioramenti**.

## Cosa condivide ciascuna impostazione

| Impostazione | Dati caricati |
|---|---|
| Condividi dati di utilizzo e telemetria | Conteggi sull’uso delle funzioni e misurazioni delle prestazioni dell’app. I dati di utilizzo usano identificativi di sessione temporanei. La telemetria usa un identificativo di installazione che puoi reimpostare. Non vengono inclusi identificativi di account o di gruppo. |
| Condividi log diagnostici dei gruppi | Log tecnici che includono identificativi di gruppi e messaggi, data e ora e cambiamenti nella composizione dei gruppi. I membri sono identificati solo tramite riferimenti sottoposti a hashing. I log non contengono mai il contenuto dei messaggi, i nomi dei profili o dei gruppi né le chiavi private. |

> **Prima di attivare la condivisione dei log:** anche i log già salvati su questo Mac potrebbero essere caricati.

Se la condivisione dei dati di utilizzo è attiva, **Utilizzo** e **Telemetria** indicano se possono inviare dati, per esempio con **Pronto per la condivisione** o **Non configurato**.

I server di White Noise eliminano i log diagnostici dei gruppi dopo 30 giorni, la telemetria dopo 90 giorni e le statistiche sull’uso dell’app dopo 180 giorni. Disattivare la condivisione interrompe le nuove registrazioni e i nuovi caricamenti automatici. Un caricamento già in corso può comunque terminare. I dati già salvati sul Mac o sui server non vengono cancellati.

## Log archiviati

**Log di diagnostica archiviati** mostra la quantità di dati salvati **Su questo Mac**, oppure **Nessun log archiviato su questo Mac**.

- **Carica ora** invia i log archiviati senza aspettare il prossimo caricamento automatico.
- **Elimina i log…** apre **Eliminare i log di diagnostica?** Fai clic su **Elimina i log** per rimuovere definitivamente da questo Mac tutta l’attività diagnostica registrata. L’impostazione di condivisione resta invariata e le copie già caricate restano sui server.

Sotto **Conservazione dei log**, **Conserva i log per** indica per quanti giorni conservare i log su questo Mac e **Limite di spazio per account** limita lo spazio che possono occupare. I log più vecchi vengono cancellati automaticamente. Se si supera il limite di spazio, vengono cancellati per primi i log meno recenti che sono già stati inviati o non hanno una destinazione. Quelli in attesa di invio vengono conservati fino alla scadenza del periodo di conservazione.

## Esporta i log di audit

1. Apri Impostazioni, poi **Strumenti sviluppatore**, e attiva **Modalità sviluppatore**.
2. In **File di log di audit**, fai clic su **Esporta…** accanto a un file e scegli dove salvarlo.

I log possono includere identificativi di gruppi e messaggi. Controlla il file esportato prima di inviarlo e condividilo solo con una persona di cui ti fidi.

## Altri strumenti

Con **Modalità sviluppatore** attiva, **Strumenti sviluppatore** mostra anche dove White Noise conserva i dati su questo Mac, con il pulsante **Mostra nel Finder**, e le pagine **Pacchetti chiavi** e **Gruppi in quarantena**. **Pacchetti chiavi** mostra i pacchetti di chiavi attivi **Attuale su questo Mac**, **Altri KeyPackage sui relay** (etichettati **Quantum-safe** o **Classico**) e **Cronologia eventi dei relay**, con **Aggiorna** per interrogare i tuoi relay. White Noise mette un gruppo in quarantena quando non riesce a caricare in sicurezza lo stato di cifratura del gruppo salvato su questo Mac. **Riprova ripristino** ripete il tentativo senza cancellare la cronologia né rientrare nel gruppo.

## Segnala un problema

Nelle impostazioni, apri **Supporto** e fai clic su **Inizia chat** o **Apri chat** per fare una domanda o segnalare un problema. Descrivi cosa è successo prima di inviare eventuali log. Vedi [Segnala un problema](/docs/troubleshooting/report-problem).
