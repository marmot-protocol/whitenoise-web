# Gruppi

Come creare e gestire le chat di gruppo in White Noise per Windows e Linux.

Le istruzioni si riferiscono alla versione `v2026.11.27-build.2` (vedi [compatibilità](/docs/compatibility#linux-and-windows)) e valgono per Windows e Linux. Le schermate mostrano l'app per Linux alla versione `v2026.10.6-build.1` con dati fittizi e senza connessione. L'invio di messaggi tra client diversi e il recupero completo non sono stati verificati.

## Creare un gruppo

1. In Chat, apri **Nuova chat**, poi scegli **Nuovo gruppo**.
2. Inserisci un **Nome del gruppo**.
3. Se vuoi, usa **Scegli immagine** o **Crea da emoji** per la foto del gruppo. **Rimuovi** toglie una foto scelta durante la configurazione.
4. In **Membri**, cerca tra i contatti o incolla una o più chiavi pubbliche, poi scegli **Aggiungi**. Per un indirizzo Nostr, scegli **Cerca** e verifica che la persona trovata sia quella giusta.
5. Se vuoi, aggiungi una **Descrizione** e imposta la durata dei **Messaggi effimeri**.
6. Scegli **Crea gruppo**.

**Crea gruppo** si attiva quando il gruppo ha un nome e almeno un membro oltre a te. Una volta creato il gruppo, usa **Membri** per invitare altre persone.

## Accettare un invito

Apri la conversazione in sospeso e controlla chi ti ha invitato prima di fare clic su **Accetta**. Per rifiutarlo, fai clic su **Rifiuta** e conferma. Rifiutare rimuove la chat dall'elenco; per entrare in seguito serve un altro invito.

## Aprire le impostazioni o l'elenco dei membri del gruppo

Fai clic sul nome o sull'immagine della conversazione, oppure sul comando delle impostazioni nell'intestazione, per aprire **Impostazioni del gruppo**. Il comando separato **Membri** apre l'elenco dei membri. Nelle impostazioni del gruppo, **Group relays** mostra i relay in uso.

I membri possono vedere il nome, la descrizione e la foto del gruppo, oltre alla durata dei messaggi effimeri. Solo gli amministratori vedono i comandi per modificare i dettagli del gruppo e gestire i membri e i permessi di amministrazione.

<figure><a href="/docs/linux/group-settings.svg"><img src="/docs/linux/group-settings.svg" alt="Impostazioni del gruppo fittizio Spedizione delle ghiande, con foto, descrizione e comando per rinominarlo." loading="lazy" width="700" height="610" /></a><figcaption class="type-small">Le impostazioni di un gruppo fittizio con un solo membro in una versione precedente. La consegna degli inviti non è stata verificata. Seleziona l'immagine per ingrandirla.</figcaption></figure>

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

> Rimuovere un membro interrompe il suo accesso ai nuovi messaggi del gruppo. La rimozione non può cancellare i messaggi, i file, le esportazioni o gli screenshot che quella persona ha già conservato.

Sulla tua riga di admin, **Rinuncia** rimuove i tuoi diritti di admin lasciandoti nel gruppo. Un altro admin deve restituirti quei diritti.

I membri possono usare **Soprannome** sulla riga di un'altra persona senza diritti di admin. Inserisci il soprannome e premi Invio. Questo cambia un'etichetta locale, non il nome pubblico della persona né l'appartenenza al gruppo.

## Impostare i messaggi effimeri

> Cambiare il timer riguarda sia i messaggi già presenti nella chat sia quelli nuovi. Vale per tutti. Un timer non può rimuovere le copie che qualcuno ha salvato, esportato, inoltrato o catturato.

Come admin, apri Impostazioni del gruppo e scegli **Off**, **1h**, **1d**, **1w** o **4w** sotto **Messaggi effimeri**. Controlla l'avviso e fai clic su **Cambia timer** per applicarlo. Chi non è admin vede il timer attuale senza controlli per cambiarlo.

## Silenzia, archivia o abbandona il gruppo

Per silenziare una conversazione, fai clic con il tasto destro sulla sua riga nell'elenco delle chat e scegli **Silenzia**. **Riattiva** riattiva gli avvisi. Questo è separato dalle [impostazioni di notifica](/docs/using/notifications/linux) globali.

**Archivia** nello stesso menu nasconde la conversazione dall'elenco principale delle chat senza lasciarla. La ricerca in tutte le chat può comunque trovare i messaggi salvati sul dispositivo nelle chat archiviate.

> Dopo l'uscita dal gruppo non ricevi più i nuovi messaggi. Per rientrare serve un nuovo invito. Se un'altra persona deve gestire il gruppo, promuovila prima di lasciarlo o di rinunciare al ruolo.

Apri le impostazioni del gruppo, fai clic su **Lascia il gruppo**, leggi **Lasciare questo gruppo?** e conferma con **Lascia**.

> **Prima di eliminare un gruppo:** se sei l'ultima persona rimasta nel gruppo, nelle impostazioni del gruppo compare **Elimina gruppo** al posto di **Lascia il gruppo**. L'eliminazione cancella la conversazione e i suoi messaggi da questo dispositivo e non può essere annullata. Esporta prima ciò che vuoi conservare.

Per eliminare il gruppo, scegli **Elimina gruppo**, leggi **Eliminare questo gruppo?** e scegli **Elimina**.

## Salvare una trascrizione

Nelle impostazioni del gruppo, **Esporta chat** propone **HTML** e **Markdown**. Entrambe le opzioni producono file leggibili a partire dalla cronologia caricata. Questi file non possono ripristinare l'account. Leggi l'avviso e le istruzioni per l'esportazione in [Messaggi](/docs/using/messages/linux#export-a-conversation).

## Correlati

- [Messaggi](/docs/using/messages/linux)
- [Contatti](/docs/using/contacts/linux)
- [Notifiche](/docs/using/notifications/linux)
