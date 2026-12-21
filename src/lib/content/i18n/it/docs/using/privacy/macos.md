# Impostazioni di privacy e sicurezza

La maggior parte di questi controlli si trova nelle impostazioni sotto **Privacy e sicurezza**.

Il testo si basa sul [codice sorgente esaminato per macOS](/docs/compatibility#macos).

## Il tuo profilo è pubblico

Chiunque può vedere nome, foto e informazioni del profilo, anche usando un’altra app sulla stessa rete. Come nome puoi usare un soprannome. Le foto potrebbero restare online anche dopo averle rimosse dal profilo.

## Diagnostica

In **Diagnostica e miglioramenti** trovi **Condividi dati di utilizzo e telemetria** e **Condividi log diagnostici dei gruppi**. Entrambe le opzioni valgono per tutti gli account su questo Mac. La prima volta che apri le chat, la finestra **Aiutaci a migliorare White Noise** ti chiede di scegliere. Entrambe sono disattivate. Se chiudi la finestra senza attivarne una, White Noise le registra entrambe come disattivate. Vedi [Diagnostica di macOS e log locali](/docs/settings/macos/diagnostics).

## Contenuti remoti

Alcuni contenuti vengono caricati da server esterni alla chat. Quando li carichi, quei server vedono il tuo indirizzo IP. In **Contenuti remoti** trovi:

- **Carica automaticamente le GIF remote**. Se l’opzione è attiva, quando apri una conversazione GIPHY può ricevere il tuo indirizzo IP e sapere quale GIF è stata richiesta. Se la disattivi, le GIF ricevute vengono caricate solo quando ci fai clic.
- **Carica automaticamente gli sticker**. Se l’opzione è attiva, quando apri una conversazione il server del pacchetto può ricevere il tuo indirizzo IP e sapere quale sticker è stato richiesto. Se la disattivi, gli sticker dei pacchetti che non hai installato vengono caricati solo quando ci fai clic.
- **Mostra anteprime dei link**. Mostra il titolo e l’immagine dei link nelle chat, oltre ai post Nostr a cui rimandano. Quando carichi un’anteprima, il tuo indirizzo IP viene comunicato al sito a cui rimanda il link, ai siti che ospitano le immagini e ai relay e servizi di ricerca da cui viene recuperato il post. Le anteprime scaricate vengono salvate in cache cifrate su questo Mac e rimosse insieme alle cache dei media condivisi quando esci, scolleghi o rimuovi un account.

Anche quando cerchi su GIPHY una GIF da inviare o cerchi sul web una foto per il profilo, i termini di ricerca vengono inviati ai rispettivi servizi.

<figure><a href="/docs/macos/privacy-security.svg"><img src="/docs/macos/privacy-security.svg" alt="Impostazioni Privacy e sicurezza in White Noise per macOS con gli interruttori Contenuti remoti e Diagnostica e miglioramenti." loading="lazy" width="760" height="672" /></a><figcaption class="type-small">Privacy e sicurezza controlla Contenuti remoti, Diagnostica e miglioramenti e i log archiviati. Seleziona l’immagine per ingrandirla.</figcaption></figure>

## Utenti bloccati

Quando blocchi una persona, i suoi messaggi vengono nascosti e non puoi più scriverle nelle chat dirette. La cronologia esistente viene conservata.

1. In **Privacy e sicurezza**, apri **Utenti bloccati**.
2. Fai clic su **Sblocca** accanto alla persona.

I messaggi della persona riappaiono e puoi scriverle di nuovo. Per bloccare qualcuno, vedi [Contatti](/docs/using/contacts/macos#block-someone).

## Cancella i dati dell’app

> **Attenzione:** **Cancella i dati dell’app…** disconnette tutti gli account e rimuove definitivamente da questo Mac tutti i dati di White Noise, compresi chat e messaggi. White Noise torna allo stato di una nuova installazione. L’operazione è irreversibile. Prima fai un backup della chiave privata di ogni profilo e verifica di avere una copia funzionante o un metodo affidabile di decifratura in locale prima di cancellare; vedi [Importare un backup cifrato](/docs/settings/identity#encrypted-backup-import).

1. In **Privacy e sicurezza**, sotto **Dati del dispositivo**, fai clic su **Cancella i dati dell’app…**.
2. In **Cancellare i dati dell’app?**, fai clic su **Cancella i dati dell’app**.

Per rimuovere un solo profilo, vedi [Il tuo profilo](/docs/using/profiles/macos#delete-a-profile).

## Vedi anche

- [Esegui il backup e recupera il tuo account](/docs/using/recovery/macos)
- [Notifiche](/docs/using/notifications/macos)
- [Impostazioni di macOS](/docs/settings/macos)
