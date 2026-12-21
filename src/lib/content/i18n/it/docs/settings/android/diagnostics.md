# Diagnostica di Android e log locali

White Noise per Android ha due interruttori di condivisione facoltativi, ed entrambi valgono per ogni profilo sul dispositivo. I caricamenti partono solo dopo che attivi la condivisione. Puoi controllare, esportare o cancellare in qualsiasi momento i log diagnostici salvati sul dispositivo. Vedi l'[informativa sulla privacy](/privacy).

## Aprire i controlli

1. Apri **Impostazioni > Privacy e sicurezza**.
2. Tocca **Diagnostica e miglioramenti**. Il valore della riga può essere Attivo, Utilizzo, Registri o Condivisione disattivata. La schermata si apre con **Condividi utilizzo e telemetria** e **Condividi i log diagnostici dei gruppi**, poi **Invio dei log di audit** e **Log diagnostici memorizzati**.

Se la schermata mostra **Impossibile caricare o salvare le impostazioni.**, tocca **Riprova**. Se mostra **La condivisione dell’uso ora include l’attività delle funzioni. Controlla e scegli di nuovo.**, controlla l'informativa e scegli di nuovo.

## Quando White Noise te lo chiede per la prima volta

Dopo una nuova installazione, White Noise registra i log diagnostici solo su questo dispositivo e lascia disattivato il caricamento. Quando hai una conversazione, o dopo circa cinque minuti di utilizzo, nell’elenco delle chat compare **Aiutaci a correggere i bug più in fretta**.

- **Rivedi e condividi** apre **Aiuta a migliorare White Noise**, con **Condividi dati di utilizzo** e **Condividi log diagnostici**. Sotto ogni opzione, **Dettagli** elenca le informazioni che condivide. Se attivi **Condividi log diagnostici**, l’app può caricare anche i log idonei già presenti sul dispositivo. Ogni interruttore ha effetto senza un’ulteriore richiesta di conferma.
- **No, grazie** lascia disattivate entrambe le opzioni ed elimina i log conservati fin dalla configurazione.

Anche chiudendo il pannello senza condividere dati o lasciando la domanda senza risposta per 24 ore, la registrazione si interrompe e quei log vengono eliminati. I dati di utilizzo vengono raccolti solo quando attivi la condivisione dei dati di utilizzo.

## Condividi utilizzo e telemetria

**Condividi utilizzo e telemetria** condivide l'uso delle funzioni e le prestazioni per tutti i profili su questo dispositivo. I dati includono un ID di sessione temporaneo e un ID di installazione che puoi reimpostare, e non comprendono gli ID di account e di gruppo.

## Condividi i log diagnostici dei gruppi

Quando lo attivi, White Noise registra i log diagnostici dei gruppi per ogni profilo su questo dispositivo e li carica sul collettore di audit di White Noise, gestito dalla Internet Privacy Foundation.

> **Prima di attivarlo:** potrebbero essere caricati anche i log già salvati su questo dispositivo. I log possono includere ID di gruppi e messaggi, indirizzi dei relay, orari, riferimenti pseudonimi agli account, un ID di installazione, il modello del dispositivo e la versione dell'app, con i membri indicati tramite riferimenti con hash. Sono esclusi i contenuti dei messaggi, i nomi dei profili, i nomi dei gruppi e le chiavi private.

1. Attiva **Condividi i log diagnostici dei gruppi**.
2. Leggi la conferma, poi tocca **Attiva condivisione automatica**, oppure tocca **Annulla** per lasciare la condivisione disattivata.

Se i dettagli della condivisione cambiano, l'app mostra **Dettagli di condivisione cambiati. Controllali prima di riattivare i log.**

## Conservazione e disattivazione della condivisione

I server di White Noise eliminano i log diagnostici dei gruppi dopo 30 giorni, la telemetria dopo 90 giorni e le analisi di prodotto dopo 180 giorni. Quando disattivi la condivisione, l'app smette di registrare nuovi dati e di avviare nuovi caricamenti, anche se un caricamento già in corso può completarsi. I log su questo dispositivo restano finché non li cancelli, e le copie caricate seguono i periodi di conservazione indicati sopra.

## Messaggi di stato

| Stato | Significato |
|---|---|
| Condivisione pronta | La condivisione è configurata. |
| Consenso necessario | Prima serve un'autorizzazione. |
| Configurazione assente, Non disponibile in questa versione | La condivisione è disattivata in questa build. |
| Configurazione rifiutata | La configurazione è stata rifiutata. |
| Stato non disponibile | Lo stato non è ancora stato caricato. |
| Impossibile caricare o salvare le impostazioni. | Tocca **Riprova**. |

## Invio dei log di audit

<figure><a href="/docs/android/audit-delivery.svg"><img src="/docs/android/audit-delivery.svg" alt="Invio dei log di audit in pausa dopo una risposta HTTP 403, ultimo controllo riuscito Mai, 8,2 kB in attesa di invio, con Riprendi invio e Aggiorna." loading="lazy" width="360" height="325" /></a><figcaption class="type-small">Invio dei log di audit mostra se i caricamenti sono in pausa, l'ultimo controllo riuscito e quanto è in attesa. Riprendi invio riavvia i caricamenti in pausa. Seleziona l'immagine per ingrandirla.</figcaption></figure>

**Invio dei log di audit** mostra se i log dei gruppi stanno raggiungendo il collettore: Disattivato, Configurazione assente, Attivo, Nuovo tentativo automatico, In pausa, Stato non disponibile o Caricamento. Aggiunge il codice HTTP quando c'è.

- **Ultimo controllo riuscito** mostra una data e un'ora, oppure **Mai**. Resta nascosto mentre l'invio è Disattivato o Configurazione assente.
- **In attesa di invio** mostra quanti dati salvati sono in attesa, quando ce ne sono.
- **Riprendi invio** compare solo mentre l'invio è In pausa. Se non riesce, l'app mostra **Impossibile riprendere l’invio**.
- **Aggiorna** controlla di nuovo lo stato, a meno che l'invio sia Disattivato.

**Conserva i log di audit per** imposta per quanto tempo questo dispositivo conserva i log di audit: 1, 3, 7, 14 o 30 giorni, oppure il valore già salvato. Funziona sia che la condivisione sia attiva sia che non lo sia. Un periodo più breve elimina in modo permanente i log più vecchi su questo dispositivo, compresi quelli ancora in attesa di caricamento, quindi l'app ti chiede di confermare con **Elimina i log meno recenti** sotto **Eliminare i log di audit meno recenti?**.

## Esportare i log salvati

Per esportare solo alcuni file, tocca **Scegli i file di audit**, seleziona i file e tocca **Esporta**. Se non c'è nulla da esportare, l'app dice **Nessun log diagnostico da esportare**.

Per esportare tutto:

1. Sotto **Log diagnostici memorizzati**, tocca **Esporta log diagnostici**.
2. Leggi l'avviso che i log contengono identificatori tecnici e dettagli sull'attività, poi tocca **Continua**.
3. Scegli **Salva sul dispositivo** oppure **Condividi**.

I log vengono compressi in un unico file .zip. Condividilo solo con una persona di cui ti fidi. Se la preparazione o il salvataggio non riesce, l'app mostra un errore e puoi riprovare.

## Cancellare i log salvati

1. Tocca **Cancella i log diagnostici**.
2. Conferma con **Cancella i log**.

La finestra **Cancellare i log diagnostici?** avvisa che questo elimina in modo permanente da questo dispositivo i log diagnostici di ogni profilo. Le tue impostazioni di condivisione restano come sono, e le copie già caricate restano sui server.

## Diagnostica per sviluppatori

Attiva **Modalità sviluppatore** in **Impostazioni > Aiuto e supporto > Strumenti per sviluppatori**, poi apri **Diagnostica**. Il suo menu **Azioni** ha **Stato e prestazioni** (Stato dei relay, Durata e Log delle prestazioni), **Invia a se stesso** e **Cancella**, e la schermata elenca gli Eventi. **Invia a se stesso** esegue un test di consegna. Crea un gruppo temporaneo, vi invia un messaggio di prova e poi archivia il gruppo.

I **Log delle prestazioni** raccolgono su questo dispositivo misurazioni dei tempi di esecuzione che tutelano la privacy per un tempo limitato, e si fermano dopo 30 minuti o al riavvio di White Noise. **Copia log delle prestazioni** copia gli eventi della sessione attuale o di quella più recente, e quella sessione è inclusa anche nella tua prossima esportazione dei log salvati.

## Segnala un problema

**Impostazioni > Aiuto e supporto > Aiuto > Segnala un bug** apre una schermata di verifica che indica che non ci sono allegati, poi apre un modulo pubblico vuoto su GitHub. Tutto quello che aggiungi lì diventa pubblico. Se alleghi i log, esportali prima e rimuovi ciò che vuoi tenere riservato. Puoi anche toccare **Parla con il team di White Noise** in **Aiuto e supporto**, poi **Avvia chat** in **Assistenza White Noise**. La voce compare solo quando un profilo è attivo e quel profilo deve prima avere un relay di ricezione pubblicato. Vedi [Segnala un problema](/docs/troubleshooting/report-problem).
