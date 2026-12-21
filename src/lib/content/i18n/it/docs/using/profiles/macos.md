# Il tuo profilo

Il tuo profilo contiene nome, foto, indirizzo Nostr e una breve descrizione. Queste informazioni sono pubbliche. Le persone le vedono quando ti cercano o chattano con te. Chiunque può trovarle, anche usando altre app sulla stessa rete, e le foto possono restare online dopo che le hai rimosse.

Il testo si basa sul [codice sorgente esaminato per macOS](/docs/compatibility#macos). Per aprire le impostazioni, scegli **White Noise > Impostazioni…** o premi Comando-Virgola.

## Modifica i tuoi dati

1. Nelle impostazioni, fai clic su **Profilo**.
2. Aggiorna **Nome**, **Informazioni** e **Indirizzo Nostr**. L’indirizzo Nostr è facoltativo e ha un formato simile a name@example.com. White Noise mostra **Verificato** o **Non verificato** accanto all’indirizzo.
3. Per impostare una foto, fai clic su **Aggiungi foto** o **Cambia foto**, poi scegli **Scegli file…** o **Trova un'immagine sul web…**. La ricerca sul web invia i termini di ricerca a Openverse.
4. Fai clic su **Salva** oppure su **Annulla** per scartare le modifiche.

Il profilo mostra le informazioni aggiornate.

<figure><a href="/docs/macos/profile.svg"><img src="/docs/macos/profile.svg" alt="Impostazioni Profilo in White Noise per macOS con la barra laterale delle impostazioni, la scheda del profilo e i campi Nome, Indirizzo Nostr e Informazioni." loading="lazy" width="760" height="672" /></a><figcaption class="type-small">Impostazioni Profilo con Nome, Indirizzo Nostr, Informazioni e Aggiungi profilo nella barra laterale. Seleziona l’immagine per ingrandirla.</figcaption></figure>

## Condividi la chiave pubblica

Gli altri usano la tua chiave pubblica (npub) per trovarti. Nelle impostazioni apri **Chiavi del profilo**. In **Chiave pubblica**, fai clic su **Copia npub** oppure su **Mostra il codice QR del npub** per mostrare un codice che un’altra persona può scansionare.

## Cambia o aggiungi un profilo

White Noise può mantenere attivi più profili su questo Mac. Ognuno ha le proprie chat e impostazioni.

- Fai clic sul tuo nome in fondo all’elenco delle chat. Il pannello mostra i profili con cui hai effettuato l’accesso. Scegline uno per passare a quel profilo, oppure fai clic su **Aggiungi profilo…** per accedere o crearne un altro.
- Nelle impostazioni, la scheda del profilo in alto nella barra laterale offre le stesse opzioni, **Cambia profilo** e **Aggiungi profilo…**.

## Esci

1. Nelle impostazioni, fai clic su **Esci…** in fondo alla barra laterale.
2. Lascia disattivata l’opzione **Cancella i dati da questo Mac** e fai clic su **Esci**.

La sessione termina. L’account e i suoi dati locali restano su questo Mac, così puoi accedere in seguito con la tua chiave privata.

> **Attenzione:** attivare **Cancella i dati da questo Mac** rimuove l’account e tutti i suoi dati locali da questo Mac. L’operazione è irreversibile. Fai prima un backup della chiave privata e verifica di poterla recuperare; vedi [Importare un backup cifrato](/docs/settings/identity#encrypted-backup-import).

Per cancellare i dati quando esci, attiva **Cancella i dati da questo Mac**, scrivi il nome del profilo in **Nome del profilo**, poi fai clic su **Esci e cancella i dati**. Se questo Mac è collegato ad altri tuoi dispositivi, questi restano nelle chat a cui partecipano e completano la rimozione del Mac da quelle chat. L’operazione può richiedere circa 30 secondi.

## Elimina un profilo

> **Attenzione:** eliminare un profilo rimuove da questo Mac le sue chat, i contenuti multimediali, le bozze e la chiave privata. Se accedi di nuovo, questi dati non vengono ripristinati. Se questo Mac è il tuo unico dispositivo per il profilo, esci dai tuoi gruppi e per rientrare ti serviranno nuovi inviti; se restano altri dispositivi collegati, questi mantengono quelle chat e rimuovono questo Mac da esse. I messaggi e le informazioni del profilo conservati da altre persone o da relay indipendenti possono restare disponibili.

1. Fai un backup della chiave privata e verifica di avere una copia utilizzabile o un metodo affidabile di decifratura in locale. Vedi [Esegui il backup e recupera il tuo account](/docs/using/recovery/macos) e [Importare un backup cifrato](/docs/settings/identity#encrypted-backup-import).
2. Nelle impostazioni, fai clic su **Elimina profilo** nella barra laterale e poi su **Elimina profilo…**.
3. Leggi l’elenco dei dati che verranno rimossi.
4. Scrivi il nome del profilo esattamente come compare, poi fai clic su **Elimina profilo**.

Il profilo viene rimosso da questo Mac. Gli altri profili restano disponibili.

Per rimuovere in una sola volta tutti i profili e tutti i dati di White Noise, vedi **Cancella i dati dell’app** in [Impostazioni di privacy e sicurezza](/docs/using/privacy/macos#erase-app-data).

## Vedi anche

- [Impostazioni dell’identità](/docs/settings/identity)
- [Contatti](/docs/using/contacts/macos)
- [Impostazioni di macOS](/docs/settings/macos)
