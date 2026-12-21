# Contacts

**People**, dans la barre de navigation, affiche vos contacts. Vous pouvez y ouvrir une discussion ou transférer votre liste de contacts d’un client à un autre.

Les instructions correspondent à la version `v2026.11.27-build.2` (voir [Compatibilité](/docs/compatibility#linux-and-windows)) et s’appliquent à Windows et à Linux. Les captures montrent la version Linux `v2026.10.6-build.1` avec des données fictives hors ligne. La messagerie entre clients et la récupération complète n’ont pas été vérifiées.

## Ouvrir un contact et démarrer une discussion

1. Sélectionnez une personne dans la liste People.
2. Consultez son nom et sa clé publique. La page affiche aussi l’état du paquet de clés, les relais en commun et les groupes en commun lorsqu’ils sont disponibles.
3. Cliquez sur **Start chat**.

Vous pouvez aussi utiliser **New chat** dans Chats et chercher dans le sélecteur de contacts. Consultez [Envoyer un message](/docs/get-started/first-message/linux).

Un nom d’affichage n’est pas un identifiant unique. Comparez la clé publique de la personne par un canal en lequel vous avez déjà confiance avant de vous fier à un nom ou à une image familiers.

## Donner un surnom privé à quelqu’un

1. Ouvrez la fiche du contact.
2. Saisissez un surnom dans **Nickname**.
3. Appuyez sur Entrée pour l’enregistrer.

Le surnom change uniquement le libellé sur votre appareil, sans modifier le profil Nostr publié de la personne. Pour le retirer, videz le champ et appuyez sur Entrée. Les surnoms restent sur cet appareil, mais ils figurent dans les exports de contacts. Gardez donc ces exports privés.

## Ajouter une note et une photo privées

> **Avant de vous déconnecter :** la déconnexion du compte supprime les notes et les photos privées de cet appareil. Les sauvegardes des paramètres ne les contiennent pas.

1. Ouvrez la fiche du contact et repérez **PRIVATE NOTE AND PHOTO**.
2. Choisissez **Edit private note and photo**.
3. Écrivez dans **Private note** et utilisez **Choose photo** ou **Change photo** pour ajouter une image que vous seul verrez. **Remove private photo** la retire.
4. Choisissez **Save**.

La note et la photo sont chiffrées avec le coffre de votre appareil. Elles ne sont jamais publiées et ne figurent pas dans les exports de contacts.

## Copier ou afficher la clé publique d’un contact

Sous **IDENTITY**, cliquez sur **Copy** à côté de `npub` ou laissez quelqu’un scanner le code QR affiché. Pour partager votre propre compte, ouvrez [Votre profil](/docs/using/profiles/linux#share-your-public-key).

## Exporter des contacts

> Un fichier de contacts exporté est lisible en dehors de White Noise. Il comprend les noms, les clés publiques, vos surnoms privés et l’état de blocage. Enregistrez-le dans un emplacement approprié et vérifiez-le avant de le partager.

1. Ouvrez **People**.
2. En bas du volet des contacts, cliquez sur **Export CSV** ou **Export JSON**.
3. Choisissez une destination de fichier dans la boîte de dialogue d’enregistrement.

Ces boutons apparaissent une fois que vous avez des contacts. L’export contient la liste de contacts. Il ne sauvegarde ni votre compte, ni vos messages, ni vos notes privées, ni l’état du chiffrement des groupes.

<figure><a href="/docs/linux/contacts.svg"><img src="/docs/linux/contacts.svg" alt="Volet People vide avec la recherche de contacts et la commande Import contacts, dans une version antérieure." loading="lazy" width="365" height="250" /></a><figcaption class="type-small">Volet People dans une version antérieure, avec la recherche de contacts et Import contacts. Les commandes d’export apparaissent après l’ajout de contacts. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

## Importer des contacts

> L’importation ajoute des personnes à votre liste de contacts Nostr au moyen d’opérations de suivi. Votre liste de contacts publiée n’est pas un carnet d’adresses privé. Les surnoms et l’état de blocage sont restaurés localement pour les enregistrements nouvellement ajoutés.

1. Ouvrez **People** et cliquez sur **Import contacts** au bas du volet.
2. Choisissez un export de contacts `.csv` ou `.json`.
3. Attendez l’affichage de **Contacts imported:**, suivi des nombres de contacts ajoutés, ignorés et en échec.

L’importation ignore les contacts existants et les clés publiques en double, sans les modifier. Les noms importés ne remplacent pas le nom de profil publié de la personne, récupéré sur Nostr.

Prenez pour modèle un export réalisé dans l’application de bureau White Noise. Les fichiers CSV doivent avoir l’en-tête exact `name,npub,nickname,blocked` et comporter `true` ou `false` dans la colonne blocked. Les fichiers JSON doivent contenir un tableau d’entrées comportant exactement `name`, `npub`, `nickname` (des chaînes de caractères) et `blocked` (un booléen). Chaque clé publique doit être un `npub` valide.

Si l’importation échoue, corrigez l’entrée signalée et relancez l’importation. En cas d’erreur de relais, vérifiez **Settings > Connection** dans [Paramètres sous Linux et Windows](/docs/settings/linux#connection) avant de réessayer. Les contacts déjà ajoutés seront ignorés.

## Retirer ou bloquer quelqu’un

> Retirer un contact modifie votre liste de contacts publiée. Vous gardez tous les deux votre place dans les groupes que vous partagez déjà.

Sur la fiche du contact, choisissez **Remove contact**, lisez **Remove this contact?**, puis confirmez avec **Remove**.

Le blocage est une action locale distincte. Choisissez **Block** et confirmez pour masquer les messages de la personne et arrêter les échanges directs avec elle. Le blocage ne publie rien. **Unblock** l’annule. La personne reste dans les groupes que vous partagez et garde les messages déjà reçus. Voir [Contrôles de confidentialité](/docs/using/privacy/linux).

## Voir aussi

- [Votre profil](/docs/using/profiles/linux)
- [Groupes](/docs/using/groups/linux)
- [Contrôles de confidentialité](/docs/using/privacy/linux)
