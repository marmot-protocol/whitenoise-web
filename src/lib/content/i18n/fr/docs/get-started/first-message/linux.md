# Envoyer un message

Les deux personnes ont besoin de White Noise ou d’un autre client Marmot compatible, avec un compte connecté et des clés d’invitation publiées. Une clé publique Nostr, commençant par `npub`, identifie la personne ; un profil Nostr seul ne signifie pas qu’elle est prête à recevoir des invitations à des discussions chiffrées.

Les instructions correspondent à la version `v2026.11.27-build.2` (voir [Compatibilité](/docs/compatibility#linux-and-windows)) et s’appliquent à Windows et à Linux. Les captures montrent la version Linux `v2026.10.6-build.1` avec des données fictives hors ligne. La messagerie entre clients et la récupération complète n’ont pas été vérifiées.

## Vérifier votre configuration

La page Chats affiche une courte liste de vérifications jusqu’à ce que vous ouvriez votre première discussion. Vérifiez d’abord **Connect to relays** et **Publish your key package**. Choisissez **Check now** pour réessayer la connexion aux relais, **Check for a key package** pour rechercher un paquet existant, puis **Publish** si aucun paquet n’est publié. Une fois la publication terminée, la ligne affiche **Key package published**.

Gardez un signataire distant ouvert et approuvez-y les demandes si votre compte en utilise un. Un signataire déconnecté peut retarder des opérations même lorsque les relais sont connectés.

<a id="start-with-a-nostr-address-instead"></a>

## Démarrer une discussion directe

1. Choisissez **New chat** dans Chats ou dans la liste de vérifications.
2. Dans **Search by name or Nostr address, or paste a public key...**, saisissez le nom d’un contact ou une adresse Nostr comme `name@example.com`, ou collez son `npub`.
3. Sélectionnez la personne. Si vous avez collé une clé ou trouvé une adresse, l’application affiche **Start chat**, ou **Open chat** si vous discutez déjà avec cette personne. White Noise crée et ouvre la conversation.

Si la recherche affiche **This key has a typo.**, comparez chaque caractère à la clé d’origine. Vous pouvez aussi ouvrir la fiche de la personne et choisir **Start chat**. Pour enregistrer des contacts, consultez [Contacts](/docs/using/contacts/linux).

Confirmez la clé publique par un canal de confiance avant de l’utiliser pour lancer une discussion. Tout le monde peut publier un profil avec un nom et une photo qui vous sont familiers.

## Créer un groupe

1. Dans **New chat**, choisissez **New group**.
2. Saisissez un nom dans **Group name**. La photo, le champ **Description** et le réglage **Disappearing messages** sont facultatifs.
3. Sous **Members**, recherchez des contacts ou collez une ou plusieurs clés publiques, puis choisissez **Add**. Pour une adresse Nostr, choisissez **Look up** et vérifiez l’identité de la personne trouvée.
4. Choisissez **Create group**.

Un groupe doit avoir au moins un autre membre que vous. Consultez [Groupes](/docs/using/groups/linux) pour le gérer.

Si la création échoue parce que la personne n’a pas de clé d’invitation, demandez-lui d’ouvrir son client compatible, de se connecter aux relais et de publier un paquet de clés.

## Envoyer votre premier message

1. Ouvrez la conversation. Une discussion vide affiche **No messages yet**.
2. Saisissez votre texte dans **Send a message...**.
3. Appuyez sur **Enter** pour envoyer. Utilisez **Shift+Enter** pour un retour à la ligne.

Votre texte doit apparaître dans la conversation. Le résultat de l’envoi sur votre appareil ne prouve pas que le destinataire a reçu ou lu le message. Les messages rédigés hors ligne restent dans la file d’envoi de cet appareil jusqu’à sa reconnexion. Effacer le coffre ou retirer le compte ne résout pas un problème de connexion et supprime les messages encore en attente.

Si vous voyez **You can't send messages to someone you blocked.**, vérifiez l’identité de la personne et choisissez **Unblock** uniquement si vous souhaitez reprendre la discussion directe. Pour les autres erreurs, conservez les détails et consultez [Problèmes de livraison](/docs/troubleshooting/delivery) et [Diagnostic](/docs/settings/linux/diagnostics).

<figure><a href="/docs/linux/composer.svg"><img src="/docs/linux/composer.svg" alt="Zone de rédaction avec le brouillon fictif Les écureuils ont emprunté l’ordre du jour de la réunion, un bouton de pièce jointe et un bouton de microphone." loading="lazy" width="692" height="107" /></a><figcaption class="type-small">Brouillon fictif dans la zone de rédaction d’une version antérieure. Le trombone ajoute des pièces jointes et le microphone lance l’enregistrement. Aucun message n’a été envoyé. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

## Répondre à une invitation

Une invitation en attente affiche **You were invited to this chat.** ou **You were invited to this group.** Choisissez **Accept** pour rejoindre la discussion ou **Decline** pour refuser. Un refus retire la discussion de votre liste. Pour la rejoindre plus tard, il faut une nouvelle invitation. Lisez l’invitation avant de l’accepter. Pour la refuser, utilisez le bouton prévu sans retirer le compte.

Pour partager votre adresse, ouvrez **Settings > Account & devices**, puis choisissez **Copy** à côté de **Public key (npub)**. Partagez votre npub et gardez pour vous la clé secrète `nsec` et tout mot de passe de sauvegarde.
