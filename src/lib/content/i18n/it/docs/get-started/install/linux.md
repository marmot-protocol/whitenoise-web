# Installa e configura White Noise

White Noise è la stessa app desktop su Windows e Linux. Per Windows è disponibile come programma di installazione o archivio ZIP portatile. Per Linux sono disponibili un'AppImage e un pacchetto Flatpak per x86-64, oltre ad archivi portatili per x86-64 e ARM64. Scegli il pacchetto per il tuo sistema, crea una cassaforte protetta da password su questo dispositivo e aggiungi un account Nostr.

Le istruzioni si riferiscono alla versione `v2026.11.27-build.2` (vedi [compatibilità](/docs/compatibility#linux-and-windows)). Le schermate mostrano l'app per Linux alla versione `v2026.10.6-build.1` con dati fittizi e senza connessione, quindi ora alcune schermate hanno un aspetto diverso. Per questa guida non sono stati eseguiti i pacchetti per Windows. L'invio di messaggi tra client diversi e il recupero completo non sono stati verificati.

## Scarica l'app

Apri l'[ultima versione del progetto su GitHub](https://github.com/marmot-protocol/whitenoise-linux/releases/latest). Scarica solo il pacchetto per il tuo sistema.

Tra i file della versione trovi anche `SHA256SUMS.txt`. Per verificare un download, confronta il suo hash SHA-256 con quello riportato nella riga corrispondente.

### Windows

White Noise richiede Windows 10 o successivo su un PC x86-64 a 64 bit. Non è disponibile un pacchetto per Windows su processori ARM.

> **Prima di disinstallare o avviare di nuovo il programma di installazione:** quando disinstalli White Noise, elimini la cassaforte, le chiavi degli account locali, le chat e le impostazioni su questo computer. Se il programma di installazione chiede di sostituire un'installazione esistente, la conferma elimina questi dati anche se prima usavi l'archivio ZIP portatile. Per Windows, la cartella di installazione `%LOCALAPPDATA%\WhiteNoise` e la cartella dei dati `%LOCALAPPDATA%\whitenoise` coincidono. Prima [esporta l'identità cifrata di ogni account locale](/docs/using/recovery/linux#export-a-local-identity) e, se vuoi, [crea un backup delle impostazioni](/docs/using/recovery/linux#create-a-settings-backup). Conservali altrove. Per aggiornare l'app, usa il sistema di aggiornamento di White Noise.

Scegli uno dei due pacchetti:

- [`WhiteNoise-win-Setup.exe`](https://github.com/marmot-protocol/whitenoise-linux/releases/latest/download/WhiteNoise-win-Setup.exe) installa White Noise per il tuo account Windows. Non richiede privilegi di amministratore. Aggiunge collegamenti sul desktop e nel menu Start e una voce nell'elenco delle app installate di Windows, poi apre White Noise.
- [`WhiteNoise-win-Portable.zip`](https://github.com/marmot-protocol/whitenoise-linux/releases/latest/download/WhiteNoise-win-Portable.zip) funziona senza installazione. Estrai l'intero archivio in una cartella in cui puoi scrivere e mantieni tutti i file insieme. Avvia `White Noise.exe` dalla cartella principale estratta.

I pacchetti per Windows non hanno una firma del codice. All'apertura, Microsoft Defender SmartScreen potrebbe mostrare **Windows ha protetto il PC** e indicare un autore sconosciuto. Scaricali solo dalla versione pubblicata dal progetto su GitHub. Per verificare il file in PowerShell, esegui `Get-FileHash .\WhiteNoise-win-Setup.exe` (oppure usa il nome dell'archivio ZIP) e confronta l'hash con quello in `SHA256SUMS.txt`. Quindi scegli **Ulteriori informazioni**, poi **Esegui comunque**.

Entrambi i pacchetti conservano i tuoi dati in `%LOCALAPPDATA%\whitenoise`: la cassaforte, le chiavi degli account locali, i messaggi, i contenuti multimediali e le impostazioni. L'archivio ZIP portatile non salva i dati nella cartella dell'app. **Impostazioni > Privacy e archiviazione > Cartella dei dati** mostra la cartella in uso.

Dopo aver eseguito i backup, puoi rimuovere White Noise dall'elenco delle app installate di Windows. Se usi l'archivio ZIP portatile, elimina la cartella estratta. I dati restano in `%LOCALAPPDATA%\whitenoise` finché non li elimini.

### AppImage

L'AppImage è disponibile solo per x86-64 e include librerie, caratteri ed emoji. Per il testo in giapponese e coreano serve il carattere di sistema Noto Sans CJK. Installa `noto-fonts-cjk` in Arch oppure `fonts-noto-cjk` in Debian e Ubuntu.

Nella cartella che contiene il file scaricato, rendi eseguibile quell'AppImage e avvialo. I comandi con caratteri jolly qui sotto presumono che in quella cartella ci sia un solo download corrispondente:

```sh
chmod +x WhiteNoise-*-x86_64.AppImage
./WhiteNoise-*-x86_64.AppImage
```

Conserva l'AppImage in una cartella in cui solo il tuo account utente può scrivere, così potrà aggiornarsi.

### Flatpak

Il pacchetto Flatpak è disponibile solo per x86-64 e usa l'ambiente di esecuzione GNOME 50. Puoi installarlo in due modi:

- Con [Orchard](https://github.com/Letdown2491/orchard) 0.3 o successivo, che installa White Noise dal suo catalogo e lo mantiene aggiornato. Orchard verifica la firma della versione prima di installarla. Il file `orchard.txt` nel repository di White Noise riporta la chiave dell'autore da confrontare.
- Con il pacchetto autonomo della versione pubblicata. Il pacchetto non si aggiorna automaticamente. Installalo per il tuo account utente, poi avvialo:

```sh
flatpak install --user WhiteNoise-*-x86_64.flatpak
flatpak run dev.ipf.whitenoise
```

Flatpak conserva i dati dell'app in `~/.var/app/dev.ipf.whitenoise/`. L'impostazione **Avvia all'accesso** (Launch at login) opera fuori dalla sandbox.

### Tarball portatile

L'archivio portatile richiede glibc 2.39 o successiva. Scarica il file che termina con `-linux-amd64.tar.gz` per x86-64 oppure `-linux-arm64.tar.gz` per ARM64. Su ARM64 usa l'archivio per ARM64. AppImage e Flatpak sono solo per x86-64. La versione non include un pacchetto per Linux a 32 bit e non garantisce la compatibilità con musl o Alpine.

Estrai l'intero archivio con il tuo gestore di archivi e tieni insieme i suoi file. Apri la cartella estratta ed esegui lo script `whitenoise` al livello principale. Non avviare un binario interno dopo averlo separato dalle risorse incluse.

La dicitura «portatile» si riferisce al pacchetto. I dati dell'account possono essere salvati altrove. **Impostazioni > Privacy e archiviazione > Cartella dei dati** mostra la cartella dei dati dell'app.

## Aggiorna White Noise

Il metodo di aggiornamento di White Noise dipende dal pacchetto:

- **Programma di installazione e ZIP portatile per Windows:** White Noise controlla le versioni pubblicate dal progetto su GitHub all'avvio e ogni sei ore. Se trova una versione stabile più recente, la scarica in background. Una barra mostra **White Noise *versione* è pronto per l'installazione.** Scegli **Riavvia ora** oppure **Più tardi** per applicare l'aggiornamento al prossimo avvio di White Noise. **Impostazioni > Aiuto e informazioni > Aggiornamenti** mostra lo stato degli aggiornamenti e il pulsante **Verifica ora**. L'app si connette direttamente a GitHub per cercare aggiornamenti, senza passare per il proxy SOCKS5 dell'app.
- **AppImage:** apri **Impostazioni > Aiuto e informazioni > Aggiornamenti** e scegli **Verifica ora**. Per controllare all'avvio e ogni sei ore, attiva **Scarica automaticamente gli aggiornamenti**. L'opzione è disattivata per impostazione predefinita. Gli aggiornamenti devono essere firmati con la stessa chiave dell'AppImage in uso. Quando un aggiornamento è pronto, scegli **Riavvia ora**. Se hai configurato un proxy SOCKS5, il controllo degli aggiornamenti è disattivato. Scarica la nuova versione manualmente.
- **Flatpak:** Orchard installa gli aggiornamenti. Il pacchetto autonomo non si aggiorna automaticamente. Installa manualmente il pacchetto della nuova versione.
- **Archivio portatile:** scarica ed estrai manualmente ogni nuova versione.

Su Windows, avviare di nuovo il programma di installazione per aggiornare l'app elimina i tuoi dati. Leggi l'avviso nella sezione [Windows](#windows).

## Crea la cassaforte del dispositivo

> **Prima di continuare:** White Noise non può reimpostare la password e sbloccare la cassaforte esistente. Conserva la password al sicuro. Se la dimentichi, per continuare a usare l'app sul dispositivo devi eliminare la cassaforte. Perderai le chiavi, le chat e i messaggi in attesa di invio. Un backup delle impostazioni non può aiutarti.

1. Apri White Noise. Una nuova installazione mostra **Per prima cosa, proteggi le tue chiavi salvate.** Scegli **Continua**.
2. In **Scegli una password per la cassaforte**, digita una password che non usi altrove e scegli **Continua**.
3. In **Conferma la tua password**, digitala di nuovo e scegli **Crea cassaforte**.

La verifica della robustezza della password avviene senza connessione. Non è necessario combinare tipi di caratteri specifici. Se la password risulta debole, scegline una più lunga, ad esempio un insieme di parole senza legami tra loro o una password generata da un gestore di password. **Usa comunque questa password** mantiene la password debole.

All'avvio, White Noise chiede sempre questa password per aprire la cassaforte. La password della cassaforte è distinta dalla chiave segreta Nostr e dalla password che scegli per un backup esportato.

<figure><a href="/docs/linux/vault-setup.svg"><img src="/docs/linux/vault-setup.svg" alt="Configurazione della password della cassaforte in una versione precedente, con entrambi i campi della password vuoti." loading="lazy" width="990" height="625" /></a><figcaption class="type-small">Configurazione della cassaforte in una versione precedente, in cui i due campi della password comparivano insieme. La versione attuale chiede prima la password, poi la conferma. Alcuni file di impostazioni non sono cifrati. Consulta la <a href="/docs/using/privacy/linux#understand-what-is-stored-locally">guida alla privacy</a>. Seleziona l'immagine per ingrandirla.</figcaption></figure>

## Aggiungi un account

Dopo aver creato la cassaforte, White Noise ti chiede di scegliere un account:

- **Crea un account** crea un'identità Nostr, distinta dagli account che usi già. White Noise mostra **Controlla il tuo profilo pubblico** con un nome e una foto iniziali. Se vuoi, cambia il **NOME VISUALIZZATO**, poi scegli **Crea e pubblica**. Il tuo nome e un link alla foto vengono inviati ai relay Nostr pubblici. La foto viene caricata sul server pubblico di immagini indicato nella schermata. Le tue chat non vengono pubblicate. In seguito puoi modificare il profilo da [Il tuo profilo](/docs/using/profiles/linux).
- **Usa un account esistente** apre i metodi di accesso:
  - **Importa una chiave segreta (nsec)** conserva una chiave segreta esistente nella cassaforte del dispositivo. Incolla il valore `nsec1...` e scegli **Continua**. Una chiave `npub` è pubblica e non consente di accedere.
  - **Connettiti con un link bunker** accetta un link `bunker://` dal tuo firmatario remoto NIP-46. Scegli **Continua**, tieni aperto il firmatario e approva le richieste che ricevi.
  - **Abbina un firmatario remoto** chiede un relay per il firmatario, ad esempio `wss://...`. Scegli **Crea link di abbinamento**, poi scansiona il codice mostrato con il tuo firmatario oppure scegli **Copia link di abbinamento** per copiare il link `nostrconnect://`. Approva la connessione e le firme richieste nel firmatario.

Per un account locale, la chiave segreta resta nella cassaforte cifrata del dispositivo. Per un account con firmatario remoto, la chiave segreta dell'identità resta nel firmatario. White Noise conserva nella cassaforte le chiavi di sessione del client e le chiavi locali del dispositivo. Questo dispositivo non può mostrare o esportare la chiave di un firmatario remoto. Conserva un backup separato nel firmatario.

**Importa backup delle impostazioni**, nella schermata dell'account, ripristina solo le impostazioni. Non ripristina account, chiavi segrete o chat. Per un backup cifrato dell'identità in formato `ncryptsec`, leggi [Esegui il backup e recupera il tuo account](/docs/using/recovery/linux) prima di rimuovere la vecchia installazione.

Se l'accesso non riesce, leggi il messaggio di errore e usa **Copia errore** se ti serve aiuto. Per le connessioni remote possono comparire **Controlla il link di approvazione del firmatario** o **Annulla connessione**. Evita di creare un altro account per recuperare l'identità che usi già.

<figure><a href="/docs/linux/sign-in.svg"><img src="/docs/linux/sign-in.svg" alt="Metodi di accesso per le chiavi locali e i firmatari remoti in una versione precedente." loading="lazy" width="990" height="548" /></a><figcaption class="type-small">Accesso in una versione precedente, in cui tutti i metodi erano visibili nella stessa schermata. Nella versione attuale scegli prima Crea un account o Usa un account esistente. Seleziona l'immagine per ingrandirla.</figcaption></figure>

## Completa la connessione

Prima che tu apra la prima chat, la schermata Chat mostra tre passaggi: connetterti ai relay, pubblicare il tuo pacchetto chiavi e iniziare la prima chat. Se i relay non sono ancora connessi, usa **Verifica ora**. Usa **Cerca un pacchetto chiavi** per cercarne uno esistente e **Pubblica** se non ne hai già pubblicato uno. I pacchetti chiavi consentono agli altri di invitarti nelle chat cifrate.

Prima di cambiare dispositivo o rimuovere un account, [esegui il backup della sua identità](/docs/using/recovery/linux). Poi segui [Invia un messaggio](/docs/get-started/first-message/linux).
