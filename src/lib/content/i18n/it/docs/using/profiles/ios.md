# Il tuo profilo

Il tuo profilo contiene il tuo nome, l'indirizzo Nostr verificato e una breve bio. Le persone vedono questi dettagli quando ti trovano o chattano con te, quindi trattali come pubblici.

<figure><a href="/docs/ios/profile.svg"><img src="/docs/ios/profile.svg" alt="Profilo di Emerald Flounder con Nome, Indirizzo Nostr verificato vuoto e Informazioni vuoto." loading="lazy" width="1206" height="2100" /></a><figcaption class="type-small">La schermata Profilo mostra i tuoi dettagli pubblici. Questo esempio usa un nome inventato. Seleziona l'immagine per ingrandirla.</figcaption></figure>

## Modifica i tuoi dati

1. Apri **Profilo** e tocca **Modifica**.
2. Aggiorna **Nome**, **Indirizzo Nostr verificato** (un indirizzo come nome@example.com) e **Informazioni**.
3. Tocca **Fine** per salvare le modifiche, oppure tocca **Annulla** per scartarle.

<figure><a href="/docs/ios/edit-profile.svg"><img src="/docs/ios/edit-profile.svg" alt="Modulo Profilo modificabile con Annulla, Fine, Aggiungi foto e l'avviso di profilo pubblico." loading="lazy" width="1206" height="2340" /></a><figcaption class="type-small">Modifica i tuoi dettagli pubblici, poi scegli Fine per salvare o Annulla per scartare. Seleziona l'immagine per ingrandirla.</figcaption></figure>

Risultato atteso: la schermata Profilo mostra i tuoi dati aggiornati. Se White Noise segnala **Impossibile salvare il tuo profilo**, controlla la connessione e tocca **Riprova**. Se segnala **Impossibile caricare il tuo profilo**, tocca **Riprova** per caricarlo di nuovo.

## Condividi il tuo profilo

1. In **Impostazioni**, tocca la scheda del profilo in alto (la tua immagine e il tuo nome, con un'icona QR) per aprire **Condividi e connetti**.
2. Usa il selettore **Modalità** per passare tra **Condividi** e **Connetti**. In **Condividi**, il tuo codice QR compare con la didascalia **Scansiona per connetterti.**
3. Tocca il pulsante **Condividi profilo** in alto a destra, poi scegli **Condividi URL del profilo** o **Condividi immagine del profilo**.

<figure><a href="/docs/ios/share-profile.svg"><img src="/docs/ios/share-profile.svg" alt="Scheda Condividi con l'npub pubblico del profilo sintetico e il codice QR Scansiona per connetterti." loading="lazy" width="1206" height="2340" /></a><figcaption class="type-small">Mostra il codice QR del tuo profilo pubblico per connetterti. L'identità mostrata è solo un esempio. Seleziona l'immagine per ingrandirla.</figcaption></figure>

Un indicatore di avanzamento compare mentre White Noise prepara l'immagine del profilo. Se la condivisione non riesce, White Noise ti chiede di riprovare.

## Cambia o aggiungi profili

Apri **Impostazioni**. La riga di gestione dei profili sotto la scheda del profilo dipende da quanti altri profili hanno effettuato l'accesso su questo dispositivo:

- Con solo il tuo profilo attuale, la riga dice **Aggiungi profilo**. Toccala per aggiungere un altro profilo.
- Con uno o più altri profili, la riga mostra le loro immagini e dice **Cambia profilo**. Toccala, poi scegli un profilo con cui hai già effettuato l'accesso o tocca **Aggiungi profilo**.

## Esci

1. In **Impostazioni**, tocca **Esci**.
2. Lascia disattivato **Cancella dati locali** e tocca **Esci**.

Risultato atteso: hai effettuato la disconnessione, e questo profilo e le sue chat restano su questo dispositivo. Se altri profili hanno effettuato l'accesso, scegline uno per continuare o tocca **Aggiungi profilo**. Quando in seguito apri **Accedi** nella schermata di benvenuto, questo profilo compare sotto **Pronto per accedere**. Il suo pulsante **Accedi** richiede comunque la chiave privata del profilo. Tocca **Accedi con un altro account** per usare una chiave diversa.

Per cancellare da questo dispositivo anche le chat, i media e la chiave segreta di questo profilo, attiva **Cancella dati locali**, scrivi il nome del profilo in **Nome del profilo** e tocca **Esci ed elimina i dati**. Senza altri dispositivi collegati, esci dai tuoi gruppi e ti servono nuovi inviti per rientrare. Se questo profilo ha altri dispositivi collegati, questi mantengono le chat di cui fanno parte e completano la rimozione di questo dispositivo da quelle chat, mentre tu esci solo dalle altre chat. Uscire dalle chat può richiedere fino a un minuto. Gli altri dispositivi collegati impiegano circa 30 secondi a rimuovere questo dispositivo dalle loro chat. Tieni aperto White Noise fino al termine della pulizia. Se non è stato possibile rimuovere tutti i dati, **Dettagli della pulizia** elenca cosa è stato rimosso e cosa potrebbe restare.

## Elimina un profilo

> **Avviso:** **Elimina profilo** ti disconnette e rimuove definitivamente da questo dispositivo le chat, i media, le bozze, la chiave segreta e le impostazioni locali di questo profilo. Accedere di nuovo con una chiave segreta salvata mantiene la stessa identità Nostr, ma le chat e i media eliminati non verranno ripristinati e ti serviranno nuovi inviti per rientrare nei gruppi. I messaggi e le informazioni del profilo in possesso di altre persone o di relay indipendenti possono restare.

1. Esegui il backup della tua chiave privata e conferma che il backup sia stato salvato. Per un backup cifrato, segui [Importazione del backup cifrato](/docs/settings/identity#encrypted-backup-import) e conferma di poter recuperare la tua chiave prima di eliminare qualsiasi cosa.
2. Apri **Impostazioni** e tocca **Elimina profilo**.
3. Leggi il riepilogo di ciò che viene eliminato.
4. In **Nome del profilo**, scrivi il nome del profilo esattamente come mostrato.
5. Tocca **Elimina profilo** e tieni aperto White Noise. Uscire dalle chat può richiedere fino a un minuto. Gli altri dispositivi collegati impiegano circa 30 secondi a rimuovere questo dispositivo dalle loro chat.

Risultato atteso: il profilo non è più su questo dispositivo. Se la pulizia è incompleta, **Dettagli della pulizia** mostra cosa potrebbe restare.

Per cancellare l'intera app, **Privacy e sicurezza** ha **Cancella i dati dell’app**. Disconnette ogni profilo e rimuove definitivamente da questo iPhone tutti i dati di White Noise.

Per saperne di più su chiavi, uscita e cancellazione dei dati, consulta [Impostazioni dell'identità](/docs/settings/identity).

## Correlati

- [Impostazioni dell'identità](/docs/settings/identity)
- [Contatti su iOS](/docs/using/contacts/ios)
- [Il tuo profilo su Android](/docs/using/profiles/android)
