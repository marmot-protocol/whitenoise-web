# Segnala un problema

Una buona segnalazione descrive cosa è successo, dove è successo e cosa ti aspettavi. Includi il minimo indispensabile di dati delle conversazioni.

**Prima di tutto la privacy.** Screenshot e log possono esporre i nomi e le chiavi dei tuoi contatti. I messaggi copiati espongono anche le loro parole. Ritaglia o oscura i dati delle altre persone, e chiedi loro il permesso prima di condividere qualcosa che hanno scritto. La condivisione dei log diagnostici dei gruppi si attiva separatamente, su tua scelta. Questi log includono identificatori di gruppi e messaggi. Su iOS e Android, attivare la condivisione dei log carica automaticamente i log idonei a IPF. Su macOS, attivando l’opzione potresti inviare anche i log già salvati sul Mac.

## Dove segnalare

Su Android, apri **Impostazioni > Aiuto e supporto > Parla con il team di White Noise**, che compare mentre un profilo è attivo. Su iOS, apri **Impostazioni > Chatta con il supporto**. Su macOS, apri le impostazioni, vai su **Supporto** e fai clic su **Inizia chat** o **Apri chat**. Su Windows e Linux, apri **Impostazioni > Aiuto e informazioni > Contatta l'assistenza**. Ognuna di queste opzioni apre l'aiuto dentro White Noise. Per un bug riproducibile, scegli il progetto interessato:

- [Issue di Android](https://github.com/marmot-protocol/whitenoise-android/issues)
- [Issue di iOS](https://github.com/marmot-protocol/whitenoise-ios/issues)
- [Issue di macOS](https://github.com/marmot-protocol/whitenoise-mac/issues)
- [Issue di Windows e Linux](https://github.com/marmot-protocol/whitenoise-linux/issues)
- [Issue del connettore per agenti](https://github.com/marmot-protocol/mdk/issues)
- [Issue del sito web](https://github.com/marmot-protocol/whitenoise-web/issues)

## Schermata di segnalazione bug di Android

Apri **Impostazioni > Aiuto e supporto > Aiuto > Segnala un bug**. Prima, White Noise mostra una schermata di revisione che spiega che non viene allegato nulla: messaggi, contenuti multimediali, contatti, dettagli del profilo, chiavi e log restano fuori dal modulo. Tocca **Apri GitHub** per aprire il modulo pubblico della issue, poi controlla tutto ciò che aggiungi. Se non è disponibile alcun browser, torna ad Aiuto oppure riprova dopo averne installato uno.

## Prima di segnalare

Per i controlli dei log su Windows e Linux e i loro limiti di privacy, vedi [Diagnostica e log locali per Linux e Windows](/docs/settings/linux/diagnostics). Su macOS, vedi [Diagnostica di macOS e log locali](/docs/settings/macos/diagnostics).

1. Annota la tua piattaforma e il tuo dispositivo. Aggiungi anche la versione di White Noise; [Compatibilità](/docs/compatibility#find-your-version) spiega dove compare.
2. Scrivi i passaggi che hanno portato al problema e quando è successo. Se è comparso un errore, copia anche il testo esatto.
3. Tieni distinti due tipi di stato. Un messaggio contrassegnato come inviato sul tuo dispositivo ha uno stato locale. Non dimostra che il destinatario l'abbia letto, quindi conferma la ricezione o la lettura chiedendo al destinatario tramite un altro canale. Su Android, **Dettagli del messaggio** mostra **Ricevuto** solo per i messaggi arrivati sul tuo dispositivo, non come ricevuta di consegna per i messaggi che hai inviato.
4. Controlla la tua connessione con [Connessione](/docs/troubleshooting/connection). Un relay o una VPN possono bloccare o ritardare il traffico. Anche i fornitori di rete possono farlo, e White Noise dipende da tutti loro per la connettività.
5. Per le notifiche mancanti, conferma che il sistema operativo consenta a White Noise di inviarti notifiche e di girare in background. Considera una notifica una comodità; la consegna è confermata dal destinatario.

## Mantieni intatti i dati locali

Cancellare i dati dell'app o reimpostarla può rimuovere lo stato locale da cui dipendono le tue conversazioni, e reinstallare ha lo stesso effetto. La sola chiave della tua identità non ripristina la cronologia delle conversazioni MLS. Segnala il problema prima di provare uno qualsiasi di questi passaggi.

## Problemi con gli agenti

Per un agente collegato, includi il nome del runtime (ad esempio Hermes o Claude Code) e ciò che l'agente ha risposto. Rimuovi i contenuti privati dai messaggi di errore del connettore prima di includerli. Le guide dei connettori si trovano nel repository MDK.

## Risultato atteso

I responsabili possono riprodurre o circoscrivere il problema mentre le tue conversazioni private restano private.
