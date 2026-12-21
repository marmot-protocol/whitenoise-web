# Gruppi

Un gruppo è una chat cifrata con più membri. Le persone che aggiungi devono già usare White Noise o un altro client Marmot compatibile.

Il testo si basa sul [codice sorgente esaminato per macOS](/docs/compatibility#macos).

## Crea un gruppo

1. Scegli **File > Nuova chat…** o premi Comando-N, poi fai clic su **Nuovo gruppo**.
2. Scegli i membri, poi fai clic su **Continua**.
3. In **Configura il gruppo**, inserisci un nome nel campo **Nome del gruppo (obbligatorio)**. Se vuoi, imposta **Messaggi a scomparsa**.
4. Fai clic su **Crea**.

Se una persona che hai scelto non usa ancora White Noise, l’app ti avvisa che non verrà aggiunta al gruppo e mostra **Invitare**. Invitala a usare l’app e aggiungila quando avrà completato la configurazione.

Il gruppo si apre e White Noise invia gli inviti alle persone che hai scelto.

<figure><a href="/docs/macos/new-group.svg"><img src="/docs/macos/new-group.svg" alt="Pannello Configura il gruppo in White Noise per macOS con il nome del gruppo, il selettore Messaggi a scomparsa, il membro selezionato e il pulsante Crea." loading="lazy" width="1040" height="700" /></a><figcaption class="type-small">Configura il gruppo con un nome del gruppo, il timer dei messaggi a scomparsa e un membro sintetico selezionato. Seleziona l’immagine per ingrandirla.</figcaption></figure>

## Apri le informazioni del gruppo

Seleziona il gruppo, poi scegli **Vista > Mostra inspector** o premi Ctrl-Comando-I. Puoi anche scegliere **Conversazione > Mostra info chat**. Il pannello delle informazioni mostra nome e descrizione del gruppo, azioni rapide, membri e stato.

Puoi usare queste azioni rapide:

- **Silenzia**, per la durata che scegli.
- **Effimeri**, per impostare la scadenza dei nuovi messaggi. Scegli **Disattivo**, una durata fissa o **Personalizzato…**. Chi rimane offline per tutto il tempo tra l’invio e la scadenza di un messaggio potrebbe non riceverlo.
- **Archivia**, per togliere il gruppo dall’elenco delle chat attive. Lo ritrovi con il filtro **Archiviate**.
- **Modifica**, se puoi cambiare le informazioni del gruppo.

<figure><a href="/docs/macos/group-info.svg"><img src="/docs/macos/group-info.svg" alt="Inspector delle informazioni del gruppo in White Noise per macOS con azioni rapide, stato Quantum-safe, Vedi media condivisi, Membri e Segnalazioni." loading="lazy" width="1040" height="700" /></a><figcaption class="type-small">Le informazioni del gruppo mostrano azioni rapide, stato della cifratura, Vedi media condivisi, Membri e Segnalazioni. Seleziona l’immagine per ingrandirla.</figcaption></figure>

## Modifica nome, descrizione o foto

1. Nelle informazioni del gruppo, fai clic su **Modifica**.
2. In **Modifica info gruppo**, cambia il **Nome del Gruppo**, la **Descrizione** o la foto.
3. Fai clic su **Salva**.

Tutti i membri del gruppo vedranno questo nome e questa descrizione. Per rimuovere la descrizione, lascia vuoto il campo.

## Gestisci i membri

- Per aggiungere persone, fai clic su **Aggiungi membri…** sotto **Membri**, cercale nel campo **Nome o npub** e selezionale, poi fai clic su **Invitare** (o **Invita [numero]** se hai selezionato più persone).
- Per trovare una persona in un gruppo numeroso, usa **Cerca membri**. Per mostrare l’elenco completo, fai clic su **Vedi tutti i [numero] membri**.
- Fai clic su un membro per aprirne le informazioni. Gli amministratori vedono anche **Diventa amministratore**, **Rimuovi amministratore** e **Rimuovi dal gruppo…**.

## Rinuncia al ruolo di amministratore o lascia il gruppo

Con **Rinuncia al ruolo di amministratore…** resti nel gruppo. Solo un altro amministratore può assegnarti di nuovo il ruolo. Prima di rinunciarvi, assicurati di nominare un altro membro come amministratore.

Con **Lascia il gruppo…**, il tuo account smette di ricevere i messaggi del gruppo. Se sei l’unico amministratore, White Noise mostra **Scegli un nuovo amministratore**. Seleziona un membro, poi fai clic su **Nomina amministratore ed esci**. Una volta lasciato il gruppo, puoi ancora leggere la cronologia, ma non puoi inviare nuovi messaggi.

## Termina un gruppo

> **Attenzione:** **Termina gruppo…** rimuove tutti i membri e scioglie definitivamente il gruppo. Nessuno potrà inviare nuovi messaggi. L’operazione è irreversibile.

Gli amministratori trovano **Termina gruppo…** in fondo alle informazioni del gruppo.

## Rimuovi un gruppo da questo Mac

Quando un gruppo è terminato, nelle sue informazioni compare **Rimuovi da questo dispositivo…**, che cancella la cronologia locale del gruppo dal Mac.

Gli amministratori vedono anche **Elimina gruppo locale…**. Questa azione cancella la cronologia e lo stato del gruppo su questo Mac. Resti nel gruppo e gli altri membri possono continuare a usarlo. Per rientrare da questo Mac ti servirà un nuovo invito.

## Segnalazioni

Quando qualcuno segnala un messaggio di gruppo, la segnalazione viene condivisa all’interno del gruppo e tutti i membri possono leggerla. Vedi [Messaggi](/docs/using/messages/macos#report-a-message). Gli amministratori possono esaminarla in **Segnalazioni**, nelle informazioni del gruppo. **Archivia segnalazione** la rimuove dall’elenco.

## Vedi anche

- [Messaggi](/docs/using/messages/macos)
- [Contatti](/docs/using/contacts/macos)
- [Problemi con gli inviti](/docs/troubleshooting/invitations)
