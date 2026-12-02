# Compatibilità dei client

Due client Marmot possono lavorare insieme quando gestiscono identità, inviti e modifiche ai gruppi allo stesso modo. La specifica definisce queste regole e le librerie le implementano. Ogni versione di una libreria o di un’app può coprire una parte diversa della specifica.

## Prima di dichiarare la compatibilità

1. Annota le versioni o i commit esatti della specifica, della libreria e dell’app che stai provando.
2. Controlla l’identità. Gli account usano chiavi pubbliche Nostr e ogni client deve verificare che l’account abbia autorizzato la chiave di appartenenza MLS di ogni dispositivo.
3. Controlla gli inviti. Da ciascun client, pubblica il materiale di chiavi, invia un invito e accettane uno.
4. Controlla le modifiche ai gruppi. Aggiungi e rimuovi membri ed elabora gli aggiornamenti che arrivano fuori ordine.
5. Controlla la consegna su più di un relay. Il trasporto di Marmot non deve dipendere da un singolo server.
6. Invia un messaggio di prova innocuo da ciascun lato. Giudica ogni passaggio in base a ciò che vede il destinatario, non allo stato di invio locale.

## Risultato atteso

Ottieni un registro scritto di quali flussi hanno funzionato tra quali versioni. Dichiara la compatibilità solo per quei flussi e quelle versioni.

## Limiti noti

- Il supporto per i dispositivi collegati è ancora in sviluppo. Importare la stessa identità su un altro dispositivo non sincronizza la cronologia né lo stato della crittografia.

## Escalation

Se due client non concordano sullo stato di un gruppo, salva le versioni e gli errori di entrambi. Poi segnala il problema nel repository della specifica o della libreria, includendo i passaggi per riprodurlo.
