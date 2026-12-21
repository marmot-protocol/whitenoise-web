# Notifiche

White Noise per macOS mostra notifiche per i messaggi mentre l’app è in esecuzione. L’app per Mac non ha un’impostazione per le notifiche push, quindi non arrivano notifiche quando White Noise è chiusa. Apri Impostazioni, poi **Notifiche**.

Il testo si basa sul [codice sorgente esaminato per macOS](/docs/compatibility#macos).

## Consenti le notifiche

Se macOS non ha ancora chiesto l’autorizzazione, la pagina mostra **Le notifiche non sono ancora consentite** con il pulsante **Consenti notifiche**.

1. Fai clic su **Consenti notifiche**.
2. Nella richiesta di macOS, fai clic su **Consenti**.

Se la pagina mostra **Le notifiche sono disattivate**, fai clic su **Apri Impostazioni di Sistema**, consenti le notifiche per White Noise e torna all’app.

## Attiva le notifiche dei messaggi

Ogni profilo ha un’impostazione separata. Attiva **Notifiche locali** per ricevere le notifiche di quel profilo su questo Mac mentre White Noise è in esecuzione.

Per continuare a ricevere notifiche dopo aver riavviato il Mac, attiva **Avvia White Noise all’accesso** nelle [Preferenze](/docs/settings/macos#preferences).

## Scegli cosa mostrano le notifiche

**Prima di scegliere:** macOS mostra il testo delle notifiche nei banner, lo conserva nel Centro Notifiche e può mostrarlo nella schermata di blocco.

In **Anteprima**, scegli:

- **Mostra l'anteprima del messaggio** mostra il mittente, il nome del gruppo e il testo del messaggio.
- **Solo mittente** indica chi ha inviato il messaggio senza mostrarne il testo.
- **Nascondi tutto** mostra un avviso generico senza mittente né testo.

<figure><a href="/docs/macos/notifications.svg"><img src="/docs/macos/notifications.svg" alt="Impostazioni Notifiche in White Noise per macOS con Consenti notifiche, Notifiche locali e opzioni di Anteprima." loading="lazy" width="760" height="672" /></a><figcaption class="type-small">Impostazioni Notifiche con lo stato dell’autorizzazione, Notifiche locali e scelte di Anteprima. Seleziona l’immagine per ingrandirla.</figcaption></figure>

## Agisci da una notifica

Le notifiche dei messaggi includono **Rispondi** (scrivi nel campo **Messaggio** e fai clic su **Invia**) e **Segna come letto**, così puoi rispondere senza portare White Noise in primo piano. Entrambe le azioni richiedono di sbloccare il Mac prima di essere eseguite.

## Cosa non genera notifiche

- La chat che hai aperto e che stai visualizzando.
- Le chat silenziate. Per silenziare una chat, fai clic con il tasto destro sulla chat nell’elenco e scegli **Silenzia**, oppure usa **Silenzia** nel suo pannello delle informazioni.
- Le chat archiviate.
- I messaggi di una chat per cui non hai ancora accettato l’invito. L’invito genera una sola notifica.

Se hai consentito le notifiche, l’icona di White Noise nel Dock mostra il numero di messaggi non letti.

## Se non ricevi notifiche

1. Controlla che le notifiche di White Noise siano consentite nelle Impostazioni di Sistema.
2. Controlla che l’opzione **Notifiche locali** sia attiva per il profilo che stai usando.
3. Controlla che la chat non sia silenziata o archiviata.
4. Tieni White Noise in esecuzione. L’app controlla se ci sono messaggi quando la apri.

## Vedi anche

- [Messaggi](/docs/using/messages/macos)
- [Impostazioni di macOS](/docs/settings/macos)
- [Problemi con le notifiche](/docs/troubleshooting/notifications)
