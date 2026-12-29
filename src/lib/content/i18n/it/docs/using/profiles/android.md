# Il tuo profilo

Il tuo profilo è il modo in cui le persone ti riconoscono in White Noise. La schermata **Profilo** mostra l'avviso **Il profilo è pubblico**, che significa che tutti sulla rete possono vedere le informazioni del tuo profilo, quindi aggiungi solo dettagli che ti va bene pubblicare.

## Modifica i tuoi dati

1. Vai su **Impostazioni** > **Profilo** > **Profilo**, oppure tocca il tuo avatar in **Impostazioni**, poi tocca **Modifica**.
2. Aggiorna uno qualsiasi di questi campi:
   - **Nome**: il tuo nome visualizzato. Tocca **Ripristina il nome salvato** per riavere l'ultimo nome salvato.
   - **Indirizzo NIP-05**: un indirizzo Nostr nella forma nome@dominio.
   - **Indirizzo Lightning**: per esempio tu@fornitoredelwallet.com. White Noise mostra **Verifica in corso…** mentre conferma l'indirizzo.
   - **Informazioni**: una breve biografia.
3. Tocca **Salva**.

Risultato atteso: **Salvataggio del profilo…** compare mentre White Noise pubblica le tue modifiche. Un indirizzo NIP-05 confermato mostra **Indirizzo Nostr verificato**.

## Aggiungi una foto o un banner

1. Tocca **Aggiungi foto** o **Aggiungi banner**. Se ne hai già uno, tocca **Cambia foto** o **Cambia banner**.
2. Scegli **Scegli dalle foto** o **Scegli dai file** per usare un’immagine del dispositivo, oppure **Cerca immagine sul web**. I link alle immagini devono essere URL HTTPS pubblici.
3. Per togliere un'immagine dal tuo profilo, scegli **Rimuovi foto** o **Rimuovi banner**.

**Caricamento…** resta sullo schermo finché l'immagine non è stata archiviata.

> **Privacy:** prima di toccare **Cerca immagine sul web**, tieni presente che la tua ricerca va a un servizio di ricerca di immagini, e il caricamento dei risultati contatta i siti che le ospitano. Quei servizi ricevono la richiesta e il tuo indirizzo IP, come descrive l'informativa sulla privacy di White Noise. Scegliere un'immagine dal tuo dispositivo evita questo scambio.

Le immagini del profilo e i banner sono pubblici. Rimuoverne uno aggiorna il tuo profilo, ma delle copie possono restare sui server indipendenti che hanno archiviato o inoltrato l'immagine.

## Controlla lo stato del profilo

White Noise mostra **Configura il tuo profilo** finché non aggiungi un nome. Dopo mostra **Profilo pronto** oppure **Profilo pronto · Sono disponibili dettagli facoltativi**. Tocca **Dettagli** per l'elenco, dove **Nome visualizzato** è contrassegnato come **Consigliato** e le altre voci (**Immagine del profilo**, **Biografia**, **Immagine di copertina**, **Indirizzo NIP-05**, **Indirizzo Lightning**) sono **Facoltativo**.

## Condividi il tuo profilo

<figure><a href="/docs/android/share-qr.svg"><img src="/docs/android/share-qr.svg" alt="Schermata Condividi e connetti con Condividi URL del profilo, Condividi immagine del profilo e Salva nella galleria sopra un codice QR del profilo di esempio e Scansiona codice QR." loading="lazy" width="360" height="780" /></a><figcaption class="type-small">Condividi e connetti mostra il tuo codice QR del profilo. Il suo menu di condivisione può condividere un link o un'immagine del profilo, oppure salvare l'immagine nella tua galleria. Seleziona l'immagine per ingrandirla.</figcaption></figure>

Apri **Condividi e connetti** toccando la riga del tuo profilo in cima a **Impostazioni**:

- Lascia che qualcuno scansioni il tuo **Codice QR del profilo**.
- Tocca la chiave pubblica mostrata in forma abbreviata per copiarla, oppure tocca **Copia chiave pubblica**. White Noise mostra **Copiato**.
- Tocca **Condividi e connetti**, poi **Condividi URL del profilo** o **Condividi immagine del profilo**. L'immagine riporta *Sei su White Noise? Scrivimi qui.*
- Tocca **Salva nella galleria** per conservare l'immagine. Risultato atteso: **Salvato nella galleria**.
- Tocca **Scansiona codice QR** per scansionare il codice del profilo di qualcun altro.

Per mostrare il codice senza uscire dalla chat, attiva **Capovolgi per mostrare il codice QR** in **Impostazioni** > **Conversazioni** > **Azioni di scorrimento**. Con White Noise aperto, tieni il telefono in verticale e inclina il bordo superiore in avanti finché lo schermo non è rivolto verso il tuo amico. Tienilo in quella posizione per un momento. Torna indietro per rientrare nella chat.

## Cambia o aggiungi profili

In **Impostazioni**, tocca **Aggiungi profilo** se il dispositivo ha un solo profilo o **Cambia profilo** se ne ha più di uno. **Cambia profilo** ti permette di scegliere un altro profilo già connesso o di aggiungerne uno. Quando aggiungi un profilo, tocca **Accedi** per usare una chiave privata, Amber o un’app di firma remota, oppure **Registrati** per creare una nuova identità. Vedi [Installa e configura White Noise](/docs/get-started/install/android) per tutti i passaggi.

<figure><a href="/docs/android/add-profile.svg"><img src="/docs/android/add-profile.svg" alt="Scelte di Aggiungi profilo per accedere o creare una nuova identità." loading="lazy" width="360" height="160" /></a><figcaption class="type-small">Aggiungere un altro profilo offre le stesse scelte Accedi e Registrati. Seleziona l'immagine per ingrandirla.</figcaption></figure>

Se la creazione dell'identità o l'accesso con Amber non riesce, ricomincia il passaggio. Quando Amber chiede l'approvazione, approva la richiesta così l'accesso può concludersi.

**Esci** è in fondo a **Impostazioni** e in **Impostazioni** > **Profilo** > **Chiavi del profilo**. Uscire mantiene su questo dispositivo i tuoi gruppi, la cronologia e le bozze di testo; i messaggi vocali non inviati vengono eliminati. Per le chiavi, l'uscita e ciò che rimuove **Esci & cancella**, consulta [Recupera ed esegui il backup delle tue chiavi](/docs/using/recovery/android) e [Impostazioni dell'identità](/docs/settings/identity).

## Risolvi i problemi comuni

- Se il salvataggio del profilo non riesce, controlla ogni campo e tocca di nuovo **Salva**. Gli indirizzi NIP-05 e Lightning usano la forma nome@example.com.
- Se un indirizzo Lightning non viene risolto, correggi l'ortografia. Quando White Noise segnala un problema di rete, riconnettiti e salva di nuovo.
- Se il caricamento o la preparazione di un'immagine non riesce, riprova o scegli un'altra immagine.
- Se un codice scansionato viene rifiutato perché non è quello di un profilo White Noise, chiedi al tuo amico di mostrarti il codice visualizzato nella sua schermata **Condividi e connetti**.

## Correlati

- [Impostazioni dell'identità](/docs/settings/identity)
- [Contatti su Android](/docs/using/contacts/android)
- [Il tuo profilo su iOS](/docs/using/profiles/ios)
