# Votre profil

Modifiez votre profil Nostr public et choisissez le compte que vous utilisez dans White Noise pour Linux.

Le texte suit la [source Linux vérifiée](/docs/compatibility#linux). Les captures d’écran montrent `v2026.10.6-build.1` avec des données synthétiques hors ligne. Les commandes peuvent différer ; la messagerie entre clients différents et la récupération complète n’ont pas été vérifiées.

> Les informations et la photo de votre profil sont publiques. Une photo de profil est envoyée publiquement vers Blossom, et non comme une pièce jointe de discussion chiffrée. Ne publiez que ce que vous voulez que les autres voient.

## Modifier vos informations

1. Ouvrez **Your profile** depuis la barre de navigation.
2. Repérez le compte marqué **ACTIVE** dans la liste des comptes.
3. Cliquez sur **Edit profile**.
4. Renseignez **DISPLAY NAME** et, si vous le souhaitez, **ABOUT**, **NIP-05** (`name@example.com`) et **LIGHTNING** (`you@wallet.com`). Un nom d’affichage est requis pour publier.
5. Cliquez sur **Publish changes** ou appuyez sur Entrée.

Utilisez Tab pour passer d’un champ à l’autre. **Cancel** ou Échap quitte la modification du texte sans publier le brouillon.

<figure><a href="/docs/linux/profile.svg"><img src="/docs/linux/profile.svg" alt="Profil fictif de Tame Badger avec Edit profile et un QR code de clé publique." loading="lazy" width="1050" height="758" /></a><figcaption class="type-small">Edit profile et le partage de la clé publique sur un compte fictif hors ligne. Cela ne démontre pas la publication du profil. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

## Changer votre photo

Pendant la modification de votre profil, cliquez sur **Change picture** ou sur l’avatar du profil, puis choisissez une image sur votre ordinateur. L’application envoie et publie la photo séparément du formulaire de texte ; annuler les modifications du texte n’annule pas cet envoi. Attendez la fin de **Uploading picture**.

Si le fichier ne peut pas être lu ou décodé, choisissez une autre image. Des copies d’une photo déjà publiée peuvent subsister sur d’autres serveurs même après que vous l’avez changée.

## Partager votre clé publique

Dans la carte **IDENTITY** du profil, cliquez sur **Copy** à côté de `npub`, ou laissez quelqu’un scanner le QR code affiché. La clé publique identifie ce compte même si vous changez son nom ou sa photo.

Partagez le `npub` public, pas un `nsec` privé. Pour les contrôles de la clé privée, consultez les [réglages Linux](/docs/settings/linux).

## Changer de compte

Cliquez sur un autre compte dans la liste des comptes du profil. Vous pouvez aussi cliquer sur l’avatar dans la barre de gauche pour ouvrir le sélecteur **Accounts** et y choisir un compte.

Les comptes à clé locale et à signataire distant peuvent être utilisés côte à côte. Les comptes connectés continuent de recevoir des messages en arrière-plan. L’application ouvre normalement le dernier compte que vous avez utilisé ; si ce compte utilise un signataire distant, elle démarre sur un compte local pendant que le signataire se reconnecte.

Vérifiez le compte actif avant de modifier un profil ou d’envoyer un message. Changer de compte efface la requête et les résultats de la recherche dans toutes les discussions.

## Ajouter un autre compte

1. Cliquez sur **Add account** dans la liste des comptes du profil ou dans le sélecteur Accounts.
2. Choisissez **I have an nsec**, **Generate a new key**, **Connect with a bunker link** ou **Pair with a remote signer**.
3. Terminez le parcours de connexion. Pour un signataire distant, gardez-le ouvert et approuvez-y la connexion et les signatures demandées.

Le [guide de configuration Linux](/docs/get-started/install/linux) couvre la création de compte et la connexion. La clé privée d’un signataire distant reste dans ce signataire et ne peut pas être révélée ni exportée depuis White Noise.

## Se déconnecter ou supprimer un compte

**Sign out** sur la page du profil conserve les clés d’un compte local dans le coffre de cet appareil. Pour un signataire distant, l’application supprime la session du signataire enregistrée et tente de se déconnecter du signataire ; gardez le signataire disponible pour vous reconnecter. Lisez la confirmation avant de poursuivre.

> **Remove account** est différent : le bouton corbeille supprime de cet appareil les clés et les discussions de ce compte. Cette action est irréversible. Les autres membres du groupe voient toujours le compte comme un membre ; supprimer le compte de l’appareil ne le fait pas quitter ses groupes. Lisez [Sauvegarder et récupérer votre compte](/docs/using/recovery/linux) avant de supprimer quoi que ce soit que vous devez conserver.

Pour supprimer un compte, cliquez sur son bouton corbeille dans la liste des comptes ou dans le sélecteur Accounts, puis confirmez avec **Remove**.

## Voir aussi

- [Contacts](/docs/using/contacts/linux)
- [Réglages Linux](/docs/settings/linux)
- [Sauvegarder et récupérer votre compte](/docs/using/recovery/linux)
