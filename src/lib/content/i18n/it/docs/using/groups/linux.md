# Gruppi

Crea un gruppo, controlla gli inviti e gestisci i membri in White Noise per Linux.

Il testo segue la [fonte Linux esaminata](/docs/compatibility#linux). Le schermate mostrano `v2026.10.6-build.1` con dati sintetici offline. I controlli possono differire; la messaggistica tra client diversi e il recupero completo non sono stati verificati.

## Creare un gruppo

1. In Chat, apri **Nuova chat**, poi scegli **Nuovo gruppo**.
2. Inserisci un **Nome del gruppo**.
3. Facoltativamente, fai clic su **Scegli immagine** o **Crea da emoji** per la foto del gruppo. **Rimuovi** elimina una foto che hai selezionato durante la configurazione.
4. Sotto **First member** (Primo membro), cerca tra i tuoi contatti e seleziona qualcuno, oppure incolla un indirizzo Nostr.
5. Se per un indirizzo compare **Cerca**, completa la ricerca, poi fai clic su **Create group** (Crea gruppo).

Linux richiede un primo membro; con questa procedura non puoi creare un gruppo vuoto. Dopo la creazione, usa Membri per invitare altre persone.

## Accettare un invito

Apri la conversazione in sospeso e controlla chi ti ha invitato prima di fare clic su **Accetta**. Per rifiutarlo, fai clic su **Rifiuta** e conferma. Rifiutare rimuove la chat dall'elenco; per entrare in seguito serve un altro invito.

## Aprire le impostazioni o l'elenco dei membri del gruppo

Fai clic sul nome o sull'avatar della conversazione, oppure sul pulsante **Impostazioni** nell'intestazione, per aprire **Impostazioni del gruppo**. Il pulsante **Membri** apre l'elenco dei membri.

I membri possono vedere il nome, la descrizione, la foto e il timer dei messaggi effimeri del gruppo. Solo gli amministratori vedono i comandi per modificare il gruppo, invitare persone e gestire i permessi di amministrazione.

<figure><a href="/docs/linux/group-settings.svg"><img src="/docs/linux/group-settings.svg" alt="Impostazioni del gruppo per il gruppo fittizio della spedizione Acorn, con la sua foto, la descrizione e il controllo Rinomina." loading="lazy" width="700" height="610" /></a><figcaption class="type-small">Apri Impostazioni del gruppo per modificare un gruppo che amministri. L'acquisizione usa un gruppo fittizio con un solo membro; la consegna degli inviti non è stata testata. Seleziona l'immagine per ingrandirla.</figcaption></figure>

## Modificare i dettagli del gruppo

Come admin, apri Impostazioni del gruppo:

- Inserisci un nuovo **Nome del gruppo** e fai clic su **Rinomina**.
- Fai clic su **Modifica** accanto alla descrizione, cambiala, poi fai clic su **Salva**. **Annulla** mantiene la descrizione attuale.
- Fai clic su **Cambia foto**, poi su **Da file** o **Da emoji**.

Queste modifiche vengono condivise con il gruppo. Se una foto non viene decodificata, prova con un PNG o un JPEG.

**Cerca immagini** è un'altra opzione per la foto. La ricerca di immagini sul web invia richieste a un servizio di ricerca esterno e ai server che ospitano le immagini; usa un file locale se non vuoi queste richieste.

## Invitare e gestire i membri

1. Apri **Membri**.
2. Come admin, inserisci un `npub`, una chiave pubblica esadecimale, `name@domain` o un indirizzo `.bit` sotto **Aggiungi membro**.
3. Usa **Cerca** quando richiesto, poi **Invita**.

Per un membro esistente, apri il suo menu **...**. Gli admin possono scegliere **Promuovi**, **Declassa** o **Rimuovi**, poi controllare la conferma. Dare a una persona il ruolo di amministratore le permette di aggiungere e rimuovere membri e di modificare i dettagli del gruppo. Se le revochi il ruolo, rimane nel gruppo come membro ordinario.

> Rimuovere un membro interrompe il suo accesso ai nuovi messaggi del gruppo. Non può cancellare i messaggi, i file, le esportazioni o gli screenshot che ha già conservato.

Sulla tua riga di admin, **Rinuncia** rimuove i tuoi diritti di admin lasciandoti nel gruppo. Un altro admin deve restituirti quei diritti.

I membri possono usare **Soprannome** sulla riga di un'altra persona senza diritti di admin. Inserisci il soprannome e premi Invio. Questo cambia un'etichetta locale, non il nome pubblico della persona né l'appartenenza al gruppo.

## Impostare i messaggi effimeri

> Cambiare il timer riguarda sia i messaggi già presenti nella chat sia quelli nuovi. Vale per tutti. Un timer non può rimuovere le copie che qualcuno ha salvato, esportato, inoltrato o catturato.

Come admin, apri Impostazioni del gruppo e scegli **Off**, **1h**, **1d**, **1w** o **4w** sotto **Messaggi effimeri**. Controlla l'avviso e fai clic su **Change timer** (Cambia timer) per applicarlo. Chi non è admin vede il timer attuale senza controlli per cambiarlo.

## Silenziare, archiviare o lasciare

Per silenziare una conversazione, fai clic con il tasto destro sulla sua riga nell'elenco delle chat e scegli **Silenzia**. **Riattiva** riattiva gli avvisi. Questo è separato dalle [impostazioni di notifica](/docs/using/notifications/linux) globali.

**Archivia** nello stesso menu nasconde la conversazione dall'elenco principale delle chat senza lasciarla. La ricerca in tutte le chat può comunque trovare i messaggi salvati sul dispositivo nelle chat archiviate.

> Dopo l'uscita dal gruppo non ricevi più i nuovi messaggi. Per rientrare serve un nuovo invito. Se un'altra persona deve gestire il gruppo, promuovila prima di lasciarlo o di rinunciare al ruolo.

Apri Impostazioni del gruppo, fai clic su **Lascia il gruppo** e conferma con **Lascia**.

## Salvare una trascrizione

Impostazioni del gruppo include **Esporta chat** con le opzioni **HTML** e **Markdown**. I file contengono i messaggi caricati nella finestra della chat. Non consentono di ripristinare l'account. Leggi l'avviso e i passaggi dell'esportazione in [Messaggi](/docs/using/messages/linux#export-a-conversation).

## Correlati

- [Messaggi](/docs/using/messages/linux)
- [Contatti](/docs/using/contacts/linux)
- [Notifiche](/docs/using/notifications/linux)
