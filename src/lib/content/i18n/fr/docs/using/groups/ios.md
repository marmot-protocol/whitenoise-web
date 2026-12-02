# Groupes

Les groupes vous permettent de discuter avec plusieurs personnes à la fois.

## Créer un groupe

<figure><a href="/docs/ios/new-group.svg"><img src="/docs/ios/new-group.svg" alt="Sélecteur de membres de Nouveau groupe, sans personne pour l’instant, avec champ de recherche et Continuer." loading="lazy" width="1206" height="2340" /></a><figcaption class="type-small">Choisissez des personnes avant Continuer. Ce profil de démonstration n’a aucun contact, donc le sélecteur est vide. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

1. Dans la liste des discussions, touchez **Nouveau message**, puis **Nouveau groupe**.
2. Choisissez les personnes souhaitées, puis touchez **Continuer**. Vos choix apparaissent sous **Sélectionné**.
3. Sur **Configurer le groupe**, vous pouvez ajouter une photo de groupe, un nom et une description, et régler **Messages éphémères**. La photo et la description sont facultatives. Un nom est obligatoire si vous commencez seul ; avec des membres sélectionnés, un groupe sans nom affiche ses membres à la place.
4. Touchez **Créer**.

Si White Noise ne peut pas inviter quelqu’un, par exemple parce que cette personne n’a pas configuré White Noise ou que son application a besoin d’une mise à jour, le groupe est tout de même créé pour les autres et un avertissement **Impossible d’ajouter** nomme les personnes laissées de côté. Si aucune des personnes choisies ne peut être ajoutée, aucun groupe n’est créé et **Impossible de créer le chat** en explique la raison.

Résultat attendu : le nouveau groupe apparaît dans vos discussions. Touchez-le pour l’ouvrir. Un groupe où vous êtes seul affiche **Vous êtes seul ici** ; touchez **Ajouter des membres** pour inviter des personnes. Touchez **Réessayer** si la discussion ne démarre pas. **Chat indisponible** peut signifier que la discussion est encore en cours de synchronisation : patientez un instant et touchez **Réessayer**.

<figure><a href="/docs/ios/group-setup.svg"><img src="/docs/ios/group-setup.svg" alt="Configurer le groupe avec nom et description vides, messages éphémères désactivés et Créer désactivé." loading="lazy" width="1206" height="2340" /></a><figcaption class="type-small">Configurer le groupe est ici un formulaire inachevé. Un groupe démarré seul a besoin d’un nom ; aucun groupe n’a été créé pendant la capture. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

## Ouvrir les infos du groupe

Ouvrez la conversation et touchez son en-tête. **Infos du groupe** affiche **Groupe · N membres** et des actions rapides : **À propos**, **Mettre en sourdine**, **Éphémère** et **Rechercher**. Les non-admins voient **Seuls les administrateurs peuvent ajouter ou gérer des membres.**

## Modifier les détails du groupe

Seuls les admins peuvent modifier, et tout le monde dans le groupe voit le nom et la description.

1. Touchez **Modifier**, ou touchez **Ajouter une description**.
2. Dans **Modifier les infos du groupe**, changez le nom ou la description. Laissez la description vide pour la supprimer.
3. Touchez **Enregistrer**.

Pour changer l’image, touchez la photo du groupe. Si une mise à jour échoue, vérifiez votre connexion et réessayez.

## Gérer les membres et les admins

> Les membres retirés perdent l’accès aux nouveaux messages. Le retrait ne peut pas effacer les messages qu’ils ont déjà reçus.

- **Ajouter :** touchez **Ajouter des personnes**, puis **Inviter** après avoir sélectionné des personnes.
- **Retirer :** ouvrez les actions d’un membre et choisissez **Supprimer**.
- **Changer les rôles :** dans les mêmes actions, choisissez **Nommer administrateur** ou **Retirer les droits d’administrateur**.
- **Démissionner :** touchez **Démissionner en tant qu'administrateur**. Si vous êtes le seul admin, nommez d’abord quelqu’un d’autre admin.
- **Depuis un profil :** sous **Groupes en commun**, touchez **Ajouter au groupe**. La liste contient les groupes que vous administrez et que la personne n’a pas encore rejoints.

Les admins sont signalés par **Administrateur** et listés en premier. Si une action échoue, vérifiez votre connexion et recommencez.

Si la discussion est encore en cours de synchronisation, ou si la dernière modification du groupe n’est pas parvenue à tous ses relais, White Noise vous avertit avant que vous ne modifiiez le groupe ou n’invitiez des personnes. L’alerte indique **Cette discussion n’est peut-être pas à jour** ou **Dernière modification du groupe non distribuée**. Touchez **Attendre** et réessayez plus tard. Si vous touchez **Continuer quand même**, la modification peut scinder le groupe ou empêcher certains membres de suivre ses changements.

## Voir les relais du groupe

Dans les détails de la conversation, ouvrez **Relais** pour voir les serveurs utilisés par cette conversation. La liste est en lecture seule. Modifier la liste de relais de votre compte ne change pas le routage d’un groupe existant.

## Examiner les signalements du groupe

Les admins actifs du groupe peuvent ouvrir **Modération** depuis les infos du groupe. Chaque entrée affiche le signalement et le message lorsqu’il est disponible. Touchez **Ignorer** pour clore le signalement sans supprimer le message, ou **Supprimer** pour consulter la confirmation **Supprimer le message**.

> La suppression concerne les membres qui utilisent des clients compatibles. Les clients plus anciens peuvent conserver le message, et les copies enregistrées échappent à votre contrôle.

Touchez **Réessayer** si le chargement de la liste échoue, ou **Charger plus** pour voir d’autres signalements. **Enregistré ; la confirmation de livraison est en attente.** signifie que l’action attend encore une confirmation.

## Notifications et messages éphémères

Touchez **Notifications**. Sous **Me notifier pour**, choisissez **Tous les messages**, **Mentions uniquement** ou **Rien**. Touchez **Mettre en sourdine** pour couper les notifications de la discussion et **Réactiver le son** pour les rétablir. Touchez **Réessayer** si le chargement des réglages échoue.

> Les admins définissent la minuterie des messages éphémères pour tout le monde, et les messages expirés sont supprimés définitivement. La minuterie ne peut pas empêcher les copies enregistrées ni les captures d’écran.

1. Touchez **Messages éphémères**.
2. Choisissez un préréglage ou **Personnalisé**, puis touchez **Enregistrer**.
3. Touchez **Régler le minuteur** pour confirmer.

## Quitter ou supprimer un groupe

> Après avoir quitté le groupe, vous ne recevrez plus de nouveaux messages. L’historique reste sur cet appareil jusqu’à ce que vous le supprimiez.

- **Quitter :** dans les infos du groupe, touchez **Quitter le groupe**, puis confirmez avec **Quitter** sous **Quitter ce groupe ?** Si vous êtes le seul admin, la sortie est bloquée tant que vous n’avez pas nommé un autre membre admin ; si une sortie est déjà bloquée pour cette raison, touchez **Annuler le départ**. Dans la liste des discussions, vous pouvez aussi choisir **Quitter la discussion**. La ligne affiche alors **Discussion quittée**, ou **Retiré de la discussion** si quelqu’un vous a retiré. **Filtre** permet de retrouver ces discussions.
- **Archiver :** touchez **Archiver**. La discussion est masquée de votre liste principale et personne n’est prévenu.

> La suppression retire définitivement la discussion et ses messages de cet appareil. Se reconnecter ne les restaurera pas.

- **Supprimer :** une fois que vous avez quitté le groupe, que vous en avez été retiré ou que le groupe a pris fin, les infos du groupe proposent **Supprimer la copie locale** ; cela n’envoie aucune demande de départ. Dans la liste des discussions, choisissez **Supprimer le chat**. Pour en supprimer plusieurs, touchez **Sélectionner la discussion** et choisissez **Supprimer les discussions**.

> Mettre fin à un groupe retire tout le monde définitivement. Personne ne peut ensuite envoyer de messages ni faire de modifications.

- **Mettre fin au groupe (admins) :** touchez **Mettre fin au groupe** et confirmez. **Fermeture du groupe…** s’affiche pendant le traitement, puis **Groupe terminé**.

## Avancé : récupérer un groupe

N’utilisez ces étapes que lorsqu’un groupe cesse de se synchroniser. Pour les autres diagnostics, consultez [Paramètres](/docs/settings/ios).

**Rejoindre à nouveau.** Après **Impossible de rétablir la synchronisation du groupe.**, l’envoi de certaines invitations est automatiquement relancé. Réinvitez toute personne qui manque encore dans les infos du groupe. Touchez ensuite **Examiner l’invitation à rejoindre à nouveau** ; **Invité par** indique qui a invité.

> Rejoindre à nouveau remplace l’état du groupe sur cet appareil par la copie de l’invitation. L’historique enregistré est conservé. Ne rejoignez à nouveau que si vous faites confiance à la personne qui invite ; une version plus récente du groupe ne suffit pas à prouver que l’invitation est fiable.

Touchez **Rejoindre à nouveau le groupe** ou **Refuser l’invitation**, ou **Annuler** pour décider plus tard. Si la vérification échoue, touchez **Réessayer**.

**Supprimer le groupe local.**

> Cela supprime sur cet appareil l’historique local du groupe, son état, le brouillon et les médias téléchargés. Les autres membres ne sont pas concernés. Pour rejoindre à nouveau, il faut une nouvelle invitation d’une personne encore présente dans le groupe.

Dans les infos du groupe, ouvrez **Outils de développement du chat**, touchez **Supprimer le groupe local** et confirmez.

**Groupes en quarantaine.** White Noise met en quarantaine un groupe enregistré lorsqu’il ne peut pas charger son état de chiffrement en toute sécurité. Ouvrez **Paramètres > Outils de développement**, activez **Outils de développement**, puis ouvrez **Groupes en quarantaine**. Dans la plupart des cas, touchez **Réessayer la récupération**. Touchez **Réessayer le chargement** lorsque **Échec du chargement** s’affiche. Une nouvelle tentative conserve votre historique, et la validation et l’appartenance restent inchangées. Si **Échec de la nouvelle tentative de récupération** s’affiche, réessayez plus tard. Pour **Échec de la restauration après retour en arrière**, il n’y a pas de nouvelle tentative possible. Redémarrez l’application pour restaurer le groupe. L’écran signale quand tous les groupes enregistrés se chargent.

## Voir aussi

- [Messages](/docs/using/messages/ios)
- [Paramètres](/docs/settings/ios)
- [Groupes sur Android](/docs/using/groups/android)
