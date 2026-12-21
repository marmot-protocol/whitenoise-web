# Esegui il backup e recupera il tuo account

La chiave privata (nsec) ti permette di accedere di nuovo al profilo. Fai un backup prima di uscire, eliminare il profilo, cancellare i dati dell’app o passare a un altro Mac.

Il testo si basa sul [codice sorgente esaminato per macOS](/docs/compatibility#macos).

## Cosa puoi recuperare con un backup della chiave

Un backup della chiave privata ti permette di recuperare la tua identità e di accedere di nuovo al tuo profilo. Il backup non contiene le chat. La cronologia e lo stato della cifratura di gruppo (MLS) sono salvati su ogni dispositivo. Se accedi a un nuovo Mac usando solo la chiave, le chat esistenti non vengono trasferite. Per portarle sul Mac, [collegalo a un altro dispositivo](#link-this-mac-to-another-device) che le conserva. Se non puoi farlo, chiedi ai membri dei gruppi di invitarti di nuovo.

## Fai un backup della chiave privata

Apri Impostazioni, poi **Chiavi del profilo**. In **Esegui il backup della chiave privata**, fai clic su **Esegui il backup della chiave privata…**.

**Con una password (consigliato)**

1. Fai clic su **Esporta con password…**.
2. Compila i campi **Password** e **Conferma la password**. Scegli una password lunga che non usi altrove. Ti servirà per aprire il backup e White Noise non la conserva.
3. Fai clic su **Esporta**, scegli dove salvare il file e fai di nuovo clic su **Esporta**.

Nella posizione che hai scelto trovi un file di testo con la chiave cifrata, che inizia con `ncryptsec1`. Conserva la password separatamente dal file. L’attuale schermata di accesso richiede il nsec in chiaro. Vedi anche [Importare un backup cifrato](/docs/settings/identity#encrypted-backup-import).

**Senza password**

> **Attenzione:** **Esporta senza password…** salva la chiave privata in chiaro. Chiunque entri in possesso del file può usare il tuo profilo. Scegli il backup con password, a meno che ti serva il nsec in chiaro.

Fai clic su **Esporta senza password…**, poi scegli dove salvare il file.

La riga **Chiave privata** offre anche **Mostra la chiave privata** e **Copia chiave privata**. Prima di copiare la chiave, l’app ti chiede conferma. Usa queste opzioni solo quando ti servono.

Se hai effettuato l’accesso con un firmatario remoto, alla voce **Chiave privata** compare **Non archiviata su questo Mac**. In questo caso, fai il backup della chiave nell’app del firmatario.

## Accedi con la tua chiave

1. Nella schermata di benvenuto, fai clic su **Accedi**.
2. Incolla la chiave nel campo **Chiave privata**. Inizia con nsec.
3. Fai clic su **Accedi** e completa i passaggi della configurazione.

Se non riesce a riprendere una procedura di accesso salvata, White Noise propone **Recupera configurazione di accesso**. L’app disconnette il profilo e sostituisce la configurazione che non riesce a leggere. Le informazioni già pubblicate sui relay restano intatte. Per accedere di nuovo ti servirà la chiave privata o il firmatario remoto.

## Collega questo Mac a un altro dispositivo

Collegare un dispositivo lo aggiunge al profilo. Quando approvi la richiesta, puoi scegliere se dargli accesso alle chat esistenti e alla loro cronologia. Entrambi i dispositivi devono avere White Noise con il collegamento dei dispositivi abilitato (**Dispositivi** compare nelle impostazioni solo quando il collegamento dei dispositivi è disponibile nella tua build) ed essere online. Apri Impostazioni, poi **Dispositivi**. Scegli **Aggiungi dispositivo…** per approvare una richiesta da un altro dispositivo o **Collega questo Mac…** se questo Mac è il nuovo dispositivo.

**Se questo Mac è il nuovo dispositivo**

1. Accedi su questo Mac con la chiave privata del profilo.
2. Apri Impostazioni, poi **Dispositivi**, e fai clic su **Collega questo Mac…**.
3. Apri White Noise su un dispositivo su cui hai già effettuato l’accesso con questo profilo. La richiesta appare su quel dispositivo e scade dopo 10 minuti.
4. In **Confronta le emoji**, controlla che sull’altro dispositivo compaiano le stesse emoji nello stesso ordine. Fai clic su **Corrispondono** solo se coincidono.
5. Per concludere, scegli **Collega dispositivo** sull’altro dispositivo. Tieni aperto White Noise su questo Mac finché non appare **Questo Mac è collegato**.

**Se stai collegando un altro dispositivo da questo Mac**

1. Sul nuovo dispositivo, accedi al profilo con la chiave privata.
2. Sul nuovo dispositivo, apri Impostazioni, poi **Dispositivi**, e richiedi il collegamento.
3. Su questo Mac, fai clic su **Aggiungi dispositivo…**. Qui compare la richiesta.
4. Confronta le emoji sui due schermi. Fai clic su **Corrispondono** solo se coincidono e sono nello stesso ordine. In caso contrario, fai clic su **Non corrispondono**.
5. Assegna un nome al dispositivo e scegli le opzioni. Con **Aggiungi a tutte le mie chat**, i tuoi dispositivi aggiungono quello nuovo alle chat a cui partecipi. Con **Porta la cronologia delle chat**, gli inviano anche la cronologia quando lo aggiungono a una chat.
6. Fai clic su **Collega dispositivo**.

Puoi collegare fino a 20 dispositivi. In **I tuoi dispositivi**, **Rimuovi dispositivo…** rimuove un dispositivo dalle tue chat, così non ne riceve più i messaggi. Per rimuovere questo Mac, esci dal profilo.

**Controlla gli accessi:** in **Accessi**, White Noise elenca gli accessi al profilo che nessuno dei tuoi dispositivi riconosce. Se un accesso non è tuo, fai clic su **Non ero io…**. Qualcun altro potrebbe avere la tua chiave privata. Rimuovi i dispositivi che non riconosci e valuta se passare a un nuovo account.

<figure><a href="/docs/macos/devices.svg"><img src="/docs/macos/devices.svg" alt="Impostazioni Dispositivi in White Noise per macOS con Aggiungi dispositivo, Collega questo Mac e Accessi non riconosciuti." loading="lazy" width="760" height="672" /></a><figcaption class="type-small">Impostazioni Dispositivi con Aggiungi dispositivo, Collega questo Mac e l’elenco degli Accessi non riconosciuti. Seleziona l’immagine per ingrandirla.</figcaption></figure>

## Importare un backup cifrato

White Noise esporta i backup dell’identità protetti da password come stringhe NIP-49 `ncryptsec1`. Le attuali schermate di accesso richiedono una chiave privata decifrata (`nsec`). Prima di eliminare un profilo o cancellare i dati dell’app, mantieni connessa un’installazione esistente e verifica di avere un metodo affidabile per decifrare in locale il backup `ncryptsec1`. Vedi [Importare un backup cifrato](/docs/settings/identity#encrypted-backup-import).

## Esci o elimina il profilo

In [Il tuo profilo](/docs/using/profiles/macos#sign-out) trovi come uscire, rimuovere un profilo da questo Mac o eliminarlo. Per rimuovere tutti i profili e tutti i dati di White Noise, vedi [Cancella i dati dell’app](/docs/using/privacy/macos#erase-app-data).

## Vedi anche

- [Impostazioni dell’identità](/docs/settings/identity)
- [Impostazioni di privacy e sicurezza](/docs/using/privacy/macos)
