# Envoyer un message

Les deux personnes ont besoin de White Noise ou d’un autre client Marmot compatible, avec un compte connecté et des clés d’invitation publiées. Une clé publique Nostr, commençant par `npub`, identifie la personne ; un profil Nostr seul ne signifie pas qu’elle est prête à recevoir des invitations à des discussions chiffrées.

Le texte suit la [source Linux vérifiée](/docs/compatibility#linux). Les captures d’écran montrent `v2026.10.6-build.1` avec des données synthétiques hors ligne. Les commandes peuvent différer ; la messagerie entre clients différents et la récupération complète n’ont pas été vérifiées.

## Vérifier votre configuration

Si Chats affiche **Get started**, vérifiez d’abord **Connect to relays** et **Publish your key package**. Utilisez **Check now** pour actualiser une vérification en attente, puis **Publish** si nécessaire. Une fois le paquet de clés publié, la ligne affiche **Key package published**.

Gardez un signataire distant ouvert et approuvez-y les demandes si votre compte en utilise un. Un signataire déconnecté peut retarder des opérations même lorsque les relais sont connectés.

## Démarrer une discussion directe

1. Choisissez **New chat** depuis Chats ou depuis la liste **Get started**.
2. Utilisez **Search contacts...** pour trouver un contact enregistré.
3. Sélectionnez le contact. White Noise crée et ouvre la conversation.

Vous pouvez aussi ouvrir la page de contact d’une personne et choisir **Start chat**. Consultez [Contacts](/docs/using/contacts/linux) si la personne ne figure pas dans votre liste de contacts.

## Démarrer plutôt avec une adresse Nostr

La recherche de contacts de la nouvelle discussion est un sélecteur de contacts, et non l’écran de saisie d’adresse du mobile. Pour créer un groupe avec une personne qui n’est pas enregistrée comme contact :

1. Dans **New chat**, choisissez **New group**.
2. Saisissez un **Group name**. Une photo est facultative.
3. Dans **First member**, collez le npub de la personne, ou cherchez et sélectionnez un contact.
4. Choisissez **Create group**. Si vous saisissez une adresse à résoudre, l’action peut d’abord indiquer **Look up** ; vérifiez la personne retrouvée avant de créer le groupe.

Un groupe a besoin d’un premier membre autre que vous. Cela crée un groupe, et non une recherche spéciale de discussion directe. Consultez [Groupes](/docs/using/groups/linux) pour le gérer.

Si la création échoue parce que la personne n’a pas de clé d’invitation, demandez-lui d’ouvrir son client compatible, de se connecter aux relais et de publier un paquet de clés. Confirmez sa clé publique par un canal de confiance avant de réessayer.

## Envoyer votre premier message

1. Ouvrez la conversation. Une discussion vide affiche **No messages yet** et vous invite à envoyer le premier message.
2. Saisissez votre texte dans **Send a message...**.
3. Appuyez sur **Enter** pour envoyer. Utilisez **Shift+Enter** pour un retour à la ligne.

Résultat attendu : votre texte apparaît dans la conversation. Un résultat d’envoi local ne prouve pas que l’autre personne l’a reçu ou lu. Les messages écrits hors ligne entrent dans la file d’envoi de l’appareil en attendant la reconnexion ; ne supprimez pas le coffre et ne retirez pas le compte pour résoudre un problème de connexion.

Si vous voyez **You can't send messages to someone you blocked**, vérifiez l’identité de la personne et choisissez **Unblock** uniquement si vous voulez reprendre la messagerie directe. Pour les autres échecs, conservez les détails de l’erreur et consultez [Problèmes de livraison](/docs/troubleshooting/delivery) et [Diagnostics Linux](/docs/settings/linux/diagnostics).

<figure><a href="/docs/linux/composer.svg"><img src="/docs/linux/composer.svg" alt="Zone de saisie contenant le brouillon fictif Les écureuils ont emprunté l’ordre du jour de la réunion, avec les commandes de pièce jointe et de microphone." loading="lazy" width="692" height="107" /></a><figcaption class="type-small">Un brouillon fictif dans la vraie zone de saisie. Le trombone ajoute des pièces jointes ; le microphone lance l’enregistrement. Rien n’a été envoyé. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

## Répondre à une invitation

Une conversation en attente affiche **You were invited to this group.** Choisissez **Accept** pour rejoindre ou **Decline** pour décliner. Lisez l’invitation avant d’accepter ; ne supprimez pas le compte pour la refuser.

Pour partager votre propre adresse, ouvrez **Settings > Keys & identity > Identity**, puis utilisez **Copy** à côté de **Public key (npub)**. Partagez le npub, jamais votre clé privée `nsec` ni un mot de passe de sauvegarde.
