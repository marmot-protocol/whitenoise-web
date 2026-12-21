# Compatibilità

Questa pagina elenca le versioni e i sorgenti di riferimento con cui sono state verificate queste guide. Le altre guide rimandano qui per tenere in un solo punto i dettagli sulle versioni. Per le app mobili vai a [Download](/download). Per i pacchetti Linux vedi [Installare e configurare White Noise](/docs/get-started/install/linux).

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

### Linux

I pacchetti sono disponibili per x86-64, con un tarball portatile per ARM64. [GitHub Releases](https://github.com/marmot-protocol/whitenoise-linux/releases) offre AppImage, Flatpak e tarball portatili. I tarball portatili richiedono glibc 2.39 o successiva.

- Ultima versione pubblica: `v2026.10.6-build.1`.
- Sorgente esaminato: `7d961e3526b534bd7283e5d409677806c5c64f2c`.
- Sorgente degli screenshot: build rilasciata `acbc3bb812c4676b550b0b42451c8ec2fcc64ec8`.
- Prove: il tarball portatile x86-64 è stato verificato con il checksum, avviato e navigato con il driver video fittizio di SDL, con account sintetici e rete disattivata. Gli screenshot conservano i pixel renderizzati dall'app; le didascalie distinguono le bozze dai messaggi inviati.
- Verifiche mancanti: installazione di AppImage e Flatpak, firmatari remoti, ripristino completo, integrazione con le notifiche del desktop e consegna tra client diversi. Gli screenshot non stabiliscono quali controlli più recenti del sorgente siano presenti nella versione rilasciata.

I controlli per iniziare una nuova chat differiscono tra queste versioni di riferimento. La build rilasciata apre un modulo con indirizzo e nome del gruppo e consente un gruppo senza un altro membro. Il sorgente esaminato usa un selettore di contatti, seguito da **Nuovo gruppo**, e richiede un primo membro. Le guide descrivono il sorgente esaminato; gli screenshot sono posti accanto ai controlli presenti nella versione rilasciata catturata.

### Computer del connettore per agenti

La guida di configurazione attuale sul sito elenca Mac e Linux. Il supporto per Windows non è noto.

## Cosa significa

- Le istruzioni per iOS e Android usano i sorgenti esaminati indicati sopra. Il sorgente iOS esaminato è più recente della versione dell'App Store. Gli screenshot di iOS coprono tre build locali identificate separatamente, comprese quattordici catture della build esaminata 2026.12.18 (61). Se un controllo è diverso, confronta la versione della tua app con quella di riferimento della piattaforma e aggiorna l'app quando è disponibile una versione più recente.
- Le istruzioni per Linux usano il sorgente esaminato indicato sopra, che può includere controlli più recenti della versione pubblica. L'app Linux usa una cassaforte cifrata con una password e ha una propria procedura di backup; le istruzioni di ripristino per il telefono non si applicano a quella cassaforte.
- Le schermate del dispositivo usano dati di prova sintetici e mostrano come muoversi nell’app. La consegna dei messaggi tra dispositivi reali non rientrava nelle prove. Altre illustrazioni usano i rendering di riferimento dell’interfaccia salvati nel repository del progetto Android per la versione 2026.11.17. Mostrano i comandi senza attestare che le funzionalità siano state eseguite su un dispositivo.
- Le guide sono state verificate rispetto a questi sorgenti e restano non testate da capo a fondo su ogni versione.
- Versioni dell'app e client diversi usati insieme restano non testati nel loro complesso.
- Su Android e nel sorgente iOS esaminato puoi collegare i dispositivi per usare lo stesso account su tutti; nelle chat compatibili i dispositivi possono entrare e condividere i messaggi precedenti (vedi [Dispositivi collegati](/docs/using/devices/android) su Android e [Dispositivi](/docs/settings/ios#devices) su iOS). La sincronizzazione multi-dispositivo sulle altre piattaforme dipende dalla versione di riferimento di ciascuna piattaforma.
- I connettori per agenti girano sul tuo Mac o computer Linux, separatamente dall'app del telefono.

Per il sorgente MDK fissato, la toolchain Rust e il risultato del test mirato, vedi [Guida rapida alla compilazione](/docs/build/quickstart).

## Trova la tua versione

Su iPhone apri Impostazioni, poi Generali, poi Spazio iPhone e seleziona White Noise per vedere la versione installata. Su Android apri **Impostazioni > Aiuto e supporto > Aiuto > Informazioni e licenze**. **Versione** e **Numero build** mostrano ciò che è installato. Confrontali con i nomi delle versioni su GitHub Releases, come `android-v2026.11.17`. Anche le informazioni su White Noise nelle impostazioni di Android mostrano la versione.

Su Linux apri **Impostazioni > Informazioni** e confronta la versione con il tag della versione Linux su GitHub.

## Segnala un problema

Quando segnali un problema, includi la tua piattaforma e la versione del sistema operativo, oltre alla versione e alla build della tua app. Prima rimuovi dagli screenshot i dati di altre persone. Poi segui [Segnala un problema](/docs/troubleshooting/report-problem).
