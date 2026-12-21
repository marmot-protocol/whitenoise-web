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

Ouvrez la conversation et touchez son en-tête. **Infos du groupe** affiche **Groupe · N membres** et des actions rapides : **Mettre en sourdine**, **Éphémère** et **Rechercher**. En dessous figurent l’[état du chiffrement](#quantum-safe-encryption) de la discussion et l’état de ses [appareils associés](#linked-devices-in-a-chat). Les non-admins voient **Seuls les administrateurs peuvent ajouter ou gérer des membres.**

<figure><a href="/docs/ios/group-info.svg"><img src="/docs/ios/group-info.svg" alt="Infos du groupe pour le groupe fictif Acorn Council montrant Mettre en sourdine, Éphémère, Rechercher, l’état Résistant au quantique et Paramètres." loading="lazy" width="1206" height="2380" /></a><figcaption class="type-small">Infos du groupe pour le groupe fictif d’un seul membre Acorn Council, montrant les actions rapides, l’état Résistant au quantique et les paramètres de la discussion. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

**Médias partagés** donne un aperçu des photos et vidéos récentes ; touchez **Voir les médias partagés** pour tout afficher. Si la discussion ne contient ni photos ni vidéos, la ligne peut afficher à la place un nombre comme **3 files** (3 fichiers), **2 links** (2 liens) ou **4 voice messages** (4 messages vocaux). La section est masquée lorsque rien n’a été partagé.

Lorsque les **Outils de développement** sont activés, les infos du groupe proposent aussi **Outils de développement du chat**. Son action **Copier la liste des membres** copie dans le presse-papiers, au format CSV, le npub, les noms et le statut d’administrateur de chaque membre.

## Modifier les détails du groupe

Seuls les admins peuvent modifier, et tout le monde dans le groupe voit le nom et la description.

1. Touchez **Modifier**, ou touchez **Ajouter une description**.
2. Dans **Modifier les infos du groupe**, changez le nom ou la description. Laissez la description vide pour la supprimer.
3. Touchez **Enregistrer**.

Pour changer l’image, touchez la photo du groupe. Si une mise à jour échoue, vérifiez votre connexion et réessayez.

## Gérer les membres et les admins

> Les membres retirés perdent l’accès aux nouveaux messages. Le retrait ne peut pas effacer les messages qu’ils ont déjà reçus.

> Les admins invités peuvent gérer les membres, modifier les infos du groupe et changer les réglages du groupe.

- **Ajouter :** touchez **Ajouter des personnes**, sélectionnez des personnes, puis touchez **Suivant**. Sur **Vérifier l’invitation**, réglez le **Rôle** de chaque personne sur **Membre** ou **Administrateur**, puis touchez **Inviter**. Balayez une personne et touchez **Supprimer** pour la retirer de la liste.
- **Retirer :** ouvrez les actions d’un membre et choisissez **Supprimer**.
- **Changer les rôles :** dans les mêmes actions, choisissez **Nommer administrateur** ou **Retirer les droits d’administrateur**.
- **Démissionner :** touchez **Démissionner en tant qu'administrateur**. Si vous êtes le seul admin, nommez d’abord quelqu’un d’autre admin.
- **Depuis un profil :** sous **Groupes en commun**, touchez **Ajouter au groupe**. La liste contient les groupes que vous administrez et que la personne n’a pas encore rejoints. Choisissez un groupe, choisissez un **Rôle**, puis touchez **Inviter**.

Les admins sont signalés par **Administrateur** et listés en premier. Si une action échoue, vérifiez votre connexion et recommencez. Lorsque vous démarrez une deuxième discussion avec quelqu’un via **Démarrer une nouvelle conversation**, vous en êtes tous les deux admins.

Si la discussion est encore en cours de synchronisation, ou si la dernière modification du groupe n’est pas parvenue à tous ses relais, White Noise vous avertit avant que vous ne modifiiez le groupe ou n’invitiez des personnes. L’alerte indique **Cette discussion n’est peut-être pas à jour** ou **Dernière modification du groupe non distribuée**. Touchez **Attendre** et réessayez plus tard. Si vous touchez **Continuer quand même**, la modification peut scinder le groupe ou empêcher certains membres de suivre ses changements.

## Voir les relais du groupe

Dans les détails de la conversation, ouvrez **Relais** pour voir les serveurs utilisés par cette conversation. La liste est en lecture seule. Modifier la liste de relais de votre compte ne change pas le routage d’un groupe existant.

<figure><a href="/docs/ios/group-relays.svg"><img src="/docs/ios/group-relays.svg" alt="Liste Relais du groupe montrant les relais en lecture seule utilisés par le groupe fictif Acorn Council." loading="lazy" width="1206" height="860" /></a><figcaption class="type-small">Écran Relais en lecture seule pour le groupe fictif Acorn Council. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

## Examiner les signalements du groupe

Les admins actifs du groupe peuvent ouvrir **Modération** depuis les infos du groupe. Chaque entrée affiche le signalement et le message lorsqu’il est disponible. Touchez **Ignorer** pour clore le signalement sans supprimer le message, ou **Supprimer** pour consulter la confirmation **Supprimer le message**.

> La suppression concerne les membres qui utilisent des clients compatibles. Les clients plus anciens peuvent conserver le message, et les copies enregistrées échappent à votre contrôle.

Touchez **Réessayer** si le chargement de la liste échoue, ou **Charger plus** pour voir d’autres signalements. **Enregistré ; la confirmation de livraison est en attente.** signifie que l’action attend encore une confirmation.

<figure><a href="/docs/ios/group-moderation.svg"><img src="/docs/ios/group-moderation.svg" alt="Écran Modération du groupe affichant Aucun signalement à examiner." loading="lazy" width="1206" height="660" /></a><figcaption class="type-small">Modération pour les admins du groupe lorsqu’il n’y a aucun signalement en attente. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

## Notifications et messages éphémères

Touchez **Notifications**. Sous **Me notifier pour**, choisissez **Tous les messages**, **Mentions uniquement** ou **Rien**. Touchez **Mettre en sourdine** pour couper les notifications de la discussion et **Réactiver le son** pour les rétablir. Touchez **Réessayer** si le chargement des réglages échoue.

> Les admins définissent la minuterie des messages éphémères pour tout le monde, et les messages expirés sont supprimés définitivement. La minuterie ne peut pas empêcher les copies enregistrées ni les captures d’écran.

1. Touchez **Messages éphémères**.
2. Choisissez un préréglage ou **Personnalisé**, puis touchez **Enregistrer**.
3. Touchez **Régler le minuteur** pour confirmer.

Les non-admins voient la minuterie actuelle en lecture seule, avec un cadenas et **Seuls les administrateurs peuvent modifier ce réglage.**

## Quitter ou supprimer un groupe

> Après avoir quitté le groupe, vous ne recevrez plus de nouveaux messages. L’historique reste sur cet appareil jusqu’à ce que vous le supprimiez.

- **Quitter :** dans les infos du groupe, touchez **Quitter le groupe**, puis confirmez avec **Quitter** sous **Quitter ce groupe ?** Si vous êtes le seul admin, la sortie est bloquée tant que vous n’avez pas nommé un autre membre admin ; si une sortie est déjà bloquée pour cette raison, touchez **Annuler le départ**. Si vous êtes le dernier membre restant, les infos du groupe proposent **Mettre fin au groupe** puis **Supprimer la copie locale**, ou **Archiver** lorsque vous ne pouvez pas mettre fin au groupe. Dans la liste des discussions, vous pouvez aussi choisir **Quitter la discussion**. La ligne affiche alors **Discussion quittée**, ou **Retiré de la discussion** si quelqu’un vous a retiré. **Filtre** permet de retrouver ces discussions.
- **Archiver :** touchez **Archiver**. La discussion est masquée de votre liste principale et personne n’est prévenu.

> La suppression retire définitivement la discussion et ses messages de cet appareil. Se reconnecter ne les restaurera pas.

- **Supprimer :** une fois que vous avez quitté le groupe, que vous en avez été retiré ou que le groupe a pris fin, les infos du groupe proposent **Supprimer la copie locale** ; cela n’envoie aucune demande de départ. Dans la liste des discussions, choisissez **Supprimer le chat**. Pour en supprimer plusieurs, touchez **Sélectionner la discussion** et choisissez **Supprimer les discussions**.

> Mettre fin à un groupe retire tout le monde définitivement. Personne ne peut ensuite envoyer de messages ni faire de modifications.

- **Mettre fin au groupe (admins) :** touchez **Mettre fin au groupe** et confirmez sous **Mettre fin à ce groupe ?** **Fermeture du groupe…** s’affiche pendant le traitement, puis **Groupe terminé**. La discussion affiche **Vous avez mis fin au groupe**, et les autres membres voient que vous y avez mis fin.

**Mettre fin au groupe** reste indisponible tant que certains membres utilisent une ancienne version de White Noise, par exemple avec **Membres devant mettre à jour White Noise avant que vous puissiez mettre fin à ce groupe : 2**. **En attente de :** les nomme. Si **L’un de vos appareils doit mettre à jour White Noise.** apparaît, mettez d’abord à jour White Noise sur votre autre appareil.

## Chiffrement résistant au quantique

Les infos du groupe, et Infos du chat dans une discussion directe, affichent l’état du chiffrement de la discussion :

- **Résistant au quantique** : la discussion utilise le chiffrement résistant au quantique, ou y a été mise à niveau.
- **Chiffrement standard** : la discussion n’a pas encore été mise à niveau. Elle le sera automatiquement dès que tout le monde aura mis à jour White Noise.
- **Mise à niveau vers le chiffrement résistant au quantique…** : la discussion attend l’arrivée de la discussion mise à jour.
- **Mis à niveau vers le chiffrement résistant au quantique** : cette discussion a été remplacée par une discussion mise à niveau, ou la discussion mise à jour n’est pas arrivée.

Après une mise à niveau, la chronologie affiche **Cette discussion a été mise à niveau vers le chiffrement résistant au quantique**. L’ancienne discussion passe en lecture seule : **Cette discussion a été mise à niveau vers le chiffrement résistant au quantique. Les nouveaux messages sont désactivés ici.** Si la discussion mise à jour n’arrive pas, la conversation affiche **Upgraded chat didn’t arrive** (La discussion mise à niveau n’est pas arrivée) et votre historique enregistré reste en lecture seule. Touchez **Ignorer** pour masquer l’avis.

### Avertissements sur les clés de sécurité

Lorsque la clé résistante au quantique d’un contact est manquante ou a changé, la discussion et le profil du contact affichent **La clé résistante au quantique de Nom est manquante** ou **Name’s security key changed** (La clé de sécurité de Nom a changé). Une clé modifiée peut signifier que quelqu’un d’autre possède sa clé, ou que la personne a réinitialisé son appareil. Les invitations provenant de ce contact ou qui lui sont destinées sont suspendues jusqu’à votre confirmation.

> Ne confirmez qu’après avoir vérifié auprès du contact par un autre canal de confiance.

1. Demandez au contact s’il a réinitialisé son appareil ou perdu sa clé.
2. Touchez **Confirm Without Key** (Confirmer sans clé) ou **Confirm New Key** (Confirmer la nouvelle clé), puis confirmez.

Touchez **Ignorer** pour fermer l’avertissement à la place. Si **Couldn’t update key alert** (Impossible de mettre à jour l’alerte de clé) apparaît, réessayez.

## Appareils associés dans une discussion

Lorsque vous associez un autre appareil dans [Paramètres > Appareils](/docs/settings/ios#devices), il ne peut rejoindre que les discussions où les appareils associés sont activés. Les infos du groupe affichent l’état de chaque discussion sous **Appareils associés** :

- **Activées** : les membres peuvent ajouter leurs autres appareils à cette discussion.
- **Activation automatique en cours** : l’application de chacun est prête, et les appareils associés seront bientôt activés.
- **En attente de mises à jour** : certains membres doivent mettre à jour White Noise.
- **Un appareil doit rejoindre à nouveau** : un appareil doit quitter la discussion et y être ajouté de nouveau.
- **Limite d’appareils atteinte** : un membre a trop d’appareils dans cette discussion. Retirer un appareil en trop permet d’activer les appareils associés.
- **Appareils associés indisponibles** : cette ancienne discussion ne peut pas utiliser les appareils associés. Démarrez une nouvelle discussion avec des contacts à jour pour y utiliser vos appareils associés.

Si le problème vient de votre côté, la section l’indique, par exemple **L’un de vos appareils doit mettre à jour White Noise.** Les admins voient aussi quels membres bloquent l’activation, avec une raison pour chacun ; s’il y en a plus de trois, touchez **En attente de**.

> L’activation des appareils associés est irréversible.

Tant que l’état est **Activation automatique en cours**, un admin peut toucher **Activer maintenant**, puis de nouveau **Activer maintenant** sous **Activer les appareils associés maintenant ?** **Appareils associés en attente** signifie que la modification est enregistrée, mais pas encore confirmée.

Pour voir toutes les discussions que vos appareils associés ne peuvent pas encore rejoindre, ouvrez **Paramètres > Appareils > Discussions non prêtes pour les appareils associés**. L’écran **Discussions non synchronisées** les regroupe par raison, comme **Ancien format de discussion** ou **Limite de 20 appareils atteinte**. Touchez une discussion pour l’ouvrir. Touchez le bouton d’informations pour **Fonctionnement des discussions multi-appareils**.

Lorsque des messages précédents proviennent de votre autre appareil, la conversation affiche **Récupération des messages précédents depuis votre autre appareil…**, puis un séparateur comme **Les messages ci-dessus proviennent d’un autre appareil**.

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
