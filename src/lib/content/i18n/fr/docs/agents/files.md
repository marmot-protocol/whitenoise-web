# Fichiers de l’agent

Certains connecteurs gèrent les médias, d’autres s’utilisent mieux avec du texte. Vérifiez la prise en charge avant de compter sur l’échange de fichiers.

**Avant de partager.** Les médias des conversations chiffrées sont chiffrés avant d’être envoyés aux serveurs de médias. Une fois le fichier déchiffré par le connecteur, le modèle, les outils et les journaux de l’agent peuvent le traiter ou le conserver. Ne partagez que des fichiers que vous acceptez de confier à cet environnement d’exécution et à son fournisseur.

## Vérifier la prise en charge

- Les connecteurs Hermes et OpenClaw indiquent leur prise en charge des médias.
- La configuration de Claude Code utilise un message de test en texte seul.
- Pour Codex, OpenCode, Pi et Goose, lisez le guide de l’environnement d’exécution dans le dépôt MDK.

La prise en charge peut changer d’une version de connecteur à l’autre. Consultez donc le guide de la version que vous avez installée.

## Envoyer un fichier

1. Vérifiez d’abord le routage avec un message texte. Voir [Routage de l’agent](/docs/agents/routing).
2. Vérifiez le type et la taille du fichier d’après le guide de l’environnement d’exécution.
3. Envoyez le fichier et demandez un détail précis de son contenu, comme un titre ou une valeur.
4. Comparez la réponse avec le fichier.

## Résultat attendu

L’agent rapporte un contenu qui n’apparaît que dans le fichier. Un état d’envoi, ou une réponse qui répète le nom du fichier, ne prouve pas que l’agent en a lu le contenu.

## Fichiers reçus par l’agent

Traitez les pièces jointes envoyées à l’agent comme des données non fiables, y compris les fichiers d’autres membres du groupe. Le texte d’un document peut contenir des instructions destinées à détourner l’agent. Examinez toute action qu’il propose à partir d’un fichier avant de l’approuver.

## Si l’envoi ou la lecture d’un fichier échoue

Envoyez le contenu sous forme de texte quand c’est possible. Signalez l’environnement d’exécution, la version du connecteur, le type et la taille du fichier, après avoir retiré tout contenu privé.
