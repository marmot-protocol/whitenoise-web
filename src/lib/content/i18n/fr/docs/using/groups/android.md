# Groupes

Les groupes vous permettent de discuter avec plusieurs personnes à la fois.

## Créer un groupe

1. Touchez **Nouveau message**, puis **Nouveau groupe** pour commencer à choisir les membres.
2. Cherchez des personnes avec **Nom, adresse Nostr ou npub**. Vous pouvez aussi toucher **Coller** ou **Scanner le code QR**. Une adresse non confirmée affiche **Adresse non vérifiée**.
3. Vérifiez **Personnes sélectionnées** et touchez **Continuer**. Pour commencer seul, touchez **Créer sans autres membres**.
4. Sur **Configurer le groupe**, saisissez un **Nom du Groupe**, une **Description** facultative et un réglage **Messages éphémères**. Touchez **Ajouter une photo** pour une image. Une photo ou un GIF est envoyé vers un serveur d’images public, et toute personne disposant de son lien peut le voir ; White Noise vous demande de confirmer avec **Utiliser cette photo pour le groupe ?** avant l’envoi.
5. Touchez **Créer le groupe**.

Résultat attendu : **Création du groupe…** s’affiche, puis **Discussion créée**. Si la configuration échoue, vérifiez votre connexion et touchez **Réessayer**. Pour ignorer une personne qui bloque la configuration, touchez **Retirer cette personne et continuer**. Une nouvelle discussion peut mettre un moment à arriver dans votre liste de discussions ; patientez, puis touchez **Ouvrir la discussion**.

<figure><a href="/docs/android/group-review.svg"><img src="/docs/android/group-review.svg" alt="Vérification de la configuration du groupe avec messages éphémères, exemples de membres et Créer le groupe." loading="lazy" width="360" height="480" /></a><figcaption class="type-small">Vérifiez le réglage des messages éphémères et les membres sélectionnés avant de choisir Créer le groupe. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

## Ouvrir les détails du groupe

Ouvrez la conversation et touchez son en-tête. Les détails du groupe affichent **Groupe · N membres** et des actions rapides : **Muet** (**Réactiver le son** une fois en sourdine), **Éphémères** et **Rechercher**. Les admins voient aussi des options de gestion.

Les détails du groupe affichent aussi **Chiffrement à sécurité quantique** lorsque la discussion l’utilise. **Mise à niveau vers la sécurité quantique…** indique que White Noise attend de recevoir la discussion mise à niveau.

Touchez **Relais du groupe** pour voir et copier les relais que cette discussion est configurée pour utiliser. La liste n’indique pas si chaque relais est connecté en ce moment. Seuls les admins peuvent modifier ces relais, et leur modification n’est pas encore disponible dans White Noise.

<figure><a href="/docs/android/group-actions.svg"><img src="/docs/android/group-actions.svg" alt="Actions rapides du groupe pour la sourdine, les messages éphémères et la recherche." loading="lazy" width="360" height="100" /></a><figcaption class="type-small">Muet, Éphémères et Rechercher ouvrent les commandes de cette conversation. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

## Modifier les détails du groupe

Seuls les admins peuvent modifier ces détails, et chaque membre voit le résultat.

> Une photo de groupe est envoyée vers un serveur d’images public. Toute personne disposant de son lien peut la voir. Un GIF est envoyé en entier, sans recadrage. Le détail **Photo du groupe** indique si l’image actuelle est chiffrée (seuls les membres du groupe peuvent la voir) ou hébergée sur un serveur d’images public.

La recherche sur le Web envoie votre requête et votre adresse IP à DuckDuckGo et aux hébergeurs d’images.

1. Dans les détails du groupe, touchez **Modifier le nom et la description du groupe**.
2. Sur **Modifier le groupe**, changez le **Nom du Groupe** ou la **Description (facultatif)**.
3. Touchez **Ajouter une photo** ou **Changer la photo**, puis choisissez une image dans Photos ou Fichiers. Vous pouvez aussi toucher **Rechercher une image sur le Web**, ce qui envoie votre recherche et votre adresse IP à DuckDuckGo et aux hébergeurs d’images, ou toucher **Créer à partir d’un emoji** et choisir un ou deux emojis. **Supprimer la photo** efface l’image actuelle.
4. Touchez **Enregistrer le groupe**.

Si l’envoi d’une image échoue, essayez un PNG ou un JPEG.

## Gérer les membres et les admins

> Les membres retirés perdent l’accès à la discussion et ne sont pas prévenus. Le retrait ne peut pas effacer les messages qu’ils ont déjà reçus.

- **Ajouter** : touchez **Ajouter des membres**, puis choisissez les personnes. Un écran de vérification affiche le groupe, les personnes sélectionnées et le compte utilisé. Touchez **Ajouter un membre** ou **Ajouter des membres** pour envoyer les invitations, ou **Annuler**. Dans les groupes de 1 000 membres ou plus, White Noise prévient que les invitations supplémentaires risquent de ne pas être remises. Vous pouvez tout de même continuer.
- **Retirer :** sur un membre, choisissez **Retirer du groupe** et confirmez.
- **Accorder ou retirer le rôle d’admin :** sur un membre, choisissez **Accorder le rôle admin** ou **Révoquer le rôle admin**.
- **Transférer l’administration :** touchez **Transférer l’administration** et choisissez un membre. Vous cessez immédiatement d’être admin.
- **Quitter le rôle d’admin :** touchez **Quitter le rôle admin**. Un autre admin peut vous rétablir plus tard.

Les lignes affichent **Administrateur** ou **Membre**, et **Mise à jour du membre…** pendant une modification. La discussion affiche **Invitation en attente** ou **Retrait en attente** jusqu’à la fin de l’opération. Touchez **Réessayer** si le chargement des membres échoue. Depuis le profil d’une personne, vous pouvez aussi ouvrir **Groupes en commun** et toucher **Ajouter à un groupe** ou **Ajouter à un autre groupe**.

Si certaines personnes ne peuvent pas être ajoutées, White Noise affiche **Certaines personnes n’ont pas été ajoutées** et liste les **Personnes non ajoutées**. Une personne qui est déjà membre, ou dont la clé de signature entre en conflit avec celle d’un membre existant, ne peut pas être ajoutée de nouveau.

### Avertissements avant une modification

White Noise peut vous avertir avant l’ajout ou le retrait de membres ou la modification de leurs rôles. Lisez l’avertissement, car continuer peut laisser certains membres désynchronisés :

- **Cette discussion n’est peut-être pas à jour**. Attendez qu’elle se mette à jour, ou touchez **Continuer quand même** ou **Inviter quand même**.
- **Votre dernière modification est encore en cours de distribution**. Touchez **Attendre**, ou continuez quand même.
- **Un relais a refusé votre dernière modification**. Au moins un des relais du groupe l’a refusée définitivement. Si vous continuez, les membres qui n’utilisent que ce relais risquent de ne pas la recevoir ou de ne pas pouvoir suivre le groupe. Attendre n’y changera rien, et continuer ferme l’avertissement dans cette discussion.

Une bannière **Modification du groupe refusée** peut aussi apparaître après qu’un relais a refusé une modification que vous avez faite.

## Invitations à un groupe

Une invitation indique qui vous a invité (**Invité à discuter par**) et, si vous avez plusieurs profils, **Compte invité :** suivi du nom du profil. Touchez **Accepter** pour rejoindre ou **Refuser** pour décliner. **Invitation en attente** s’affiche tant qu’elle est en attente. Si **Impossible de vérifier l’invitation** s’affiche, touchez **Réessayer**.

> Si l’invitation fait de vous un admin, refuser affiche **Quitter le rôle admin et refuser ?** Les membres du groupe voient que vous avez quitté ce rôle.

## Notifications et messages éphémères

Touchez **Sons et notifications**. Sous **Notifier**, choisissez **Tous les messages**, **Mentions uniquement** ou **Rien**, et définissez un **Schéma de vibration** si vous le souhaitez. Pour mettre la discussion en sourdine pendant un moment, touchez **Muet** et choisissez une durée ou **Durée personnalisée**. Les mentions directes peuvent tout de même notifier. Ces réglages s’appliquent à cet appareil.

> Les admins définissent la minuterie des messages éphémères pour tout le monde. Les nouveaux messages sont supprimés définitivement après la durée choisie ; pour les messages non lus, le décompte démarre à la lecture. La minuterie ne peut pas empêcher les copies enregistrées ni les captures d’écran.

1. Touchez **Éphémères**.
2. Choisissez un préréglage ou **Durée personnalisée**, puis touchez **Enregistrer**. Pour désactiver la minuterie, choisissez **Désactivé** et enregistrez.
3. Touchez **Définir** pour confirmer.

## Signaler un message

Pour signaler un message, choisissez **Signaler ce message**, sélectionnez un motif tel que **Spam ou publicité**, **Propos injurieux** ou **Autre chose**, ajoutez une note facultative et touchez **Envoyer le signalement**.

> Votre signalement est envoyé aux admins de ce groupe, chiffré comme n’importe quel autre message. Ils verront qui l’a signalé.

Les admins voient **Signalé par** sur le message et peuvent toucher **Rejeter le signalement**. Vous pouvez aussi activer **Envoyer à White Noise** pour envoyer une seconde copie à l’équipe de White Noise. Cette copie contient votre signalement et la clé publique de l’expéditeur. Le message lui-même n’est pas partagé, et l’expéditeur n’est pas prévenu. Si la discussion est hors ligne, le signalement est enregistré et envoyé dès qu’elle est de nouveau en ligne.

## Exporter la transcription d’une conversation

Vous pouvez partager ou enregistrer une copie d’une conversation sous forme de fichier JSON.

> **Avertissement :** le fichier de transcription n’est pas chiffré. Il contient le contenu des messages de la conversation et des identifiants en clair. Toute personne qui reçoit ou ouvre le fichier peut le lire. Ne le partagez qu’avec un destinataire de confiance, ou n’enregistrez-le que dans un endroit de confiance.

Le fichier contient les événements Marmot/Nostr internes déchiffrés de la conversation, y compris le contenu des messages, dans l’ordre chronologique. Utilisez-le pour lire ou traiter la conversation. Ce n’est pas une sauvegarde. Vous ne pouvez pas l’utiliser pour restaurer la conversation ni l’état de chiffrement du groupe.

**Pour partager la transcription avec une autre application :**

1. Ouvrez les détails de la conversation.
2. Touchez **Exporter le transcript de la conversation**.
3. Choisissez l’application avec laquelle partager le fichier.

**Pour enregistrer la transcription à l’emplacement de votre choix :**

1. Ouvrez les détails de la conversation.
2. Touchez **Enregistrer la transcription**.
3. Dans le sélecteur de fichiers d’Android, choisissez où enregistrer le fichier.

## Quitter ou supprimer un groupe

> Quitter vous retire du groupe, et il vous faudra une nouvelle invitation pour le rejoindre. Si vous êtes le seul membre, le groupe est supprimé. Si vous êtes le seul admin, transférez d’abord l’administration ; White Noise peut transférer et quitter en une seule étape.

- **Quitter :** touchez **Quitter le groupe**, puis **Quitter**. Si vous êtes le seul admin, choisissez un nouvel admin si on vous le demande, puis touchez **Transférer l’administration et quitter**. Si la sortie n’aboutit pas, vous pouvez réinitialiser le groupe sur cet appareil, comme décrit plus bas.
- **Archiver :** touchez **Archiver** pour la masquer. **Désarchiver** la restaure.
- **Quitter et supprimer :** dans la liste des discussions, appuyez longuement sur une discussion et choisissez **Quitter et supprimer** pour quitter et retirer son historique de cet appareil.
- **Supprimer :** **Supprimer le groupe** apparaît dans les détails du groupe lorsque vous n’en êtes plus membre, ou une fois le groupe dissous. Touchez-le, puis **Supprimer**. Cela retire la discussion de cet appareil uniquement ; rien ne change pour les autres. Pour une discussion directe, la ligne indique **Supprimer la conversation**.

> La dissolution met fin au groupe définitivement pour tout le monde. Personne ne peut plus envoyer ni recevoir de nouveaux messages. Elle est irréversible.

Les admins peuvent toucher **Activer la dissolution**, puis **Dissoudre le groupe**, puis **Dissoudre**. En cas d’échec, vérifiez votre connexion et réessayez.

## Avancé : récupérer un groupe

N’utilisez ces étapes que lorsqu’un groupe cesse de se synchroniser. Dans ce cas, la discussion affiche **Cette discussion ne se synchronise plus. Les messages que vous envoyez attendront qu’elle soit à jour.** et réessaie (**Nouvelle tentative…**). Si elle n’arrive toujours pas à se synchroniser, elle affiche **Cette discussion ne se synchronise toujours pas. Réessayez plus tard.** Pour les autres diagnostics, consultez [Paramètres](/docs/settings/android).

**Rejoindre à nouveau.** Après **Impossible de rétablir la synchronisation du groupe.**, l’envoi de certaines invitations est automatiquement relancé. Réinvitez toute personne qui manque encore dans les détails du groupe. Lorsqu’une invitation arrive, touchez **Examiner l’invitation de**.

> Rejoindre à nouveau remplace les données de chiffrement de cet appareil pour le groupe. L’historique est conservé. Ne rejoignez à nouveau que si vous faites confiance à la personne qui invite ; une version plus récente du groupe ne suffit pas à prouver que l’invitation est fiable.

Touchez **Rejoindre à nouveau** ou **Refuser l’invitation**, et touchez **Réessayer** si la vérification échoue. **Fermer** ferme un avis concernant des messages antérieurs manquants.

**Réinitialiser la copie de cet appareil.**

> La réinitialisation efface l’historique et l’état de chiffrement de ce groupe sur cet appareil uniquement. Rien n’est envoyé au groupe.

Dans les détails du groupe, touchez **Réinitialiser et attendre une nouvelle invitation**, puis **Réinitialiser**. Vous rejoignez le groupe lorsqu’un admin envoie une invitation créée après la réinitialisation.

Pour une discussion directe, la commande équivalente est **Supprimer de cet appareil**, puis **Abandonner**. Elle efface l’historique et l’état de chiffrement de la discussion pour ce compte sur cet appareil. Rien n’est envoyé : l’autre personne peut donc toujours vous voir dans la discussion, et vos autres appareils conservent leur copie. Pour discuter de nouveau, démarrez une nouvelle discussion ou acceptez une nouvelle invitation.

**Groupes en quarantaine.** Un groupe est mis en quarantaine lorsque son état de chiffrement enregistré ne peut pas être chargé en toute sécurité. Activez le mode développeur en touchant sept fois **Version** dans **Paramètres > Aide et assistance > Aide > À propos et licences**. Allez ensuite dans **Paramètres > Aide et assistance > Outils de développement > Groupes en quarantaine** et touchez **Réessayer la récupération**. Touchez **Actualiser les groupes** si le chargement de la liste échoue. La récupération relance toutes les vérifications et conserve l’historique ; elle ne vous fait pas rejoindre le groupe. En cas de succès, le groupe revient dans votre liste de discussions. S’il reste en quarantaine, l’historique est toujours conservé ; réessayez plus tard.

**Redémarrez White Noise.** Cet avis apparaît une fois par discussion lorsqu’un groupe n’a pas pu être restauré après la lecture de son état antérieur. Forcez l’arrêt de White Noise dans les paramètres d’Android ou redémarrez votre téléphone, puis ouvrez White Noise.

## Voir aussi

- [Messages](/docs/using/messages/android)
- [Paramètres](/docs/settings/android)
- [Groupes sur iOS](/docs/using/groups/ios)
