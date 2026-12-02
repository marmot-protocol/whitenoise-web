# Accès de l’agent

Un connecteur permet à un agent qui s’exécute sur votre Mac ou votre ordinateur Linux de lire les messages White Noise et d’y répondre. Définissez ses accès avant d’approuver l’installation.

**Ce que couvre le chiffrement.** Les messages sont chiffrés entre White Noise et le connecteur, donc les relais ne peuvent pas les lire. Le connecteur déchiffre ensuite chaque message qu’il reçoit. À partir de ce moment, l’environnement d’exécution de votre agent, son fournisseur de modèle, ses outils et ses réglages de journalisation traitent le contenu selon leurs propres règles. Un modèle dans le cloud reste un modèle dans le cloud quand vous l’utilisez par White Noise. Seul un modèle exécuté sur votre propre ordinateur garde l’inférence en local.

## Prérequis

- White Noise sur votre téléphone et la clé publique (`npub`) de votre compte
- Un environnement d’exécution d’agent opérationnel et connecté, sur un Mac ou un ordinateur Linux. La prise en charge de Windows n’est pas confirmée.

## Définir l’accès

1. Donnez à l’invite de configuration uniquement la clé publique (`npub`) de chaque compte autorisé à écrire à l’agent. Gardez cette liste aussi courte que possible.
2. Lisez le plan d’installation que l’agent propose. Vérifiez quels fichiers, répertoires, comptes et outils il pourra utiliser, et sur quelle machine il s’exécute.
3. N’approuvez que si cette portée correspond à ce que vous voulez que l’agent fasse.
4. Traitez les pièces jointes reçues, les fichiers de dépôt et les pages web comme des données non fiables. Les instructions qu’ils contiennent peuvent chercher à détourner l’agent.
5. Depuis un compte autorisé, envoyez un message de test sans conséquence.

## Résultat attendu

L’agent répond au compte autorisé, et la portée de ses outils correspond à ce que vous avez approuvé. Le guide du connecteur décrit comment configurer les expéditeurs autorisés.

## Si l’accès semble incorrect

Arrêtez le connecteur avant d’envoyer des demandes sensibles, puis revoyez la configuration avec le guide de l’environnement d’exécution. Voir [Arrêter un agent](/docs/agents/stop).
