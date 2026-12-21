# Diagnostica di iOS e log locali

White Noise per iOS ha due impostazioni di condivisione facoltative, ed entrambe valgono per ogni profilo sul dispositivo. I caricamenti partono solo dopo che attivi la condivisione. Puoi anche scegliere per quanto tempo i log restano sul tuo iPhone, cancellarli ed esportare i log di audit. Vedi l'[informativa sulla privacy](/privacy).

Finché non viene registrata una scelta, nell'elenco delle chat compare una sola volta un pannello **Aiuta a migliorare White Noise** con le stesse due impostazioni. Entrambe partono disattivate, e toccare **Fine** senza modificarle le lascia disattivate. Puoi cambiarle più tardi.

## Aprire i controlli

Apri **Impostazioni > Privacy e sicurezza** e, sotto **Diagnostica**, tocca **Diagnostica e miglioramenti**. La riga mostra un riepilogo della tua scelta attuale.

<figure><a href="/docs/ios/diagnostics.svg"><img src="/docs/ios/diagnostics.svg" alt="Diagnostica e miglioramenti con entrambe le opzioni di condivisione disattivate, Conserva i log per impostato su 30 giorni e nessun log diagnostico memorizzato." loading="lazy" width="1206" height="1600" /></a><figcaption class="type-small">Entrambe le scelte di condivisione sono disattivate. Conserva i log per è mostrato a 30 giorni; in questo esempio non è memorizzato alcun log diagnostico. Seleziona l'immagine per ingrandirla.</figcaption></figure>

## Cosa condivide ciascuna impostazione

| Impostazione | Cosa viene caricato |
|---|---|
| Condividi dati di utilizzo e telemetria | Conteggi dell'uso delle funzioni e metriche sulle prestazioni dell'app. I dati di utilizzo usano identificatori di sessione temporanei, e la telemetria usa un identificatore di installazione che puoi reimpostare. Gli identificatori di account e di gruppo sono esclusi. |
| Condividi log diagnostici dei gruppi | Log tecnici che possono includere identificatori di gruppi e messaggi, date e orari e cambiamenti nella composizione del gruppo, con riferimenti ai membri sotto forma di hash. Sono esclusi i contenuti dei messaggi, i nomi dei profili, i nomi dei gruppi e le chiavi private. |

> **Prima di attivare la condivisione dei log:** potrebbero essere caricati anche i log già salvati su questo dispositivo.

I server di White Noise eliminano i log diagnostici dei gruppi dopo 30 giorni, la telemetria dopo 90 giorni e le analisi di prodotto dopo 180 giorni. Quando disattivi la condivisione, l'app smette di registrare nuovi dati e di avviare nuovi caricamenti automatici, anche se un blocco già in caricamento può completarsi. I log salvati su questo dispositivo seguono **Conserva i log per**, oppure puoi cancellarli prima. I dati caricati seguono i periodi di conservazione dei server indicati sopra.

## Cancellare i log salvati

Sotto **Log diagnostici archiviati**, **Conserva i log per** imposta per quanto tempo i log restano su questo iPhone: 1, 3, 7, 14 o 30 giorni. I log più vecchi vengono eliminati da questo dispositivo, compresi quelli non ancora caricati. Un periodo più lungo si applica subito. Per uno più breve, White Noise chiede **Eliminare i log più vecchi?**; tocca **Elimina i log più vecchi** per confermare.

Per rimuovere tutto:

1. Sotto **Log diagnostici archiviati**, tocca **Cancella i log diagnostici**. Il pulsante compare solo quando ci sono log salvati.
2. Conferma con **Cancella i log**.

Questo rimuove in modo permanente da questo iPhone l'attività diagnostica registrata per tutti i profili. Le copie già caricate restano sui server, e la registrazione e i caricamenti automatici continuano finché la condivisione è attiva.

## Esportare i log di audit

Puoi esportare i log di audit dagli Strumenti di sviluppo.

1. Apri **Impostazioni > Strumenti di sviluppo** e attiva **Strumenti di sviluppo**.
2. Sotto **Log diagnostici**, tocca **Esporta i registri di audit recenti**, poi scegli **Ultime 24 ore**, **Ultime 48 ore** oppure **Ultime 72 ore**. White Noise raggruppa in un unico file .zip i log modificati in quel periodo, che salvi con File.
3. Per esportare invece un solo log, tocca la sua riga e scegli **Condividi** oppure **Salva su File**.

Le esportazioni mantengono il JSONL originale completo, inclusi i dettagli degli eventi, e i log possono includere identificatori di gruppi e messaggi. Controlla un'esportazione prima di inviarla, e condividila solo con una persona di cui ti fidi. Quando l'elenco dei log è vuoto, la schermata dice Non ci sono log.

## Altri strumenti

Con **Strumenti di sviluppo** attivo, **Modalità debug chat** aggiunge dettagli tecnici alle conversazioni, e **Pacchetti chiavi** e **Diagnostica di avvio** mostrano informazioni tecniche per i test. **Simulate Lockdown Mode** (simula la modalità di isolamento) applica su questo dispositivo, a scopo di test, le impostazioni predefinite della [modalità di isolamento](/docs/using/privacy/ios#lockdown-mode) per contenuti multimediali, avatar, anteprime dei link e GIF. **Invio dei log** mostra lo stato dei caricamenti dei log di questo profilo. Se l'invio va in pausa, **Riprendi invio** riprova. **Utilizzo e diagnostica** ha un'azione **Aggiorna** che ricarica la tua scelta di condivisione.

## Segnala un problema

Usa **Chatta con il supporto** nelle Impostazioni per fare una domanda o segnalare un problema. Descrivi cosa è successo prima di inviare dei log. Vedi [Segnala un problema](/docs/troubleshooting/report-problem).
