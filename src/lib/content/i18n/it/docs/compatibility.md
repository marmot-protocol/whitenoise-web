# Compatibilità

Questa pagina elenca le versioni e il codice sorgente usati per verificare le guide. Le altre guide rimandano qui per tenere insieme le informazioni sulle versioni. Vedi [Download](/download) per i pacchetti per iPhone, Android, Windows e Linux.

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

<a id="linux"></a>

### Linux e Windows

L'app desktop funziona su Windows 10 o successivo e su Linux. Le [versioni su GitHub](https://github.com/marmot-protocol/whitenoise-linux/releases) comprendono un programma di installazione e un archivio ZIP portatile per Windows x86-64. Per Linux trovi un'AppImage e un pacchetto Flatpak per x86-64, oltre ad archivi tar portatili per x86-64 e ARM64. Gli archivi tar richiedono glibc 2.39 o successiva. Vedi [Installa e configura White Noise](/docs/get-started/install/linux).

- Ultima versione stabile: `v2026.11.27-build.2`, pubblicata il 27 novembre 2026. (Su GitHub Releases è pubblicata anche una pre-release più recente, `v2026.11.28-build.1`, da cui provengono alcune schermate localizzate.)
- Codice verificato: il commit della versione, `084ac37092f613167f255546fb26e331540aeb98`.
- Versione delle schermate: la precedente `v2026.10.6-build.1`, build `acbc3bb812c4676b550b0b42451c8ec2fcc64ec8`. Per l'archivio portatile x86-64 sono stati verificati i checksum. L'app è stata avviata ed esplorata con il driver video fittizio di SDL, account fittizi e rete disattivata. Le didascalie indicano dove la versione attuale ha un aspetto diverso.
- Verifiche per Windows: elenco dei file della versione, `SHA256SUMS.txt`, intestazione del programma di installazione, privo di firma del codice, ed elenco dei file nell'archivio ZIP portatile. Il percorso di installazione, la cartella dei dati e il funzionamento di aggiornamento e disinstallazione sono stati verificati nel codice dell'app e del sistema di aggiornamento Velopack 1.2.158.
- Verifiche mancanti: esecuzione dei due pacchetti per Windows, installazione di AppImage e Flatpak, firmatari remoti, dispositivi collegati, recupero completo, integrazione delle notifiche del desktop e consegna dei messaggi tra client diversi.

### Computer del connettore per agenti

La guida di configurazione attuale sul sito elenca Mac e Linux. Il supporto per Windows non è noto.

## Cosa significa

- Le istruzioni per iOS e Android usano i sorgenti esaminati indicati sopra. Gli screenshot di iOS coprono due build locali identificate separatamente. Se un controllo è diverso, confronta la versione della tua app con quella di riferimento della piattaforma e aggiorna l'app quando è disponibile una versione più recente.
- Le istruzioni per Linux e Windows seguono l'ultima versione stabile. L'app desktop usa una cassaforte cifrata da una password e ha una procedura di backup dedicata. Le istruzioni di recupero per il telefono non si applicano alla cassaforte.
- Gli screenshot dei dispositivi usano dati di prova sintetici e mostrano come muoversi nell'app. La consegna dei messaggi tra dispositivi reali era fuori dal loro ambito. Altre illustrazioni dell'app usano le immagini di riferimento dell'interfaccia del progetto Android, presenti nel repository, al sorgente esaminato. Illustrano i controlli senza sostenere che quelle funzioni siano state eseguite su un dispositivo.
- Le guide sono state verificate rispetto a questi sorgenti e restano non testate da capo a fondo su ogni versione.
- Versioni dell'app e client diversi usati insieme restano non testati nel loro complesso.
- I dispositivi collegati sono una funzione recente dell'app per Linux e Windows che non è stata verificata per queste guide. Una seconda installazione non sincronizza la cronologia finché non viene collegata.
- I connettori per agenti girano sul tuo Mac o computer Linux, separatamente dall'app del telefono.

Per il sorgente MDK fissato, la toolchain Rust e il risultato del test mirato, vedi [Guida rapida alla compilazione](/docs/build/quickstart).

## Trova la tua versione

Su iPhone apri Impostazioni, poi Generali, poi Spazio iPhone e seleziona White Noise per vedere la versione installata. Su Android apri **Impostazioni > Aiuto e supporto > Aiuto > Informazioni e licenze**. **Versione** e **Numero build** mostrano ciò che è installato. Confrontali con i nomi delle versioni su GitHub Releases, come `android-v2026.11.17`. Anche le informazioni su White Noise nelle impostazioni di Android mostrano la versione.

Su Windows e Linux, apri **Impostazioni > Aiuto e informazioni** e confronta la versione con il tag dell'app desktop su GitHub.

## Segnala un problema

Quando segnali un problema, includi la tua piattaforma e la versione del sistema operativo, oltre alla versione e alla build della tua app. Prima rimuovi dagli screenshot i dati di altre persone. Poi segui [Segnala un problema](/docs/troubleshooting/report-problem).
