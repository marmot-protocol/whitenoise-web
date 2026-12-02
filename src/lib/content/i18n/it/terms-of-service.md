# Termini di servizio

**Ultimo aggiornamento: 13 ottobre 2026**

**Data di entrata in vigore: 13 ottobre 2026**

---

## 1. Panoramica

I presenti Termini di servizio (i «Termini») disciplinano l’accesso e l’uso di White Noise (il «Servizio»), gestito dalla Internet Privacy Foundation, una società senza scopo di lucro del Wyoming («IPF», «noi», «ci» o «nostro»). Scaricando, installando, accedendo o usando il Servizio, accetti i presenti Termini.

White Noise è un’applicazione di messaggistica privata non custodial, basata su Nostr e sul protocollo Marmot. È progettata per la messaggistica di gruppo con crittografia end-to-end. White Noise è un software, non una piattaforma di comunicazione custodial. IPF non crea per te un account tradizionale, non detiene le tue chiavi private e non può leggere il contenuto dei messaggi con crittografia end-to-end.

I presenti Termini si applicano solo alle app, ai siti web, alle API, ai relay Nostr e ai servizi correlati di White Noise che IPF possiede o controlla effettivamente. Non si applicano ai relay Nostr di terze parti, ai server Blossom, agli app store, ai siti web o ad altre infrastrutture che IPF non possiede né controlla.

Se non accetti i presenti Termini, non accedere ai servizi gestiti da IPF ai sensi dei presenti Termini. I tuoi diritti derivanti dalle licenze open source applicabili restano invariati.

---

## 2. Definizioni

**«Server Blossom»** indica un server usato per archiviare o recuperare file multimediali a cui rimandano gli eventi Nostr.

**«Crittografia end-to-end»** indica il processo crittografico per cui i messaggi vengono cifrati sul dispositivo del mittente e possono essere decifrati solo dai destinatari previsti.

**«Infrastruttura controllata da IPF»** indica le app, i siti web, le API, i relay Nostr, i servizi di notifica, i servizi di analisi e telemetria, i servizi per i log diagnostici e gli altri sistemi di White Noise che IPF possiede o controlla.

**«Protocollo Marmot»** indica il protocollo di messaggistica di gruppo cifrata basato su MLS e costruito su Nostr, usato da White Noise per le comunicazioni private.

**«MLS»** indica il protocollo Messaging Layer Security (RFC 9420), uno standard IETF per la messaggistica di gruppo con crittografia end-to-end.

**«Nostr»** indica il protocollo decentralizzato noto come «Notes and Other Stuff Transmitted by Relays», che permette agli utenti di pubblicare, recuperare e verificare contenuti usando coppie di chiavi crittografiche ed eventi firmati.

**«Evento Nostr»** indica un oggetto di dati firmato crittograficamente e pubblicato tramite il protocollo Nostr.

**«Coppia di chiavi Nostr»** indica la coppia di chiavi crittografiche pubblica/privata usata per creare, firmare e autenticare gli eventi Nostr.

**«Relay»** indica un server che implementa il protocollo Nostr per ricevere, archiviare, indicizzare o ridistribuire eventi Nostr.

**«Transponder»** indica il servizio opzionale di relay per le notifiche push gestito da IPF per White Noise.

**«Contenuti dell’utente»** indica qualsiasi messaggio, contenuto multimediale, evento Nostr, informazione del profilo, metadato, richiesta di assistenza, segnalazione o altro materiale che invii, pubblichi, trasmetti o rendi disponibile tramite il Servizio.

---

## 3. Idoneità e accettazione

Puoi usare il Servizio solo se puoi stipulare un accordo vincolante ai sensi della legge applicabile oppure se un genitore o tutore legale accetta i presenti Termini per tuo conto, ove richiesto.

Per usare White Noise devi avere almeno 13 anni. Se hai tra i 13 e i 15 anni, devi avere il coinvolgimento e il consenso di un genitore o tutore legale. Devi inoltre soddisfare gli eventuali requisiti aggiuntivi previsti dalla legge applicabile.

Se usi il Servizio per conto di un’organizzazione, dichiari di essere autorizzato a vincolare tale organizzazione ai presenti Termini.

White Noise ti chiede di confermare di accettare i presenti Termini, comprese le regole di Uso accettabile della Sezione 7, prima di accedere o creare un profilo.

---

## 4. Ambito del Servizio

White Noise è un software che ti aiuta a creare, inviare, ricevere e gestire comunicazioni cifrate su un’infrastruttura decentralizzata.

IPF fornisce il software White Noise e gestisce relay Nostr e alcuni servizi di supporto opzionali. I relay gestiti da IPF accettano solo i tipi di evento necessari al funzionamento di White Noise. IPF non gestisce la rete Nostr nel suo insieme né alcun server Blossom. Quando White Noise interagisce con relay di terze parti, host multimediali, app store o altri servizi esterni, tali sistemi sono disciplinati dai propri termini e dalle proprie pratiche sulla privacy.

White Noise è gratuito e resterà tale. Le donazioni sono volontarie e non acquistano né creano alcun diritto a funzioni a pagamento, spazio di archiviazione, assistenza, accesso prioritario o a un particolare livello di servizio o disponibilità.

L’uso della rete Nostr in senso più ampio, di relay di terze parti e di server Blossom di terze parti esula dall’ambito dei presenti Termini, salvo nella misura in cui il tuo uso riguardi anche l’infrastruttura controllata da IPF.

---

## 5. Progettazione non custodial e responsabilità sulle chiavi

White Noise è progettato per essere non custodial. La tua chiave privata Nostr viene generata e archiviata localmente sul tuo dispositivo, a meno che tu non scelga di esportarla o di salvarne una copia altrove.

Sei responsabile di:

- mettere in sicurezza il tuo dispositivo;
- proteggere la tua chiave privata, qualsiasi materiale di recupero e i backup;
- scegliere quali relay e server Blossom usare; e
- verificare con chi stai comunicando.

IPF non archivia la tua chiave privata e non può recuperarla per te. Recuperare o importare la chiave di identità Nostr non ripristina di per sé la cronologia dei messaggi né lo stato dei gruppi MLS. Rimuovere i dati locali dell’app può cancellare in modo permanente tali dati anche se conservi la tua chiave di identità.

---

## 6. Infrastruttura opzionale e di terze parti

White Noise può interagire sia con servizi opzionali gestiti da IPF sia con infrastrutture di terze parti.

**Relay gestiti da IPF.** Gli eventi pubblici pubblicati su questi relay sono accessibili pubblicamente. Le comunicazioni private vengono archiviate e trasmesse come eventi cifrati che IPF non può decifrare. IPF può osservare le informazioni di connessione e i metadati degli eventi come descritto nell’[Informativa sulla privacy](/privacy). Il funzionamento dei relay non dà a IPF accesso alle conversazioni di gruppo cifrate.

**Transponder.** Se attivi le notifiche push, White Noise può usare Transponder, un relay di notifica opzionale gestito da IPF. Transponder aiuta a instradare gli eventi di notifica cifrati verso il tuo dispositivo. Non è necessario per usare la messaggistica di White Noise in sé.

**Utilizzo, telemetria e diagnostica opzionali.** White Noise offre la condivisione opzionale di dati di utilizzo e telemetria e, separatamente, la condivisione dei log diagnostici di gruppo con servizi gestiti da IPF, tra cui Goggles. Queste scelte sono disattivate per impostazione predefinita e sono regolate da controlli e informative separati nell’app. Accettare i presenti Termini non le attiva. I dettagli, compresi i caricamenti automatici dove attivati, la revoca e la conservazione, sono nell’[Informativa sulla privacy](/privacy).

**Altre funzioni di terze parti.** Funzioni come la ricerca di GIF, la ricerca di immagini sul web e il riconoscimento vocale possono contattare provider di terze parti quando vengono usate. La disponibilità varia in base al client. L’Informativa sulla privacy descrive queste interazioni; i provider hanno propri termini e proprie pratiche sulla privacy.

**Agenti IA che colleghi.** White Noise non include né gestisce alcun modello di IA, agente di IA o funzione di IA. La schermata Agenti IA mostra istruzioni di configurazione che puoi copiare in un agente che già utilizzi, per esempio uno sul tuo computer. L’unica informazione personale nel testo copiato è la tua chiave pubblica (npub) e White Noise non invia nulla all’agente stesso. Un agente collegato entra nelle conversazioni come membro separato e i messaggi di tali conversazioni gli vengono trasmessi e possono essere inviati al provider di IA che usa, secondo i termini di quel provider. IPF non gestisce questi agenti né questi provider e non ne è responsabile. Sei responsabile degli agenti che colleghi e i loro messaggi sono contenuti dell’utente ai sensi della Sezione 7.

**Relay e server Blossom di terze parti.** White Noise è progettato per funzionare con relay e host multimediali gestiti in modo indipendente. Tali gestori possono stabilire proprie regole, periodi di conservazione, limiti tecnici e termini d’uso. IPF non è responsabile della loro disponibilità, delle loro pratiche di sicurezza, delle loro decisioni di moderazione né della conservazione dei dati.

IPF non è responsabile di interruzioni, perdita di contenuti, ritardi dei messaggi, archiviazione duplicata o cancellazione causati da infrastrutture di terze parti.

---

## 7. Uso accettabile

White Noise ha tolleranza zero per i contenuti discutibili o i comportamenti abusivi. Non devi usare il Servizio per molestare, intimidire, minacciare, sfruttare o abusare sessualmente di altre persone, distribuire materiale di abuso sessuale su minori, istigare alla violenza o distribuire altri contenuti illeciti o abusivi. Queste regole si applicano allo stesso modo agli account automatizzati e agli agenti di IA. IPF interviene sulle violazioni segnalate come descritto nella Sezione 8.

Accetti di usare il Servizio in modo lecito e senza interferire con l’infrastruttura controllata da IPF o con altri utenti.

Non puoi:

- usare l’infrastruttura controllata da IPF in violazione della legge applicabile;
- tentare di ottenere accesso non autorizzato al Servizio o ai sistemi correlati;
- interferire con l’infrastruttura controllata da IPF, comprometterne il funzionamento, degradarla, sovraccaricarla o attaccarla;
- distribuire malware, codice dannoso o altro materiale nocivo tramite l’infrastruttura controllata da IPF;
- usare l’infrastruttura controllata da IPF per spam, attività di denial-of-service, automazione abusiva o frodi;
- violare i diritti di proprietà intellettuale, di riservatezza, di immagine o altri diritti altrui mediante materiale che invii intenzionalmente alle aree pubbliche controllate da IPF, canali di assistenza o altri servizi gestiti da IPF; oppure
- aggirare le restrizioni tecniche o i controlli di sicurezza sull’infrastruttura controllata da IPF.

Poiché White Noise è cifrato end-to-end e decentralizzato, IPF non rivendica un’autorità generale di monitoraggio sui tuoi messaggi privati. I presenti Termini vengono fatti rispettare solo nella misura ragionevolmente possibile sull’infrastruttura che IPF controlla effettivamente.

---

## 8. Blocco, segnalazione e moderazione dei gruppi

**Blocco.** Puoi bloccare un altro utente da un messaggio, dal suo profilo o da una conversazione. Il blocco ha effetto immediato: White Noise nasconde a te i messaggi e gli inviti di quell’utente e l’utente bloccato non riceve alcuna notifica. Nei gruppi che condividi con lui, i suoi messaggi sono nascosti solo per te. White Noise archivia i tuoi blocchi come voci cifrate nella tua lista di silenziamento Nostr, quindi i relay e gli altri utenti possono vedere che hai una lista di silenziamento ma non chi vi compare. Le voci aggiunte pubblicamente da altre app Nostr restano pubbliche. Il blocco è un controllo di filtraggio personale, non un divieto a livello di rete: non impedisce all’utente bloccato di pubblicare sulla rete Nostr, di usare altre applicazioni o di contattarti tramite un’altra identità. Il blocco da solo non avvisa IPF. Scegli Blocca e segnala per inviare anche una segnalazione a IPF.

**Segnalazione nel gruppo.** Puoi segnalare un messaggio all’interno del suo gruppo cifrato indicando un motivo. La segnalazione nel gruppo, compresi il suo motivo e l’identificatore del messaggio, resta all’interno di quel gruppo cifrato ed è visibile a tutti i membri del gruppo. IPF non può leggere le segnalazioni nel gruppo né la conversazione del gruppo. Quando segnali in un gruppo, puoi anche inviare una segnalazione separata a IPF, come descritto di seguito. Questa opzione è attiva per impostazione predefinita e può essere disattivata per ogni segnalazione.

**Segnalazione a White Noise.** Puoi segnalare un altro utente a IPF da una chat diretta, da un gruppo o scegliendo Blocca e segnala. Una segnalazione viene inviata solo quando scegli di inviarla. È cifrata end-to-end verso IPF e contiene la chiave pubblica dell’utente segnalato, il motivo che hai scelto, l’eventuale spiegazione che aggiungi e se hai anche bloccato quell’utente. IPF può vedere la tua chiave pubblica come segnalante. Una segnalazione non include il contenuto dei messaggi, gli identificatori di messaggi o conversazioni, né informazioni sugli altri membri del gruppo. Se il tuo dispositivo non riesce a inviare subito una segnalazione, White Noise la conserva sul tuo dispositivo e riprova per un massimo di sette giorni.

**Come IPF interviene sulle segnalazioni.** IPF esamina le segnalazioni entro 24 ore dalla ricezione e usa ogni segnalazione come elemento di prova nella propria indagine. Se IPF conclude che un utente ha violato la Sezione 7, rimuove dai relay gestiti da IPF gli eventi pubblicati con la chiave pubblica di quell’utente e impedisce a quella chiave di accedere all’infrastruttura controllata da IPF, senza preavviso. IPF può anche condividere una segnalazione con le forze dell’ordine o con il National Center for Missing & Exploited Children (NCMEC) dove la legge lo richiede. Poiché i messaggi sono cifrati end-to-end, IPF non può leggere i messaggi segnalati e non può rimuovere contenuti dai relay che non gestisce né dai dispositivi di altri utenti. Gli amministratori dei gruppi possono rimuovere un utente dai propri gruppi.

**Moderazione degli amministratori.** Solo gli amministratori dei gruppi possono intervenire sulle segnalazioni tramite i controlli di moderazione del gruppo e decidere quale azione intraprendere riguardo a un messaggio segnalato o alla partecipazione di un utente al gruppo. L’eliminazione da parte di un amministratore nasconde un messaggio nei client che collaborano. Non rimuove l’evento cifrato dai relay, non cancella le copie conservate dai destinatari e non garantisce che altri client rispettino l’eliminazione. Una segnalazione nel gruppo non indica a IPF l’evento relay corrispondente da rimuovere.

**Ruolo di IPF.** IPF non esamina né modera il contenuto delle conversazioni cifrate e le segnalazioni non danno a IPF accesso ai messaggi decifrati. IPF fa rispettare i presenti Termini sull’infrastruttura che gestisce, come descritto sopra. Ciò non dà a IPF il controllo su altri relay o sui dispositivi dei destinatari.

---

## 9. Contenuti dell’utente e i tuoi diritti

Mantieni la proprietà dei tuoi contenuti dell’utente.

I presenti Termini non trasferiscono a IPF la proprietà dei tuoi messaggi, contenuti multimediali, dati del profilo o altri contenuti.

Se scegli di trasmettere, caricare o inviare contenuti dell’utente tramite l’infrastruttura controllata da IPF, concedi a IPF una licenza limitata, non esclusiva, valida in tutto il mondo e senza royalty per ospitare, memorizzare nella cache, trasmettere ed elaborare tali contenuti solo nella misura ragionevolmente necessaria per gestire lo specifico servizio controllato da IPF che usi, mantenere la sicurezza, rispettare la legge e far rispettare i presenti Termini.

Questa licenza è limitata al funzionamento del Servizio. Non dà a IPF il diritto di vendere i tuoi contenuti, usarli per la pubblicità o rivendicarne la proprietà.

Questa licenza non amplia la possibilità di IPF di accedere al contenuto dei messaggi con crittografia end-to-end.

IPF può usare idee e suggerimenti che fornisci volontariamente per migliorare il Servizio senza alcun obbligo di compensarti. Le informazioni personali, le richieste di assistenza e i log diagnostici restano soggetti all’Informativa sulla privacy; questa autorizzazione non consente l’uso o la divulgazione illimitati di tali registrazioni.

Sei responsabile dei contenuti che crei, invii, pubblichi o trasmetti usando il Servizio e di assicurarti di avere i diritti necessari per farlo.

---

## 10. Licenza del software e componenti open source

Nella misura in cui White Noise o uno dei suoi componenti sono forniti con una licenza open source applicabile, tale licenza disciplina i tuoi diritti su quel codice.

I presenti Termini non limitano i diritti concessi dalle licenze open source applicabili. Accettare, rifiutare o risolvere i presenti Termini non revoca tali diritti.

Fermo restando quanto previsto dai presenti Termini, puoi accedere ai servizi gestiti da IPF per lo scopo previsto. Questa autorizzazione non concede la proprietà dei marchi di IPF o dei materiali non open source, né il diritto di usare tali materiali oltre le autorizzazioni espressamente concesse da IPF o dalla legge applicabile.

---

## 11. Privacy

Leggi l’[Informativa sulla privacy di White Noise](/privacy) per capire come IPF tratta le informazioni elaborate tramite l’infrastruttura controllata da IPF.

L’Informativa sulla privacy spiega come IPF tratta le informazioni; non sostituisce alcun consenso richiesto dalla legge applicabile. Accettare i presenti Termini non equivale a prestare il consenso né ad attivare l’utilizzo e la telemetria opzionali o la condivisione dei log diagnostici di gruppo. Le due opzioni richiedono ciascuna un consenso esplicito, come descritto nell’Informativa sulla privacy.

---

## 12. Disponibilità del Servizio, modifiche e assistenza

White Noise e i servizi correlati controllati da IPF possono cambiare nel tempo. IPF può aggiungere, modificare, sospendere o interrompere funzioni quando è ragionevolmente necessario per manutenzione, sicurezza, conformità legale o motivi tecnici.

Ove possibile, IPF fornirà un ragionevole preavviso delle modifiche sostanziali ai servizi controllati da IPF. Non ogni modifica sarà annunciata in anticipo.

IPF non garantisce che il Servizio, o una sua parte, sia sempre disponibile, ininterrotto o compatibile con ogni dispositivo, sistema operativo, relay o servizio di terze parti.

Qualsiasi assistenza fornita da IPF è prestata con ragionevole impegno, salvo che IPF dichiari espressamente il contrario.

---

## 13. Nessun servizio di emergenza

White Noise non sostituisce i servizi di emergenza e non dà accesso a soccorritori, centrali operative di pubblica sicurezza, ospedali, polizia o vigili del fuoco.

Non fare affidamento su White Noise per contattare i servizi di emergenza o per inviare comunicazioni di emergenza urgenti.

---

## 14. Esclusioni di garanzia

Il Servizio è fornito «così com’è» e «come disponibile» nella misura massima consentita dalla legge applicabile.

IPF esclude ogni garanzia, espressa, implicita o legale, comprese le garanzie implicite di commerciabilità, idoneità a uno scopo particolare, titolarità, non violazione di diritti altrui e qualsiasi garanzia che il Servizio sia ininterrotto, privo di errori o privo di perdite.

IPF non garantisce che:

- i messaggi o i contenuti multimediali saranno sempre consegnati, archiviati o recuperabili;
- i relay o i server Blossom di terze parti rimarranno disponibili;
- le comunicazioni cifrate rimarranno accessibili se perdi l’accesso al dispositivo, perdi le chiavi, esponi il materiale di recupero o ti affidi a infrastrutture dannose o compromesse; oppure
- il Servizio soddisferà le tue esigenze specifiche.

La crittografia può ridurre il rischio. Non può eliminare la compromissione del dispositivo, i destinatari malintenzionati, gli errori dell’utente, il malfunzionamento dei relay o il malfunzionamento di servizi di terze parti.

---

## 15. Limitazione di responsabilità

Nella misura massima consentita dalla legge applicabile, IPF e i suoi amministratori, dirigenti, dipendenti, collaboratori e agenti non saranno responsabili di alcun danno indiretto, incidentale, speciale, consequenziale, esemplare o punitivo, né di alcuna perdita di profitti, ricavi, avviamento, uso, messaggi, contenuti o dati, derivanti dal Servizio o dai presenti Termini o a essi connessi.

Nella misura massima consentita dalla legge applicabile, la responsabilità complessiva totale di IPF per tutte le richieste derivanti dal Servizio o dai presenti Termini o a essi connesse non supererà il maggiore tra:

- 100 USD; oppure
- l’importo che hai pagato direttamente a IPF, se presente, per servizi relativi a White Noise nei 12 mesi precedenti l’evento che ha dato origine alla richiesta.

Nulla nei presenti Termini limita la responsabilità che non può essere limitata ai sensi della legge applicabile, compresa la responsabilità per frode, dolo, colpa grave, o morte o lesioni personali causate da negligenza ove tali limitazioni siano vietate.

Alcune giurisdizioni non consentono determinate esclusioni di garanzia o limitazioni di responsabilità. In tali giurisdizioni, queste limitazioni si applicano solo nella misura consentita dalla legge.

---

## 16. Sospensione e risoluzione

Puoi smettere di usare il Servizio in qualsiasi momento. Smettere di usarlo, disattivare la condivisione opzionale, rimuovere i profili o i dati locali e richiedere la cancellazione delle registrazioni detenute da IPF sono azioni distinte. Consulta l’[Informativa sulla privacy](/privacy#section-14) per le istruzioni sulla cancellazione e i limiti della cancellazione su un’infrastruttura decentralizzata.

IPF può sospendere o limitare l’accesso all’infrastruttura controllata da IPF se ragionevolmente necessario per:

- affrontare violazioni dei presenti Termini;
- proteggere la sicurezza, l’integrità o la disponibilità del Servizio;
- rispettare la legge o dare seguito a una richiesta conforme alla legge; oppure
- prevenire un danno sostanziale a IPF, agli utenti o a terzi.

Ove ragionevole, IPF fornirà un preavviso e la possibilità di risolvere il problema prima della sospensione o della limitazione. IPF può agire senza preavviso se un intervento immediato è ragionevolmente necessario e agisce sempre senza preavviso quando conclude, dopo aver esaminato una segnalazione, che un utente ha violato la Sezione 7.

IPF può inoltre interrompere in qualsiasi momento alcuni o tutti i servizi controllati da IPF. In tal caso, IPF cercherà di fornire un ragionevole preavviso ove possibile.

La sospensione, la limitazione o l’interruzione dell’infrastruttura controllata da IPF non impedisce di per sé di usare il software già installato sul tuo dispositivo né di interagire con relay o server Blossom di terze parti ove tecnicamente possibile.

La sospensione o la risoluzione da parte di IPF ai sensi dei presenti Termini si applica solo all’infrastruttura controllata da IPF. Non dà a IPF il controllo su relay di terze parti, server Blossom o sulla rete Nostr.

Le sezioni che per loro natura devono sopravvivere alla risoluzione sopravvivranno, comprese le esclusioni di garanzia, la limitazione di responsabilità, la legge applicabile, le controversie e le disposizioni generali. La licenza operativa sui contenuti dell’utente sopravvive solo nella misura e per il tempo necessari alle restanti attività del servizio, alla sicurezza o agli obblighi di legge, nel rispetto dell’Informativa sulla privacy e dei limiti di conservazione applicabili.

---

## 17. Legge applicabile e controversie

I presenti Termini sono disciplinati dalle leggi dello Stato del Wyoming, escluse le sue norme sul conflitto di leggi, salvo nella misura in cui si applichino le norme inderogabili a tutela dei consumatori del tuo luogo di residenza.

Prima di avviare un’azione legale, tu e IPF accettate di tentare in buona fede di risolvere la controversia in via informale mediante comunicazione scritta. La parte che riceve la comunicazione avrà 30 giorni per rispondere.

Se una controversia non può essere risolta in via informale, ciascuna parte può proporre un’azione dinanzi a qualsiasi tribunale competente. Ciascuna parte può inoltre chiedere tutela presso un tribunale per le controversie di modesta entità ove disponibile e appropriato.

Nulla nei presenti Termini impone l’arbitrato o una rinuncia automatica alle azioni collettive, né limita diritti a cui non si può rinunciare ai sensi della legge applicabile.

---

## 18. Modifiche ai presenti Termini

IPF può aggiornare i presenti Termini di volta in volta.

Pubblicheremo gli aggiornamenti dei presenti Termini su questo sito web con una data di «Ultimo aggiornamento» rivista e una data di entrata in vigore. Per gli utenti esistenti, le modifiche sostanziali avranno effetto non prima di 14 giorni dalla pubblicazione. Possiamo anche fornire un avviso all’interno di White Noise, ove disponibile. Poiché White Noise non richiede un indirizzo email né un account tradizionale, in genere non possiamo avvisare i singoli utenti.

Ove la legge applicabile richieda un avviso aggiuntivo, un periodo di preavviso più lungo o un consenso affermativo, rispetteremo tali requisiti. Le modifiche ragionevolmente necessarie per rispettare la legge o per affrontare un rischio di sicurezza urgente possono avere effetto prima, con una spiegazione. Le modifiche non si applicheranno retroattivamente.

Se continui a usare il Servizio dopo l’entrata in vigore dei Termini aggiornati, accetti i Termini aggiornati. Se non li accetti, devi smettere di accedere ai servizi gestiti da IPF ai sensi dei presenti Termini. I tuoi diritti derivanti dalle licenze open source applicabili restano invariati. Le modifiche ai presenti Termini non sostituiscono il consenso separato richiesto per la condivisione opzionale dei dati.

---

## 19. Disposizioni generali

Se una disposizione dei presenti Termini viene ritenuta inapplicabile, le restanti disposizioni rimarranno in vigore.

Il fatto che IPF non faccia valere una disposizione dei presenti Termini non costituisce rinuncia al diritto di farla valere in seguito.

I presenti Termini, insieme a eventuali termini aggiuntivi che si applichino espressamente a una specifica funzione gestita da IPF, costituiscono l’intero accordo tra te e IPF in relazione al Servizio.

Non puoi cedere o trasferire i presenti Termini senza il consenso di IPF. IPF può cedere i presenti Termini in relazione a una riorganizzazione, una fusione, un trasferimento di attivi o un cambio del gestore del Servizio.

---

## 20. Contatti

Per domande sui presenti Termini, contatta:

Internet Privacy Foundation\
30 N Gould St #57037\
Sheridan, WY 82801\
privacy@ipf.dev\
https://ipf.dev
