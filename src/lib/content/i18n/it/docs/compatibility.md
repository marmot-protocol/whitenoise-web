# Compatibilità

Questa pagina elenca le versioni e il codice sorgente usati per verificare le guide. Le altre guide rimandano qui per tenere insieme le informazioni sulle versioni. Vedi [Download](/download) per i pacchetti per iPhone, Android, Mac, Windows e Linux.

## Versioni di riferimento per piattaforma

### iPhone

Richiede iOS 18 o successivo. Scaricala dall'App Store; vedi [Download](/download).

- Versione dell'App Store: il 20 dicembre 2026 l'App Store offriva la versione 2026.11.16, pubblicata il 18 novembre 2026. La scheda dell'App Store non mostra un numero di build.
- Sorgente esaminato: versione 2026.12.18, build 61, commit `0d165f0a4243c55a2b9b3594cb31cea6380441cc` sul branch `master` di iOS, controllato il 20 dicembre 2026. È la build in fase di test per la prossima versione dell'App Store. Aggiunge i dispositivi collegati, lo stato della crittografia quantum-safe, le sessioni degli agenti nelle chat e altri controlli che mancano nella versione 2026.11.16. Se la tua app mostra 2026.11.16, alcuni passaggi descrivono controlli che non hai ancora.
- Immagini della build attuale: Benvenuto, Accedi, Chat, Impostazioni, Dispositivi, Aspetto, Privacy e sicurezza, Data & Storage, Gestisci spazio, Agenti IA, Nuovo sondaggio, Info gruppo, Relay del gruppo e Moderazione del gruppo sono state catturate il 21 dicembre 2026 da una build Debug-Production locale non modificata del sorgente esaminato, versione 2026.12.18 (61), commit `0d165f0a4243c55a2b9b3594cb31cea6380441cc`. Mostrano un profilo sintetico e un gruppo fittizio con un solo membro, non conversazioni personali.
- Immagini precedenti: il campo del messaggio, le emoji personalizzate, gli sticker, i controlli di dettatura e la diagnostica usano la versione 2026.11.16 (52), sorgente `c2ee45e980f71f175abba1948022163a9bc11cf1`. Altre schermate selezionate usano la versione 2026.11.10 (48), sorgente `9e8e60372b2cbedfd77062342b9bc6c3821b55a7`. L'immagine più vecchia di **Archiviazione download** è indicata come storica: quella schermata è stata rimossa dal sorgente esaminato. Ogni cattura conserva il proprio sorgente e la propria build nell'inventario delle immagini.
- Ambiente di cattura: iPhone 17, simulatore iOS 27.2 (17 novembre e 21 dicembre 2026). Non sono binari dell'App Store né catture da un iPhone fisico. Tieni premuto per dettare e **Trascrivi** per i messaggi vocali richiedono iOS 26 o successivo e un modello vocale supportato; l'app stessa supporta comunque iOS 18.
- Verifiche mancanti: trascrizione vocale dal vivo, test su dispositivo fisico e sulla build dell'App Store, collegamento dei dispositivi, aggiornamenti alla crittografia quantum-safe, consegna dei messaggi tra dispositivi, notifiche push, ripristino e moderazione. Durante la cattura le notifiche e la condivisione della diagnostica erano disattivate. Il profilo sintetico e il gruppo con un solo membro restano nell'app di produzione locale; la pulizia non è stata verificata. L'app di staging preesistente non è stata toccata. La copertura delle immagini ancora mancante è seguita in [issue 14](https://github.com/marmot-protocol/whitenoise-web/issues/14).

### Android

Richiede Android 11 o successivo. Scaricala da Zapstore (consigliato), Google Play o GitHub; vedi [Download](/download).

- Ultima versione pubblica: `android-v2026.11.17`.
- Sorgente esaminato: versione 2026.12.18, build 31, commit `a9e483251263dc3d31e32530527958b93eb4e98f`. I controlli documentati dal sorgente esaminato possono essere più recenti rispetto all'ultima versione pubblica finché la versione 2026.12.18 non viene pubblicata.
- Prove: revisione del sorgente. Gli screenshot in inglese sono stati acquisiti navigando su un dispositivo con la build di anteprima CI della [pull request 3879](https://github.com/marmot-protocol/whitenoise-android/pull/3879), sorgente `f2e491ccc2350fcc2e5fb0a0fda0d0c70e9a2221`, Android SDK 37 e dati di prova sintetici. La build precede la versione 2026.11.17. Da allora alcune schermate sono cambiate. Dove gli screenshot differiscono dall’app, il testo della guida segue il sorgente esaminato.
- Verifiche mancanti: test completo della consegna.

Gli screenshot Android nelle altre lingue provengono dalla build di anteprima CI di [PR 4289](https://github.com/marmot-protocol/whitenoise-android/pull/4289), con dati di prova sintetici.

<a id="linux"></a>

### Linux e Windows

L'app desktop funziona su Windows 10 o successivo e su Linux. Le [versioni su GitHub](https://github.com/marmot-protocol/whitenoise-linux/releases) comprendono un programma di installazione e un archivio ZIP portatile per Windows x86-64. Per Linux trovi un'AppImage e un pacchetto Flatpak per x86-64, oltre ad archivi tar portatili per x86-64 e ARM64. Gli archivi tar richiedono glibc 2.39 o successiva. Vedi [Installa e configura White Noise](/docs/get-started/install/linux).

- Ultima versione stabile: `v2026.11.27-build.2`, pubblicata il 27 novembre 2026. (Su GitHub Releases è pubblicata anche una pre-release più recente, `v2026.11.28-build.1`, da cui provengono alcune schermate localizzate.)
- Codice verificato: il commit della versione, `084ac37092f613167f255546fb26e331540aeb98`.
- Versione delle schermate: la precedente `v2026.10.6-build.1`, build `acbc3bb812c4676b550b0b42451c8ec2fcc64ec8`. Per l'archivio portatile x86-64 sono stati verificati i checksum. L'app è stata avviata ed esplorata con il driver video fittizio di SDL, account fittizi e rete disattivata. Le didascalie indicano dove la versione attuale ha un aspetto diverso.
- Verifiche per Windows: elenco dei file della versione, `SHA256SUMS.txt`, intestazione del programma di installazione, privo di firma del codice, ed elenco dei file nell'archivio ZIP portatile. Il percorso di installazione, la cartella dei dati e il funzionamento di aggiornamento e disinstallazione sono stati verificati nel codice dell'app e del sistema di aggiornamento Velopack 1.2.158.
- Verifiche mancanti: esecuzione dei due pacchetti per Windows, installazione di AppImage e Flatpak, firmatari remoti, dispositivi collegati, recupero completo, integrazione delle notifiche del desktop e consegna dei messaggi tra client diversi.

### macOS

Serve un Mac con chip Apple e macOS 15.6 o successivo. Scarica l’immagine disco notarizzata con Developer ID (`White-Noise-macOS-arm64.dmg`) da [Download](/download) o da [GitHub Releases](https://github.com/marmot-protocol/whitenoise-mac/releases/latest), oppure compilala dal [repository del codice sorgente](https://github.com/marmot-protocol/whitenoise-mac); vedi [Installare e configurare White Noise](/docs/get-started/install/macos).

- Versione: `v2026.12.21`, build 34, commit `8b8a10744f2c1e4993c4151e5f4efcf75f2d984c`, controllata il 21 dicembre 2026. Le build DMG dirette includono gli aggiornamenti automatici tramite Sparkle 2 (**White Noise > Verifica aggiornamenti…**).
- Screenshot: sedici schermate in inglese catturate da una build Debug locale non modificata di `v2026.12.21` (build 34) su macOS 27.2.1, con profili sintetici e un gruppo fittizio di due membri con la condivisione della diagnostica disattivata. I dati di sviluppo isolati sono stati rimossi dopo la cattura.
- Verifiche mancanti: consegna end-to-end tra dispositivi separati, azioni delle notifiche desktop, collegamento dei dispositivi e ripristino.

### Computer del connettore per agenti

La guida di configurazione attuale sul sito elenca Mac e Linux. Il supporto per Windows non è noto.

## Cosa significa

- Le istruzioni per iOS e Android usano i sorgenti esaminati indicati sopra. Il sorgente iOS esaminato è più recente della versione dell'App Store. Gli screenshot di iOS coprono tre build locali identificate separatamente, comprese quattordici catture della build esaminata 2026.12.18 (61). Se un controllo è diverso, confronta la versione della tua app con quella di riferimento della piattaforma e aggiorna l'app quando è disponibile una versione più recente.
- Le istruzioni per macOS fanno riferimento alla versione esaminata qui sopra. Se un controllo è diverso, confronta la versione della tua app con quella di riferimento per macOS e scegli **White Noise > Verifica aggiornamenti…** (oppure installa il DMG più recente da GitHub Releases).
- Le istruzioni per Linux e Windows seguono l'ultima versione stabile. L'app desktop usa una cassaforte cifrata da una password e ha una procedura di backup dedicata. Le istruzioni di recupero per il telefono non si applicano alla cassaforte.
- Le schermate del dispositivo usano dati di prova sintetici e mostrano come muoversi nell’app. La consegna dei messaggi tra dispositivi reali non rientrava nelle prove. Altre illustrazioni usano i rendering di riferimento dell’interfaccia salvati nel repository del progetto Android per la versione 2026.11.17. Mostrano i comandi senza attestare che le funzionalità siano state eseguite su un dispositivo. Le illustrazioni Android delle schermate “Conversazioni” e “Registrati” sono rendering della versione 2026.12.21 che mostrano chat fittizie e un nome generato casualmente.
- Le guide sono state verificate rispetto a questi sorgenti e restano non testate da capo a fondo su ogni versione.
- Versioni dell'app e client diversi usati insieme restano non testati nel loro complesso.
- Su Android, nel sorgente iOS esaminato e su macOS puoi collegare i dispositivi per usare lo stesso account su tutti; nelle chat compatibili i dispositivi possono entrare e condividere i messaggi precedenti (vedi [Dispositivi collegati](/docs/using/devices/android) su Android, [Dispositivi](/docs/settings/ios#devices) su iOS e [Collegare questo Mac a un altro dispositivo](/docs/using/recovery/macos#link-this-mac-to-another-device) su macOS). I dispositivi collegati sono una funzione nuova anche nell'app per Linux e Windows e non sono stati verificati per queste guide; senza il collegamento, una seconda installazione non sincronizza la tua cronologia.
- I connettori per agenti girano sul tuo Mac o computer Linux, separatamente dall'app del telefono.

Per il sorgente MDK fissato, la toolchain Rust e il risultato del test mirato, vedi [Guida rapida alla compilazione](/docs/build/quickstart).

## Trova la tua versione

Su iPhone apri Impostazioni, poi Generali, poi Spazio iPhone e seleziona White Noise per vedere la versione installata. Su Android apri **Impostazioni > Aiuto e supporto > Aiuto > Informazioni e licenze**. **Versione** e **Numero build** mostrano ciò che è installato. Confrontali con i nomi delle versioni su GitHub Releases, come `android-v2026.11.17`. Anche le informazioni su White Noise nelle impostazioni di Android mostrano la versione.

Su Windows e Linux, apri **Impostazioni > Aiuto e informazioni** e confronta la versione con il tag dell'app desktop su GitHub.

Su macOS, apri le impostazioni. La versione e la build sono in fondo alla barra laterale, dopo **White Noise ·**.

## Segnala un problema

Quando segnali un problema, includi la tua piattaforma e la versione del sistema operativo, oltre alla versione e alla build della tua app. Prima rimuovi dagli screenshot i dati di altre persone. Poi segui [Segnala un problema](/docs/troubleshooting/report-problem).
