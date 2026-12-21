# Controlli della privacy

I controlli della privacy di White Noise per Windows e Linux riguardano la cassaforte del dispositivo, le notifiche, le richieste di rete e il blocco locale dei contatti. Le chat cifrate proteggono il contenuto dei messaggi. Il profilo pubblico, i file scaricati e alcune impostazioni dell'app non sono coperti da questa protezione.

Le istruzioni si riferiscono alla versione `v2026.11.27-build.2` (vedi [compatibilità](/docs/compatibility#linux-and-windows)) e valgono per Windows e Linux, salvo dove specificato. Le schermate mostrano l'app per Linux alla versione `v2026.10.6-build.1` con dati fittizi e senza connessione. L'invio di messaggi tra client diversi e il recupero completo non sono stati verificati.

## Blocca la cassaforte del dispositivo

Scegli **Blocca ora** nella barra di stato o nel menu dell'elenco delle chat, oppure premi **Ctrl+P** e selezionalo dall'elenco dei comandi. Il blocco chiude le connessioni dell'app e cancella dalla memoria la chiave della cassaforte e lo stato della sessione. La finestra resta aperta sulla schermata della password. Inserisci la password della cassaforte per riconnetterti.

Un account con firmatario remoto si disconnette quando blocchi o riavvii White Noise. La chiave privata dell'identità resta nel firmatario. La cassaforte del dispositivo contiene le chiavi salvate per la sessione del client e le chiavi locali.

**Chiudi nell'area di notifica** nasconde solo la finestra. La cassaforte resta aperta. Queste guide non trattano il blocco automatico per inattività, l'accesso biometrico o il blocco delle schermate. Blocca anche lo schermo del computer quando ti allontani.

Conserva la password della cassaforte al sicuro. Se la dimentichi, per continuare a usare l'app sul dispositivo devi eliminare la cassaforte e i segreti cifrati che contiene. Leggi [Esegui il backup e recupera il tuo account](/docs/using/recovery/linux) prima di cambiare dispositivo o azzerare i dati.

## Capisci cosa viene memorizzato localmente

La cassaforte protegge i segreti degli account e la chiave usata per cifrare gli archivi locali, come la coda dei messaggi in attesa di invio e la cache dei contenuti multimediali. La cifratura si limita a questi archivi. White Noise scrive le impostazioni, tra cui bozze, soprannomi privati e stato dei blocchi, in un file separato. Gli identificatori dei messaggi nascosti vengono salvati a parte. La password della cassaforte non protegge questi file.

Anche i file che salvi o esporti restano fuori da questa protezione. Proteggi l'account e l'archiviazione del computer e controlla i backup prima di condividerli. **Impostazioni > Privacy e archiviazione > Cartella dei dati** mostra la cartella dei dati dell'app. Su Linux, alcuni file di configurazione possono trovarsi altrove.

Su Windows, la cartella dei dati è `%LOCALAPPDATA%\whitenoise` sia per il programma di installazione sia per lo ZIP portatile. Disinstallare White Noise o avviare di nuovo il programma di installazione elimina il contenuto della cartella. Prima leggi l'avviso in [Installa e configura White Noise](/docs/get-started/install/linux#windows).

## Limita le richieste automatiche dei link

Apri **Impostazioni > Connessione** e disattiva **Anteprime dei link** se non vuoi che l'app contatti automaticamente i siti dei link per generarne l'anteprima. L'opzione è attiva per impostazione predefinita. I server delle anteprime possono vedere il tuo indirizzo IP. Disattivare l'opzione interrompe solo le nuove richieste automatiche di anteprima. Le richieste già inviate e i download degli allegati non subiscono modifiche.

Aprire un link di un messaggio può mostrare **Aprire questo link?** con il suo sito e l'URL completo prima di passarlo al tuo browser. Controlla entrambi prima di scegliere **Apri**. Selezionare **Apri sempre i link a questo sito** salta la conferma successiva per quel sito esatto. Rimuovi un sito in **Siti affidabili per i link**, oppure usa **Dimentica tutti**, poi **Conferma e dimentica tutti**, per ripristinare la conferma per l'elenco.

La richiesta di conferma all'apertura dei link non interrompe le richieste automatiche di anteprima. Per interromperle, disattiva anche le anteprime.

<figure><a href="/docs/linux/privacy.svg"><img src="/docs/linux/privacy.svg" alt="Scheda Privacy di una versione precedente, con le anteprime dei link attive e la condivisione di utilizzo e diagnostica disattivata." loading="lazy" width="1036" height="356" /></a><figcaption class="type-small">Anteprime dei link e condivisione della diagnostica in una versione precedente. Nella versione attuale, Anteprime dei link si trova in Impostazioni &gt; Connessione e la condivisione della diagnostica in Impostazioni &gt; Privacy e archiviazione. Seleziona l'immagine per ingrandirla.</figcaption></figure>

<a id="location-cards"></a>

## Posizioni

Il primo riquadro di una posizione chiede il permesso di caricare i dati della mappa. Puoi cambiare questa scelta in **Impostazioni > Connessione > Mappe delle posizioni**. Le immagini delle mappe provengono da OpenStreetMap, che vede il tuo indirizzo IP e l'area visualizzata. Nominatim riceve le coordinate arrotondate a circa 100 m per cercare i nomi dei luoghi. Disattivando **Anteprime dei link**, nascondi anche questi riquadri.

**Apri le posizioni in** ti permette di scegliere OpenStreetMap, Apple Maps, Kagi Maps o Google Maps per il link esterno del riquadro. Aprendo quel link, invii la posizione al servizio scelto. Il riquadro continua a usare OpenStreetMap.

**Invia posizione**, in **Altri strumenti** nel campo del messaggio, invia alla chat il punto che indichi sulla mappa. L'app non invia nulla finché non scegli **Invia posizione**. Su Linux, **Usa la posizione attuale** chiede al sistema dove ti trovi. Su Windows compare un messaggio che indica che la posizione non è disponibile. Indica tu il punto sulla mappa.

## Anteprime delle notifiche

Apri **Impostazioni > Notifiche** e disattiva **Anteprima dei messaggi** per sostituire il testo con **Nuovo messaggio**. Il desktop riceve comunque il titolo della notifica. Se non vuoi che sia visibile, disattiva **Notifiche desktop** e controlla le impostazioni di notifica e della schermata di blocco del sistema.

I messaggi dei mittenti bloccati e le conversazioni silenziate non generano avvisi. Vedi [Notifiche](/docs/using/notifications/linux) per le altre condizioni.

## Blocca un contatto

1. Apri la scheda del contatto.
2. Scegli **Blocca**, leggi **Bloccare questo contatto?**, poi conferma con **Blocca**.

Il blocco rimane locale e non viene pubblicato. I messaggi di quella persona restano nascosti finché non li mostri e nella chat diretta non compare più il campo per scrivere. La cronologia resta disponibile. Scegli **Sblocca** nella scheda della persona o nella chat diretta per scambiare di nuovo messaggi. La persona resta nei gruppi condivisi e le copie dei messaggi sugli altri dispositivi restano disponibili.

La procedura **Blocca e segnala** è disponibile solo sulle app mobili. Vedi [Contatti](/docs/using/contacts/linux) per cercare una persona e gestire le informazioni locali dei contatti.

## Limiti di proxy e diagnostica

In **Impostazioni > Connessione > Proxy SOCKS5** trovi **Usa un proxy SOCKS5**. Salva le modifiche e riavvia l'app per applicarle. I nomi dei relay vengono risolti tramite il proxy. I controlli sui server multimediali continuano a usare il DNS locale. I browser esterni, le altre app e i controlli degli aggiornamenti su Windows non passano per il proxy, quindi l'opzione riguarda solo le connessioni ai relay e dell'app di White Noise.

**Condividi utilizzo e diagnostica** e **Log di audit** sono controlli separati e inizialmente disattivati. Le metriche possono includere un identificatore dell'installazione, dati sull'app e sul dispositivo, e le etichette dei relay. Il servizio che le raccoglie riceve il tuo indirizzo IP. I log di audit contengono attività diagnostica e identificatori sottoposti a hashing. La conservazione sul server e le condizioni di trasmissione al servizio di raccolta dei log di audit non sono state verificate. Prima di attivarli o condividere i log, vedi [Diagnostica e log locali](/docs/settings/linux/diagnostics).

Il tuo profilo Nostr e la tua immagine del profilo sono pubblici. Usa un nome e una foto che ti va bene pubblicare; gli allegati delle chat cifrate seguono un percorso diverso. Consulta [Il tuo profilo](/docs/using/profiles/linux) e l'[informativa sulla privacy](/privacy).
