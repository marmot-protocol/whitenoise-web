# Impostazioni di privacy e sicurezza

La maggior parte di questi controlli si trova in Impostazioni sotto **Privacy e sicurezza**.

## Sicurezza dell'app

- **Nascondi contenuti sensibili** nasconde il contenuto dell'app nel selettore delle app e mentre iOS rileva una registrazione o una condivisione dello schermo. Gli screenshot normali restano possibili.
- **Richiedi Face ID**, **Richiedi Touch ID**, **Richiedi Optic ID** o **Richiedi codice** blocca White Noise quando lo lasci. L'interruttore indica il metodo che ha il tuo iPhone, e il codice del tuo iPhone è l'alternativa. Imposta prima un codice sull'iPhone, altrimenti l'interruttore non è disponibile.
- **Blocco automatico** compare quando il blocco è attivo e imposta quando White Noise si blocca. Per i ritardi disponibili consulta le [impostazioni di iOS](/docs/settings/ios#privacy--security).

<figure><a href="/docs/ios/privacy.svg"><img src="/docs/ios/privacy.svg" alt="Privacy e sicurezza con Nascondi contenuti sensibili e Richiedi Face ID disattivati, più la diagnostica e Cancella i dati dell’app." loading="lazy" width="1206" height="2160" /></a><figcaption class="type-small">In questo esempio non sono attivi né Nascondi contenuti sensibili né il blocco dell'app. Seleziona l'immagine per ingrandirla.</figcaption></figure>

## Diagnostica

Apri **Diagnostica e miglioramenti** per scegliere cosa condividere, impostare per quanto tempo vengono conservati i log o cancellare i log diagnostici su questo dispositivo. Finché non viene registrata una scelta, nell'elenco delle chat compare un pannello **Aiuta a migliorare White Noise**. All'inizio entrambe le opzioni sono disattivate. Se tocchi **Fine** senza modificarle, la condivisione resta disattivata. Consulta [Diagnostica e log locali di iOS](/docs/settings/ios/diagnostics).

## Utenti bloccati

Bloccare nasconde i messaggi di una persona e ti impedisce di scriverle nelle chat dirette. La cronologia esistente viene mantenuta.

1. Apri **Utenti bloccati** da **Privacy e sicurezza**.
2. Scorri la riga della persona e tocca **Sblocca**.
3. Conferma **Sbloccare questo utente?** con **Sblocca utente**.

Risultato atteso: i suoi messaggi compaiono di nuovo e puoi scriverle.

## Notifiche e anteprime dei link

- In **Notifiche**, **Native Push** usa un segnale di risveglio generico per controllare i nuovi messaggi. I dettagli dei messaggi restano su questo iPhone. Se usi solo le **Notifiche locali**, le notifiche potrebbero arrivare solo quando White Noise è attivo.
- In **Aspetto**, le anteprime dei link mostrano il titolo e l'immagine di un link. Caricare un'anteprima rivela il tuo indirizzo IP al sito collegato e al sito che ospita la sua immagine.

## Il tuo profilo è pubblico

Chiunque può vedere il tuo nome, la tua foto e la tua bio, comprese le persone che usano altre app sulla stessa rete. Un soprannome va benissimo. Le foto possono restare online dopo che le rimuovi.

## Cancella i dati dell'app

> **Avviso:** Cancella i dati dell’app disconnette ogni profilo e rimuove definitivamente da questo iPhone tutti i dati di White Noise, comprese chat, media, bozze, chiavi e impostazioni. È irreversibile. Esegui prima il backup della chiave privata di ogni profilo e conferma che ogni backup sia stato salvato. Le attuali schermate di accesso richiedono una chiave privata decifrata, indicata come `nsec` in queste guide. Prima di cancellare, segui [Importare un backup cifrato](/docs/settings/identity#encrypted-backup-import). Lascia ogni profilo connesso e verifica che un metodo affidabile di decifratura locale restituisca la chiave `nsec` corrispondente. Tieni a disposizione ogni backup cifrato e la sua passphrase.

1. In **Privacy e sicurezza**, sotto **Dati del dispositivo**, tocca **Cancella i dati dell’app**.
2. Inserisci le tre parole mostrate, esattamente come scritte.
3. Conferma.

Se vedi «La cancellazione non è stata completata. Alcuni dati potrebbero essere rimasti.», lascia quel messaggio sullo schermo e annota i suoi dettagli. Se la schermata offre un'opzione per riprovare o recuperare i dati, usa quell'opzione. Altrimenti, contatta l'assistenza con i dettagli prima di fare altro, come eliminare l'app.

## Correlati

- [Esegui il backup e recupera il tuo account](/docs/using/recovery/ios)
