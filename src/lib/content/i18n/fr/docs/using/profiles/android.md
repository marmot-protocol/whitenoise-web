# Votre profil

Votre profil est la façon dont les gens vous reconnaissent dans White Noise. L’écran **Profil** affiche l’avis **Le profil est public**, ce qui signifie que tout le monde sur le réseau peut voir les informations de votre profil ; n’ajoutez donc que des détails que vous acceptez de publier.

## Modifier vos informations

1. Allez dans **Paramètres** > **Profil** > **Profil**, ou touchez votre avatar dans **Paramètres**, puis touchez **Modifier**.
2. Mettez à jour l’un de ces champs :
   - **Nom** : votre nom affiché. Touchez **Restaurer le nom enregistré** pour récupérer le dernier nom enregistré.
   - **Adresse NIP-05** : une adresse Nostr de la forme name@domain.
   - **Adresse Lightning** : par exemple you@walletprovider.com. White Noise affiche **Vérification…** pendant qu’il confirme l’adresse.
   - **À propos** : une courte biographie.
3. Touchez **Enregistrer**.

Résultat attendu : **Enregistrement du profil…** apparaît pendant que White Noise publie vos modifications. Une adresse NIP-05 confirmée affiche **Adresse Nostr vérifiée**.

## Ajouter une photo ou une bannière

1. Touchez **Ajouter une photo** ou **Ajouter une bannière**. Si vous en avez déjà une, touchez **Changer la photo** ou **Changer la bannière**.
2. Choisissez **Choisir dans les photos** ou **Choisir dans les fichiers** pour utiliser une image de votre appareil, ou **Rechercher une image sur le Web**. Les liens vers des images doivent être des URL HTTPS publiques.
3. Pour retirer une image de votre profil, choisissez **Supprimer la photo** ou **Supprimer la bannière**.

**Envoi…** reste affiché jusqu’à ce que l’image soit enregistrée.

> **Confidentialité :** avant de toucher **Rechercher une image sur le Web**, sachez que votre recherche part vers un service de recherche d’images, et que le chargement des résultats contacte les sites qui les hébergent. Ces services reçoivent la requête et votre adresse IP, comme le décrit la politique de confidentialité de White Noise. Choisir une image de votre appareil évite cet échange.

Les photos de profil et les bannières sont publiques. En supprimer une met à jour votre profil, mais des copies peuvent subsister sur les serveurs indépendants qui l’ont stockée ou relayée.

## Vérifier l’état du profil

White Noise affiche **Configurez votre profil** tant que vous n’avez pas ajouté de nom. Ensuite, il affiche **Profil prêt** ou **Profil prêt · Des informations facultatives peuvent être ajoutées**. Touchez **Détails** pour la liste de contrôle, où **Nom affiché** est marqué **Recommandé** et les autres éléments (**Photo de profil**, **Biographie**, **Bannière**, **Adresse NIP-05**, **Adresse Lightning**) portent la mention **Facultatif**.

## Partager votre profil

<figure><a href="/docs/android/share-qr.svg"><img src="/docs/android/share-qr.svg" alt="Écran Partager et connecter avec Partager l’URL du profil, Partager l’image du profil et Enregistrer dans la galerie au-dessus d’un exemple de code QR de profil et de Scanner le code QR." loading="lazy" width="360" height="780" /></a><figcaption class="type-small">Partager et connecter affiche le code QR de votre profil. Son menu de partage permet de partager un lien de profil ou une image, ou d’enregistrer l’image dans votre galerie. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

Touchez la ligne de votre profil en haut des **Paramètres** pour ouvrir **Partager et connecter**.

- Laissez quelqu’un scanner votre **Code QR du profil**.
- Touchez votre clé publique abrégée pour la copier, ou touchez **Copier la clé publique**. White Noise affiche **Copié**.
- Touchez **Partager et connecter**, puis **Partager l’URL du profil** ou **Partager l’image du profil**. L’image indique *Sur White Noise ? Écrivez-moi ici.*
- Touchez **Enregistrer dans la galerie** pour conserver l’image. Résultat attendu : **Enregistré dans la galerie**.
- Touchez **Scanner le code QR** pour scanner le code de profil de quelqu’un d’autre.

Pour montrer votre code sans quitter la discussion, activez **Retourner pour afficher le code QR** dans **Paramètres** > **Discussions** > **Actions de balayage**. En laissant White Noise ouvert, tenez votre téléphone à la verticale, puis inclinez-le en éloignant de vous son bord supérieur jusqu’à ce que l’écran soit face à votre ami. Gardez cette position un instant. Revenez en arrière pour retrouver votre discussion.

## Changer de profil ou en ajouter

Dans **Paramètres**, touchez **Ajouter un profil** si cet appareil a un seul profil, ou **Changer de profil** s’il en a plusieurs. **Changer de profil** vous permet de sélectionner un autre profil connecté ou d’en ajouter un. Lorsque vous ajoutez un profil, touchez **Connexion** pour utiliser une clé privée, Amber ou une application de signature à distance, ou **S'inscrire** pour créer une identité. Consultez [Installer et configurer White Noise](/docs/get-started/install/android) pour le détail des étapes.

<figure><a href="/docs/android/add-profile.svg"><img src="/docs/android/add-profile.svg" alt="Choix d’ajout de profil pour se connecter ou créer une nouvelle identité." loading="lazy" width="360" height="160" /></a><figcaption class="type-small">Ajouter un autre profil propose les mêmes choix Connexion et S'inscrire. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

Si la création de l’identité ou la connexion avec Amber échoue, recommencez l’étape. Lorsqu’Amber demande une approbation, approuvez la demande pour que la connexion puisse se terminer.

**Se déconnecter** se trouve en bas de **Paramètres** et sous **Paramètres** > **Profil** > **Clés du profil**. Se déconnecter conserve vos groupes, votre historique et vos brouillons de texte sur cet appareil ; les messages vocaux non envoyés sont supprimés. Pour les clés, la déconnexion et ce que **Se déconnecter & effacer** supprime, consultez [Récupérer et sauvegarder vos clés](/docs/using/recovery/android) et [Réglages d’identité](/docs/settings/identity).

## Résoudre les problèmes courants

- Si votre profil ne s’enregistre pas, vérifiez chaque champ et touchez de nouveau **Enregistrer**. Les adresses NIP-05 et Lightning ont la forme name@example.com.
- Si une adresse Lightning ne se résout pas, corrigez l’orthographe. Lorsque White Noise signale un problème réseau, reconnectez-vous et enregistrez de nouveau.
- Si l’envoi ou la préparation d’une image échoue, réessayez ou choisissez une autre image.
- Si un code scanné est rejeté parce qu’il ne correspond pas à un profil White Noise, demandez à votre ami de vous montrer le code affiché sur son écran **Partager et connecter**.

## Voir aussi

- [Réglages d’identité](/docs/settings/identity)
- [Contacts sur Android](/docs/using/contacts/android)
- [Votre profil sur iOS](/docs/using/profiles/ios)
