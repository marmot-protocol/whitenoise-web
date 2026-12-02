# Contribuire

Il lavoro su Marmot è distribuito su più repository pubblici. Scegli quello che corrisponde alla tua modifica e leggi prima il suo README per le note su compilazione e contributi.

| Area | Repository |
|---|---|
| Specifica del protocollo | [marmot-protocol/marmot](https://github.com/marmot-protocol/marmot) |
| MDK in Rust e integrazioni per agenti | [marmot-protocol/mdk](https://github.com/marmot-protocol/mdk) |
| Libreria TypeScript | [marmot-protocol/marmot-ts](https://github.com/marmot-protocol/marmot-ts) |
| Contenuti del sito web | [marmot-protocol/whitenoise-web](https://github.com/marmot-protocol/whitenoise-web) |

Se incontri un problema mentre usi l’app, parti da [Segnala un problema](/docs/troubleshooting/report-problem).

## Prima di condividere qualsiasi cosa

Le issue sono pubbliche. Rimuovi questi dettagli prima di pubblicare:

- Chiavi private e token
- Chiavi pubbliche dei contatti
- Identificatori di gruppi e messaggi, oltre al testo dei messaggi
- Screenshot che mostrano le conversazioni di altre persone

Se pensi di aver trovato una vulnerabilità di sicurezza, cerca una politica di sicurezza nel repository prima di pubblicare qualsiasi dettaglio.

## Scrivere una segnalazione utile

1. Indica il repository e fornisci lo SHA completo del commit.
2. Includi la versione della tua toolchain e il sistema operativo, insieme al comando esatto che hai eseguito e al suo output completo.
3. Descrivi cosa ti aspettavi, poi cosa è successo invece.
4. Annota eventuali effetti esterni, come messaggi che potrebbero essere già stati inviati.

## Modificare codice o documentazione

- Mantieni ogni modifica concentrata su un solo problema.
- Riporta solo i risultati che hai visto di persona. Un gruppo ristretto di test va indicato come tale ed elencato separatamente dai risultati della suite completa o dei dispositivi.
- Nella documentazione, collega la fonte pubblica dietro ogni affermazione e indica cosa non è ancora stato testato.

## Risultato atteso

I manutentori possono riprodurre il problema usando soltanto i dettagli pubblici della tua segnalazione.
