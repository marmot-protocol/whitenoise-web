# Sauvegarder et récupérer votre compte

Votre clé privée (nsec) est ce qui vous permet de revenir dans ce profil. Sauvegardez-la avant de vous déconnecter, de supprimer le profil ou de passer à un autre iPhone.

## Ce que restaure une sauvegarde de clé

Une sauvegarde de clé privée restaure votre identité : votre profil et la possibilité de vous connecter en tant que vous-même. L’historique des messages et l’état du chiffrement de groupe (MLS) se trouvent sur l’appareil où ils ont été créés et ne font pas partie de la sauvegarde. Si vous passez à un nouvel iPhone avec seulement votre clé, votre identité vous suit et vos conversations restent sur l’ancien appareil. Tant que l’ancien appareil est encore connecté à ce profil dans White Noise, vous pouvez y [associer le nouvel iPhone](/docs/get-started/install/ios#link-this-iphone) pour y transférer vos discussions. Les discussions qui nécessitent une mise à jour s’activent dès que tout le monde a mis à jour White Noise. Sans appareil associé, demandez aux membres de vous réinviter pour rejoindre à nouveau des groupes.

<figure><a href="/docs/ios/devices.svg"><img src="/docs/ios/devices.svg" alt="Paramètres Appareils montrant Ajouter un nouvel appareil, Associer à un autre appareil, Connexions à examiner et Device Group Repair." loading="lazy" width="1206" height="2200" /></a><figcaption class="type-small">Paramètres &gt; Appareils gère les appareils associés et les connexions non reconnues. Aucun appareil n’a été associé pendant la capture. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

## Import d’une sauvegarde chiffrée

White Noise exporte les sauvegardes d’identité sous forme de chaînes NIP-49 `ncryptsec1` protégées par votre phrase secrète. Les écrans de connexion actuels exigent une clé privée déchiffrée, indiquée par `nsec` dans ces guides. Avant de supprimer une identité ou les données de son application, gardez le profil existant connecté sur son appareil et gardez la sauvegarde `ncryptsec1` et sa phrase secrète à disposition. Demandez aux mainteneurs du runtime ou de l’application une méthode de confiance pour déchiffrer NIP-49 localement, et vérifiez qu’elle produit votre `nsec` avant de supprimer quoi que ce soit. Gardez la clé et la phrase secrète sur des appareils de confiance ; évitez les convertisseurs en ligne et les envois sur le web.

## Sauvegarder votre clé privée

Ouvrez **Paramètres > Clés du profil**. Sous **Sauvegardez votre clé privée**, choisissez comment sauvegarder.

**Avec un mot de passe (recommandé)**

1. Touchez **Sauvegarder avec un mot de passe**.
2. Dans la fenêtre **Clé privée chiffrée**, saisissez un mot de passe dans **Mot de passe**, puis répétez-le dans **Confirmer le mot de passe**, puis touchez **Exporter**.
3. Le menu de partage s’ouvre avec votre sauvegarde chiffrée sous forme de texte ncryptsec1. Choisissez une destination sûre, comme un gestionnaire de mots de passe, et terminez-y l’enregistrement.

Résultat attendu : le texte ncryptsec1 est stocké à l’endroit que vous avez choisi. **Exporter** transmet simplement le texte au menu de partage. Ouvrez ensuite la destination choisie et vérifiez que la sauvegarde s’y trouve. White Noise ne stocke jamais le mot de passe. Il doit comporter au moins 12 caractères, et **Exporter** reste désactivé tant que les deux champs ne correspondent pas. Un indicateur **Faible**, **Moyen** ou **Fort** apparaît pendant la saisie ; il ne donne qu’une indication approximative. Conservez le mot de passe en lieu sûr, séparément de la sauvegarde, car vous avez besoin des deux pour restaurer.

**Sans mot de passe**

> **Avertissement :** **Sauvegarder sans mot de passe** révèle votre clé privée en clair et la marque définitivement comme traitée de manière non sécurisée. Quiconque possède la clé exportée peut utiliser votre profil. Utilisez la sauvegarde avec mot de passe, sauf si vous avez besoin du nsec brut.

Touchez **Sauvegarder sans mot de passe**, puis confirmez **Exporter sans mot de passe ?** avec **Exporter la clé**. Le menu de partage s’ouvre avec votre nsec.

Clés du profil affiche votre **Clé publique** sous forme de npub. Partagez-la pour que les gens puissent vous trouver et se connecter avec vous. La ligne **Clé privée** propose **Afficher la clé privée** et **Copier la clé privée**. Chacune vous demande d’abord de confirmer, et chacune révèle la clé en clair et la marque comme traitée de manière non sécurisée ; ne les utilisez donc que lorsque c’est nécessaire. Si un profil ne peut pas exporter sa clé privée, l’écran indique **Ce compte ne peut pas exporter de clé privée.**

## Se connecter avec votre clé

1. Sur l’écran **Se connecter**, collez votre clé dans **Clé privée**. Elle commence par nsec.
2. Touchez **Se connecter**.

Si l’application signale la clé comme invalide, vérifiez que vous avez copié la clé entière, puis réessayez.

### Si la configuration a été interrompue

Deux actions de récupération peuvent apparaître ici, et elles fonctionnent différemment :

- **Récupérer l’identité** couvre un cas hérité : une connexion précédente qui s’est arrêtée avant la fin de la configuration. Elle supprime cette configuration locale incomplète et réessaie. Un paquet de clés (KeyPackage) issu de la tentative échouée peut rester publié sur les relais.
- **Récupérer la configuration** apparaît sur l’écran **Récupération de connexion** lorsque White Noise ne peut pas restaurer la configuration de connexion enregistrée d’un profil. Elle déconnecte le profil et réinitialise sa configuration. Les données sur les relais restent inchangées. Touchez ensuite **Se connecter** pour ce profil et saisissez sa clé privée pour démarrer une nouvelle configuration.

L’écran **Récupération de connexion** propose aussi **Supprimer le profil de cet appareil**. Il supprime la clé enregistrée et les discussions locales de ce profil. Les données publiées restent sur les relais ; conservez donc votre clé privée pour vous reconnecter plus tard.

## Se déconnecter

Dans Paramètres, touchez **Se déconnecter**. Laissez **Effacer les données locales** désactivé et touchez **Se déconnecter** pour conserver ce profil et ses discussions sur cet appareil. Ensuite, le profil apparaît sous **Prêt à se connecter**, et son bouton **Se connecter** demande toujours la clé privée. Touchez **Se connecter avec un autre compte** pour utiliser une autre clé. Si vous activez **Effacer les données locales**, les discussions, les médias et la clé secrète de ce profil sont effacés de cet appareil. Sauvegardez donc d’abord votre clé. Si ce profil a d’autres appareils associés, ils conservent les discussions dont ils font partie et finissent d’y retirer cet appareil, et vous quittez les autres discussions. Quitter des discussions peut prendre jusqu’à une minute. Il faut environ 30 secondes à vos autres appareils associés pour retirer cet appareil de leurs discussions. Gardez White Noise ouvert jusqu’à la fin du nettoyage. Si **Détails du nettoyage** apparaît, une partie du nettoyage a échoué. Cet écran indique ce qui peut subsister. Sa section **Vos autres appareils** indique si vos autres appareils n’ont pas pu être joints. Ils peuvent continuer à afficher cet appareil jusqu’à ce que vous le retiriez depuis l’un d’eux.

## Supprimer un profil

> **Avertissement :** **Supprimer le profil** vous déconnecte et supprime définitivement les données de ce profil de cet appareil. Se reconnecter avec une clé secrète enregistrée ne conserve que la même identité Nostr : les discussions et les médias supprimés ne seront pas restaurés, et vous aurez besoin de nouvelles invitations pour rejoindre des groupes. Les messages et les informations de profil détenus par d’autres personnes ou par des relais indépendants peuvent subsister.

1. Sauvegardez votre clé privée et vérifiez que la sauvegarde est enregistrée.
2. Dans Paramètres, touchez **Supprimer le profil**.
3. Examinez le récapitulatif de ce qui est supprimé.
4. Sous **Nom du profil**, saisissez exactement le nom du profil, puis touchez **Supprimer le profil**. Cela peut prendre jusqu’à une minute ; gardez donc White Noise ouvert.

Résultat attendu : le profil est déconnecté et ses données locales sont supprimées de cet iPhone. Si **Détails du nettoyage** apparaît, une partie du nettoyage a échoué. Cet écran indique ce qui peut subsister.

Si ce profil a d’autres appareils associés, l’avertissement l’indique : ces appareils conservent les discussions dont ils font partie et finissent d’y retirer celui-ci.

## Quand un autre appareil dissocie celui-ci

Si un autre de vos appareils retire cet iPhone, White Noise affiche **Appareil dissocié**. Cet iPhone est déconnecté de ce profil et ne reçoit plus ses messages. **Supprimer de cet appareil** supprime le profil et ses discussions de cet iPhone. Touchez-le pour les supprimer, ou **Plus tard** pour conserver la copie locale pour l’instant.

Si vous vous reconnectez plus tard avec la même clé, White Noise demande **Supprimer le profil dissocié ?** La suppression efface la copie des discussions du profil présente sur cet appareil. Touchez **Supprimer et se connecter** pour continuer, puis [associez de nouveau cet iPhone](/docs/get-started/install/ios#link-this-iphone) si vous voulez retrouver vos discussions ici. Touchez **Annuler** pour arrêter.

Pour supprimer en une fois tous les profils et toutes les données de White Noise, utilisez **Effacer les données de l’app**, décrit dans les paramètres de confidentialité et de sécurité.

## Voir aussi

- [Paramètres de confidentialité et de sécurité](/docs/using/privacy/ios)
