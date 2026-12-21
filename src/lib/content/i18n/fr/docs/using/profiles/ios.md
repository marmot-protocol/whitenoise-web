# Votre profil

Votre profil contient votre nom, votre adresse Nostr vérifiée et une courte biographie. Les gens voient ces informations lorsqu’ils vous trouvent ou discutent avec vous ; considérez-les donc comme publiques.

<figure><a href="/docs/ios/profile.svg"><img src="/docs/ios/profile.svg" alt="Profil d’Emerald Flounder avec Nom, Adresse Nostr vérifiée vide et À propos vide." loading="lazy" width="1206" height="2100" /></a><figcaption class="type-small">L’écran Profil affiche vos informations publiques. Cet exemple utilise un nom fictif. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

## Modifier vos informations

1. Ouvrez **Profil** et touchez **Modifier**.
2. Mettez à jour **Nom**, **Adresse Nostr vérifiée** (une adresse du type name@example.com) et **À propos**.
3. Touchez **Terminé** pour enregistrer vos modifications, ou touchez **Annuler** pour les abandonner.

<figure><a href="/docs/ios/edit-profile.svg"><img src="/docs/ios/edit-profile.svg" alt="Formulaire de profil modifiable avec Annuler, Terminé, Ajouter une photo et l’avis de profil public." loading="lazy" width="1206" height="2340" /></a><figcaption class="type-small">Modifiez vos informations publiques, puis choisissez Terminé pour enregistrer ou Annuler pour abandonner. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

Résultat attendu : l’écran Profil affiche vos informations mises à jour. Si White Noise signale **Impossible d’enregistrer votre profil**, vérifiez votre connexion et touchez **Réessayer**. S’il signale **Impossible de charger votre profil**, touchez **Réessayer** pour le charger de nouveau.

## Partager votre profil

1. Dans **Paramètres**, touchez la carte de profil en haut (votre image et votre nom, avec une icône de QR code) pour ouvrir **Partager et se connecter**.
2. Utilisez le sélecteur **Mode** pour passer de **Partager** à **Se connecter**. Dans **Partager**, votre QR code apparaît avec la légende **Scannez pour vous connecter.**
3. Touchez le bouton **Partager le profil** en haut à droite, puis choisissez **Partager l’URL du profil** ou **Partager l’image du profil**.

<figure><a href="/docs/ios/share-profile.svg"><img src="/docs/ios/share-profile.svg" alt="Onglet Partager avec le npub public du profil synthétique et le QR code Scannez pour vous connecter." loading="lazy" width="1206" height="2340" /></a><figcaption class="type-small">Montrez le QR code de votre profil public pour vous connecter. L’identité illustrée n’est qu’un exemple. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

Un indicateur de progression apparaît pendant que White Noise prépare l’image du profil. Si le partage échoue, White Noise vous demande de réessayer.

## Changer de profil ou en ajouter

Ouvrez **Paramètres**. La ligne de gestion des profils sous la carte de profil dépend du nombre d’autres profils connectés sur cet appareil :

- Avec seulement votre profil actuel, la ligne indique **Ajouter un profil**. Touchez-la pour ajouter un autre profil.
- Avec un ou plusieurs autres profils, la ligne affiche leurs images et indique **Changer de profil**. Touchez-la, puis choisissez un profil connecté ou touchez **Ajouter un profil**.

## Se déconnecter

1. Dans **Paramètres**, touchez **Se déconnecter**.
2. Laissez **Effacer les données locales** désactivé et touchez **Se déconnecter**.

Résultat attendu : vous êtes déconnecté, et ce profil et ses discussions restent sur cet appareil. Si d’autres profils sont connectés, choisissez-en un pour continuer ou touchez **Ajouter un profil**. Lorsque vous ouvrirez plus tard **Se connecter** sur l’écran de bienvenue, ce profil apparaîtra sous **Prêt à se connecter**. Son bouton **Se connecter** exige toujours la clé privée du profil. Touchez **Se connecter avec un autre compte** pour utiliser une autre clé.

Pour effacer aussi de cet appareil les discussions, les médias et la clé secrète de ce profil, activez **Effacer les données locales**, saisissez le nom du profil sous **Nom du profil**, et touchez **Se déconnecter et supprimer les données**. Sans autres appareils associés, vous quittez vos groupes et avez besoin de nouvelles invitations pour les rejoindre. Si ce profil a d’autres appareils associés, ils conservent les discussions dont ils font partie et finissent d’y retirer cet appareil, et vous ne quittez que les autres discussions. Quitter des discussions peut prendre jusqu’à une minute. Il faut environ 30 secondes à vos autres appareils associés pour retirer cet appareil de leurs discussions. Gardez White Noise ouvert jusqu’à la fin du nettoyage. Si une partie du nettoyage échoue, **Détails du nettoyage** liste ce qui a été supprimé et ce qui peut subsister.

## Supprimer un profil

> **Avertissement :** **Supprimer le profil** vous déconnecte et supprime définitivement de cet appareil les discussions, les médias, les brouillons, la clé secrète et les réglages locaux de ce profil. Se reconnecter avec une clé secrète enregistrée conserve la même identité Nostr, mais les discussions et les médias supprimés ne seront pas restaurés, et vous aurez besoin de nouvelles invitations pour rejoindre des groupes. Les messages et les informations de profil détenus par d’autres personnes ou par des relais indépendants peuvent subsister.

1. Sauvegardez votre clé privée et vérifiez que la sauvegarde est enregistrée. Pour une sauvegarde chiffrée, suivez [Import d’une sauvegarde chiffrée](/docs/settings/identity#encrypted-backup-import) et vérifiez que vous pouvez récupérer votre clé avant de supprimer quoi que ce soit.
2. Ouvrez **Paramètres** et touchez **Supprimer le profil**.
3. Lisez le récapitulatif de ce qui est supprimé.
4. Sous **Nom du profil**, saisissez le nom du profil exactement comme affiché.
5. Touchez **Supprimer le profil** et gardez White Noise ouvert. Quitter des discussions peut prendre jusqu’à une minute. Il faut environ 30 secondes à vos autres appareils associés pour retirer cet appareil de leurs discussions.

Résultat attendu : le profil a disparu de cet appareil. Si le nettoyage est incomplet, **Détails du nettoyage** indique ce qui peut subsister.

Pour effacer toutes les données de l’application, **Confidentialité et sécurité** propose **Effacer les données de l’app**. Cela déconnecte tous les profils et supprime définitivement toutes les données de White Noise de cet iPhone.

Pour en savoir plus sur les clés, la déconnexion et l’effacement des données, consultez [Réglages d’identité](/docs/settings/identity).

## Voir aussi

- [Réglages d’identité](/docs/settings/identity)
- [Contacts sur iOS](/docs/using/contacts/ios)
- [Votre profil sur Android](/docs/using/profiles/android)
