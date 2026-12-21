# Invia un messaggio

Entrambe le persone devono avere White Noise, o un altro client Marmot compatibile, già configurato e connesso. La chiave pubblica Nostr (un indirizzo che inizia con `npub`) identifica la persona. Per avviare una chat, l’app dell’altra persona deve aver pubblicato le chiavi d’invito. Se l’app non riesce a pubblicarle, vedi [Problemi con gli inviti](/docs/troubleshooting/invitations).

Il testo si basa sul [codice sorgente esaminato per macOS](/docs/compatibility#macos).

## Avvia una chat

1. Scegli **File > Nuova chat…** o premi Comando-N. Puoi anche fare clic sul pulsante **Nuova chat** sopra l’elenco delle chat.
2. In **Nome o npub**, digita un nome o incolla un indirizzo Nostr (per esempio name@example.com), un npub o il link di un profilo.
3. Scegli la persona. Chi segui appare sotto **Contatti**. Gli altri risultati compaiono sotto **Persone**.

Durante la ricerca, White Noise mostra **Ricerca nella tua rete...**. Se compare **Nessuna corrispondenza**, verifica l’indirizzo con la persona. Se compare **Non è stato possibile completare la ricerca.**, controlla la connessione e fai clic su **Riprova**.

Se hai già una chat con quella persona, White Noise mostra **Conversazioni con** seguito dal suo nome. Per continuare una conversazione, selezionala. Per aprirne un’altra, fai clic su **Inizia una nuova conversazione**.

<figure><a href="/docs/macos/new-chat.svg"><img src="/docs/macos/new-chat.svg" alt="Pannello di ricerca Nuova chat in White Noise per macOS con il risultato della ricerca di un contatto per un profilo sintetico." loading="lazy" width="1040" height="700" /></a><figcaption class="type-small">Incolla un npub o digita un nome in Nuova chat per trovare una persona. Seleziona l’immagine per ingrandirla.</figcaption></figure>

## Invia il tuo primo messaggio

1. Scrivi nel campo **Messaggio** in fondo alla conversazione.
2. Premi Invio per inviare il messaggio. Per andare a capo, premi Maiuscole-Invio.

**Risultato atteso:** il testo appare nella chat. Lo stato del messaggio indica soltanto l’avanzamento dell’invio su questo Mac. Il destinatario potrebbe essere ancora offline o non aver ancora letto il messaggio.

<figure><a href="/docs/macos/conversation.svg"><img src="/docs/macos/conversation.svg" alt="White Noise per macOS con una conversazione di gruppo sintetica con messaggi fittizi e il campo di scrittura dei messaggi." loading="lazy" width="1040" height="700" /></a><figcaption class="type-small">Una conversazione di gruppo sintetica con messaggi inviati e la barra di scrittura. Seleziona l’immagine per ingrandirla.</figcaption></figure>

Se un messaggio mostra **Non consegnato**, fai clic su **Riprova**. Se il problema si ripete, vedi [Problemi di consegna](/docs/troubleshooting/delivery).

Se nella conversazione compare **Hai bloccato questo utente**, puoi riprendere a scrivere solo dopo aver sbloccato la persona. Vedi [Contatti](/docs/using/contacts/macos#block-someone).

## Invita una persona

Se la persona che hai scelto non usa ancora White Noise, compare un avviso con il pulsante **Invitare**. Fai clic sul pulsante e scegli come condividere l’invito a scaricare l’app.

## Accetta o rifiuta un invito

Quando qualcuno ti invita, nell’elenco vedi la chat con l’indicazione **Invito in attesa** e nella conversazione compare **Qualcuno ti ha invitato a una chat sicura.** Per entrare nella chat, fai clic su **Accetta**. Per rifiutare l’invito, fai clic su **Rifiuta**. Se rifiuti, la chat sparisce dall’elenco. Per vedere solo gli inviti, seleziona **Inviti** nel filtro dell’elenco delle chat.

Per ulteriori indicazioni, vedi [Problemi con gli inviti](/docs/troubleshooting/invitations).
