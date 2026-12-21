# Groupes

Un groupe est une discussion chiffrée à plusieurs membres. Toutes les personnes que vous ajoutez doivent déjà utiliser White Noise, ou un autre client Marmot compatible.

Ce guide s’appuie sur le [code source macOS examiné](/docs/compatibility#macos).

## Créer un groupe

1. Choisissez **Fichier > Nouvelle discussion…** ou appuyez sur Commande + N, puis cliquez sur **Nouveau groupe**.
2. Choisissez les membres, puis cliquez sur **Continuer**.
3. Sous **Configurer le groupe**, saisissez un **Nom du groupe (obligatoire)**. Vous pouvez aussi régler **Messages éphémères**.
4. Cliquez sur **Créer**.

Si une personne choisie n’est pas encore sur White Noise, White Noise indique qu’elle ne sera pas ajoutée à ce groupe et propose **Inviter**. Invitez-la, puis ajoutez-la une fois qu’elle a configuré l’application.

Résultat attendu : le groupe s’ouvre et White Noise envoie une invitation aux personnes que vous avez choisies.

<figure><a href="/docs/macos/new-group.svg"><img src="/docs/macos/new-group.svg" alt="Volet Configurer le groupe dans White Noise pour macOS avec le nom du groupe, le sélecteur Messages éphémères, un membre sélectionné et le bouton Créer." loading="lazy" width="1040" height="700" /></a><figcaption class="type-small">Configurer le groupe avec un nom de groupe, un minuteur de messages éphémères et un membre synthétique sélectionné. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

## Ouvrir les infos du groupe

Sélectionnez le groupe, puis choisissez **Présentation > Afficher l’inspecteur** ou appuyez sur Contrôle + Commande + I. Vous pouvez aussi choisir **Conversation > Afficher les infos de la discussion**. Le volet d’informations affiche le nom et la description du groupe, des actions rapides, les membres et l’état.

Les actions rapides sont :

- **Couper le son**, avec une durée.
- **Éphémère**, qui définit un minuteur pour les nouveaux messages : **Désactivé**, une durée fixe ou **Personnalisé…**. Si quelqu’un reste hors ligne entre l’envoi d’un message et la fin de son minuteur, il peut le manquer.
- **Archiver**, qui masque le groupe de la liste des discussions actives. Utilisez le filtre **Archivés** pour le retrouver.
- **Modifier**, qui apparaît si vous êtes autorisé à modifier les détails du groupe.

<figure><a href="/docs/macos/group-info.svg"><img src="/docs/macos/group-info.svg" alt="Inspecteur des infos du groupe dans White Noise pour macOS affichant les actions rapides, l’état Résistant au quantique, Voir les médias partagés, Membres et Signalements." loading="lazy" width="1040" height="700" /></a><figcaption class="type-small">Les infos du groupe affichent les actions rapides, l’état du chiffrement, Voir les médias partagés, Membres et Signalements. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

## Modifier le nom, la description ou la photo

1. Dans les infos du groupe, cliquez sur **Modifier**.
2. Sous **Modifier les infos du groupe**, changez le **Nom du Groupe**, la **Description** ou la photo.
3. Cliquez sur **Enregistrer**.

Tous les membres du groupe verront ce nom et cette description. Laissez la description vide pour la supprimer.

## Gérer les membres

- Pour ajouter des personnes, cliquez sur **Ajouter des membres…** sous **Membres**, choisissez-les avec **Nom ou npub**, puis cliquez sur **Inviter**.
- Pour trouver quelqu’un dans un grand groupe, utilisez **Rechercher des membres**. Pour afficher la liste complète, cliquez sur le bouton qui indique le nombre total de membres, par exemple **Voir les 20 membres**.
- Cliquez sur un membre pour ouvrir ses informations. Les admins y voient aussi **Faire administrateur**, **Supprimer l'administrateur** et **Supprimer du groupe…**.

## Renoncer au rôle d’admin ou quitter le groupe

Avec **Renoncer au rôle d’administrateur…**, vous restez dans le groupe. Pour retrouver ce rôle, vous devrez passer par un autre administrateur. Nommez d’abord un autre membre administrateur.

**Quitter le groupe…** fait cesser la réception des messages du groupe par ce compte. Si vous êtes le seul admin, White Noise vous demande de **Choisir un nouvel administrateur**, puis de cliquer sur **Nommer administrateur et quitter**. Après votre départ, vous pouvez continuer à lire l’historique, mais vous ne pouvez plus envoyer de nouveaux messages.

## Mettre fin à un groupe

> **Avertissement :** **Mettre fin au groupe…** retire tout le monde et dissout définitivement le groupe. Personne ne pourra plus envoyer de nouveaux messages. Cette action est irréversible.

Les admins trouvent **Mettre fin au groupe…** en bas des infos du groupe.

## Retirer un groupe de ce Mac

Une fois qu’un groupe a pris fin, ses infos proposent **Retirer de cet appareil…**, qui supprime l’historique local du groupe de ce Mac.

Les admins voient aussi **Supprimer le groupe local…**. Cette commande efface l’historique et l’état du groupe sur ce Mac. Vous ne quittez pas le groupe et n’y mettez pas fin pour les autres membres, et vous aurez besoin d’une nouvelle invitation pour le rejoindre à nouveau sur ce Mac.

## Signalements

Les membres d’un groupe peuvent lire les signalements envoyés dans leur groupe. Voir [Messages](/docs/using/messages/macos#report-a-message). Les admins examinent les signalements sous **Signalements** dans les infos du groupe, et **Classer le signalement** en retire un de la liste.

## Voir aussi

- [Messages](/docs/using/messages/macos)
- [Contacts](/docs/using/contacts/macos)
- [Problèmes d’invitation](/docs/troubleshooting/invitations)
