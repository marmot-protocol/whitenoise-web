# Consegna dei messaggi

**Risultato:** puoi seguire un messaggio dal tuo dispositivo fino al destinatario e trovare il punto in cui si è fermato.

Lo stato sul tuo dispositivo tiene traccia solo dell'avanzamento locale dell'invio. Solo il destinatario può confermare che il messaggio è stato recuperato e decifrato, e lo stesso vale per il fatto che l'abbia letto.

Su Android, i tuoi messaggi mostrano **Invio…**, **Inviato** oppure **Non riuscito**, e un messaggio di cui White Noise non ha potuto confermare la pubblicazione mostra **Consegna non confermata**. **Ricevuto** compare sui messaggi delle altre persone: significa che il messaggio è arrivato ed è stato decifrato sul tuo dispositivo. Non è una ricevuta per i messaggi che invii. **Dettagli del messaggio** mostra lo stato, gli orari e il mittente di un messaggio.

## Diagnosi

1. Controlla lo stato sul tuo dispositivo. Un messaggio bloccato su **Invio…** di solito indica un problema di connessione o di relay, quindi passa prima a [Connessione](/docs/troubleshooting/connection). Su iOS, se compare **Nessuno dei relay di questa chat può essere usato, quindi non è stato inviato nulla.**, apri le informazioni della chat e controlla **Relay**.
2. Un messaggio non riuscito offre **Elimina messaggio non riuscito**, che lo rimuove dalla chat. Altrimenti, chiedi al destinatario se è arrivato, nella conversazione oppure tramite un altro canale affidabile. La consegna rallenta mentre un partecipante è offline o mentre i partecipanti non hanno un relay che tutti possano raggiungere.
3. Prima di rinviare, scopri se l'originale è arrivato, perché i duplicati ingombrano un gruppo e possono far ripetere un'azione a un agente. Conserva il testo esatto del messaggio insieme alla sua etichetta di errore.
4. Conferma che il destinatario sia ancora membro del gruppo. Una volta che una rimozione ha effetto, il membro rimosso perde la possibilità di decifrare i nuovi messaggi.
5. Per un agente, invia uno scambio di prova innocuo, ad esempio chiedendogli di rispondere con una parola fissa. Controlla che la risposta venga dal runtime e dall'account previsti, e che corrisponda al gruppo e al progetto previsti. Dai a ogni ambiente un gruppo dedicato.
6. Se un'attività dell'agente potrebbe essere stata eseguita solo in parte, controlla i suoi risultati esterni prima di chiedergli di riprovare. Guarda i file modificati e i commit, insieme a eventuali servizi toccati dall'attività.

## Risultato atteso

Il destinatario conferma la ricezione, oppure hai individuato il partecipante o il relay che non riesce a connettersi.

## Escalation

Annota la versione dell'app e la piattaforma, insieme agli orari e ai testi esatti degli errori, poi segui [Segnala un problema](/docs/troubleshooting/report-problem).

**Prima di condividere i log:** i log diagnostici dei gruppi sono facoltativi e includono identificatori di gruppi e messaggi. Su iOS, Android e macOS, attivare la condivisione dei log carica automaticamente i log idonei alla Internet Privacy Foundation. Su Android l'interruttore è **Condividi i log diagnostici dei gruppi** e su macOS è **Condividi log diagnostici dei gruppi**. Vale per ogni profilo sul dispositivo, e potrebbero essere caricati anche i log già salvati. Chiedi il consenso agli altri partecipanti prima di condividere log o screenshot che mostrano informazioni su di loro.
