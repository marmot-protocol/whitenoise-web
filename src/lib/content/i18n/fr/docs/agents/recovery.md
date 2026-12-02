# Récupérer un agent

Quand un agent cesse de répondre ou échoue en pleine tâche, une action a peut-être déjà eu lieu. Découvrez ce qui s’est passé avant de réessayer.

**Avant de réessayer.** Répéter une demande peut répéter ses effets, comme un second commit, un second message ou un second achat. Confirmez d’abord le résultat de la première tentative.

## Diagnostiquer

1. Enregistrez la demande exacte que vous avez envoyée, l’heure et toute erreur affichée par l’agent ou le connecteur.
2. Distinguez l’état de White Noise de l’activité de l’agent. L’état d’envoi affiché sur votre téléphone est local. Il ne confirme pas que le connecteur a reçu le message.
3. Sur l’ordinateur, vérifiez que l’environnement d’exécution de l’agent fonctionne et qu’il est toujours connecté.
4. Si vous utilisez Hermes ou OpenClaw, confirmez que la passerelle a été redémarrée comme l’indique le guide après l’installation ou après des modifications.
5. Vérifiez directement les effets externes : les fichiers du projet, le dépôt ou le service que l’agent utilisait.
6. Vérifiez votre réseau. Un relais, un VPN ou un fournisseur peut bloquer ou retarder le trafic.

## Réessayer en toute sécurité

1. Notez ce qui a abouti et ce qui n’a pas abouti.
2. Envoyez un message de test sans conséquence et attendez une réponse. Voir [Routage de l’agent](/docs/agents/routing).
3. Ne demandez que les étapes restantes, en indiquant ce qui est déjà fait.

## Résultat attendu

L’agent répond au message de test, et le travail restant se termine sans doublons.

## Faire remonter le problème

Si le connecteur échoue toujours, suivez le dépannage du guide de l’environnement d’exécution dans le dépôt MDK. Évitez de réinstaller ou d’effacer l’état comme première mesure. Signalez le problème avec les erreurs que vous avez enregistrées, après avoir retiré tout contenu privé.
