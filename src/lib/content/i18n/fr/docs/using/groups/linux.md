# Groupes

Créez et gérez des discussions de groupe dans White Noise sous Windows et Linux.

Les instructions correspondent à la version `v2026.11.27-build.2` (voir [Compatibilité](/docs/compatibility#linux-and-windows)) et s’appliquent à Windows et à Linux. Les captures montrent la version Linux `v2026.10.6-build.1` avec des données fictives hors ligne. La messagerie entre clients et la récupération complète n’ont pas été vérifiées.

## Créer un groupe

1. Dans Chats, ouvrez **New chat** (Nouvelle discussion), puis choisissez **New group** (Nouveau groupe).
2. Saisissez un **Group name** (nom du groupe).
3. Pour ajouter une photo de groupe, vous pouvez choisir **Choose image** ou **Create from emoji**. **Remove** retire une photo sélectionnée pendant la configuration.
4. Sous **Members**, recherchez vos contacts ou collez une ou plusieurs clés publiques, puis choisissez **Add**. Pour une adresse Nostr, choisissez **Look up** et vérifiez l’identité de la personne trouvée.
5. Vous pouvez ajouter une description dans **Description** et fixer un délai dans **Disappearing messages**.
6. Choisissez **Create group**.

**Create group** reste indisponible tant que le groupe n’a pas un nom et au moins un autre membre. Après la création, utilisez **Members** pour inviter d’autres personnes.

## Accepter une invitation

Ouvrez la conversation en attente et vérifiez qui vous a invité avant de cliquer sur **Accept** (Accepter). Pour la refuser, cliquez sur **Decline** (Refuser) et confirmez. Refuser retire la discussion de votre liste ; pour rejoindre le groupe plus tard, il faudra une autre invitation.

## Ouvrir les paramètres ou les membres du groupe

Cliquez sur le nom de la conversation, sur son avatar ou sur la commande de réglages de l’en-tête pour ouvrir **Group settings**. Le bouton distinct **Members** ouvre la liste des membres. **Group relays**, dans Group settings, affiche les relais du groupe.

Les membres peuvent voir le nom du groupe, sa description, sa photo et le délai des messages éphémères. Seuls les administrateurs voient les commandes pour modifier le groupe et gérer les membres et les droits d’administration.

<figure><a href="/docs/linux/group-settings.svg"><img src="/docs/linux/group-settings.svg" alt="Paramètres du groupe fictif Expédition des glands, avec la photo du groupe, sa description et la commande Rename." loading="lazy" width="700" height="610" /></a><figcaption class="type-small">Paramètres de groupe dans une version antérieure, pour un groupe fictif à un seul membre. La livraison des invitations n’a pas été testée. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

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

## Couper les notifications, archiver ou quitter

Pour mettre une conversation en sourdine, faites un clic droit sur sa ligne dans la liste des discussions et choisissez **Mute** (Mettre en sourdine). **Unmute** (Réactiver le son) réactive les alertes. Cela est distinct des [paramètres de notification](/docs/using/notifications/linux) globaux.

**Archive** (Archiver), dans le même menu, masque la conversation de la liste principale sans que vous la quittiez. La recherche dans toutes les discussions peut toujours retrouver les messages stockés localement des discussions archivées.

> Après avoir quitté le groupe, vous ne recevrez plus de nouveaux messages. Il vous faut une nouvelle invitation pour rejoindre le groupe. Si une autre personne doit gérer le groupe, nommez-la admin avant de quitter le groupe ou de renoncer à votre rôle.

Ouvrez Group settings, cliquez sur **Leave group**, lisez **Leave this group?**, puis confirmez avec **Leave**.

> **Avant de supprimer un groupe :** s’il ne reste que vous, Group settings affiche **Delete group** à la place de **Leave group**. La suppression efface la conversation et ses messages de cet appareil de façon irréversible. Exportez d’abord ce que vous souhaitez conserver.

Pour supprimer le groupe, choisissez **Delete group**, lisez **Delete this group?**, puis choisissez **Delete**.

## Enregistrer une transcription

Group settings propose **Export chat** avec les options **HTML** et **Markdown**. Ces options produisent des fichiers lisibles à partir de l’historique chargé. Elles ne permettent pas de restaurer un compte. Lisez l’avertissement et la procédure d’export dans [Messages](/docs/using/messages/linux#export-a-conversation).

## Voir aussi

- [Messages](/docs/using/messages/linux)
- [Contacts](/docs/using/contacts/linux)
- [Notifications](/docs/using/notifications/linux)
