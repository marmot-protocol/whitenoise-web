# Impostazioni di macOS

Apri **White Noise > Impostazioni…** o premi Comando-Virgola. Le impostazioni si aprono nella finestra principale, con le pagine nella barra laterale. Per trovare un’impostazione per nome, scrivi nel campo **Cerca** in alto nella barra laterale.

Il testo si basa sul [codice sorgente esaminato per macOS](/docs/compatibility#macos).

Il primo gruppo di pagine riguarda il tuo account: **Profilo**, **Chiavi del profilo**, **Dispositivi**, **Notifiche**, **Aspetto**, **Privacy e sicurezza**, **Utilizzo dati**, **Relay** e **Agenti IA**. Il secondo riguarda l’app: **Preferenze**, **Supporto**, **Dona** e **Strumenti sviluppatore**. **Dispositivi** compare solo se il collegamento dei dispositivi è disponibile. In fondo alla barra laterale, sopra la versione e il numero di build, trovi **Elimina profilo** ed **Esci…**.

## Pagine dell’account

- In **Profilo** e **Chiavi del profilo** trovi il profilo pubblico, il tuo npub e il backup della chiave privata. Vedi [Il tuo profilo](/docs/using/profiles/macos) ed [Esegui il backup e recupera il tuo account](/docs/using/recovery/macos).
- In **Dispositivi** puoi collegare questo Mac agli altri dispositivi e controllare gli accessi. Vedi [Collega questo Mac a un altro dispositivo](/docs/using/recovery/macos#link-this-mac-to-another-device).
- Per **Notifiche**, vedi [Notifiche](/docs/using/notifications/macos).
- In **Privacy e sicurezza** gestisci i contenuti remoti, gli utenti bloccati, la diagnostica e la cancellazione dei dati dell’app. Vedi [Impostazioni di privacy e sicurezza](/docs/using/privacy/macos) e [Diagnostica di macOS e log locali](/docs/settings/macos/diagnostics).
- In **Utilizzo dati** trovi la cartella dei download, i limiti di spazio e la cache dei contenuti multimediali. Vedi [Contenuti multimediali e download](/docs/using/media/macos#download-location-and-storage).

## Aspetto

- In **Aspetto**, scegli **Sistema**, **Chiaro** o **Scuro**.
- In **Lingua**, **Sistema** usa la lingua del Mac. Le altre scelte cambiano subito la lingua di White Noise.
- **Reazione con doppio clic** imposta l’emoji che aggiungi quando fai doppio clic su un messaggio.

<figure><a href="/docs/macos/appearance.svg"><img src="/docs/macos/appearance.svg" alt="Impostazioni di Aspetto in White Noise per macOS con il tema Aspetto, Lingua e Reazione con doppio clic." loading="lazy" width="760" height="672" /></a><figcaption class="type-small">Aspetto controlla il tema, la lingua dell’app e la reazione con doppio clic. Seleziona l’immagine per ingrandirla.</figcaption></figure>

## Preferenze

**Avvio**

- **Avvia White Noise all’accesso** apre la finestra di White Noise quando accedi al Mac. Se macOS chiede l’autorizzazione, fai clic su **Apri le impostazioni degli elementi di login** e autorizza White Noise.
- **Ripristina l’ultima chat selezionata** riapre l’ultima conversazione che avevi aperto, sia all’avvio sia quando cambi profilo.

In **Reazioni rapide** scegli le emoji che compaiono tra le azioni sui messaggi. Fai clic su una reazione per sostituirla o fai clic tenendo premuto Ctrl per spostarla. Usa **Ripristina predefiniti** per tornare alle emoji iniziali.

<figure><a href="/docs/macos/preferences.svg"><img src="/docs/macos/preferences.svg" alt="Impostazioni Preferenze in White Noise per macOS con Avvio, Reazioni rapide, Traduzione e Dettatura." loading="lazy" width="760" height="672" /></a><figcaption class="type-small">Preferenze raccoglie Avvio, Reazioni rapide, Traduzione e Dettatura. Seleziona l’immagine per ingrandirla.</figcaption></figure>

### Traduzione

In **Preferenze > Traduzione**, scegli una lingua in **Traduci in**. **Come la lingua dell’app** usa la lingua impostata in **Lingua**.

Per tradurre un messaggio ricevuto, scegli **Traduci** nel suo menu. Apple Translation traduce sul tuo Mac e scarica la lingua la prima volta che serve. Se la traduzione non è disponibile sul tuo Mac, in questa sezione compare un avviso.

### Dettatura

Su macOS 26 o versioni successive, nelle **Preferenze** trovi anche **Dettatura**. Attiva **Detta messaggi**, fai clic sul pulsante con la forma d’onda nel campo del messaggio e parla. Le parole appaiono nel campo, dove puoi controllarle prima di inviarle. macOS trascrive la tua voce su questo Mac e scarica il modello vocale da Apple. L’audio non viene salvato né inviato. Se in **Modello vocale** compare **Scarica**, fai prima clic su quel pulsante.

## Relay

I relay permettono all’account di pubblicare il profilo e ricevere inviti a nuove chat. Apri **Relay** per vedere **Relay dell’account** e lo stato di ciascuno.

- In **Aggiungi relay…**, inserisci un **URL del relay** che inizi con `wss://`, poi fai clic su **Aggiungi**. Gli indirizzi non cifrati `ws://` sono ammessi solo per i relay su questo Mac.
- Fai clic su un relay per vederne l’**URL** e lo **Stato**. Gli interruttori in **Usa per** hanno effetto immediato. **Profilo** pubblica il profilo e l’elenco dei relay di questo account. **Posta in arrivo** riceve gli inviti a nuove chat e gruppi.
- Con **Rimuovi relay…**, questo account smette di usare il relay. Se è l’unico relay per una funzione, aggiungine un altro prima di rimuoverlo.

**Prima di ripristinare i valori predefiniti:** **Ripristina predefiniti…** sostituisce entrambi gli elenchi di relay di questo account con quelli predefiniti. I relay che hai aggiunto vengono rimossi.

Per sapere come funzionano, vedi [Relay](/docs/settings/relays).

<figure><a href="/docs/macos/relays.svg"><img src="/docs/macos/relays.svg" alt="Impostazioni Relay in White Noise per macOS con Relay dell’account, stato della connessione, Ripristina predefiniti e Aggiungi relay." loading="lazy" width="760" height="672" /></a><figcaption class="type-small">Relay mostra Relay dell’account, stato della connessione, Ripristina predefiniti e Aggiungi relay. Seleziona l’immagine per ingrandirla.</figcaption></figure>

## Agenti IA

Un agente viene eseguito su un tuo computer o server con un account separato. Puoi scrivergli come a qualsiasi contatto. Usa solo agenti di cui ti fidi.

In **Connettori**, fai clic su **Anteprima prompt** per leggere il prompt di configurazione. Poi fai clic su **Copia prompt** e incollalo nell’agente. Il prompt include il tuo npub, che è una chiave pubblica. La chiave privata non è inclusa. In **Configurazione manuale** trovi **Copia chiave pubblica** e un link alla **Documentazione del connettore per agenti**.

## Supporto e donazioni

- In **Supporto**, per chiedere aiuto o proporre un suggerimento, fai clic su **Inizia chat** sotto **Supporto White Noise**. Se hai già una chat con il supporto, il pulsante mostra **Apri chat**. In **Altri modi per ricevere aiuto**, trovi **Sito web** e **Invia un’email al supporto**. Vedi [Segnala un problema](/docs/troubleshooting/report-problem).
- In **Dona**, scegli un **Metodo di donazione** per vederne l’indirizzo e il codice QR, oppure fai clic su **Dona con carta di credito**.

## Strumenti sviluppatore

Attiva **Modalità sviluppatore** per accedere agli strumenti di risoluzione dei problemi, tra cui l’esportazione dei log di audit e le pagine **Pacchetti chiavi** e **Gruppi in quarantena**. Vedi [Diagnostica di macOS e log locali](/docs/settings/macos/diagnostics#other-tools).

## Trova la tua versione e gli aggiornamenti

In fondo alla barra laterale delle impostazioni trovi **White Noise ·** seguito dalla versione e, tra parentesi, dal numero di build. Indica entrambi quando segnali un problema.

Le build DMG dirette verificano automaticamente la presenza di aggiornamenti tramite Sparkle 2 e includono **White Noise > Verifica aggiornamenti…** nel menu dell’app. Le build compilate dal codice sorgente non includono questa voce di menu.
