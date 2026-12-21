# Identità, chiavi e uscita

Il tuo profilo è identificato da una coppia di chiavi. Condividi la tua **chiave pubblica** così le persone possono trovarti e connettersi con te. Chiunque abbia la tua **chiave privata** può usare il tuo profilo, e White Noise non può recuperarla per te.

Le procedure qui sotto riguardano Android e iOS. Su Windows e Linux usa [Esegui il backup e recupera il tuo account](/docs/using/recovery/linux) per le password della cassaforte, le chiavi di identità e i limiti dei backup, e [Il tuo profilo](/docs/using/profiles/linux) per disconnetterti o cancellare un account. Non usare la procedura di backup del telefono per ripristinare una cassaforte di Windows o Linux. Su macOS, vedi [Fare il backup e recuperare l’account](/docs/using/recovery/macos) e [Il tuo profilo](/docs/using/profiles/macos#sign-out).

> **Importante:** la tua chiave privata ripristina solo la tua identità. Dopo una cancellazione, i gruppi, i messaggi e i contenuti multimediali passati non ci sono più su quel dispositivo, anche se accedi di nuovo con la stessa chiave, e ti servono nuovi inviti per rientrare nei gruppi. Vedi la guida al recupero per [Android](/docs/using/recovery/android) o [iOS](/docs/using/recovery/ios).

## Importare un backup cifrato

White Noise esporta i backup dell'identità come stringhe NIP-49 `ncryptsec1` protette dalla tua passphrase. Le attuali schermate di accesso richiedono una chiave privata decifrata, indicata come `nsec` in queste guide. Prima di eliminare un'identità o i relativi dati dell'app, resta connesso al profilo sul dispositivo che lo ospita e tieni a portata di mano il backup `ncryptsec1` e la passphrase. Chiedi a chi si occupa del runtime o dell'app un metodo affidabile per decifrare NIP-49 in locale e verifica che restituisca la tua chiave `nsec` prima di rimuovere qualunque dato. Tieni la chiave e la passphrase su dispositivi di cui ti fidi; evita i convertitori online e i caricamenti sul web.

## Chiavi di invito

Le chiavi di invito, chiamate anche pacchetti di chiavi, vengono pubblicate sui tuoi relay per consentire agli altri di aggiungerti ai gruppi. Per ricevere nuovi inviti ne serve almeno una pubblicata. Su iOS devi prima attivare **Strumenti per sviluppatori**, poi aprire **Strumenti per sviluppatori > Pacchetti di chiavi** e toccare **Pubblica nuovo pacchetto di chiavi**. Su Android apri **Impostazioni** > **Aiuto e supporto** > **Strumenti per sviluppatori** > **Gestione pacchetti chiavi** e usa **Pubblica nuovo pacchetto di chiavi**; **Aggiorna Pacchetti Chiavi** pubblica di nuovo il pacchetto corrente senza sostituirlo, ed **Elimina pacchetto di chiavi** pubblica un evento di eliminazione e rimuove quel pacchetto dalla cache locale. Android elenca i pacchetti di chiavi in **Questo dispositivo** e **Altri pacchetti chiavi**, ciascuno con le indicazioni **Pubblicato** o **Non pubblicato** e **Sicurezza quantistica** o **Classico**. Quando questo dispositivo dispone di un pacchetto di chiavi post-quantistico pubblicato, la riga del profilo in alto nelle **Impostazioni** di Android mostra **Pronto per la sicurezza quantistica**. Su macOS, **Strumenti sviluppatore > Pacchetti chiavi** mostra gli slot attivi e la cronologia degli eventi sui relay e ti permette di scegliere **Aggiorna** dai relay. Vedi Gruppi per [Android](/docs/using/groups/android), [iOS](/docs/using/groups/ios) o [macOS](/docs/using/groups/macos).

## Android: chiavi del profilo

Apri **Impostazioni** > **Profilo** > **Chiavi del profilo**. L'intestazione mostra se il profilo usa **Firma locale** o un **Firmatario esterno**. Mostra anche se la sessione dell'account è in esecuzione, insieme allo stato della connessione.

- **Chiave pubblica**: **Copia chiave pubblica** copia la tua chiave pubblica.
- **Chiave privata** (solo con firma locale): **Mostra chiave privata** rivela la chiave senza copiarla, e **Copia chiave privata** la copia. Accedere alla chiave privata o esportarla richiede la conferma tramite blocco schermo o dati biometrici del dispositivo, se impostati. White Noise rimuove quella copia dagli appunti dopo circa 60 secondi, a meno che tu non copi prima qualcos'altro, e Android può eseguire la rimozione in ritardo.
- Se hai effettuato l'accesso con Amber o con un'app di firma remota, è quell'app di firma a tenere la chiave privata, quindi gestisci i backup lì.

### Esportare la chiave privata

1. Sotto **Esporta** nella schermata **Chiavi del profilo**, tocca **Esporta chiave privata cifrata**.
2. Inserisci due volte una password lunga e unica. L'app ne mostra la robustezza, e questa password ti serve per aprire il file cifrato.
3. Tocca **Esporta** per salvare un file, oppure **Visualizza backup** per copiarlo o esportarlo. L'anteprima si nasconde dopo 30 secondi o quando lasci la schermata.

**Esporta nsec** apre **Tieni al sicuro la tua chiave privata**, dove condividi o salvi la chiave in chiaro come file di testo non protetto. Espone la chiave a qualunque app tu scelga. Un backup cifrato o un gestore di password affidabile è più sicuro. Se l'esportazione scade, torna in Chiavi del profilo e ricomincia; non è stato scritto alcun dato della chiave. Vedi [Esegui il backup e recupera il tuo account](/docs/using/recovery/android).

### Esci

**Esci** si trova in fondo a **Impostazioni** e sotto **Sessione account** in Chiavi del profilo.

- **Resta su questo dispositivo:** i tuoi gruppi, la cronologia dei messaggi e le bozze di testo vengono mantenuti. I messaggi vocali non inviati vengono eliminati. Il profilo resta disponibile su questo dispositivo, quindi puoi accedere di nuovo dal selettore degli account.
- **Cosa cambia:** le notifiche per questo account si interrompono e i dati temporanei dell'app vengono cancellati.
- **Rimuovi le chiavi di invito dai relay**: attiva per impostazione predefinita. Prova a rimuoverle così non ricevi nuovi inviti ai gruppi mentre sei disconnesso. Disattivala per lasciarle pubblicate.

Se l'app dice che alcune chiavi di invito potrebbero essere ancora sui relay, sei uscito ma quelle chiavi potrebbero essere ancora pubblicate.

### Esci e cancella

> **Attenzione:** questo elimina in modo permanente i messaggi di questo account e i dati di cifratura dei gruppi e rimuove da questo dispositivo la sua chiave di accesso. Anche le sue chiavi di invito pubblicate vengono rimosse dai relay. Puoi accedere di nuovo con la stessa chiave, ma i gruppi, i messaggi e i contenuti multimediali passati non ci sono più su questo dispositivo. Esegui prima il backup della tua chiave privata.

1. Sotto **Sessione account** in **Chiavi del profilo**, tocca **Esci & cancella** quando la tua chiave privata è al sicuro in un backup.
2. Scrivi WIPE nel campo di conferma, poi tocca **Cancella**.
3. L'app abbandona i tuoi gruppi e rimuove le tue chiavi di invito. Poi cancella i dati locali e indica quanti gruppi sono stati abbandonati e quante chiavi sono state rimosse.

Se il risultato è **Cancellazione dei dati locali incompleta**, alcuni dati potrebbero restare sul dispositivo.

Per rimuovere in una volta sola tutti i profili e tutti i dati di White Noise da un dispositivo Android, usa [Cancella tutti i dati dell’app](/docs/settings/android#erase-all-app-data).

## iOS: chiavi del profilo

Apri **Impostazioni > Chiavi del profilo**. **Chiave pubblica** mostra solo il tuo npub, con un pulsante di copia. Sotto **Chiave privata**, **Mostra chiave privata** e **Copia chiave privata** chiedono ciascuna una conferma, poi rivelano o copiano la chiave in chiaro. Così facendo la chiave viene contrassegnata in modo permanente come gestita in modo non sicuro.

Sotto **Esegui il backup della chiave privata**:

- **Backup con password** apre la finestra **Chiave privata crittografata**. Inserisci in **Password** una password di almeno 12 caratteri e ripetila in **Conferma password**, poi tocca **Esporta** per condividere un backup ncryptsec1. Ti serve questa password per aprire il backup, e White Noise non la memorizza mai. Un indicatore valuta la password **Debole**, **Discreta** o **Forte** come guida approssimativa. **Esporta** è disponibile solo se la password contiene almeno 12 caratteri e i due campi coincidono.
- **Backup senza password** chiede **Esportare senza password?**. Tocca **Esporta chiave** per condividere la chiave in chiaro e contrassegnarla in modo permanente come gestita in modo non sicuro.

## iOS: esci ed elimina il profilo

Entrambe le azioni si trovano in fondo alla schermata principale delle Impostazioni e si applicano al profilo attivo.

- **Esci** apre una finestra. Con **Cancella dati locali** disattivato, questo profilo e i suoi dati locali restano su questo dispositivo, e il suo pulsante **Accedi** nell'elenco **Pronto per accedere** della schermata di benvenuto richiede comunque la sua chiave privata. **Accedi con un altro account** usa una chiave diversa. Con **Cancella dati locali** attivato, le chat, i contenuti multimediali e la chiave segreta di questo profilo vengono cancellati da questo dispositivo. Se hai [dispositivi collegati](/docs/settings/ios#devices), questi mantengono le chat di cui fanno parte e completano la rimozione di questo dispositivo da quelle chat, mentre abbandoni tutte le altre chat. Senza dispositivi collegati, abbandoni i tuoi gruppi. Scrivi il nome del profilo, poi tocca **Esci ed elimina i dati**.
- **Elimina profilo** è l'equivalente su iOS di Esci & cancella su Android. Ti fa uscire e rimuove in modo permanente da questo dispositivo le chat, i contenuti multimediali, le bozze, la chiave segreta e le impostazioni locali di questo profilo. Se hai [dispositivi collegati](/docs/settings/ios#devices), questi mantengono le chat di cui fanno parte e completano la rimozione di questo dispositivo da quelle chat, mentre abbandoni tutte le altre chat. Senza dispositivi collegati, abbandoni i tuoi gruppi. Gli altri tuoi profili non sono toccati. Scrivi esattamente il nome del profilo per confermare. Se non riesce, la schermata dice Impossibile eliminare il profilo.

Abbandonare le chat può richiedere fino a un minuto, quindi tieni aperto White Noise finché non ha finito. Con i dispositivi collegati, gli altri tuoi dispositivi completano la rimozione di questo in circa 30 secondi. Se compare **Dettagli della pulizia**, una parte della pulizia non è stata completata e la schermata elenca ciò che è stato rimosso e ciò che potrebbe restare. Se non è stato possibile raggiungere gli altri tuoi dispositivi, potrebbero continuare a elencare questo dispositivo finché non lo rimuovi da uno di essi.

Un altro dei tuoi dispositivi può scollegare questo, che smette allora di ricevere i messaggi del profilo; vedi [Dispositivi](/docs/settings/ios#devices). Se accedi di nuovo a quel profilo su questo dispositivo, White Noise chiede **Rimuovere il profilo scollegato?**. **Rimuovi e accedi** elimina la copia delle chat del profilo presente su questo dispositivo e ti fa accedere di nuovo; poi puoi collegare di nuovo questo dispositivo.

> **Attenzione:** dopo aver eliminato un profilo o cancellato i suoi dati locali, accedere di nuovo con la stessa chiave mantiene la tua identità, ma non ripristina i gruppi, i messaggi o i contenuti multimediali passati su questo dispositivo. Senza un altro dispositivo collegato che abbia ancora quelle chat, ti serviranno nuovi inviti ai gruppi. I messaggi cifrati già consegnati agli altri membri, e le copie conservate dai relay indipendenti, restano dove sono.

> **Attenzione:** esegui il backup della chiave privata di ogni profilo e verifica che il metodo di recupero in locale funzioni con ogni backup cifrato prima di cancellare tutti i dati dell'app.

**Cancella i dati dell’app** in Privacy e sicurezza rimuove ogni profilo e tutti i dati locali dall'iPhone. Vedi [Impostazioni di iOS](/docs/settings/ios).
