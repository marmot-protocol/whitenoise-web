# Esegui il backup e recupera il tuo account

La tua chiave privata (nsec) è ciò che ti permette di rientrare in questo profilo. Fanne un backup prima di uscire, eliminare il profilo o passare a un altro iPhone.

## Cosa ripristina il backup di una chiave

Il backup di una chiave privata ripristina la tua identità: il tuo profilo e la possibilità di accedere come te stesso. La cronologia dei messaggi e lo stato della cifratura dei gruppi (MLS) risiedono sul dispositivo in cui sono stati creati e restano fuori dal backup. Se passi a un nuovo iPhone solo con la tua chiave, la tua identità ti segue e le tue conversazioni restano sul vecchio dispositivo. Finché sul vecchio dispositivo White Noise ha ancora effettuato l'accesso a questo profilo, puoi [collegare il nuovo iPhone](/docs/get-started/install/ios#link-this-iphone) al vecchio dispositivo per trasferire le chat. Le chat che richiedono un aggiornamento si attivano quando tutti aggiornano White Noise. Senza un dispositivo collegato, chiedi ai membri di invitarti di nuovo per rientrare nei gruppi.

<figure><a href="/docs/ios/devices.svg"><img src="/docs/ios/devices.svg" alt="Impostazioni di Dispositivi con Aggiungi un nuovo dispositivo, Collega a un altro dispositivo, Accessi da controllare e Device Group Repair." loading="lazy" width="1206" height="2200" /></a><figcaption class="type-small">Impostazioni &gt; Dispositivi gestisce i dispositivi collegati e gli accessi non riconosciuti. Nessun dispositivo è stato collegato durante la cattura. Seleziona l'immagine per ingrandirla.</figcaption></figure>

## Importazione del backup cifrato

White Noise esporta i backup dell'identità come stringhe NIP-49 `ncryptsec1` protette dalla tua passphrase. Le attuali schermate di accesso richiedono una chiave privata decifrata, indicata come `nsec` in queste guide. Prima di eliminare un'identità o i relativi dati dell'app, resta connesso al profilo sul dispositivo che lo ospita e tieni a portata di mano il backup `ncryptsec1` e la passphrase. Chiedi a chi si occupa del runtime o dell'app un metodo affidabile per decifrare NIP-49 in locale e verifica che restituisca la tua chiave `nsec` prima di rimuovere qualunque dato. Tieni la chiave e la passphrase su dispositivi di cui ti fidi; evita convertitori online e caricamenti sul web.

## Esegui il backup della tua chiave privata

Apri **Impostazioni > Chiavi del profilo**. In **Esegui il backup della chiave privata**, scegli come eseguire il backup.

**Con una password (consigliato)**

1. Tocca **Backup con password**.
2. Nel pannello **Chiave privata crittografata**, inserisci la password in **Password** e ripetila in **Conferma password**, poi tocca **Esporta**.
3. Si apre il pannello di condivisione con il tuo backup cifrato come testo ncryptsec1. Scegli una destinazione sicura, come un gestore di password, e completa lì il salvataggio.

Risultato atteso: il testo ncryptsec1 è salvato nel posto che hai scelto. Toccare **Esporta** consegna solo il testo al pannello di condivisione, quindi apri la destinazione e controlla che il backup sia arrivato. White Noise non memorizza mai la password. Deve avere almeno 12 caratteri, e **Esporta** resta disattivato finché i due campi non coincidono. Mentre scrivi compare un indicatore **Debole**, **Discreta** o **Forte**; è solo una guida approssimativa. Tieni la password al sicuro e separata dal backup, perché servono entrambi per il ripristino.

**Senza password**

> **Avviso:** **Backup senza password** rivela la tua chiave privata in chiaro e la contrassegna in modo permanente come gestita in modo non sicuro. Chiunque abbia la chiave esportata può usare il tuo profilo. Usa il backup con password, a meno che ti serva la chiave nsec in chiaro.

Tocca **Backup senza password**, poi conferma **Esportare senza password?** con **Esporta chiave**. Si apre il pannello di condivisione con la tua chiave nsec.

Chiavi del profilo mostra la tua **Chiave pubblica** come npub. Condividila così le persone possono trovarti e connettersi con te. La riga **Chiave privata** ha **Mostra chiave privata** e **Copia chiave privata**. Entrambe le azioni richiedono una conferma, espongono la chiave in chiaro e la contrassegnano come gestita in modo non sicuro. Usale solo quando ti servono. Se un profilo non può esportare la sua chiave privata, la schermata dice **Questo account non può esportare una chiave privata.**

## Accedi con la tua chiave

1. Nella schermata **Accedi**, incolla la tua chiave in **Chiave privata**. Inizia con nsec.
2. Tocca **Accedi**.

Se l'app segnala che la chiave non è valida, controlla di aver copiato l'intera chiave, poi riprova.

### Se la configurazione è stata interrotta

Qui possono comparire due azioni di recupero, che funzionano in modo diverso:

- **Recupera identità** si usa per un caso ereditato dalle versioni precedenti: un accesso interrotto prima di completare la configurazione. L'app rimuove la configurazione locale incompleta e ritenta l'accesso. Un pacchetto di chiavi del tentativo fallito può restare pubblicato sui relay.
- **Recupera configurazione** compare nella schermata **Recupero accesso** quando White Noise non riesce a ripristinare la configurazione di accesso salvata di un profilo. Disconnette il profilo e ne reimposta la configurazione. I dati sui relay restano invariati. Poi tocca **Accedi** per quel profilo e inserisci la sua chiave privata per avviare una configurazione nuova.

La schermata **Recupero accesso** ha anche **Rimuovi profilo da questo dispositivo**. Elimina la chiave salvata e le chat locali di quel profilo. I dati pubblicati restano sui relay, quindi conserva la tua chiave privata per accedere di nuovo in seguito.

## Esci

In Impostazioni, tocca **Esci**. Lascia disattivato **Cancella dati locali** e tocca **Esci** per mantenere questo profilo e le sue chat su questo dispositivo. In seguito, il profilo compare sotto **Pronto per accedere**, e il suo pulsante **Accedi** chiede comunque la chiave privata. Tocca **Accedi con un altro account** per usare una chiave diversa. Attivare **Cancella dati locali** cancella invece da questo dispositivo le chat e i media di questo profilo, oltre alla sua chiave segreta, quindi esegui prima il backup della tua chiave. Se questo profilo ha altri dispositivi collegati, questi mantengono le chat di cui fanno parte e completano la rimozione di questo dispositivo da quelle chat, mentre abbandoni tutte le altre chat. Uscire dalle chat può richiedere fino a un minuto. Gli altri dispositivi collegati impiegano circa 30 secondi a rimuovere questo dispositivo dalle loro chat. Tieni aperto White Noise fino al termine della pulizia. Se compare **Dettagli della pulizia**, la cancellazione è parziale. La schermata mostra quali dati potrebbero essere rimasti. La sua sezione **I tuoi altri dispositivi** indica se non è stato possibile raggiungere gli altri tuoi dispositivi. Questi potrebbero continuare a elencare questo dispositivo finché non lo rimuovi da uno di essi.

## Elimina un profilo

> **Avviso:** **Elimina profilo** ti disconnette e rimuove definitivamente da questo dispositivo i dati di questo profilo. Accedere di nuovo con una chiave segreta salvata mantiene solo la stessa identità Nostr: le chat e i media eliminati non verranno ripristinati e ti serviranno nuovi inviti per rientrare nei gruppi. I messaggi e le informazioni del profilo in possesso di altre persone o di relay indipendenti possono restare.

1. Esegui il backup della tua chiave privata e conferma che il backup sia stato salvato.
2. In Impostazioni, tocca **Elimina profilo**.
3. Controlla il riepilogo di ciò che viene eliminato.
4. In **Nome del profilo**, scrivi esattamente il nome del profilo, poi tocca **Elimina profilo**. Può richiedere fino a un minuto, quindi tieni aperto White Noise.

Risultato atteso: il profilo è disconnesso e i suoi dati locali sono rimossi da questo iPhone. Se compare **Dettagli della pulizia**, la cancellazione è parziale. La schermata mostra quali dati potrebbero essere rimasti.

Se questo profilo ha altri dispositivi collegati, l'avviso lo indica: quei dispositivi mantengono le chat di cui fanno parte e completano la rimozione di questo dispositivo da quelle chat.

## Quando un altro dispositivo scollega questo

Se un altro dei tuoi dispositivi rimuove questo iPhone, White Noise mostra **Dispositivo scollegato**. Questo iPhone è disconnesso da quel profilo e non ne riceve più i messaggi. **Rimuovi da questo dispositivo** elimina il profilo e le sue chat da questo iPhone. Toccalo per rimuoverli, oppure tocca **Più tardi** per conservare per ora la copia locale.

Se in seguito accedi di nuovo con la stessa chiave, White Noise chiede **Rimuovere il profilo scollegato?** Rimuoverlo elimina la copia delle chat del profilo presente su questo dispositivo. Tocca **Rimuovi e accedi** per continuare, poi [collega di nuovo questo iPhone](/docs/get-started/install/ios#link-this-iphone) se vuoi avere qui le tue chat. Tocca **Annulla** per fermarti.

Per rimuovere tutti i profili e tutti i dati di White Noise in una volta, usa **Cancella i dati dell’app**, descritto in Impostazioni di privacy e sicurezza.

## Correlati

- [Impostazioni di privacy e sicurezza](/docs/using/privacy/ios)
