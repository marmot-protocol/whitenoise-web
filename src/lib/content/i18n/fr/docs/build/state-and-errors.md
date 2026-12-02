# État et erreurs

Un client Marmot stocke un état local pour que les conversations puissent continuer après un redémarrage. Cet état contient les données de groupe MLS dont votre client a besoin pour déchiffrer et envoyer des messages : manipulez-le avec soin quand quelque chose ne va pas.

## Ce que signifie l’état local

- La clé d’identité identifie le compte. À elle seule, elle ne peut pas restaurer l’historique des messages ni l’état des groupes MLS.
- Effacer le stockage ou réinstaller peut supprimer définitivement des conversations de cet appareil. N’en faites pas une première étape de dépannage.
- Les modifications de groupe peuvent arriver dans le désordre. Traitez-les avec les opérations de groupe et de message de la bibliothèque, afin que votre état reste cohérent avec celui des autres membres.

## Suivre les états séparément

Indiquez séparément l’état d’envoi local et l’état côté destinataire. Quand un relais accepte un événement, cela montre que votre client l’a publié. Cela ne montre pas que le destinataire l’a reçu, déchiffré ou lu. Les notifications push dépendent de l’autorisation du système et des conditions d’arrière-plan, elles ne peuvent donc pas non plus prouver la remise.

## Diagnostiquer une erreur

1. Avant toute modification, enregistrez la demande exacte, le texte de l’erreur, ainsi que la version et le commit de la bibliothèque.
2. Déterminez quelle couche a échoué : identité, invitation, traitement du groupe, stockage ou transport.
3. Pour les erreurs de transport, vérifiez si les relais sont joignables. Les relais, les VPN et les fournisseurs d’accès peuvent tous bloquer le trafic.
4. Si vous ne savez pas si quelque chose a atteint le réseau, comme un message ou une modification de groupe, confirmez-le d’abord. Vérifiez les relais ou demandez au destinataire.
5. Ne réessayez qu’une fois sûr que la tentative précédente a échoué. Des envois en double à l’aveugle peuvent provoquer des messages répétés ou des modifications de groupe contradictoires.

## Journaux et captures d’écran

Les journaux peuvent contenir les identifiants et le contenu d’autres personnes. Avant de partager un journal, masquez les clés des interlocuteurs, les identifiants de groupes et de messages, et le texte des messages. N’incluez jamais de clés privées.

## Faire remonter le problème

Si l’état semble toujours incohérent, ouvrez un ticket dans le dépôt de la bibliothèque avec les informations que vous avez enregistrées. Demandez aux mainteneurs avant de supprimer des données locales.
