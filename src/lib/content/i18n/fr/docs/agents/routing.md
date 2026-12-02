# Routage de l’agent

Avant de demander à un agent de modifier des fichiers ou d’agir pour vous, vérifiez où arrivent vos messages. Si le répertoire du projet ou le compte est incorrect, l’agent risque de travailler au mauvais endroit.

## Prérequis

- Un connecteur installé et approuvé pour votre compte
- La clé publique de l’agent, ajoutée par Nouveau message dans White Noise

## Vérifier la route

1. Ouvrez la conversation avec l’agent depuis le compte que vous avez autorisé pendant la configuration.
2. Choisissez l’emplacement de travail. Avec Codex, envoyez un message contenant le chemin du répertoire, par exemple `/path/to/project`. Avec Claude Code, choisissez un répertoire de projet de confiance dans votre dossier personnel. Avec OpenCode, choisissez le répertoire de projet que vous voulez qu’il utilise. Les autres environnements d’exécution suivent leur propre guide.
3. Envoyez une demande de test sans conséquence, puis vérifiez la réponse. Demandez par exemple à l’agent quel environnement d’exécution et quel répertoire il utilise. La configuration de Claude Code demande un message de test en texte seul.
4. Comparez la réponse avec ce que vous attendez : environnement d’exécution, ordinateur, conversation et projet.
5. Recommencez la vérification après avoir changé de répertoire, de conversation, de compte ou de réglages du connecteur.

## Résultat attendu

L’agent répond dans la même conversation et indique l’environnement d’exécution et le projet que vous avez choisis.

## Si la route est incorrecte

- Cessez d’envoyer des demandes de tâches tant que la route n’est pas corrigée.
- Gardez chaque conversation et chaque projet séparés. Réutiliser l’environnement d’un autre groupe comme solution de contournement peut exposer les fichiers ou le contexte de ce groupe à des personnes qui ne devraient pas y avoir accès.
- Revérifiez la configuration d’après le guide de l’environnement d’exécution dans le dépôt MDK.
- Si les réponses n’arrivent jamais, suivez [Récupérer un agent](/docs/agents/recovery).
