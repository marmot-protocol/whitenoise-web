# Inviti

**Risultato:** entrambe le persone vedono la conversazione e possono scambiarsi messaggi.

**Prerequisiti:** sia tu che il tuo amico dovete avere White Noise installato. Ti serve anche la sua chiave pubblica o il link al suo profilo. Va bene anche il suo codice QR.

La tua chiave pubblica si può condividere senza rischi. Tieni segreta la tua chiave privata, anche nelle conversazioni sulla risoluzione dei problemi.

## Diagnosi

1. Controlla a chi stai scrivendo. Confronta l'`npub` che hai inserito con quello mostrato nel suo profilo, usando un canale di cui ti fidi. Un solo carattere diverso indica un account diverso. Su iOS, **This invitation is paused until you confirm.** (questo invito è in pausa finché non confermi) o **Inviting this contact is paused until you confirm.** (l'invito a questo contatto è in pausa finché non confermi) significa che la chiave di sicurezza quantum-safe del contatto manca o è cambiata. Verifica con questa persona prima di confermare; vedi [Avvisi sulla chiave di sicurezza](/docs/using/groups/ios#security-key-warnings).
2. Chiedi a chi vuoi invitare di aprire White Noise e di restare online per qualche minuto. Un account deve pubblicare le chiavi crittografiche necessarie perché altre persone possano invitarlo.
3. Controlla i relay. Tutti i partecipanti a una conversazione hanno bisogno di un modo condiviso per scambiarsi messaggi. Se uno di voi usa un elenco di relay personalizzato, assicurati che possiate raggiungere entrambi almeno un relay in comune.
4. Controlla gli elenchi degli inviti di entrambe le persone prima di avviare un'altra conversazione. Se White Noise permette di riprovare, usa quell'opzione. Su Android, un invito che hai ricevuto mostra **Accetta** e **Rifiuta**, oppure **Invito in attesa**. Se dice **Impossibile verificare l’invito**, tocca **Riprova**. Ricominciare può creare una conversazione duplicata.
5. Per un agente, aggiungi la chiave pubblica dell'agente in Nuovo messaggio. Invia un breve messaggio di prova dall'account che hai autorizzato durante la configurazione. Se l'agente resta in silenzio, conferma che il connettore sia in esecuzione e che il tuo account sia nel suo elenco dei mittenti consentiti.
6. Nei gruppi di 1.000 o più membri, Android avvisa che gli inviti aggiuntivi potrebbero non essere consegnati in modo affidabile. Controlla che il nuovo membro veda il gruppo prima di farci affidamento.
7. Se sei stato rimosso da un gruppo, chiedi a un amministratore di aggiungerti di nuovo. I messaggi inviati mentre non c'eri restano fuori dalla tua portata.

## Risultato atteso

La conversazione compare per entrambe le persone e il messaggio di prova viene recapitato.

## Escalation

Annota la versione dell'app e la piattaforma. Aggiungi l'orario dell'invito e il testo di eventuali errori. Oscura le chiavi e i nomi dei contatti, poi segui [Segnala un problema](/docs/troubleshooting/report-problem).
