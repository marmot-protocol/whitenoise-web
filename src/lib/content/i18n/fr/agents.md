# Écrivez à votre agent depuis votre téléphone

## Premiers pas

Loin de votre bureau, ouvrez la conversation White Noise dans laquelle vous avez lancé une tâche et demandez où elle en est. L’agent fonctionne avec les outils et les comptes que vous avez configurés sur votre ordinateur. Il peut installer le connecteur une fois que vous avez examiné et approuvé les modifications proposées.

Il vous faut White Noise sur votre téléphone, un environnement d’exécution d’agent opérationnel sur votre Mac ou votre ordinateur Linux, et la clé publique (`npub`) de votre compte White Noise.

1. Choisissez votre agent ci-dessous. Copiez son invite de configuration et collez-la dans cet agent, sur votre ordinateur.
2. Donnez à l’agent la clé publique (`npub`) de votre compte White Noise quand il la demande. Examinez les modifications proposées et approuvez l’installation quand vous êtes prêt.
3. Une fois la configuration terminée, ouvrez Nouveau message dans White Noise et ajoutez la clé publique de l’agent. Envoyez un message de test sans conséquence et vérifiez que vous recevez une réponse.

Vous pouvez aussi suivre les guides de configuration manuelle indiqués plus bas.

[Documentation complète de configuration sur GitHub](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#installing-an-agent)

## Hermes

Utilisez ce connecteur si vous faites déjà fonctionner Hermes. Il ajoute White Noise à la passerelle Hermes, avec prise en charge des messages, des réactions, des médias et des aperçus en direct.

Installez le plugin Marmot, suivez les instructions de redémarrage de la passerelle, puis ajoutez l’agent dans White Noise.

```agent-setup
Connect this Hermes installation to White Noise through Marmot. Read the current connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, install and verify the connector, then reply with your agent public key.
```

[Documentation complète de Hermes sur GitHub](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#hermes-and-openclaw)

## OpenClaw

Utilisez ce connecteur si vous faites déjà fonctionner OpenClaw. Il ajoute White Noise comme canal à votre passerelle existante, avec prise en charge des messages, des médias et des aperçus en direct.

Installez le plugin de canal et redémarrez la passerelle quand l’outil vous le demande. Invitez ensuite l’agent dans votre conversation.

```agent-setup
Connect this OpenClaw instance to White Noise through Marmot. Read the current connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, install and verify the connector, then reply with your agent public key.
```

[Documentation complète de OpenClaw sur GitHub](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#hermes-and-openclaw)

## Codex

Utilisez ce connecteur pour travailler avec Codex via White Noise. Codex doit déjà être installé et connecté sur l’ordinateur qui exécute le connecteur.

Une fois la configuration terminée, ajoutez l’agent dans White Noise. Vous pouvez choisir un répertoire de travail en envoyant un message contenant son chemin, par exemple `/path/to/project`.

```agent-setup
Connect this Codex setup to White Noise through Marmot. Read the Codex harness guide at https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses and the connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Confirm that Codex CLI is installed and authenticated. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, use the documented verified installation flow, reply with your agent public key, and ask me to send a test message.
```

[Documentation complète de Codex sur GitHub](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses)

## Claude

Utilisez ce connecteur pour travailler avec Claude Code via White Noise. Il vous faut Claude Code 2.1.0 ou une version plus récente, installé et connecté sur votre Mac ou votre ordinateur Linux.

Une fois la configuration terminée, ajoutez l’agent dans White Noise. Choisissez un répertoire de projet de confiance dans votre dossier personnel, puis envoyez un message de test en texte seul.

```agent-setup
Connect this Claude Code setup to White Noise through Marmot. Read the Claude harness guide at https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses and the connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Confirm that Claude Code 2.1.0 or newer is installed and authenticated. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, use the documented verified installation flow, reply with your agent public key, and ask me to send a text-only test message.
```

[Documentation complète de Claude sur GitHub](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses)

## OpenCode

Utilisez ce connecteur pour travailler avec OpenCode via White Noise. OpenCode doit être installé et fonctionner avant que vous installiez le connecteur.

Ajoutez l’agent dans White Noise et choisissez le répertoire de projet dans lequel vous voulez qu’il travaille.

```agent-setup
Connect this OpenCode setup to White Noise through Marmot. Read the current connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, install and verify the connector, then reply with your agent public key.
```

[Documentation complète de OpenCode sur GitHub](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses)

## Pi

Utilisez ce connecteur pour travailler avec Pi via White Noise. Pi doit déjà être installé et connecté sur l’ordinateur qui exécute le connecteur.

Une fois la configuration terminée, ajoutez l’agent dans White Noise et envoyez un message de test depuis le compte que vous avez autorisé.

```agent-setup
Connect this Pi setup to White Noise through Marmot. Read the Pi harness guide at https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses and the connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Confirm that Pi is installed and authenticated. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, use the documented verified installation flow, reply with your agent public key, and ask me to send a test message.
```

[Documentation complète de Pi sur GitHub](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses)

## Goose

Utilisez ce connecteur pour travailler avec Goose via White Noise. Il vous faut Goose CLI 1.53.0 ou une version plus récente, installé et configuré avec un fournisseur de modèle sur l’ordinateur qui exécute le connecteur.

Une fois la configuration terminée, ajoutez l’agent dans White Noise et envoyez un message de test depuis le compte que vous avez autorisé.

```agent-setup
Connect this Goose setup to White Noise through Marmot. Read the Goose harness guide at https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses and the connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Confirm that Goose CLI 1.53.0 or newer is installed and configured with a provider. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, use the documented verified installation flow, reply with your agent public key, and ask me to send a test message.
```

[Documentation complète de Goose sur GitHub](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses)
