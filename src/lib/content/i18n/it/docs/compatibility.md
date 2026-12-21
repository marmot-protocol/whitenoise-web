# Compatibilità

Questa pagina elenca le versioni e i sorgenti di riferimento con cui sono state verificate queste guide. Le altre guide rimandano qui per tenere in un solo punto i dettagli sulle versioni. Per i download per iPhone, Android e Mac vai a [Download](/download). I pacchetti Linux e l’app per Mac hanno anche una guida di configurazione: [Linux](/docs/get-started/install/linux) e [macOS](/docs/get-started/install/macos).

## Versioni di riferimento per piattaforma

### iPhone

Richiede iOS 18 o successivo. Scaricala dall'App Store; vedi [Download](/download).

- Versione dell'App Store: versione 2026.11.16, pubblicata il 18 novembre 2026. La scheda dell'App Store non mostra un numero di build. Il tag più recente della 2026.11.16 è la build 52, `v2026.11.16-build.52`.
- Sorgente esaminato: versione 2026.11.16, build 52, commit `c2ee45e980f71f175abba1948022163a9bc11cf1`, controllato il 17 novembre 2026. Dopo il tag della build 52 aggiunge una correzione per lo scorrimento nelle conversazioni fissate e alcune modifiche ai test; nessuna di queste cambia le guide.
- Immagini della build attuale: il campo del messaggio, le emoji personalizzate, gli sticker, i controlli di dettatura, Aspetto, Utilizzo dati e la diagnostica sono stati catturati da una build Debug-Production locale non modificata di quel sorgente. Mostrano un profilo sintetico e un gruppo fittizio con un solo membro, non conversazioni personali.
- Immagini precedenti: altre schermate selezionate usano la versione 2026.11.10 (48), sorgente `9e8e60372b2cbedfd77062342b9bc6c3821b55a7`. L'immagine più vecchia di **Archiviazione download** è indicata come storica: quella schermata è stata rimossa dal sorgente esaminato. Ogni cattura conserva il proprio sorgente e la propria build nell'inventario delle immagini.
- Ambiente di cattura: iPhone 17, simulatore iOS 27.2, il 17 novembre 2026. Non sono binari dell'App Store né catture da un iPhone fisico. Tieni premuto per dettare richiede iOS 26 o successivo e un modello vocale supportato; l'app stessa supporta comunque iOS 18.
- Verifiche mancanti: trascrizione vocale dal vivo, test su dispositivo fisico e sulla build dell'App Store, consegna dei messaggi tra dispositivi, notifiche push, ripristino e moderazione. Durante la cattura le notifiche e la condivisione della diagnostica erano disattivate. Il profilo sintetico e il gruppo con un solo membro restano nell'app di produzione locale; la pulizia non è stata verificata. L'app di staging preesistente non è stata toccata. La copertura delle immagini ancora mancante è seguita in [issue 14](https://github.com/marmot-protocol/whitenoise-web/issues/14).

### Android

Richiede Android 11 o successivo. Scaricala da Zapstore (consigliato), Google Play o GitHub; vedi [Download](/download).

- Versione: `android-v2026.11.17`, build 27, sorgente `045fd9be34aa05de3347a9337622c6a671a8a703`.
- Prove: revisione del sorgente della versione. Screenshot in inglese acquisiti su un dispositivo con la build di anteprima CI della [pull request 3879](https://github.com/marmot-protocol/whitenoise-android/pull/3879), sorgente `f2e491ccc2350fcc2e5fb0a0fda0d0c70e9a2221`, Android SDK 37, dati di prova sintetici, navigata su un dispositivo. Quella build precede la versione di quattro modifiche al caricamento di contenuti multimediali e immagini, le scorciatoie nell'intestazione della chat, il lettore di PDF e HTML e una correzione della pagina Membri. Nessuna di queste cambia le schermate mostrate.
- Verifiche mancanti: test completo della consegna.

Gli screenshot Android nelle altre lingue provengono dalla build di anteprima CI di [PR 4289](https://github.com/marmot-protocol/whitenoise-android/pull/4289), con dati di prova sintetici.

### Linux

I pacchetti sono disponibili per x86-64, con un tarball portatile per ARM64. [GitHub Releases](https://github.com/marmot-protocol/whitenoise-linux/releases) offre AppImage, Flatpak e tarball portatili. I tarball portatili richiedono glibc 2.39 o successiva.

- Ultima versione pubblica: `v2026.10.6-build.1`.
- Sorgente esaminato: `7d961e3526b534bd7283e5d409677806c5c64f2c`.
- Sorgente degli screenshot: build rilasciata `acbc3bb812c4676b550b0b42451c8ec2fcc64ec8`.
- Prove: il tarball portatile x86-64 è stato verificato con il checksum, avviato e navigato con il driver video fittizio di SDL, con account sintetici e rete disattivata. Gli screenshot conservano i pixel renderizzati dall'app; le didascalie distinguono le bozze dai messaggi inviati.
- Verifiche mancanti: installazione di AppImage e Flatpak, firmatari remoti, ripristino completo, integrazione con le notifiche del desktop e consegna tra client diversi. Gli screenshot non stabiliscono quali controlli più recenti del sorgente siano presenti nella versione rilasciata.

I controlli per iniziare una nuova chat differiscono tra queste versioni di riferimento. La build rilasciata apre un modulo con indirizzo e nome del gruppo e consente un gruppo senza un altro membro. Il sorgente esaminato usa un selettore di contatti, seguito da **Nuovo gruppo**, e richiede un primo membro. Le guide descrivono il sorgente esaminato; gli screenshot sono posti accanto ai controlli presenti nella versione rilasciata catturata.

### macOS

Serve un Mac con chip Apple e macOS 15.6 o successivo. Scarica l’immagine disco notarizzata con Developer ID (`White-Noise-macOS-arm64.dmg`) da [Download](/download) o da [GitHub Releases](https://github.com/marmot-protocol/whitenoise-mac/releases/latest), oppure compilala dal [repository del codice sorgente](https://github.com/marmot-protocol/whitenoise-mac); vedi [Installare e configurare White Noise](/docs/get-started/install/macos).

- Versione: `v2026.12.21`, build 34, commit `8b8a10744f2c1e4993c4151e5f4efcf75f2d984c`, controllata il 21 dicembre 2026. Le build DMG dirette includono gli aggiornamenti automatici tramite Sparkle 2 (**White Noise > Verifica aggiornamenti…**).
- Screenshot: sedici schermate in inglese catturate da una build Debug locale non modificata di `v2026.12.21` (build 34) su macOS 27.2.1, con profili sintetici e un gruppo fittizio di due membri con la condivisione della diagnostica disattivata. I dati di sviluppo isolati sono stati rimossi dopo la cattura.
- Verifiche mancanti: consegna end-to-end tra dispositivi separati, azioni delle notifiche desktop, collegamento dei dispositivi e ripristino.

### Computer del connettore per agenti

La guida di configurazione attuale sul sito elenca Mac e Linux. Il supporto per Windows non è noto.

## Cosa significa

- Le istruzioni per iOS e Android usano i sorgenti esaminati indicati sopra. Gli screenshot di iOS coprono due build locali identificate separatamente. Se un controllo è diverso, confronta la versione della tua app con quella di riferimento della piattaforma e aggiorna l'app quando è disponibile una versione più recente.
- Le istruzioni per macOS fanno riferimento alla versione esaminata qui sopra. Se un controllo è diverso, confronta la versione della tua app con quella di riferimento per macOS e scegli **White Noise > Verifica aggiornamenti…** (oppure installa il DMG più recente da GitHub Releases).
- Le istruzioni per Linux usano il sorgente esaminato indicato sopra, che può includere controlli più recenti della versione pubblica. L'app Linux usa una cassaforte cifrata con una password e ha una propria procedura di backup; le istruzioni di ripristino per il telefono non si applicano a quella cassaforte.
- Gli screenshot dei dispositivi usano dati di prova sintetici e mostrano come muoversi nell'app. La consegna dei messaggi tra dispositivi reali era fuori dal loro ambito. Altre illustrazioni dell'app usano le immagini di riferimento dell'interfaccia del progetto Android, presenti nel repository, al sorgente esaminato. Illustrano i controlli senza sostenere che quelle funzioni siano state eseguite su un dispositivo.
- Le guide sono state verificate rispetto a questi sorgenti e restano non testate da capo a fondo su ogni versione.
- Versioni dell'app e client diversi usati insieme restano non testati nel loro complesso.
- Su iPhone, Android e Linux il collegamento dei dispositivi è ancora in sviluppo e una seconda installazione non sincronizza la cronologia. Il codice sorgente verificato per Mac supporta il collegamento quando nelle impostazioni compare **Dispositivi**. Vedi [Collegare questo Mac a un altro dispositivo](/docs/using/recovery/macos#link-this-mac-to-another-device).
- I connettori per agenti girano sul tuo Mac o computer Linux, separatamente dall'app del telefono.

Per il sorgente MDK fissato, la toolchain Rust e il risultato del test mirato, vedi [Guida rapida alla compilazione](/docs/build/quickstart).

## Trova la tua versione

Su iPhone apri Impostazioni, poi Generali, poi Spazio iPhone e seleziona White Noise per vedere la versione installata. Su Android apri **Impostazioni > Aiuto e supporto > Aiuto > Informazioni e licenze**. **Versione** e **Numero build** mostrano ciò che è installato. Confrontali con i nomi delle versioni su GitHub Releases, come `android-v2026.11.17`. Anche le informazioni su White Noise nelle impostazioni di Android mostrano la versione.

Su Linux apri **Impostazioni > Informazioni** e confronta la versione con il tag della versione Linux su GitHub.

Su macOS, apri le impostazioni. La versione e la build sono in fondo alla barra laterale, dopo **White Noise ·**.

## Segnala un problema

Quando segnali un problema, includi la tua piattaforma e la versione del sistema operativo, oltre alla versione e alla build della tua app. Prima rimuovi dagli screenshot i dati di altre persone. Poi segui [Segnala un problema](/docs/troubleshooting/report-problem).
