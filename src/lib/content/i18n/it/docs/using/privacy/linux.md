# Controlli della privacy

I controlli della privacy di Linux riguardano la cassaforte del dispositivo, le notifiche, le richieste di rete e il blocco locale dei contatti. La cifratura delle chat non protegge le informazioni pubbliche del profilo, i file scaricati o tutte le impostazioni dell'app.

Il testo segue la [fonte Linux verificata](/docs/compatibility#linux). Gli screenshot mostrano `v2026.10.6-build.1` con dati sintetici offline. I controlli possono differire; la messaggistica tra client diversi e il ripristino completo non sono stati verificati.

## Blocca la cassaforte del dispositivo

Scegli **Blocca ora** nella barra di stato, oppure premi **Ctrl+P** e sceglilo dalla palette dei comandi. Il blocco chiude le connessioni del runtime, rimuove la chiave della cassaforte dalla sessione, azzera lo stato della sessione e riporta alla schermata della password senza chiudere la finestra. Inserisci la password della cassaforte e scegli **Sblocca** per riconnetterti.

Un account con firmatario remoto si disconnette quando blocchi la cassaforte o riavvii l'app senza uscire dall'account. La sua chiave privata dell'identità resta nel firmatario; la cassaforte del dispositivo conserva la sessione client salvata e le chiavi locali.

**Chiudi nell'area di notifica** nasconde soltanto la finestra. Non è un blocco della cassaforte. Queste guide non stabiliscono su Linux un controllo di blocco automatico per inattività, di sblocco biometrico o di blocco degli screenshot. Usa anche il blocco schermo del tuo desktop quando ti allontani dal computer.

Conserva al sicuro la password della cassaforte. Non esiste un recupero della password che preservi i segreti cifrati. Leggi [Esegui il backup e recupera il tuo account](/docs/using/recovery/linux) prima di cambiare dispositivo o di eseguire una reimpostazione che cancella i dati.

## Capisci cosa viene memorizzato localmente

La cassaforte protegge i segreti dell'account e una chiave usata per gli archivi locali cifrati, come la coda di invio e la cache dei media. Non è una cifratura dell'intera cartella. Il client verificato scrive le impostazioni, comprese bozze, soprannomi privati e stato di blocco, in un file JSON di impostazioni separato; anche gli ID dei messaggi nascosti sono memorizzati a parte. Non dare per scontato che quei file siano protetti dalla password della cassaforte.

Anche i file che salvi o esporti deliberatamente sono fuori da quella protezione. Proteggi il tuo account Linux e l'archiviazione, e controlla i backup prima di condividerli. **Impostazioni > Archiviazione > Posizione** mostra la cartella dati dell'app, non ogni file di configurazione separato.

## Limita le richieste automatiche dei link

Apri **Impostazioni > Avanzate > Privacy** e disattiva **Anteprime dei link** se non vuoi che i link nei messaggi vengano recuperati automaticamente. È attiva per impostazione predefinita. I siti delle anteprime possono vedere il tuo indirizzo IP, e disattivare l'opzione impedisce nuove richieste automatiche. Le richieste precedenti sono già state inviate. Non ferma il download degli allegati.

Aprire un link di un messaggio può mostrare **Aprire questo link?** con il suo sito e l'URL completo prima di passarlo al tuo browser. Controlla entrambi prima di scegliere **Apri**. Selezionare **Apri sempre i link a questo sito** salta la conferma successiva per quel sito esatto. Rimuovi un sito in **Siti affidabili per i link**, oppure usa **Dimentica tutti**, poi **Conferma e dimentica tutti**, per ripristinare la conferma per l'elenco.

La conferma di apertura dei link non impedisce le richieste automatiche di anteprima. Disattiva le anteprime separatamente se è questo il tuo obiettivo.

<figure><a href="/docs/linux/privacy.svg"><img src="/docs/linux/privacy.svg" alt="Scheda Privacy con Anteprime dei link attivate e Condividi utilizzo e diagnostica disattivato." loading="lazy" width="1036" height="356" /></a><figcaption class="type-small">Le anteprime dei link e la condivisione della diagnostica sono controlli separati. I siti delle anteprime possono ricevere il tuo indirizzo IP. Seleziona l'immagine per ingrandirla.</figcaption></figure>

## Schede di posizione

La prima scheda di posizione chiede il permesso prima di caricare i dati della mappa. **Avanzate > Privacy > Location maps** (mappe delle posizioni) modifica quella scelta in seguito. Le tessere della mappa provengono da OpenStreetMap, e Nominatim riceve le coordinate arrotondate a tre cifre decimali per ricavare i nomi dei luoghi. Disattivare le Anteprime dei link nasconde anche queste schede.

**Open locations in** (apri le posizioni con) sceglie OpenStreetMap, Apple Maps, Kagi Maps o Google Maps per il link esterno della scheda. Aprire quel link invia la posizione al sito scelto; la scheda stessa continua a usare OpenStreetMap. L'app Linux verificata mostra le posizioni ricevute ma non condivide la tua posizione attuale.

## Anteprime delle notifiche

Apri **Impostazioni > Notifiche** e disattiva **Mostra anteprima del messaggio** per sostituire il corpo con **Nuovo messaggio**. Il titolo della notifica viene comunque passato al desktop, quindi non è una modalità di notifiche anonime. Disattiva **Notifiche desktop** se quell'esposizione non è adatta, e controlla anche le impostazioni di notifica e della schermata di blocco del tuo desktop.

I mittenti bloccati e le conversazioni silenziate non attivano le normali notifiche di nuovo messaggio. Per le altre condizioni consulta [Notifiche](/docs/using/notifications/linux).

## Blocca un contatto

1. Apri la pagina del contatto o del profilo della persona.
2. Scegli **Blocca**, leggi **Bloccare questo contatto?**, poi conferma con **Blocca**.

Il blocco è locale: non viene pubblicato nulla. I messaggi della persona restano nella cronologia, nascosti finché non selezioni Mostra. Nelle chat dirette con quella persona scompare il campo di scrittura. Puoi scegliere **Sblocca** nella sua pagina o nella chat diretta per riprendere i messaggi. Questo non rimuove la persona dai gruppi condivisi né cancella le copie dei messaggi su altri dispositivi.

Linux non espone in questi controlli il flusso mobile **Blocca e segnala**. Consulta [Contatti](/docs/using/contacts/linux) per trovare una persona e gestire le tue etichette locali.

## Limiti di proxy e diagnostica

**Rete e relay** ha **Use a SOCKS5 proxy** (usa un proxy SOCKS5). Salva le modifiche e riavvia per applicarle. I nomi dei relay vengono risolti tramite il proxy, ma i controlli degli host dei media usano comunque il DNS locale. I browser esterni e le altre app non usano questa impostazione. Non considerare l'interruttore una garanzia di anonimato per l'intero dispositivo.

**Condividi utilizzo e diagnostica** e **Log di audit** sono due opzioni distinte che puoi attivare a tua scelta. Inizialmente sono entrambe disattivate. Le metriche possono includere un identificatore di installazione, dettagli dell'app e del dispositivo ed etichette dei relay, e il loro raccoglitore riceve il tuo indirizzo IP. I log di audit contengono attività diagnostica e identificatori sottoposti a hash. Queste guide non indicano per quanto tempo i server conservano i dati di Linux né come il sistema di audit li trasmette; consulta [Diagnostica e log locali di Linux](/docs/settings/linux/diagnostics) prima di attivare o condividere i log.

Il tuo profilo Nostr e la tua immagine del profilo sono pubblici. Usa un nome e una foto che ti va bene pubblicare; gli allegati delle chat cifrate seguono un percorso diverso. Consulta [Il tuo profilo](/docs/using/profiles/linux) e l'[informativa sulla privacy](/privacy).
