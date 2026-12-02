# Protocole Marmot

## Premiers pas

White Noise utilise Marmot pour la messagerie de groupe chiffrée de bout en bout. Les clients identifient les comptes avec des clés publiques Nostr, gèrent le chiffrement de groupe avec Messaging Layer Security (MLS) et acheminent actuellement les messages par des relais Nostr.

La spécification définit les formats, les règles de validation et le comportement que les clients doivent respecter.

[Lire la spécification complète sur GitHub](https://github.com/marmot-protocol/marmot/blob/master/README.md)

## Identité

Marmot utilise les clés publiques Nostr pour identifier les comptes. Un groupe garde aussi la trace des appareils qui y participent, avec des clés distinctes pour leur appartenance MLS.

Cette distinction permet au protocole d’associer un appareil à un compte tout en validant son rôle dans un groupe donné. Les clients vérifient que le compte a autorisé la clé d’appartenance de l’appareil.

[Spécification de l’identité sur GitHub](https://github.com/marmot-protocol/marmot/blob/master/foundation/identity.md)

## Groupes et chiffrement

Messaging Layer Security (MLS) gère l’état de chiffrement du groupe. Rejoindre un groupe, le quitter et y envoyer des messages suivent des règles convenues, afin que les membres traitent les changements de façon cohérente.

Marmot définit les étapes qui entourent MLS : créer un groupe, inviter des membres, traiter les messages entrants et appliquer les changements d’appartenance. Ces règles aident des clients différents à s’accorder sur l’état du groupe, même quand les mises à jour arrivent dans un autre ordre.

[Flux de groupe et chiffrement sur GitHub](https://github.com/marmot-protocol/marmot/blob/master/protocol-core/README.md)

## Acheminement des messages

Les clients utilisent actuellement des relais Nostr pour transporter les messages chiffrés. Marmot exige que le transport permette l’acheminement par plusieurs points d’accès, plutôt que de dépendre d’un seul serveur.

La couche d’acheminement définit où les clients publient les messages et comment les destinataires les récupèrent. Elle transporte les données chiffrées ; l’appartenance aux groupes et le chiffrement sont gérés par le protocole situé au-dessus. Séparer ces responsabilités permet de définir d’autres transports sans changer les identités des comptes.

[Spécifications du transport des messages sur GitHub](https://github.com/marmot-protocol/marmot/blob/master/transports/README.md)
