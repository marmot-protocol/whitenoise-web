# Médias et téléchargements

Envoyez des fichiers, des photos, des messages vocaux, des GIF et des autocollants, et choisissez où conserver vos téléchargements sur votre Mac.

Ce guide s’appuie sur le [code source macOS examiné](/docs/compatibility#macos).

## Envoyer des fichiers et des photos

Dans une discussion ouverte, vous pouvez joindre des fichiers de plusieurs façons.

- Cliquez sur **Ajouter une pièce jointe**, puis sur **Fichiers…** et choisissez les fichiers.
- Faites glisser des fichiers dans la discussion.
- Collez une image dans le champ **Message**.

Vous pouvez joindre jusqu’à 10 fichiers par message. Si un fichier dépasse la taille maximale, White Noise vous l’indique et affiche la limite. Appuyez sur Retour pour envoyer le message.

## Ouvrir et enregistrer les médias reçus

White Noise peut télécharger automatiquement les médias que vous recevez, dans la limite de **Taille maximale des téléchargements automatiques**, sous **Utilisation des données**. Les médias qui n’ont pas été téléchargés affichent **Télécharger**. Cliquez dessus pour télécharger le fichier. En cas d’échec, cliquez sur **Réessayer le téléchargement**.

**Avant d’ouvrir un fichier :** les applications, les scripts et les programmes d’installation peuvent exécuter des programmes ou modifier des réglages sur votre Mac. Dans ce cas, White Noise vous demande de confirmer l’ouverture et propose **Ouvrir quand même**. N’ouvrez un fichier que si vous faites confiance à la personne qui vous l’a envoyé et que vous vous attendiez à le recevoir.

- Cliquez sur une photo pour l’afficher. Utilisez **Image précédente** et **Image suivante** pour parcourir les photos de la discussion et **Enregistrer sous…** pour en enregistrer une copie.
- Cliquez sur un fichier pour l’ouvrir. Une fois le téléchargement terminé, la notification propose **Afficher dans le Finder**.

Pour voir tout ce qui a été partagé dans une discussion, ouvrez ses informations avec Contrôle-Commande-I, puis cliquez sur **Voir les médias partagés**. Deux onglets sont disponibles : **Médias** et **Fichiers**.

## Messages vocaux

Cliquez sur **Message vocal** à côté du champ **Message** pour enregistrer. Cliquez sur **Terminer l’enregistrement**, réécoutez le message si vous le souhaitez, puis cliquez sur **Envoyer**. Pour effacer l’enregistrement, cliquez sur **Supprimer l’enregistrement**.

Pour accélérer l’écoute d’un message vocal reçu, utilisez **Vitesse de lecture**. Lorsqu’un message vocal se termine, White Noise lit automatiquement le message vocal consécutif suivant dans la conversation. Cliquez sur **Transcrire** pour le convertir en texte sur ce Mac. La première fois, vous devrez peut-être cliquer sur **Télécharger le modèle vocal**. Les boutons **Afficher la transcription** et **Masquer la transcription** permettent d’afficher ou de masquer le texte.

## GIF

Les versions DMG directes incluent la recherche de GIF. Si vous compilez l’application à partir du code source, la recherche de GIF nécessite une clé d’API GIPHY issue de l’étape de configuration facultative dans les [instructions de compilation pour Mac](https://github.com/marmot-protocol/whitenoise-mac/blob/master/README.md#building-and-running).

**Avant de faire une recherche :** votre recherche et votre adresse IP sont envoyées à GIPHY. Ouvrir un GIF reçu établit également une connexion avec GIPHY.

Choisissez **Ajouter une pièce jointe > GIF**, utilisez **Rechercher sur GIPHY**, puis cliquez sur un GIF pour l’envoyer. Si le chargement automatique est désactivé dans les [paramètres de confidentialité et de sécurité](/docs/using/privacy/macos#remote-content), les GIF reçus affichent **Charger le GIF** jusqu’à ce que vous cliquiez dessus.

## Autocollants

**Avant d’ajouter un pack :** les packs d’autocollants sont publics. White Noise ne les vérifie pas. Les packs que vous avez installés sont répertoriés publiquement sur vos relais. Les autocollants se chargent depuis des serveurs choisis par les auteurs des packs. Ces serveurs peuvent voir votre adresse IP.

1. Choisissez **Ajouter une pièce jointe > Autocollants**. Si vous n’avez installé aucun pack, cliquez sur **Parcourir les packs d’autocollants**.
2. Sous **Packs d’autocollants**, choisissez un pack dans **Découvrir** et cliquez sur **Ajouter**. Vous pouvez aussi coller un lien Sonar vers un pack d’autocollants ou une adresse naddr dans **Ajouter par lien**, puis cliquer sur **Ouvrir le lien**.
3. Cliquez sur un autocollant pour l’envoyer.

Vos packs apparaissent sous **Installés**. Cliquez sur **Supprimer** pour désinstaller un pack ou sur **Copier le lien** pour copier un lien permettant à d’autres personnes de l’ajouter. Si le chargement automatique est désactivé, les autocollants reçus de packs que vous n’avez pas installés affichent **Cliquez pour charger l’autocollant**.

## Émojis personnalisés

Choisissez **Ajouter une pièce jointe > Emoji personnalisés** pour accéder aux ensembles d’émojis. Dans **Jeux d’emojis**, installez un ensemble depuis **Découvrir**, sous **De votre liste d’emojis**, ou collez son adresse dans **Ajouter par lien**. **Supprimer** retire les émojis de cet ensemble du sélecteur. Les messages déjà envoyés les conservent.

## Emplacement des téléchargements et stockage

Ces réglages s’appliquent au profil actuel. Ouvrez les paramètres, puis **Utilisation des données**.

- **Enregistrer les téléchargements dans** affiche le dossier. Cliquez sur **Changer de dossier…** pour en choisir un autre, ou activez **Toujours demander où enregistrer**.
- **Limite de stockage des téléchargements**, **Conserver de l’espace libre** et **Taille maximale des téléchargements automatiques** définissent la quantité de fichiers que White Noise conserve. Si l’espace est plein, les téléchargements sont suspendus et les fichiers existants sont conservés.
- **Gérer le stockage** répertorie les **Pièces jointes les plus volumineuses** et propose **Supprimer les anciennes pièces jointes**. Pour une discussion en particulier, utilisez **Supprimer toutes les pièces jointes…**. Les pièces jointes supprimées restent dans leurs messages et peuvent être téléchargées à nouveau tant qu’elles sont disponibles.
- **Cache des médias** conserve des copies chiffrées des pièces jointes sur ce Mac. **Vider le cache…** les supprime sans effacer les comptes, messages, brouillons ni réglages. Les caches des médias partagés et des aperçus de liens chiffrés sont également vidés lorsque vous vous déconnectez, dissociez ou supprimez un compte.

<figure><a href="/docs/macos/data-usage.svg"><img src="/docs/macos/data-usage.svg" alt="Paramètres Utilisation des données dans White Noise pour macOS affichant le dossier de téléchargement, les limites de stockage, Gérer le stockage et Cache des médias." loading="lazy" width="760" height="672" /></a><figcaption class="type-small">Utilisation des données contrôle les dossiers de téléchargement, les limites de stockage, Gérer le stockage et le Cache des médias chiffré. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

## Voir aussi

- [Messages](/docs/using/messages/macos)
- [Paramètres de confidentialité et de sécurité](/docs/using/privacy/macos)
- [Paramètres macOS](/docs/settings/macos)
