# Contenuti multimediali e download

Invia file, foto, messaggi vocali, GIF e sticker. Scegli dove salvare i download sul Mac.

Il testo si basa sul [codice sorgente esaminato per macOS](/docs/compatibility#macos).

## Invia file e foto

In una conversazione aperta, puoi:

- Fare clic su **Aggiungi allegato**, poi su **File…**, e scegliere i file.
- Trascinare i file nella conversazione.
- Incollare un’immagine nel campo **Messaggio**.

Puoi allegare fino a 10 file a un messaggio. Se un file è troppo grande, White Noise ti avvisa e mostra il limite. Premi Invio per inviare il messaggio.

## Apri e salva i contenuti ricevuti

White Noise può scaricare automaticamente i contenuti ricevuti fino al limite indicato in **Dimensione massima dei download automatici**, sotto Utilizzo dati. Sugli elementi non ancora scaricati compare **Scarica**. Fai clic per scaricare il file. Se il download non riesce, fai clic su **Riprova download**.

**Prima di aprire un file:** app, script e programmi di installazione possono eseguire programmi o cambiare le impostazioni del Mac. Per questi file, White Noise chiede se vuoi aprirli e offre **Apri comunque**. Apri un file solo se ti fidi del mittente e te lo aspettavi.

- Fai clic su una foto per aprirla. Per passare da una foto all’altra nella conversazione, usa **Immagine precedente** e **Immagine successiva**. Per conservarne una copia, scegli **Salva con nome…**.
- Fai clic su un file per aprirlo. Al termine di un download, un avviso offre **Mostra nel Finder**.

Per vedere tutti gli elementi condivisi in una chat, premi Ctrl-Comando-I per aprirne le informazioni e fai clic su **Vedi media condivisi**. Trovi le schede **Media** e **File**.

## Messaggi vocali

Fai clic su **Messaggio vocale** accanto al campo **Messaggio** per registrare. Fai clic su **Termina registrazione**, ascolta l’audio se vuoi, poi fai clic su **Invia**. **Elimina registrazione** scarta la registrazione.

Per ascoltare più rapidamente un messaggio vocale ricevuto, usa **Velocità di riproduzione**. Quando un messaggio vocale finisce, White Noise riproduce automaticamente il messaggio vocale consecutivo successivo nella conversazione. Fai clic su **Trascrivi** per ottenere il testo su questo Mac. La prima volta potresti dover fare clic su **Scarica modello vocale**. Con **Mostra trascrizione** e **Nascondi trascrizione** puoi mostrare o nascondere il testo.

## GIF

Le versioni DMG dirette includono la ricerca delle GIF. Se compili dal codice sorgente, per la ricerca delle GIF serve una chiave API di GIPHY tramite il passaggio facoltativo di configurazione nelle [istruzioni di compilazione per Mac](https://github.com/marmot-protocol/whitenoise-mac/blob/master/README.md#building-and-running).

**Prima di cercare:** GIPHY riceve i termini di ricerca e il tuo indirizzo IP. Anche quando apri una GIF ricevuta, l’app si connette a GIPHY.

Scegli **Aggiungi allegato > GIF**, usa **Cerca su GIPHY** e fai clic su una GIF per inviarla. Le GIF ricevute mostrano **Carica GIF** finché non ci fai clic, a meno che tu non abbia attivato il caricamento automatico in [Impostazioni di privacy e sicurezza](/docs/using/privacy/macos#remote-content).

## Sticker

**Prima di aggiungere un pacchetto:** i pacchetti di sticker sono pubblici e White Noise non li esamina. L’elenco dei pacchetti che installi viene pubblicato sui tuoi relay. Gli sticker vengono caricati dai server scelti dall’autore del pacchetto. Quei server possono vedere il tuo indirizzo IP.

1. Scegli **Aggiungi allegato > Sticker**. Se non hai installato alcun pacchetto, fai clic su **Sfoglia pacchetti di sticker**.
2. In **Pacchetti di sticker**, scegli un pacchetto in **Scopri** e fai clic su **Aggiungi**. Puoi anche incollare il link di un pacchetto Sonar o un naddr in **Aggiungi tramite link** e fare clic su **Apri link**.
3. Fai clic su uno sticker per inviarlo.

I pacchetti installati compaiono in **Installati**. Qui **Rimuovi** disinstalla un pacchetto e **Copia link** copia un link con cui altri possono aggiungerlo. Gli sticker che ricevi da pacchetti non installati mostrano **Fai clic per caricare lo sticker**, a meno che il caricamento automatico sia attivo.

## Emoji personalizzate

Scegli **Aggiungi allegato > Emoji personalizzate** per usare i set di emoji. In **Set di emoji**, installa un set da **Scopri**, sotto **Dal tuo elenco di emoji** oppure incollandone l’indirizzo in **Aggiungi tramite link**. **Rimuovi** toglie le emoji del set dal selettore. Le emoji restano nei messaggi che hai già inviato.

## Cartella dei download e spazio

Queste impostazioni si applicano al profilo che stai usando. Apri Impostazioni, poi **Utilizzo dati**.

- **Salva i download in** mostra la cartella. Per sceglierne un’altra, fai clic su **Cambia cartella…**, oppure attiva **Chiedi sempre dove salvare**.
- **Limite di spazio per i download**, **Mantieni spazio libero** e **Dimensione massima dei download automatici** regolano quanto spazio usa White Noise. Se lo spazio finisce, i download si fermano e i file esistenti vengono conservati.
- **Gestisci spazio** elenca gli **Allegati più grandi** e offre **Rimuovi allegati meno recenti** e, per ogni chat, **Rimuovi tutti gli allegati…**. Gli allegati restano nei messaggi anche dopo averne rimosso le copie scaricate. Puoi scaricarli di nuovo finché sono disponibili.
- **Cache dei media** contiene copie cifrate degli allegati su questo Mac. **Svuota cache…** le rimuove senza cancellare account, messaggi, bozze o impostazioni. Le cache dei media condivisi e delle anteprime cifrate dei link vengono svuotate anche quando esci, scolleghi o rimuovi un account.

<figure><a href="/docs/macos/data-usage.svg"><img src="/docs/macos/data-usage.svg" alt="Impostazioni Utilizzo dati in White Noise per macOS con cartella dei download, limiti di spazio, Gestisci spazio e Cache dei media." loading="lazy" width="760" height="672" /></a><figcaption class="type-small">Utilizzo dati controlla la cartella dei download, i limiti di spazio, Gestisci spazio e la Cache dei media cifrata. Seleziona l’immagine per ingrandirla.</figcaption></figure>

## Vedi anche

- [Messaggi](/docs/using/messages/macos)
- [Impostazioni di privacy e sicurezza](/docs/using/privacy/macos)
- [Impostazioni di macOS](/docs/settings/macos)
