# Protocollo Marmot

## Per iniziare

White Noise usa Marmot per la messaggistica di gruppo con crittografia end-to-end. I client identificano gli account con chiavi pubbliche Nostr, gestiscono la crittografia di gruppo con Messaging Layer Security (MLS) e per ora recapitano i messaggi tramite i relay Nostr.

La specifica definisce i formati, le regole di convalida e il comportamento che i client devono seguire.

[Leggi la specifica completa su GitHub](https://github.com/marmot-protocol/marmot/blob/master/README.md)

## Identità

Marmot usa le chiavi pubbliche Nostr per identificare gli account. Un gruppo tiene anche traccia dei dispositivi che vi partecipano, con chiavi separate per la loro appartenenza MLS.

Questa distinzione permette al protocollo di associare un dispositivo a un account convalidandone al tempo stesso il ruolo in un determinato gruppo. I client verificano che l’account abbia autorizzato la chiave di appartenenza del dispositivo.

[Specifica dell’identità su GitHub](https://github.com/marmot-protocol/marmot/blob/master/foundation/identity.md)

## Gruppi e crittografia

Messaging Layer Security (MLS) gestisce lo stato della crittografia del gruppo. Entrare, uscire e inviare messaggi seguono regole condivise, così i membri possono elaborare le modifiche in modo coerente.

Marmot definisce le operazioni che si basano su MLS: creare un gruppo, invitare membri, elaborare i messaggi in arrivo e aggiornare la composizione del gruppo. Queste regole aiutano client diversi a concordare sullo stato del gruppo, anche quando gli aggiornamenti arrivano in un ordine diverso.

[Flussi dei gruppi e crittografia su GitHub](https://github.com/marmot-protocol/marmot/blob/master/protocol-core/README.md)

## Consegna dei messaggi

Per ora i client usano i relay Nostr per trasportare i messaggi cifrati. Marmot richiede che il trasporto supporti la consegna tramite più endpoint, anziché dipendere da un singolo server.

Il livello di consegna definisce dove i client pubblicano i messaggi e come i destinatari li recuperano. Trasporta i dati cifrati; l’appartenenza ai gruppi e la crittografia sono gestite dal livello superiore del protocollo. Tenere separate queste responsabilità permette di definire altri trasporti senza modificare le identità degli account.

[Specifiche del trasporto dei messaggi su GitHub](https://github.com/marmot-protocol/marmot/blob/master/transports/README.md)
