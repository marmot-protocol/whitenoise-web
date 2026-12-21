# Votre profil

Votre profil contient votre nom, votre photo, votre adresse Nostr et un court texte À propos. Les autres voient ces informations lorsqu’ils vous trouvent ou discutent avec vous ; considérez-les donc comme publiques. Tout le monde peut les voir, y compris les personnes qui utilisent d’autres applications sur le même réseau, et les photos peuvent rester en ligne après leur suppression.

Ce guide s’appuie sur le [code source macOS examiné](/docs/compatibility#macos). Pour ouvrir les Paramètres, choisissez **White Noise > Paramètres…** ou appuyez sur Commande + virgule.

## Modifier vos informations

1. Dans les Paramètres, cliquez sur **Profil**.
2. Modifiez **Nom**, **À propos** et **Adresse Nostr**. Une adresse Nostr ressemble à name@example.com et est facultative. White Noise affiche **Vérifiée** ou **Non vérifiée** à côté.
3. Pour définir une image, cliquez sur **Ajouter une photo** ou **Modifier la photo**, puis choisissez **Choisir un fichier…** ou **Trouver une image sur le web…**. La recherche sur le web envoie vos termes de recherche à Openverse.
4. Cliquez sur **Enregistrer**, ou sur **Annuler** pour abandonner vos modifications.

Résultat attendu : le profil affiche vos informations mises à jour.

<figure><a href="/docs/macos/profile.svg"><img src="/docs/macos/profile.svg" alt="Paramètres Profil dans White Noise pour macOS affichant la barre latérale des paramètres, la carte de profil et les champs Nom, Adresse Nostr et À propos." loading="lazy" width="760" height="672" /></a><figcaption class="type-small">Paramètres Profil avec Nom, Adresse Nostr, À propos et Ajouter un profil dans la barre latérale. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

## Partager votre clé publique

Votre clé publique (npub) est ce que les autres utilisent pour vous trouver. Dans les Paramètres, ouvrez **Clés du profil**. Sous **Clé publique**, cliquez sur **Copier le npub**, ou sur **Afficher le code QR du npub** pour obtenir un code que quelqu’un peut scanner.

## Changer de profil ou en ajouter

White Noise peut garder plusieurs profils connectés sur ce Mac. Chacun a ses propres discussions et ses propres réglages.

- Cliquez sur votre nom en bas de la liste des discussions. Le panneau liste vos profils connectés ; choisissez-en un pour basculer, ou cliquez sur **Ajouter un profil…** pour vous connecter à un autre profil ou en créer un.
- Dans les Paramètres, la carte de profil en haut de la barre latérale propose les mêmes choix sous **Changer de profil** ou **Ajouter un profil…**.

## Se déconnecter

1. Dans les Paramètres, cliquez sur **Se déconnecter…** en bas de la barre latérale.
2. Laissez **Effacer les données de ce Mac** désactivé et cliquez sur **Se déconnecter**.

Résultat attendu : vous êtes déconnecté. Le compte et ses données locales restent sur ce Mac ; vous pourrez donc vous reconnecter plus tard avec votre clé privée.

> **Avertissement :** activer **Effacer les données de ce Mac** supprime ce compte et toutes ses données locales de ce Mac. Cette action est irréversible. Sauvegardez d’abord votre clé privée et vérifiez que vous pouvez la récupérer ; voir [Importer une sauvegarde chiffrée](/docs/settings/identity#encrypted-backup-import).

Pour effacer les données en vous déconnectant, activez **Effacer les données de ce Mac**, saisissez le nom du profil dans **Nom du profil**, puis cliquez sur **Se déconnecter et effacer les données**. Si ce Mac est associé à vos autres appareils, ceux-ci conservent les discussions dont ils font partie et terminent le retrait de ce Mac, ce qui peut prendre environ 30 secondes.

## Supprimer un profil

> **Avertissement :** supprimer un profil retire de ce Mac ses discussions, ses médias et ses brouillons, ainsi que sa clé privée. Vous reconnecter ne les restaurera pas. Si ce Mac est votre seul appareil pour ce profil, vous quittez vos groupes et aurez besoin de nouvelles invitations pour les rejoindre ; si d’autres appareils associés subsistent, ils conservent ces discussions et en retirent ce Mac. Les messages et les informations de profil détenus par d’autres personnes ou par des relais indépendants peuvent subsister.

1. Sauvegardez votre clé privée et vérifiez que vous disposez d’une copie exploitable ou d’une méthode locale de confiance pour la déchiffrer. Voir [Sauvegarder et récupérer votre compte](/docs/using/recovery/macos) et [Importer une sauvegarde chiffrée](/docs/settings/identity#encrypted-backup-import).
2. Dans les Paramètres, cliquez sur **Supprimer le profil** dans la barre latérale, puis sur **Supprimer le profil…**.
3. Lisez la liste de ce qui est supprimé.
4. Saisissez le nom du profil exactement tel qu’il est affiché, puis cliquez sur **Supprimer le profil**.

Résultat attendu : le profil est supprimé de ce Mac. Vos autres profils ne sont pas affectés.

Pour supprimer tous les profils et toutes les données de White Noise d’un coup, voir **Effacer les données de l’app** dans [Paramètres de confidentialité et de sécurité](/docs/using/privacy/macos#erase-app-data).

## Voir aussi

- [Réglages d’identité](/docs/settings/identity)
- [Contacts](/docs/using/contacts/macos)
- [Paramètres macOS](/docs/settings/macos)
