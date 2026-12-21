# Traduci i messaggi

La traduzione è gestita da **Offline Translator**, un'app separata che esegue la traduzione sul tuo dispositivo. White Noise passa il testo dei messaggi a quell'app, e i pacchetti linguistici li gestisci al suo interno.

> **Privacy:** Offline Translator potrebbe scrivere messaggi e traduzioni nei log di sistema di Android. White Noise non può garantire la sicurezza dei testi gestiti da un’altra app.

## Configurare Offline Translator

White Noise funziona solo con Offline Translator firmato dal suo sviluppatore originale, dalla versione 0.8.3 in poi. L’app rifiuta le copie firmate da altri e non invia loro alcun testo.

1. Apri **Impostazioni > Voce e lingua > Traduci** e tocca **Installa Offline Translator**. Sulla maggior parte dei telefoni, questa opzione apre Offline Translator in Zapstore oppure la relativa pagina di Zapstore nel browser. Su altri dispositivi apre [Offline Translator 0.8.7](https://github.com/DavidVentura/offline-translator/releases/tag/v0.8.7) nella pagina della versione pubblicata dallo sviluppatore su GitHub.
2. Apri Offline Translator e installa i pacchetti linguistici che ti servono. Installa un pacchetto per ogni lingua da cui e in cui vuoi tradurre.
3. Torna in White Noise. Tieni premuto un messaggio di testo, poi tocca **Traduci**.

La prima volta che traduci, l’app mostra un’informativa sulla privacy. Tocca **Accetta** per continuare. Il motore rileva la lingua del messaggio e lo traduce nella lingua di destinazione della chat. I messaggi di oltre 16.384 caratteri non possono essere tradotti.

Quando la traduzione è pronta, un pulsante accanto al messaggio passa dalla traduzione all'originale e viceversa. Durante la traduzione, compare un indicatore circolare di avanzamento con la dicitura **Traduzione sul dispositivo…**. Vedi [Tradurre un messaggio](/docs/using/messages/android#translate-a-message) per i controlli del messaggio.

### Tradurre prima di inviare

Per tradurre il tuo testo, aggiungi la scorciatoia **Traduci** al campo del messaggio oppure attiva **Traduci** lì. Al primo utilizzo compare la stessa informativa sulla privacy. Il campo del messaggio mostra **La traduzione appare qui** e **Verrà inviato** e invia il testo tradotto al posto dell’originale. L’invio è bloccato se la traduzione manca, è in corso o non è aggiornata. La lingua di destinazione del testo in uscita viene salvata per ogni chat. Se detti con **Traduci** attivo, il testo dettato viene tradotto al termine della dettatura. Se l’app non riesce a rilevare la lingua, ti chiede di scrivere ancora un po’.

### Risoluzione dei problemi

- **Installa Offline Translator per tradurre su questo dispositivo:** installalo seguendo i passaggi sopra.
- **Questo motore non è verificato o supportato. Nessun testo è stato inviato.** Installa Offline Translator dal suo sviluppatore originale seguendo i passaggi sopra.
- **Questa versione di Offline Translator non è supportata. Aggiornala e riprova.** Aggiorna Offline Translator alla versione 0.8.3 o successiva.
- **Impossibile raggiungere Offline Translator. Aprilo una volta e riprova.** Apri Offline Translator, poi torna indietro e riprova.
- **Offline Translator si è fermato o ha impiegato troppo tempo. Riprova.** Riprova. I messaggi lunghi richiedono più tempo per essere tradotti.
- **Scegli una lingua di origine e riprova:** l'app non è riuscita a rilevare la lingua. Sceglila nel motore, poi riprova.
- **Installa il pacchetto della lingua di origine nel motore:** apri Offline Translator, installa il pacchetto per quella lingua, poi riprova.
- **Questa lingua richiede una versione più recente di Offline Translator.** Aggiorna Offline Translator e poi riprova.
- **Traduzione non riuscita. Controlla i pacchetti linguistici e riprova:** apri Offline Translator e controlla che i pacchetti che ti servono siano installati.
- **Traduzione non disponibile. Tocca Traduci per riprovare:** tocca di nuovo **Traduci**.
- **Nessuna app è riuscita ad aprire Offline Translator o la sua pagina di download:** installa un browser web, poi riprova.
- **La lingua di destinazione salvata non è disponibile in Offline Translator.** Scegli un’altra **Lingua di destinazione**.

## Impostazioni globali

<figure><a href="/docs/android/translation-settings.svg"><img src="/docs/android/translation-settings.svg" alt="Impostazioni di traduzione con l'avviso su Offline Translator, Traduci automaticamente i messaggi disattivato, Lingua di destinazione e Installa da GitHub." loading="lazy" width="360" height="440" /></a><figcaption class="type-small">Mostrato dalla versione 2026.11.17 (dove il pulsante di installazione diceva Installa da GitHub; la versione 2026.12.18 usa Installa Offline Translator). Seleziona l'immagine per ingrandirla.</figcaption></figure>

Apri **Impostazioni > Voce e lingua > Traduci**. La schermata ripete l’avviso sulla privacy riportato sopra. Queste impostazioni si applicano al dispositivo. Ogni profilo può modificarle in **Impostazioni > Profilo > Impostazioni predefinite delle chat**, e ogni chat nelle proprie **Impostazioni chat**.

| Controllo | Effetto |
|---|---|
| Traduci automaticamente i messaggi | Attiva o disattiva la traduzione automatica per tutte le chat che non hanno un valore proprio. All’inizio è disattivata. |
| Lingua di destinazione | La lingua in cui vengono tradotti i messaggi. All’inizio coincide con la lingua del dispositivo se Offline Translator la supporta, altrimenti è l’inglese. La scelta di una lingua dall’elenco non installa il relativo pacchetto. Aggiungilo in Offline Translator. |
| Apri Offline Translator | Apre Offline Translator, dove puoi installare e gestire i pacchetti di lingua. Se non è installato, questo comando mostra **Installa Offline Translator**. |

L'opzione **Traduci** su un singolo messaggio resta disponibile con qualsiasi impostazione. La traduzione automatica viene eseguita solo dove l'impostazione effettiva della chat è attiva.

## Una singola chat

Apri i dettagli della chat, poi **Impostazioni chat**, quindi tocca **Traduci automaticamente i messaggi** o **Lingua di destinazione** per configurare quella chat. La scelta viene salvata separatamente per ogni profilo. Le modifiche hanno effetto immediato.

- **Predefinito** segue le **Impostazioni predefinite delle chat** del profilo, che a loro volta seguono l’impostazione del dispositivo. Il valore che verrebbe usato compare accanto alla voce.
- **Attivato** o **Disattivato**, oppure una lingua scelta, si applica solo a questa chat.
- Sotto queste righe trovi **Apri Offline Translator**, oppure **Installa Offline Translator** se non è installato.

Cambiare la modalità non cambia la lingua di destinazione. Queste impostazioni memorizzano solo le tue scelte. Il testo dei messaggi e le traduzioni ne restano fuori.

[Impostazioni di Android](/docs/settings/android)
