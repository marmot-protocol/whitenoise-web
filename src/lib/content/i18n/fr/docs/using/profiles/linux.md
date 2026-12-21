# Votre profil

Modifiez votre profil Nostr public et choisissez le compte à utiliser dans White Noise sous Windows et Linux.

Les instructions correspondent à la version `v2026.11.27-build.2` (voir [Compatibilité](/docs/compatibility#linux-and-windows)) et s’appliquent à Windows et à Linux. Les captures montrent la version Linux `v2026.10.6-build.1` avec des données fictives hors ligne. La messagerie entre clients et la récupération complète n’ont pas été vérifiées.

> Les informations et la photo de votre profil sont publiques. La photo de profil est envoyée à un serveur d’images Blossom public. Les pièces jointes d’une discussion, elles, sont chiffrées. Publiez uniquement ce que vous voulez rendre visible.

## Modifier vos informations

1. Ouvrez **Your profile** depuis la barre de navigation.
2. Repérez le compte marqué **ACTIVE** dans la liste des comptes.
3. Cliquez sur **Edit profile**.
4. Renseignez **DISPLAY NAME** et, si vous le souhaitez, **ABOUT**, **VERIFIED ADDRESS** (une adresse Nostr NIP-05, par exemple `name@example.com`) et **LIGHTNING** (`you@wallet.com`). Un nom d’affichage est obligatoire pour publier.
5. Lisez la note au-dessus du bouton, puis choisissez **Publish text changes**.

> **Avant de publier :** la publication rend votre nom d’affichage, votre texte de présentation, votre adresse vérifiée et votre adresse Lightning publics sur les relais Nostr.

Utilisez la touche Tabulation pour passer d’un champ à l’autre. **Cancel text edit** abandonne le brouillon de texte sans le publier.

<figure><a href="/docs/linux/profile.svg"><img src="/docs/linux/profile.svg" alt="Profil fictif Tame Badger avec Edit profile et le code QR de la clé publique, dans une version antérieure." loading="lazy" width="1050" height="758" /></a><figcaption class="type-small">Modification du profil et partage de la clé publique d’un compte fictif hors ligne, dans une version antérieure. La capture ne montre aucune publication de profil. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

## Changer votre photo

> **Avant de changer de photo :** la nouvelle photo est envoyée et publiée dès que vous la choisissez, indépendamment du formulaire de texte. **Cancel text edit** n’annule pas cet envoi.

Pendant la modification du profil, cliquez sur **Change picture** ou sur l’avatar, puis choisissez une image sur votre ordinateur. Attendez la fin de **Uploading and publishing your picture…**.

Si le fichier ne peut pas être lu ou décodé, choisissez une autre image. Des copies d’une photo déjà publiée peuvent subsister sur d’autres serveurs même après que vous l’avez changée.

## Partager votre clé publique

Dans la carte **IDENTITY** du profil, cliquez sur **Copy** à côté de `npub`, ou laissez quelqu’un scanner le QR code affiché. La clé publique identifie ce compte même si vous changez son nom ou sa photo.

Partagez le `npub` public et gardez le `nsec` privé. Pour les commandes liées à la clé privée, consultez [Paramètres sous Linux et Windows](/docs/settings/linux#account--devices).

## Changer de compte

Cliquez sur un autre compte dans la liste des comptes du profil. Vous pouvez aussi cliquer sur l’avatar dans la barre de gauche pour ouvrir le sélecteur **Accounts** et y choisir un compte.

Les comptes à clé locale et à signataire distant peuvent être utilisés côte à côte. Les comptes connectés continuent de recevoir des messages en arrière-plan. L’application ouvre normalement le dernier compte que vous avez utilisé ; si ce compte utilise un signataire distant, elle démarre sur un compte local pendant que le signataire se reconnecte.

Vérifiez le compte actif avant de modifier un profil ou d’envoyer un message. Changer de compte efface la requête et les résultats de la recherche dans toutes les discussions.

## Ajouter un autre compte

1. Cliquez sur **Add account** dans la liste des comptes du profil ou dans le sélecteur Accounts.
2. Choisissez **Create an account** pour créer une identité ou **Use an existing account** pour vous connecter avec **Import a secret key (nsec)**, **Connect with a bunker link** ou **Pair with a remote signer**.
3. Terminez le parcours de connexion. Pour un signataire distant, gardez-le ouvert et approuvez-y la connexion et les signatures demandées.

[Installer et configurer White Noise](/docs/get-started/install/linux#add-an-account) décrit la création de compte et la connexion. La clé privée d’un signataire distant reste dans ce signataire et White Noise ne peut ni l’afficher ni l’exporter.

<a id="sign-out-or-remove-an-account"></a>

## Se déconnecter ou effacer un compte

> **Avant de vous déconnecter :** **Sign out** supprime de cet appareil les notes et les photos privées des contacts de ce compte.

Sur la page de profil, **Sign out** affiche **Sign out of this account?**. Un compte local conserve sa clé et ses discussions dans le coffre de cet appareil. Vous pouvez donc vous reconnecter sans votre clé secrète. Un compte utilisant un signataire distant conserve ses discussions. Pour vous y reconnecter, reconnectez le signataire.

> **Avant d’effacer le compte :** **Sign out and wipe** supprime de cet appareil les clés et les discussions de ce compte de façon irréversible. Sans appareil associé, cet appareil essaie d’abord de quitter ses discussions. Les appareils associés conservent leurs discussions. Lisez [Sauvegarder et récupérer votre compte](/docs/using/recovery/linux) et sauvegardez d’abord l’identité.

Pour effacer un compte, choisissez **Sign out and wipe** sur sa page de profil, lisez **Sign out and wipe your profile?**, puis confirmez avec **Sign out and wipe**.

## Voir aussi

- [Contacts](/docs/using/contacts/linux)
- [Paramètres sous Linux et Windows](/docs/settings/linux)
- [Sauvegarder et récupérer votre compte](/docs/using/recovery/linux)
