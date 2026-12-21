# Contacts

Sur un Mac, vos contacts sont les personnes que vous suivez. Elles apparaissent sous **Contacts** lorsque vous démarrez une nouvelle discussion, et chaque personne a un volet d’informations d’où vous pouvez lui écrire, la suivre, lui donner un surnom ou la bloquer.

Ce guide s’appuie sur le [code source macOS examiné](/docs/compatibility#macos).

## Trouver quelqu’un

1. Choisissez **Fichier > Nouvelle discussion…** ou appuyez sur Commande + N.
2. Dans **Nom ou npub**, saisissez un nom, ou collez une adresse Nostr, un npub ou un lien de profil.
3. Choisissez la personne dans **Contacts** ou **Personnes**. Un badge **Vérifiée** signifie que White Noise a confirmé son adresse Nostr.

Si la personne n’est pas encore sur White Noise, cliquez sur **Inviter** pour partager une invitation à télécharger l’application.

<figure><a href="/docs/macos/new-chat.svg"><img src="/docs/macos/new-chat.svg" alt="Volet de recherche Nouvelle discussion dans White Noise pour macOS affichant un résultat de recherche de contact pour un profil synthétique." loading="lazy" width="1040" height="700" /></a><figcaption class="type-small">Recherchez un profil synthétique par npub ou par nom dans Nouvelle discussion. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

## Ouvrir les informations d’une personne

- Dans une discussion directe, choisissez **Présentation > Afficher l’inspecteur** ou appuyez sur Contrôle + Commande + I.
- Dans un groupe, ouvrez les informations du groupe de la même façon, puis cliquez sur un nom sous **Membres**. Vous pouvez aussi cliquer sur la photo d’une personne à côté de ses messages.

Le volet affiche son nom et sa clé publique. **Copier le npub** copie la clé, **Message** ouvre ou démarre votre discussion directe avec elle, et **Suivre** ou **Ne plus suivre** détermine si elle fait partie de vos contacts.

## Définir un surnom

Un surnom remplace le nom de profil de la personne dans vos discussions. Vous seul le voyez, sur ce Mac.

1. Dans son volet d’informations, cliquez sur la ligne **Surnom**.
2. Saisissez un surnom et cliquez sur **Enregistrer**.

Pour revenir à son nom de profil, rouvrez la ligne et cliquez sur **Supprimer**.

## Groupes en commun

**Groupes en commun** liste les groupes que vous partagez avec cette personne. Pour l’ajouter à un autre groupe, cliquez sur **Ajouter à un groupe…** et choisissez un groupe. Vous ne pouvez ajouter des personnes qu’aux groupes dont vous êtes admin.

## Bloquer quelqu’un

Le blocage masque les messages de cette personne et empêche de lui écrire dans les discussions directes. L’historique existant est conservé.

1. Dans son volet d’informations, cliquez sur **Bloquer l’utilisateur…**.
2. Sous **Bloquer cet utilisateur ?**, cliquez sur **Bloquer l’utilisateur**. **Bloquer et signaler** prévient aussi l’équipe White Noise.

Résultat attendu : ses messages sont masqués. Une discussion directe avec elle affiche **Vous avez bloqué cet utilisateur** à la place du champ de message.

Pour la débloquer, ouvrez son volet d’informations et cliquez sur **Débloquer l’utilisateur…**, ou utilisez **Utilisateurs bloqués** dans les [Paramètres de confidentialité et de sécurité](/docs/using/privacy/macos#blocked-users).

## Confirmer une clé modifiée

Si la clé de sécurité d’une personne change, White Noise affiche une alerte dans la discussion et dans son volet d’informations. Vérifiez auprès de la personne par un autre canal avant de cliquer sur **Confirmer la nouvelle clé**. Vous devez confirmer la clé pour accepter son invitation ou l’inviter à de nouvelles discussions.

## Voir aussi

- [Votre profil](/docs/using/profiles/macos)
- [Groupes](/docs/using/groups/macos)
- [Envoyer un message](/docs/get-started/first-message/macos)
