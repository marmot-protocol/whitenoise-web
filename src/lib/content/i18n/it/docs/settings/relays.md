# Relay

I relay permettono al tuo profilo di pubblicare informazioni, ricevere inviti alle chat e consegnare messaggi. Ogni profilo ha le proprie impostazioni dei relay. Le app delle altre persone leggono i tuoi elenchi di relay pubblicati per sapere dove raggiungerti, quindi se quegli elenchi mancano, le persone potrebbero non riuscire a invitarti.

## Ruoli dei relay

| Ruolo | Etichetta su Android | Etichetta su iOS | Scopo |
|---|---|---|---|
| Pubblicazione | Dove pubblico (Profilo) | Relay dell’account | Pubblica il tuo profilo e le informazioni di connessione. Le modifiche vengono pubblicate come tuo elenco di relay NIP-65. |
| Ricezione | Dove ricevo (In arrivo) | Relay della posta in arrivo | Dove le persone ti inviano gli inviti a chat e gruppi. Le modifiche vengono pubblicate come tuo elenco di relay della posta in arrivo. |

I controlli dei relay di Android e iOS qui sotto richiedono URL wss://. Per i controlli dei relay su Windows e Linux, vedi [Impostazioni per Linux e Windows](/docs/settings/linux). Su macOS, vedi [Impostazioni di macOS](/docs/settings/macos#relays).

## Android

<figure><a href="/docs/android/relays.svg"><img src="/docs/android/relays.svg" alt="Schermata dei relay con gli elenchi pubblicati Dove pubblico e Dove ricevo evidenziati, cinque relay del profilo e Aggiungi Relay." loading="lazy" width="1080" height="2160" /></a><figcaption class="type-small">Elenchi di relay mostra se Dove pubblico e Dove ricevo sono pubblicati. Relay del profilo elenca ogni relay usato da questo profilo. Seleziona l'immagine per ingrandirla.</figcaption></figure>

Apri **Impostazioni > Profilo > Relay di rete**. **Elenchi di relay** mostra se i tuoi elenchi sono pubblicati, e **Relay del profilo** elenca ogni relay usato da questo profilo. Tocca un relay per aprire **Relay**, che mostra il suo indirizzo e i suoi ruoli sotto **Usa per**.

### Aggiungere un relay

1. Tocca **Aggiungi Relay**.
2. Inserisci un URL univoco che inizia con wss://.
3. Sotto **Usa per**, scegli almeno un ruolo, poi salva.

### Rimuovere un relay

Apri il relay e tocca **Rimuovere il Relay?**, poi conferma. Questo profilo smette di usare il relay, e le chat esistenti mantengono i loro relay. Se è l'unico relay per un ruolo, **Rimuovere il Relay?** non è disponibile e la schermata ti chiede di aggiungere prima un altro relay per quel ruolo.

### Elenchi di relay

Lo stato mostra Pubblicato, Mancante o Stato non disponibile. **Aggiorna liste pubblicate** controlla di nuovo lo stato. **Pubblica gli elenchi mancanti** pubblica gli elenchi mancanti così le persone possono trovare dove raggiungerti. Se la pubblicazione non riesce, le tue impostazioni dei relay vengono mantenute.

Un relay contrassegnato come **Richiede attenzione** è stato importato con un indirizzo che non è un indirizzo wss:// sicuro, oppure che non può essere usato. Le sue assegnazioni di ruolo sono state mantenute durante l'importazione. Aggiungi un sostituto sicuro oppure rimuovi il relay importato.

Un relay .onion importato è contrassegnato come **Richiede Tor**. White Noise non si connette tramite Tor, quindi salta quel relay. Se modifichi gli elenchi qui, White Noise li ripubblica senza quel relay.

### Consegna degli inviti

**Consegna degli inviti** controlla i relay nell’elenco **Dove ricevo**. **Verifica i relay in arrivo** chiede a ciascun relay i tuoi inviti, come farebbe chi vuole inviartene uno, e non cambia nulla. Ogni relay mostra quindi **Posta in arrivo verificata**, **Posta in arrivo non verificata** o **Ha rifiutato la tua posta in arrivo**.

Se c’è il rischio che gli inviti non ti raggiungano, compare un avviso come **Un solo relay in arrivo** o **Alcuni relay in arrivo hanno rifiutato la tua posta**. **Aggiungi un relay in arrivo di riserva**, **Aggiungi un relay in arrivo** e **Rimuovi dall’elenco in arrivo** modificano l’elenco dei relay di ricezione per risolvere il problema. La pubblicazione avviene solo dopo la tua conferma. Se rimuovi dall’elenco di ricezione un relay che compare anche in **Dove pubblico**, lì rimane.

### Ripristinare i predefiniti

> **Attenzione:** **Ripristina i relay predefiniti** sostituisce l'elenco dei relay e le assegnazioni di ruolo di questo profilo con quelli predefiniti, e i tuoi relay personalizzati vengono rimossi.

### Chat con l'assistenza

**Parla con il team di White Noise** (sotto **Impostazioni > Aiuto e supporto**) richiede un relay di ricezione pubblicato sul profilo. Se la schermata dell'assistenza dice **I relay del profilo richiedono attenzione**, tocca **Apri relay**.

## iOS

L'immagine mostra una build locale precedente del simulatore iOS, non un binario dell'App Store. Vedi i [dettagli di cattura per iPhone](/docs/compatibility#iphone).

<figure><a href="/docs/ios/relays.svg"><img src="/docs/ios/relays.svg" alt="Schermata Relay di iOS con Relay dell’account e Relay della posta in arrivo e i controlli Aggiungi relay." loading="lazy" width="1206" height="2120" /></a><figcaption class="type-small">Relay dell’account e Relay della posta in arrivo hanno elenchi separati. Questi sono indirizzi di esempio di questo profilo sintetico, non predefiniti garantiti. Seleziona l'immagine per ingrandirla.</figcaption></figure>

Apri **Impostazioni > Relay**. Un elenco vuoto mostra Nessun relay pubblicato.

1. In **Relay dell’account** o **Relay della posta in arrivo**, tocca **Aggiungi relay**.
2. Inserisci un URL di relay che inizia con wss://, poi tocca **Aggiungi**.

Per rimuovere un relay, scorrilo verso sinistra ed eliminalo, oppure tocca **Modifica** e usa i controlli di eliminazione. Ogni elenco deve mantenere almeno un relay, quindi White Noise mostra **Mantieni almeno un relay.** se provi a rimuovere l'ultimo.

**Elenchi di relay pubblicati** ha righe espandibili **NIP-65** e **In arrivo** con i relay pubblicati in ciascun elenco e un conteggio. Il piè di pagina dice **Tutti gli elenchi di relay sono pubblicati.**, oppure nomina gli elenchi mancanti e ti chiede di aggiungere un relay per pubblicarli. Se la schermata non si carica, tocca **Riprova**.

Quando accedi, White Noise controlla gli elenchi di relay di questo profilo e può proporre modifiche prima che tu prosegua. Un relay proposto per la rimozione può mostrare un motivo come «Questo relay è a pagamento.», «Questo relay richiede un accesso che White Noise non può fornirgli.» o «Questo relay non è più attivo.» Se il controllo è stato incompleto, salvare la proposta chiede **Salvare senza un controllo completo?**. **Salva comunque** pubblica la modifica, e i relay non funzionanti al suo interno potrebbero impedire agli altri di trovarti o di raggiungere la tua posta in arrivo. Se un relay limita il controllo, attendi un momento e riprova.

## Chiavi di invito

Le chiavi di invito, chiamate anche pacchetti di chiavi, vengono pubblicate sui relay così gli altri possono aggiungerti ai gruppi. Vedi [Identità e chiavi](/docs/settings/identity) e i gruppi per [Android](/docs/using/groups/android), [iOS](/docs/using/groups/ios), [macOS](/docs/using/groups/macos) o [Windows e Linux](/docs/using/groups/linux).
