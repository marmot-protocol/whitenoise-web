# Identité, clés et déconnexion

Votre profil est identifié par une paire de clés. Partagez votre **clé publique** pour que d’autres personnes puissent vous trouver et se connecter avec vous. Toute personne qui possède votre **clé privée** peut utiliser votre profil, et White Noise ne peut pas la récupérer pour vous.

Les procédures ci-dessous concernent Android et iOS. Sous Windows et Linux, utilisez [Sauvegarder et récupérer votre compte](/docs/using/recovery/linux) pour les mots de passe du coffre, les clés d’identité et les limites des sauvegardes, et [Votre profil](/docs/using/profiles/linux) pour vous déconnecter ou effacer un compte. N’utilisez pas la procédure de sauvegarde du téléphone pour récupérer un coffre Windows ou Linux. Sur macOS, utilisez [Sauvegarder et récupérer votre compte](/docs/using/recovery/macos) et [Votre profil](/docs/using/profiles/macos#sign-out).

> **Important :** Votre clé privée ne restaure que votre identité. Après un effacement, les anciens groupes, messages et médias ont disparu de cet appareil, même si vous vous reconnectez avec la même clé, et vous avez besoin de nouvelles invitations pour rejoindre à nouveau des groupes. Voir Récupération pour [Android](/docs/using/recovery/android) ou [iOS](/docs/using/recovery/ios).

## Importer une sauvegarde chiffrée

White Noise exporte les sauvegardes d’identité sous forme de chaînes NIP-49 `ncryptsec1` protégées par votre phrase secrète. Les écrans de connexion actuels exigent une clé privée déchiffrée, désignée par `nsec` dans ces guides. Avant de supprimer une identité ou les données de son application, gardez le profil existant connecté sur son appareil et gardez la sauvegarde `ncryptsec1` et sa phrase secrète à portée de main. Demandez aux mainteneurs du runtime ou de l’application une méthode de confiance pour déchiffrer NIP-49 localement, et vérifiez qu’elle produit votre `nsec` avant de supprimer quoi que ce soit. Gardez la clé et la phrase secrète sur des appareils de confiance ; évitez les convertisseurs en ligne et les envois sur le web.

## Clés d’invitation

Les clés d’invitation, aussi appelées paquets de clés, sont publiées sur vos relais pour permettre à d’autres personnes de vous ajouter à des groupes. Au moins une clé doit être publiée pour que vous receviez de nouvelles invitations. Sur iOS, activez d’abord **Outils de développement**, puis ouvrez **Outils de développement > Paquets de clés** et touchez **Publier un nouveau paquet de clés**. Sur Android, ouvrez **Paramètres** > **Aide et assistance** > **Outils de développement** > **Gestion des paquets de clés** et utilisez **Publier un nouveau paquet de clés** ; **Actualiser les Paquets de Clés** publie de nouveau le paquet de clés actuel sans le remplacer. **Supprimer le paquet de clés** publie un événement de suppression et retire ce paquet du cache local. Android liste les paquets de clés sous **Cet appareil** et **Autres paquets de clés**. Chaque paquet porte la mention **Publié** ou **Non publié**, ainsi que **Sécurité quantique** ou **Classique**. Lorsque cet appareil dispose d’un paquet de clés publié et résistant aux attaques quantiques, la ligne du profil en haut des **Paramètres** Android affiche **Prêt pour la sécurité quantique**. Sur macOS, **Outils de développement > Paquets de clés** affiche les emplacements actifs ainsi que l’historique des événements des relais et vous permet de cliquer sur **Actualiser** pour interroger les relais. Consultez le guide des groupes pour [Android](/docs/using/groups/android), [iOS](/docs/using/groups/ios) ou [macOS](/docs/using/groups/macos).

## Android : clés du profil

Ouvrez **Paramètres** > **Profil** > **Clés du profil**. L’en-tête indique si le profil utilise la **Signature locale** ou un **Signataire externe**. Il indique aussi si la session du compte est en cours d’exécution, ainsi que l’état de la connexion.

- **Clé publique** : **Copier la clé publique** copie votre clé publique.
- **Clé privée** (signature locale uniquement) : **Afficher la clé privée** révèle la clé sans la copier, et **Copier la clé privée** la copie. Accéder à la clé privée ou l’exporter demande le verrouillage d’écran ou une confirmation biométrique de votre appareil lorsqu’il y en a un de configuré. White Noise efface cette copie du presse-papiers après environ 60 secondes, sauf si vous copiez autre chose avant, et Android peut effectuer cet effacement en retard.
- Si vous vous êtes connecté avec Amber ou une application de signature à distance, c’est cette application de signature qui détient la clé privée ; gérez donc les sauvegardes à cet endroit.

### Exporter la clé privée

1. Sous **Exporter** sur l’écran **Clés du profil**, touchez **Exporter la clé privée chiffrée**.
2. Saisissez deux fois un mot de passe long et unique. L’application affiche sa robustesse, et vous avez besoin de ce mot de passe pour ouvrir le fichier chiffré.
3. Touchez **Exporter** pour enregistrer un fichier, ou **Voir la sauvegarde** pour la copier ou l’exporter. L’aperçu se masque après 30 secondes ou lorsque vous quittez l’écran.

**Exporter le nsec** ouvre **Gardez votre clé privée en sécurité**, où vous partagez ou enregistrez la clé brute dans un fichier texte non protégé. Cela expose la clé à l’application que vous choisissez. Une sauvegarde chiffrée ou un gestionnaire de mots de passe de confiance est plus sûr. Si l’export expire, revenez à Clés du profil et recommencez ; aucune donnée de clé n’a été écrite. Voir [Sauvegarder et récupérer votre compte](/docs/using/recovery/android).

### Se déconnecter

**Se déconnecter** se trouve en bas de **Paramètres** et sous **Session du compte** dans Clés du profil.


- **Ce qui reste sur cet appareil :** Vos groupes, votre historique de messages et vos brouillons de texte sont conservés. Les messages vocaux non envoyés sont supprimés. Le profil reste disponible sur cet appareil, et vous pouvez donc vous reconnecter depuis le sélecteur de compte.
- **Ce qui change :** Les notifications de ce compte s’arrêtent et les données temporaires de l’application sont effacées.
- **Retirer les clés d’invitation des relais** : Activé par défaut. Tente de les retirer pour que vous ne receviez pas de nouvelles invitations à des groupes pendant que vous êtes déconnecté. Désactivez-le pour les laisser publiées.

Si l’application indique que certaines clés d’invitation peuvent encore se trouver sur des relais, vous êtes déconnecté, mais ces clés peuvent encore être publiées.

### Se déconnecter et effacer

> **Avertissement :** Cette action supprime définitivement les messages de ce compte et ses données de chiffrement de groupe, et retire sa clé de connexion de cet appareil. Ses clés d’invitation publiées sont aussi retirées des relais. Vous pouvez vous reconnecter avec la même clé, mais les anciens groupes, messages et médias ont disparu de cet appareil. Sauvegardez d’abord votre clé privée.

1. Sous **Session du compte** dans **Clés du profil**, touchez **Se déconnecter & effacer** une fois votre clé privée sauvegardée en lieu sûr.
2. Saisissez WIPE dans le champ de confirmation, puis touchez **Effacer**.
3. L’application quitte vos groupes et retire vos clés d’invitation. Elle efface ensuite les données locales et indique combien de groupes ont été quittés et combien de clés ont été retirées.

Si le résultat est **Effacement des données locales incomplet**, certaines données peuvent rester sur l’appareil.

Pour supprimer en une seule fois tous les profils et toutes les données White Noise sur un appareil Android, consultez [Effacer toutes les données de l’application](/docs/settings/android#erase-all-app-data).

## iOS : clés du profil

Ouvrez **Paramètres > Clés du profil**. **Clé publique** n’affiche que votre npub, avec un bouton de copie. Sous **Clé privée**, **Afficher la clé privée** et **Copier la clé privée** demandent chacun une confirmation, puis révèlent ou copient la clé en clair. Cela marque définitivement la clé comme ayant été manipulée de façon non sécurisée.

Sous **Sauvegardez votre clé privée** :

- **Sauvegarder avec un mot de passe** ouvre la feuille **Clé privée chiffrée**. Saisissez un **Mot de passe** d’au moins 12 caractères et répétez-le dans **Confirmer le mot de passe**, puis touchez **Exporter** pour partager une sauvegarde ncryptsec1. Ce mot de passe est nécessaire pour ouvrir la sauvegarde, et White Noise ne le stocke jamais. Un indicateur évalue le mot de passe comme **Faible**, **Moyen** ou **Fort**, à titre indicatif. **Exporter** n’est disponible que si le mot de passe compte au moins 12 caractères et que les deux champs correspondent.
- **Sauvegarder sans mot de passe** demande **Exporter sans mot de passe ?**. Touchez **Exporter la clé** pour partager la clé en clair et la marquer définitivement comme manipulée de façon non sécurisée.

## iOS : déconnexion et suppression du profil

Les deux actions se trouvent en bas de l’écran principal des Paramètres et s’appliquent au profil actif.

- **Se déconnecter** ouvre une feuille. Avec **Effacer les données locales** désactivé, ce profil et ses données locales restent sur cet appareil, et son bouton **Se connecter** dans la liste **Prêt à se connecter** de l’écran d’accueil exige toujours sa clé privée. **Se connecter avec un autre compte** utilise une clé différente. Avec **Effacer les données locales** activé, les discussions, les médias et la clé secrète de ce profil sont effacés de cet appareil. Si vous avez des [appareils associés](/docs/settings/ios#devices), ils conservent les discussions dont ils font partie et finissent d’y retirer cet appareil, et vous quittez les autres discussions. Sans appareils associés, vous quittez vos groupes. Saisissez le nom du profil, puis touchez **Se déconnecter et supprimer les données**.
- **Supprimer le profil** est l’équivalent iOS de Se déconnecter & effacer sur Android. Il vous déconnecte et supprime définitivement de cet appareil les discussions, les médias, les brouillons, la clé secrète et les réglages locaux de ce profil. Si vous avez des [appareils associés](/docs/settings/ios#devices), ils conservent les discussions dont ils font partie et finissent d’y retirer cet appareil, et vous quittez les autres discussions. Sans appareils associés, vous quittez vos groupes. Vos autres profils ne sont pas affectés. Saisissez exactement le nom du profil pour confirmer. En cas d’échec, l’écran indique Impossible d’effacer le profil.

Quitter les discussions peut prendre jusqu’à une minute ; gardez donc White Noise ouvert jusqu’à la fin. Avec des appareils associés, vos autres appareils finissent de retirer celui-ci en 30 secondes environ. Si **Détails du nettoyage** apparaît, une partie du nettoyage n’a pas abouti et l’écran liste ce qui a été supprimé et ce qui peut rester. Si vos autres appareils n’ont pas pu être joints, ils peuvent continuer à afficher cet appareil jusqu’à ce que vous le retiriez depuis l’un d’eux.

Un autre de vos appareils peut dissocier celui-ci, qui cesse alors de recevoir les messages du profil ; voir [Appareils](/docs/settings/ios#devices). Se reconnecter à ce profil sur cet appareil affiche **Supprimer le profil dissocié ?**. **Supprimer et se connecter** efface la copie des discussions du profil présente sur cet appareil et vous reconnecte, après quoi vous pouvez associer de nouveau cet appareil.

> **Avertissement :** Après la suppression d’un profil ou l’effacement de ses données locales, vous reconnecter avec la même clé conserve votre identité, mais ne restaure ni les anciens groupes, ni les messages, ni les médias sur cet appareil. Sans autre appareil associé disposant encore de ces discussions, vous aurez besoin de nouvelles invitations à des groupes. Les messages chiffrés déjà remis aux autres membres, et les copies conservées par des relais indépendants, restent où ils sont.

> **Avertissement :** Sauvegardez la clé privée de chaque profil et vérifiez qu’une méthode de récupération locale fonctionne pour chaque sauvegarde chiffrée avant d’effacer toutes les données de l’application.

**Effacer les données de l’app** dans Confidentialité et sécurité supprime tous les profils et toutes les données locales de l’iPhone. Voir [Paramètres iOS](/docs/settings/ios).
