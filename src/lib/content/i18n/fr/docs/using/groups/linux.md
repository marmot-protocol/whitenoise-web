# Groupes

Créez un groupe, examinez les invitations et gérez les membres dans White Noise pour Linux.

Le texte suit la [source Linux examinée](/docs/compatibility#linux). Les captures d’écran montrent `v2026.10.6-build.1` avec des données synthétiques hors ligne. Les commandes peuvent différer ; la messagerie entre clients différents et la récupération complète n’ont pas été vérifiées.

## Créer un groupe

1. Dans Chats, ouvrez **New chat** (Nouvelle discussion), puis choisissez **New group** (Nouveau groupe).
2. Saisissez un **Group name** (nom du groupe).
3. Si vous le souhaitez, cliquez sur **Choose image** (Choisir une image) ou **Create from emoji** (Créer à partir d’un emoji) pour la photo du groupe. **Remove** (Supprimer) efface une photo que vous avez sélectionnée pendant la configuration.
4. Sous **First member** (Premier membre), choisissez une personne dans vos contacts ou collez une adresse Nostr.
5. Si **Look up** apparaît pour une adresse, terminez la recherche, puis cliquez sur **Create group**.

Linux exige un premier membre ; vous ne pouvez pas utiliser ce parcours pour créer un groupe vide. Après la création, utilisez Members pour inviter d’autres personnes.

## Accepter une invitation

Ouvrez la conversation en attente et vérifiez qui vous a invité avant de cliquer sur **Accept** (Accepter). Pour la refuser, cliquez sur **Decline** (Refuser) et confirmez. Refuser retire la discussion de votre liste ; pour rejoindre le groupe plus tard, il faudra une autre invitation.

## Ouvrir les paramètres ou les membres du groupe

Cliquez sur le nom ou l’avatar de la conversation, ou sur la commande **Settings** de l’en-tête, pour ouvrir **Group settings**. La commande distincte **Members** ouvre la liste des membres.

Les membres peuvent voir le nom, la description, la photo et la minuterie des messages éphémères du groupe. Seuls les admins voient les commandes permettant de modifier les détails du groupe, d’inviter des personnes et de gérer les droits d’administration.

<figure><a href="/docs/linux/group-settings.svg"><img src="/docs/linux/group-settings.svg" alt="Paramètres du groupe fictif d’expédition Acorn, avec sa photo, sa description et la commande Rename." loading="lazy" width="700" height="610" /></a><figcaption class="type-small">Ouvrez Group settings pour modifier un groupe que vous administrez. La capture montre un groupe fictif d’un seul membre. L’acheminement des invitations n’a pas été testé. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

## Modifier les détails du groupe

En tant qu’admin, ouvrez Group settings :

- Saisissez un nouveau **Group name** et cliquez sur **Rename** (Renommer).
- Cliquez sur **Edit** (Modifier) à côté de la description, changez-la, puis cliquez sur **Save** (Enregistrer). **Cancel** (Annuler) conserve la description actuelle.
- Cliquez sur **Change photo** (Changer la photo), puis sur **From file** (Depuis un fichier) ou **From emoji** (Depuis un emoji).

Ces modifications sont partagées avec le groupe. Si une photo ne peut pas être décodée, essayez un PNG ou un JPEG.

**Search images** (Rechercher des images) est une autre option pour la photo. La recherche d’images sur le Web contacte un service de recherche externe et des hébergeurs d’images ; utilisez un fichier local si vous ne voulez pas de ces requêtes.

## Inviter et gérer les membres

1. Ouvrez **Members**.
2. En tant qu’admin, saisissez un `npub`, une clé publique hexadécimale, `name@domain` ou une adresse `.bit` sous **Add member** (Ajouter un membre).
3. Utilisez **Look up** (Rechercher) lorsque c’est demandé, puis **Invite** (Inviter).

Pour un membre existant, ouvrez son menu **...**. Les admins peuvent choisir **Promote** (Promouvoir), **Demote** (Rétrograder) ou **Remove** (Retirer), puis vérifier la confirmation. Une personne nommée admin peut ajouter et retirer des membres et modifier les informations du groupe. Quand elle perd ce rôle, elle reste membre du groupe.

> Retirer un membre lui coupe l’accès aux nouveaux messages du groupe. Cela ne peut pas effacer les messages, fichiers, exports ou captures d’écran qu’il a déjà conservés.

Sur votre propre ligne d’admin, **Step down** (Quitter le rôle d’admin) retire vos droits d’admin tout en vous gardant dans le groupe. Seul un autre admin peut vous rendre ces droits.

Les membres peuvent utiliser **Nickname** (Surnom) sur la ligne d’une autre personne sans droits d’admin. Saisissez le surnom et appuyez sur Entrée. Cela modifie une étiquette locale, pas le nom public de la personne ni l’appartenance au groupe.

## Définir les messages éphémères

> Modifier la minuterie affecte les messages déjà présents dans la discussion ainsi que les nouveaux. Elle s’applique à tout le monde. Une minuterie ne peut pas supprimer les copies que quelqu’un a enregistrées, exportées, transférées ou capturées.

En tant qu’admin, ouvrez Group settings et choisissez **Off**, **1h**, **1d**, **1w** ou **4w** sous **Disappearing messages** (Messages éphémères). Lisez l’invite et cliquez sur **Change timer** pour l’appliquer. Les non-admins voient la minuterie actuelle sans commandes pour la modifier.

## Mettre en sourdine, archiver ou quitter

Pour mettre une conversation en sourdine, faites un clic droit sur sa ligne dans la liste des discussions et choisissez **Mute** (Mettre en sourdine). **Unmute** (Réactiver le son) réactive les alertes. Cela est distinct des [paramètres de notification](/docs/using/notifications/linux) globaux.

**Archive** (Archiver), dans le même menu, masque la conversation de la liste principale sans que vous la quittiez. La recherche dans toutes les discussions peut toujours retrouver les messages stockés localement des discussions archivées.

> Après avoir quitté le groupe, vous ne recevrez plus de nouveaux messages. Il vous faut une nouvelle invitation pour rejoindre le groupe. Si une autre personne doit gérer le groupe, nommez-la admin avant de quitter le groupe ou de renoncer à votre rôle.

Ouvrez Group settings, cliquez sur **Leave group** (Quitter le groupe) et confirmez avec **Leave**.

## Enregistrer une transcription

Group settings inclut **Export chat** (Exporter la discussion) avec les options **HTML** et **Markdown**. Elles produisent des fichiers lisibles à partir de la fenêtre de discussion chargée, et non une sauvegarde de compte restaurable. Lisez l’avertissement et les étapes d’export dans [Messages](/docs/using/messages/linux#export-a-conversation).

## Voir aussi

- [Messages](/docs/using/messages/linux)
- [Contacts](/docs/using/contacts/linux)
- [Notifications](/docs/using/notifications/linux)
