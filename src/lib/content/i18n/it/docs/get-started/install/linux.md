# Installa e configura White Noise

White Noise per Linux ha un AppImage x86-64 e un pacchetto Flatpak, oltre a tarball portatili per x86-64 e ARM64. Scegli il pacchetto per il tuo processore, poi crea una cassaforte del dispositivo protetta da password e aggiungi un account Nostr.

Il testo segue la [fonte Linux verificata](/docs/compatibility#linux). Gli screenshot mostrano `v2026.10.6-build.1` con dati sintetici offline. I controlli possono differire; la messaggistica tra client diversi e il ripristino completo non sono stati verificati.

## Scarica l'app

Apri le [release su GitHub](https://github.com/marmot-protocol/whitenoise-linux/releases) del progetto. Scarica un solo pacchetto, non tutti e tre i formati.

Chi usa ARM64 deve scegliere il tarball ARM64, non un AppImage o un Flatpak x86-64. Le istruzioni della release verificata non prevedono un pacchetto Linux a 32 bit né una garanzia di compatibilità con musl/Alpine.

### AppImage

L'AppImage è solo per x86-64 e include le proprie librerie, i font e le emoji. Il testo giapponese richiede un font Noto Sans CJK di sistema: installa `noto-fonts-cjk` su Arch, oppure `fonts-noto-cjk` su Debian e Ubuntu.

Nella cartella che contiene il file scaricato, rendi eseguibile quell'AppImage e avvialo. I comandi con caratteri jolly qui sotto presumono che in quella cartella ci sia un solo download corrispondente:

```sh
chmod +x WhiteNoise-*-x86_64.AppImage
./WhiteNoise-*-x86_64.AppImage
```

### Flatpak

Il pacchetto Flatpak è solo per x86-64. Richiede Flatpak, con il runtime GNOME 50 usato dal pacchetto.

Installa il pacchetto scaricato per il tuo account utente, poi avvialo:

```sh
flatpak install --user WhiteNoise-*-x86_64.flatpak
flatpak run dev.ipf.whitenoise
```

Flatpak conserva i dati dell'app in `~/.var/app/dev.ipf.whitenoise/`. L'impostazione **Avvia all'accesso** (Launch at login) opera fuori dalla sandbox.

### Tarball portatile

Il tarball portatile richiede glibc 2.39 o successiva. Scarica `WhiteNoise-<version>-linux-amd64.tar.gz` per x86-64 o `WhiteNoise-<version>-linux-arm64.tar.gz` per ARM64.

Estrai l'intero archivio con il tuo gestore di archivi e tieni insieme i suoi file. Apri la cartella estratta ed esegui lo script `whitenoise` al livello principale. Non avviare un binario interno dopo averlo separato dalle risorse incluse.

«Portatile» descrive il pacchetto, non è una promessa che i dati dell'account restino accanto all'eseguibile. **Impostazioni > Archiviazione > Posizione** (Settings > Storage > Location) mostra la cartella dati dell'app.

## Crea la cassaforte del dispositivo

> **Prima di continuare:** non puoi reimpostare la password della cassaforte conservando i tuoi segreti. Conserva la password in un posto sicuro. Perderla può impedirti di usare le chiavi e i dati cifrati di questo dispositivo, anche se hai ancora un backup delle impostazioni.

1. Apri White Noise. Una nuova installazione ti chiede di scegliere una password.
2. Inserisci una password unica in **PASSWORD**, poi ripetila in **CONFERMA PASSWORD**.
3. Scegli **Continua**. Se il controllo di robustezza la rifiuta, usa parole non collegate tra loro o una password generata da un gestore di password.

Il controllo di robustezza della password funziona offline. Non richiede una particolare combinazione di tipi di carattere. Gli avvii successivi mostrano **Sblocca**, che richiede la password della cassaforte di questo dispositivo. La password è separata dalla tua chiave privata Nostr e da qualsiasi password scelta per un backup esportato.

<figure><a href="/docs/linux/vault-setup.svg"><img src="/docs/linux/vault-setup.svg" alt="Impostazione della password della cassaforte con entrambi i campi password vuoti." loading="lazy" width="990" height="625" /></a><figcaption class="type-small">La schermata di impostazione della cassaforte. Nonostante la dicitura, non tutti i file delle impostazioni sono cifrati; consulta la <a href="/docs/using/privacy/linux#understand-what-is-stored-locally">guida alla privacy</a>. Seleziona l'immagine per ingrandirla.</figcaption></figure>

## Aggiungi un account

La schermata di accesso offre quattro scelte:

- **Genera una nuova chiave** crea un'identità Nostr e pubblica un profilo iniziale. I dettagli del profilo pubblicati e le immagini del profilo sono pubblici. Modificali più tardi da [Il tuo profilo](/docs/using/profiles/linux).
- **Ho un nsec** importa una chiave privata esistente. Incolla il valore `nsec1...` e scegli **Continua**. Un `npub` è pubblico e non può farti accedere.
- **Connettiti con un link bunker** accetta un link `bunker://` fornito dal tuo firmatario remoto NIP-46. Scegli **Continua**, tieni aperto il firmatario e usalo per approvare le richieste.
- **Abbina un firmatario remoto** richiede l'indirizzo di un relay del firmatario, per esempio `wss://...`. Scegli **Crea link di abbinamento**, poi usa il firmatario per scansionare il codice visualizzato oppure usa **Copia link di abbinamento** per copiare il link `nostrconnect://`. Approva la connessione e le firme richieste nel firmatario.

Un account locale conserva la sua chiave privata nella cassaforte cifrata di questo dispositivo. Un account con firmatario remoto conserva la chiave privata dell'identità nel firmatario; White Noise memorizza nella cassaforte le chiavi della sessione client e quelle locali del dispositivo. White Noise non può mostrare né esportare la chiave privata associata a un firmatario remoto. Fanne un backup separato nel firmatario.

**Importa backup** nella schermata di accesso importa il backup delle impostazioni di Linux, non un backup dell'account o della cronologia dei messaggi. Per un backup cifrato dell'identità `ncryptsec`, leggi [Esegui il backup e recupera il tuo account](/docs/using/recovery/linux) prima di rimuovere la vecchia installazione.

Se l'accesso non riesce, leggi l'errore e usa **Copia errore** se ti serve aiuto. Le connessioni remote possono offrire **Controlla il link di approvazione del firmatario** o **Annulla connessione**. Non generare un'altra chiave per recuperare l'identità che usi già.

<figure><a href="/docs/linux/sign-in.svg"><img src="/docs/linux/sign-in.svg" alt="Scelte di accesso di Linux per chiavi locali e firmatari remoti." loading="lazy" width="990" height="548" /></a><figcaption class="type-small">Scegli una chiave locale o un firmatario remoto dopo aver sbloccato la cassaforte del dispositivo. Seleziona l'immagine per ingrandirla.</figcaption></figure>

## Completa la connessione

In una pagina Chat vuota, **Inizia** controlla la connettività ai relay, il tuo pacchetto chiavi pubblicato e la tua prima chat. Se un controllo è in attesa, usa **Verifica ora** e **Pubblica** se non è pubblicato alcun pacchetto chiavi. I pacchetti chiavi permettono agli altri di invitarti.

Prima di cambiare dispositivo o rimuovere un account, [esegui il backup della sua identità](/docs/using/recovery/linux). Poi segui [Invia un messaggio](/docs/get-started/first-message/linux).
