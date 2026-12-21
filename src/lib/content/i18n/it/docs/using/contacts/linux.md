# Contatti

**Contatti**, nella barra di navigazione, mostra l'elenco dei tuoi contatti. Da qui puoi aprire una chat con qualcuno o trasferire l'elenco dei contatti tra client.

Le istruzioni si riferiscono alla versione `v2026.11.27-build.2` (vedi [compatibilità](/docs/compatibility#linux-and-windows)) e valgono per Windows e Linux. Le schermate mostrano l'app per Linux alla versione `v2026.10.6-build.1` con dati fittizi e senza connessione. L'invio di messaggi tra client diversi e il recupero completo non sono stati verificati.

## Apri un contatto e avvia una chat

1. Seleziona una persona nell'elenco Contatti.
2. Controlla il suo nome e la sua chiave pubblica. La pagina mostra anche lo stato del pacchetto chiavi, i relay in comune e i gruppi in comune, quando disponibili.
3. Fai clic su **Avvia chat**.

Puoi anche usare **Nuova chat** in Chat e cercare nel selettore dei contatti. Consulta [Invia un messaggio](/docs/get-started/first-message/linux).

Un nome visualizzato non è un identificatore univoco. Confronta la chiave pubblica della persona attraverso un canale di cui ti fidi già, prima di fare affidamento su un nome o un'immagine familiare.

## Dai un soprannome privato a qualcuno

1. Apri il contatto.
2. Inserisci un'etichetta in **Soprannome**.
3. Premi Invio per salvarla.

Il soprannome cambia il nome del contatto su questo dispositivo. Il profilo Nostr pubblico della persona resta uguale. Per togliere il soprannome, svuota il campo e premi Invio. I soprannomi restano su questo dispositivo ma vengono inclusi nelle esportazioni dei contatti, quindi tieni privati i file esportati.

## Aggiungi una nota e una foto private

> **Prima di disconnetterti:** quando ti disconnetti dall'account, le note e le foto private vengono eliminate dal dispositivo. I backup delle impostazioni non le includono.

1. Apri la scheda del contatto e trova **NOTA E FOTO PRIVATE**.
2. Scegli **Modifica nota e foto private**.
3. Scrivi in **Nota privata** e usa **Scegli foto** o **Cambia foto** per scegliere una foto visibile solo a te. **Rimuovi foto privata** la elimina.
4. Scegli **Salva**.

La nota e la foto sono cifrate nella cassaforte del dispositivo e non vengono pubblicate né incluse nelle esportazioni dei contatti.

## Copia o mostra la chiave pubblica di un contatto

In **IDENTITÀ**, fai clic su **Copia** accanto a `npub` oppure lascia che l'altra persona scansioni il codice QR mostrato. Per condividere il tuo account, apri [Il tuo profilo](/docs/using/profiles/linux#share-your-public-key).

## Esporta i contatti

> Un file di contatti esportato è leggibile fuori da White Noise. Include nomi, chiavi pubbliche, i tuoi soprannomi privati e lo stato di blocco. Salvalo in un posto appropriato e controllalo prima di condividerlo.

1. Apri **Contatti**.
2. In fondo alla colonna dei contatti, fai clic su **Esporta CSV** o **Esporta JSON**.
3. Scegli una destinazione per il file nella finestra di salvataggio.

Questi pulsanti compaiono quando hai contatti. L'esportazione contiene l'elenco dei contatti e lascia fuori l'account, i messaggi, le note private e lo stato di cifratura dei gruppi.

<figure><a href="/docs/linux/contacts.svg"><img src="/docs/linux/contacts.svg" alt="Pannello Contatti vuoto in una versione precedente, con la ricerca e il comando per importare i contatti." loading="lazy" width="365" height="250" /></a><figcaption class="type-small">Il pannello Contatti in una versione precedente, con la ricerca e il comando Importa contatti. I comandi per esportare compaiono quando ci sono contatti. Seleziona l'immagine per ingrandirla.</figcaption></figure>

## Importa contatti

> L'importazione aggiunge persone alla tua lista di contatti Nostr seguendole su Nostr. La tua lista di contatti pubblicata non è una rubrica privata. I soprannomi e lo stato di blocco vengono ripristinati localmente per i record appena aggiunti.

1. Apri **Contatti** e fai clic su **Importa contatti** in fondo al pannello.
2. Scegli un'esportazione di contatti `.csv` o `.json`.
3. Attendi **Contatti importati:** con il numero di contatti aggiunti, saltati e non riusciti.

L'importazione salta i contatti esistenti e le chiavi pubbliche duplicate, che restano invariati. I nomi importati non sostituiscono il nome del profilo pubblico, che viene recuperato da Nostr.

Prendi come modello un file esportato dall'app desktop di White Noise. Nei file CSV, l'intestazione deve essere esattamente `name,npub,nickname,blocked`, con `true` o `false` nella colonna dei contatti bloccati. I file JSON richiedono un array di record con esattamente questi campi: `name`, `npub`, `nickname` (stringhe) e `blocked` (un valore booleano). Ogni chiave pubblica deve essere una chiave `npub` valida.

Se un'importazione non riesce, correggi il record indicato e importa di nuovo. Se hai un errore del relay, controlla **Impostazioni > Connessione** in [Impostazioni per Linux e Windows](/docs/settings/linux#connection) prima di riprovare. I contatti già aggiunti verranno saltati.

## Rimuovi o blocca qualcuno

> Rimuovere un contatto modifica la tua lista di contatti pubblicata. Non rimuove nessuno dei due dai gruppi che condividete già.

Nella scheda del contatto, scegli **Rimuovi contatto**, leggi **Rimuovere questo contatto?** e conferma con **Rimuovi**.

Il blocco è un'azione separata e locale. Scegli **Blocca** e conferma per nascondere i messaggi della persona e interrompere lo scambio di messaggi diretti. Il blocco non viene pubblicato. **Sblocca** lo annulla. Il blocco non rimuove la persona da un gruppo condiviso né elimina i messaggi che ha già ricevuto. Vedi [Controlli della privacy](/docs/using/privacy/linux).

## Correlati

- [Il tuo profilo](/docs/using/profiles/linux)
- [Gruppi](/docs/using/groups/linux)
- [Controlli della privacy](/docs/using/privacy/linux)
