# Contacts

Ouvrez **Contacts** pour parcourir la liste **People**, démarrer une conversation ou déplacer une liste de contacts d’un client à un autre.

Le texte suit la [source Linux vérifiée](/docs/compatibility#linux). Les captures d’écran montrent `v2026.10.6-build.1` avec des données synthétiques hors ligne. Les commandes peuvent différer ; la messagerie entre clients différents et la récupération complète n’ont pas été vérifiées.

## Ouvrir un contact et démarrer une discussion

1. Sélectionnez une personne dans la liste People.
2. Consultez son nom et sa clé publique. La page affiche aussi l’état du paquet de clés, les relais en commun et les groupes en commun lorsqu’ils sont disponibles.
3. Cliquez sur **Start chat**.

Vous pouvez aussi utiliser **New chat** dans Chats et chercher dans le sélecteur de contacts. Consultez [Envoyer un message](/docs/get-started/first-message/linux).

Un nom d’affichage n’est pas un identifiant unique. Comparez la clé publique de la personne par un canal en lequel vous avez déjà confiance avant de vous fier à un nom ou à une image familiers.

## Donner un surnom privé à quelqu’un

1. Ouvrez le contact.
2. Saisissez un surnom dans **Nickname**.
3. Appuyez sur Entrée pour l’enregistrer.

Le surnom modifie vos étiquettes locales, et non le profil Nostr publié de la personne. Effacez le champ et appuyez sur Entrée pour le supprimer. Les surnoms sont uniquement locaux, mais les exports de contacts les incluent ; ne partagez donc pas un export comme s’il ne contenait que des informations publiques.

## Copier ou afficher la clé publique d’un contact

Cliquez sur **Copy** à côté de `npub`, ou cliquez sur **Show as QR** pour afficher le code de la personne. Pour partager plutôt votre propre compte, ouvrez [Votre profil](/docs/using/profiles/linux#share-your-public-key).

## Exporter des contacts

> Un fichier de contacts exporté est lisible en dehors de White Noise. Il comprend les noms, les clés publiques, vos surnoms privés et l’état de blocage. Enregistrez-le dans un emplacement approprié et vérifiez-le avant de le partager.

1. Ouvrez Contacts.
2. En bas du volet des contacts, cliquez sur **Export CSV** ou **Export JSON**.
3. Choisissez une destination de fichier dans la boîte de dialogue d’enregistrement.

Ces boutons apparaissent lorsque vous avez des contacts. Il s’agit d’un export de liste de contacts, et non d’une sauvegarde de votre compte, de vos messages ou de l’état de chiffrement des groupes.

<figure><a href="/docs/linux/contacts.svg"><img src="/docs/linux/contacts.svg" alt="Volet People vide avec les commandes Search contacts et Import contacts." loading="lazy" width="365" height="250" /></a><figcaption class="type-small">Le volet People contient la recherche de contacts et Import contacts. Les commandes d’export apparaissent une fois que des contacts existent. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

## Importer des contacts

> L’importation ajoute des personnes à votre liste de contacts Nostr au moyen d’opérations de suivi. Votre liste de contacts publiée n’est pas un carnet d’adresses privé. Les surnoms et l’état de blocage sont restaurés localement pour les enregistrements nouvellement ajoutés.

1. Ouvrez Contacts et cliquez sur **Import contacts** en bas du volet.
2. Choisissez un export de contacts `.csv` ou `.json`.
3. Attendez le résultat. Il indique le nombre de contacts ajoutés, ignorés ou dont l’importation a échoué.

Les contacts existants et les clés publiques en double sont ignorés plutôt qu’écrasés. Les noms importés ne remplacent pas le nom de profil publié de la personne, qui est récupéré depuis Nostr.

Prenez un export de White Noise pour Linux comme format à suivre. Les fichiers CSV exigent exactement l’en-tête `name,npub,nickname,blocked`, avec `true` ou `false` dans la colonne blocked. Les fichiers JSON exigent un tableau d’enregistrements contenant exactement `name`, `npub`, `nickname` (chaînes) et `blocked` (un booléen). Chaque clé publique doit être un `npub` valide.

Si une importation échoue, corrigez l’enregistrement indiqué et importez à nouveau. En cas d’erreur de relais, consultez les [réglages Linux](/docs/settings/linux) avant de réessayer ; les contacts déjà ajoutés seront ignorés.

## Retirer ou bloquer quelqu’un

> Retirer un contact modifie votre liste de contacts publiée. Cela ne retire ni l’un ni l’autre des groupes que vous partagez déjà.

Sur la page du contact, choisissez **Remove contact** et confirmez avec **Remove**.

Le blocage est une action locale distincte. Choisissez **Block** et confirmez pour masquer ses messages et empêcher la messagerie directe avec cette personne. Ce blocage ne publie rien. **Unblock** l’annule. Bloquer ne retire pas la personne d’un groupe partagé et n’efface pas les messages qu’elle a déjà reçus ; consultez [Contrôles de confidentialité](/docs/using/privacy/linux).

## Voir aussi

- [Votre profil](/docs/using/profiles/linux)
- [Groupes](/docs/using/groups/linux)
- [Contrôles de confidentialité](/docs/using/privacy/linux)
