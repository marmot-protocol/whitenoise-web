# Traduci i messaggi

La traduzione è gestita da **Offline Translator**, un'app separata che esegue la traduzione sul tuo dispositivo. White Noise passa il testo dei messaggi a quell'app, e i pacchetti linguistici li gestisci al suo interno.

> **Privacy:** Offline Translator può scrivere il testo dei messaggi e le traduzioni nei log di sistema di Android. White Noise non può garantire la sicurezza del testo gestito da un'altra app.

## Configurare Offline Translator

L'attuale build di Android di White Noise esaminata funziona solo con Offline Translator firmato dal suo sviluppatore originale, nelle versioni 0.8.3, 0.8.4 e 0.8.5. White Noise non accetta automaticamente le versioni più recenti. Ogni nuova versione deve essere verificata per la compatibilità prima che White Noise la supporti.

1. Installa [Offline Translator 0.8.5](https://github.com/DavidVentura/offline-translator/releases/tag/v0.8.5) dalla release GitHub del publisher. Se non è installato, **Impostazioni > Voce e lingua > Traduci** mostra **Installa da Zapstore** quando Zapstore offre una versione supportata, e altrimenti **Installa da GitHub**. Al momento Zapstore elenca una versione più vecchia, quindi l'app apre GitHub.
2. Apri Offline Translator e installa i pacchetti linguistici che ti servono. Installa un pacchetto per ogni lingua da cui e in cui vuoi tradurre.
3. Torna in White Noise. Tieni premuto un messaggio di testo, poi tocca **Traduci**.

La prima volta che traduci, l'app mostra un'informativa sulla privacy. Tocca **Accetta** per continuare. Il motore rileva la lingua del messaggio e traduce nella lingua di destinazione della chat. Se la chat non ha una lingua di destinazione utilizzabile, usa la lingua del tuo dispositivo. I messaggi più lunghi di 16.384 caratteri non possono essere tradotti.

Quando la traduzione è pronta, un pulsante accanto al messaggio passa dalla traduzione all'originale e viceversa. Durante la traduzione, compare un indicatore circolare di avanzamento con la dicitura **Traduzione sul dispositivo…**. Vedi [Tradurre un messaggio](/docs/using/messages/android#translate-a-message) per i controlli del messaggio.

### Tradurre prima di inviare

Aggiungi la scorciatoia **Traduci** al campo del messaggio, oppure attiva **Traduci** lì, per tradurre il tuo testo. Il primo utilizzo mostra la stessa informativa sulla privacy. Il campo del messaggio mostra **La traduzione appare qui** e **Verrà inviato**, e invia il testo tradotto, non l'originale. L'invio è bloccato finché la traduzione manca, è in sospeso o non è aggiornata. La lingua di destinazione per il testo in uscita viene salvata per ogni chat. La traduzione è disattivata mentre detti. Se l'app non riesce a rilevare la lingua, ti chiede di scrivere un po' di più.

### Risoluzione dei problemi

- **Installa Offline Translator per tradurre su questo dispositivo:** installalo dal link qui sopra.
- **Questo motore non è verificato o supportato. Nessun testo è stato inviato:** installa una versione supportata dal link qui sopra.
- **Scegli una lingua di origine e riprova:** l'app non è riuscita a rilevare la lingua. Sceglila nel motore, poi riprova.
- **Installa il pacchetto della lingua di origine nel motore:** apri Offline Translator, installa il pacchetto per quella lingua, poi riprova.
- **Questa lingua richiede una versione più recente di Offline Translator:** aggiorna Offline Translator a una versione supportata, poi riprova.
- **Traduzione non riuscita. Controlla i pacchetti linguistici e riprova:** apri Offline Translator e controlla che i pacchetti che ti servono siano installati.
- **Traduzione non disponibile. Tocca Traduci per riprovare:** tocca di nuovo **Traduci**.
- **Nessuna app è riuscita ad aprire Offline Translator o la sua pagina di download:** installa un browser web, poi riprova.
- **La lingua di destinazione salvata non è disponibile:** scegli un'altra **Lingua di destinazione**.

## Impostazioni globali

<figure><a href="/docs/android/translation-settings.svg"><img src="/docs/android/translation-settings.svg" alt="Impostazioni di traduzione con l'avviso su Offline Translator, Traduci automaticamente i messaggi disattivato, Lingua di destinazione e Installa da GitHub." loading="lazy" width="360" height="440" /></a><figcaption class="type-small">La traduzione indica il motore consigliato e spiega dove viene elaborato il testo prima che tu attivi la traduzione automatica. Seleziona l'immagine per ingrandirla.</figcaption></figure>

Apri **Impostazioni > Voce e lingua > Traduci**. La schermata consiglia Offline Translator, che traduce sul tuo dispositivo, e ripete l'avviso sulla privacy qui sopra.

| Controllo | Effetto |
|---|---|
| Traduci automaticamente i messaggi | Attiva o disattiva la traduzione automatica per ogni chat che usa l'impostazione globale. Parte disattivata. |
| Lingua di destinazione | La lingua in cui vengono tradotti i messaggi. La lingua iniziale è l'inglese. Scegli la lingua dall'elenco e installa il relativo pacchetto in Offline Translator. |
| Apri motore | Apre Offline Translator, dove installi e gestisci i pacchetti linguistici. Se non è installato, questo controllo mostra al suo posto **Installa da Zapstore** oppure **Installa da GitHub**. |

L'opzione **Traduci** su un singolo messaggio resta disponibile con qualsiasi impostazione. La traduzione automatica viene eseguita solo dove l'impostazione effettiva della chat è attiva.

## Una singola chat

Apri i dettagli di una chat e tocca **Traduci automaticamente i messaggi** per impostarla per quella chat. La scelta viene salvata separatamente per ogni profilo. Le modifiche si applicano appena le fai, e **Chiudi** chiude la finestra.

- **Usa impostazione globale** segue **Impostazioni > Voce e lingua > Traduci**. **Attivato** oppure **Disattivato** la sostituisce solo per questa chat.
- **Usa lingua di destinazione globale** parte selezionata. Deselezionala per scegliere una **Lingua di destinazione** diversa per questa chat.
- **Apri motore** apre Offline Translator, oppure mostra un'azione di installazione se non è installato.

Cambiare la modalità non cambia la lingua di destinazione. Queste impostazioni memorizzano solo le tue scelte. Il testo dei messaggi e le traduzioni ne restano fuori.

[Impostazioni di Android](/docs/settings/android)
