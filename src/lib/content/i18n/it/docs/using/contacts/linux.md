# Contatti

Apri **CONTATTI** per sfogliare l'elenco **Contatti** (People), avviare una conversazione o spostare una lista di contatti tra client.

Il testo segue la [fonte Linux verificata](/docs/compatibility#linux). Gli screenshot mostrano `v2026.10.6-build.1` con dati sintetici offline. I controlli possono differire; la messaggistica tra client diversi e il ripristino completo non sono stati verificati.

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

Il soprannome cambia le tue etichette locali, non il profilo Nostr pubblicato dalla persona. Svuota il campo e premi Invio per rimuoverlo. I soprannomi sono solo locali, ma le esportazioni dei contatti li includono, quindi non condividere un'esportazione come se contenesse solo informazioni pubbliche.

## Copia o mostra la chiave pubblica di un contatto

Fai clic su **Copia** accanto a `npub`, oppure su **Mostra come QR** per visualizzare il codice della persona. Per condividere invece il tuo account, apri [Il tuo profilo](/docs/using/profiles/linux#share-your-public-key).

## Esporta i contatti

> Un file di contatti esportato è leggibile fuori da White Noise. Include nomi, chiavi pubbliche, i tuoi soprannomi privati e lo stato di blocco. Salvalo in un posto appropriato e controllalo prima di condividerlo.

1. Apri Contatti.
2. In fondo alla colonna dei contatti, fai clic su **Esporta CSV** o **Esporta JSON**.
3. Scegli una destinazione per il file nella finestra di salvataggio.

Questi pulsanti compaiono quando hai dei contatti. Questa è un'esportazione della lista contatti, non un backup del tuo account, dei messaggi o dello stato di cifratura dei gruppi.

<figure><a href="/docs/linux/contacts.svg"><img src="/docs/linux/contacts.svg" alt="Colonna Contatti vuota con i controlli Cerca contatti e Importa contatti." loading="lazy" width="365" height="250" /></a><figcaption class="type-small">La colonna Contatti contiene la ricerca dei contatti e Importa contatti. I controlli di esportazione compaiono quando esistono dei contatti. Seleziona l'immagine per ingrandirla.</figcaption></figure>

## Importa contatti

> L'importazione aggiunge persone alla tua lista di contatti Nostr seguendole su Nostr. La tua lista di contatti pubblicata non è una rubrica privata. I soprannomi e lo stato di blocco vengono ripristinati localmente per i record appena aggiunti.

1. Apri Contatti e fai clic su **Importa contatti** in fondo alla colonna.
2. Scegli un'esportazione di contatti `.csv` o `.json`.
3. Attendi il risultato che indica quanti contatti sono stati aggiunti, quanti sono stati saltati e per quanti l'importazione non è riuscita.

I contatti esistenti e le chiavi pubbliche duplicate vengono saltati anziché sovrascritti. I nomi importati non sostituiscono il nome del profilo pubblicato dalla persona, che viene recuperato da Nostr.

Usa come formato da seguire un'esportazione di White Noise per Linux. I file CSV richiedono l'intestazione esatta `name,npub,nickname,blocked`, con `true` o `false` nella colonna blocked. I file JSON richiedono un array di record che contengano esattamente `name`, `npub`, `nickname` (stringhe) e `blocked` (un booleano). Ogni chiave pubblica deve essere un `npub` valido.

Se un'importazione non riesce, correggi il record indicato e importa di nuovo. Per un errore dei relay, controlla le [impostazioni di Linux](/docs/settings/linux) prima di riprovare; i contatti già aggiunti verranno saltati.

## Rimuovi o blocca qualcuno

> Rimuovere un contatto modifica la tua lista di contatti pubblicata. Non rimuove nessuno dei due dai gruppi che condividete già.

Nella pagina del contatto, scegli **Rimuovi contatto** e conferma con **Rimuovi**.

Bloccare è un'azione locale separata. Scegli **Blocca** e conferma per nascondere i suoi messaggi e impedire i messaggi diretti con la persona. Quel blocco non pubblica nulla. **Sblocca** lo annulla. Bloccare non rimuove la persona da un gruppo condiviso né cancella i messaggi che ha già ricevuto; consulta [Controlli della privacy](/docs/using/privacy/linux).

## Correlati

- [Il tuo profilo](/docs/using/profiles/linux)
- [Gruppi](/docs/using/groups/linux)
- [Controlli della privacy](/docs/using/privacy/linux)
