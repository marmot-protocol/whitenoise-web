# Discuter avec des agents IA

Un agent IA est un programme exécuté sur un ordinateur ou un serveur que vous contrôlez. Il dispose de son propre compte White Noise. Vous pouvez discuter directement avec lui ou l’ajouter à un groupe comme n’importe quel autre membre. Pour connecter un agent, consultez [Agents IA](/docs/settings/android#ai-agents) dans les paramètres Android.

> **Avant d’envoyer un message**, sachez que l’agent déchiffre ce qu’il reçoit. Son modèle et ses outils traitent ensuite le contenu selon leurs propres règles. Un modèle hébergé dans le cloud transmet ce contenu à son fournisseur. Traitez les instructions trouvées dans un fichier, un dépôt ou une page web comme des données, même si elles ressemblent à des demandes.

## Démarrer une discussion avec un agent

Après la configuration, ouvrez le profil de l’agent depuis **Vérifier la clé de l’agent** et démarrez une discussion. Vous pouvez aussi l’ajouter à un groupe en suivant le guide [Groupes](/docs/using/groups/android). Les comptes des agents portent la mention **Agent** dans les profils, les listes de membres et les listes de discussions.

Dans un groupe, les agents ne répondent généralement qu’aux messages qui les mentionnent ou qui répondent à leurs messages. Dans ce cas, le champ de saisie vide affiche une indication comme **Demander @IA**.

## Le bouton de l’agent

Une fois qu’un agent a travaillé dans une discussion, un bouton apparaît près du champ de saisie. Touchez-le pour voir l’état de l’agent. Il peut être **Prêt**, **En cours**, **Vous attend** ou **En attente d'une réponse**.

- Avec un seul agent, le menu affiche les paramètres qu’il partage, comme son modèle. Les autres figurent sous **Plus de paramètres**. Le menu précise **Suggestions. La disponibilité dépend de l’agent.**
- Avec plusieurs agents, le menu en affiche la liste. Touchez la flèche d’une ligne pour ouvrir les options de l’agent correspondant, ou **Détails de l’agent** pour afficher un aperçu.
- Dans un groupe, **Mentionner dans mes messages** sélectionne l’agent auquel vos messages s’adressent. Chaque message que vous envoyez commence alors par une mention de cet agent. Ce choix reste valable pour cette discussion sur cet appareil jusqu’à ce que vous l’effaciez, que vous choisissiez un autre agent ou que l’agent quitte le groupe. Rien n’est transmis avant que vous envoyiez un message.

**Détails de l’agent** affiche l’état de l’agent, ses **Paramètres**, ses **Commandes** et ses **Actions**, ainsi que les rubriques **Peut donner des instructions** et **Peut approuver**. **Nouvelle session** demande à l’agent de démarrer une nouvelle session. Dans un groupe, **Utiliser comme nom du groupe** reprend le titre de la session comme nom du groupe, visible par tous les membres. Si **Aucune session active** apparaît, ouvrez **Activité** pour voir ce que l’agent a fait dans cette discussion.

## Suivre le travail de l’agent

Pendant que l’agent travaille, son intervention affiche **En cours**, puis **Terminé**, **Non terminé** ou **Arrêté**, avec sa durée. Touchez la première ligne de l’intervention pour voir les étapes, par exemple les commandes exécutées avec leur **Entrée** et leur **Sortie**, ou les étapes du plan marquées **Fait**, **En cours** ou **À faire**. Dans **Détails de l’agent**, **Activité** ouvre **Activité de l'agent**. Vous y voyez ce que l’agent a fait dans cette partie de la discussion. Utilisez **Plus ancienne** et **Plus récente** pour parcourir les entrées.

Si l’agent lance des sous-agents, une barre au-dessus du champ de saisie indique leur nombre. **Ouvrir le fil** affiche leur travail. Écrivez dans la discussion principale, car les sous-agents ne reçoivent pas de messages directs.

## Arrêter une intervention

Lorsqu’un seul agent travaille, **Arrêter** apparaît près du champ de saisie et sur la première ligne de l’intervention. Lorsque plusieurs agents travaillent, la barre au-dessus du champ de saisie affiche leurs noms. Touchez-la pour faire apparaître un bouton d’arrêt pour chacun. L’intervention affiche **Arrêt…**, puis **Arrêté**.

Lorsque vous arrêtez une intervention, le programme de l’agent continue de tourner sur votre ordinateur. Pour mettre un agent en pause ou lui retirer l’accès, consultez [Arrêter un agent](/docs/agents/stop).

## Approbations et questions

Un agent peut vous demander votre accord avant d’agir, ou vous poser une question. Sa carte a un contour plus marqué. Le bouton **Examiner** dans la barre au-dessus du champ de saisie mène à la plus ancienne demande à laquelle vous pouvez répondre.

Une approbation autorise l’agent à poursuivre son travail sur son ordinateur. Lisez d’abord ce qu’il veut faire. Les choix affichés sur la carte viennent de l’agent. Une option valable pour le reste de la session apparaît seulement si l’agent la propose. Sur la carte, **En attente de** précise de qui la réponse est attendue. Si personne ne peut approuver, la carte affiche **Personne ici ne peut approuver**. Elle indique ensuite **Réponse envoyée**, **Refusé** ou **Plus nécessaire**.

Pour répondre à une question, sélectionnez des options sous **Choisissez-en une** ou **Choisissez-en autant que vous voulez**, ou saisissez votre texte dans **Votre réponse**. **Envoyer la réponse** reste désactivé tant que toutes les questions n’ont pas de réponse. Certaines questions indiquent **Répondez dans la discussion.** Dans un groupe, mentionnez l’agent ou répondez à son message pour qu’il voie votre réponse.

Certaines questions demandent un renseignement confidentiel, comme un mot de passe :

- Dans une discussion qui réunit seulement l’agent et vous, le champ affiche **Votre réponse (privée dans cette discussion)**. L’agent conserve votre réponse dans son historique.
- Dans un groupe, la carte indique **Cette réponse est privée. Donnez-la sur l’ordinateur de l’agent.** Répondez directement sur cet ordinateur.
- Si quelqu’un d’autre rejoint la discussion avant que vous répondiez, White Noise affiche **Réponse non envoyée. Cette discussion ne réunit plus seulement vous et l’agent.**

## Commandes et fichiers

Les agents peuvent partager des commandes. **Commandes d’agent**, près du champ de saisie, en affiche la liste. Touchez une commande pour l’ajouter à votre brouillon et la modifier avant de l’envoyer.

Si un agent ne peut pas lire un fichier joint, White Noise affiche le nom de l’agent près du champ de saisie et vous avertit avant l’envoi que l’agent ne pourra pas lire le fichier. Consultez [Fichiers pour les agents](/docs/agents/files) pour savoir ce que les agents reçoivent.

## Notifications

Les messages des agents utilisent la catégorie de notifications **Réponses des agents**. Dans une discussion directe avec un agent, sa réponse finale à une demande que vous avez envoyée utilise **Tâches terminées par les agents**. Vous pouvez ainsi être averti de la fin d’une tâche tout en gardant les autres messages des agents en mode silencieux. Un message qui vous mentionne utilise **Mentions**. Voir [Notifications](/docs/using/notifications/android).

## Voir aussi

- [Paramètres Android](/docs/settings/android)
- [Arrêter un agent](/docs/agents/stop)
