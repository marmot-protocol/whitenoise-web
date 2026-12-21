# Notifications

Choisissez ce que les notifications affichent, comment White Noise les reçoit en arrière-plan et quels sons elles utilisent. Ouvrez **Paramètres**, puis **Notifications**. L’écran propose **Aperçu des notifications** et quatre liens : **Profils de notification**, **Sons et vibration**, **Distribution et batterie** et **Paramètres de notification Android**.

## Autoriser les notifications

1. Touchez **Autoriser les notifications**.
2. Acceptez la demande d’autorisation d’Android.

White Noise peut d’abord afficher **Sachez quand quelqu’un répond**, par exemple après l’ouverture d’une discussion. Touchez **Activer les notifications** pour afficher la demande Android. Si vous choisissez **Pas maintenant**, White Noise ne vous relancera pas, mais vous pourrez encore toucher **Autoriser les notifications** par la suite.

Si vous refusez, White Noise affiche **Autorisation de notification refusée**. L’écran affiche alors **Les notifications sont désactivées**. Touchez-le pour ouvrir les paramètres d’Android, activez les notifications pour White Noise, puis revenez.

<figure><a href="/docs/android/notifications.svg"><img src="/docs/android/notifications.svg" alt="Paramètres de notifications avec les choix d’aperçu Nom et message, Nom uniquement et Masqué entourés." loading="lazy" width="1080" height="1730" /></a><figcaption class="type-small">Capture de la version 2026.11.17 (avant l’ajout de Profils de notification) : l’aperçu des notifications détermine si les alertes incluent les noms et le texte des messages. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

## Choisir ce que les notifications affichent

Sous **Aperçu des notifications**, choisissez une option :

- **Nom et message** affiche l’expéditeur et le texte du message.
- **Nom uniquement** affiche l’expéditeur et la conversation, et masque le texte du message et l’emoji de réaction.
- **Masqué** affiche le nom White Noise et une ligne générique **Nouvelle notification**.

Tant que vous n’avez pas accepté une invitation à un groupe, seule l’invitation déclenche une notification. Elle indique **Invitation à** suivi du nom du groupe, ou **Ouvrez White Noise pour afficher l’invitation** lorsque le groupe n’a pas de nom, et ne nomme jamais la personne qui vous a invité. Les messages, les réactions et les changements d’administration dans ce groupe restent silencieux jusqu’à ce que vous acceptiez.

Lorsque Android masque le contenu sensible sur l’écran de verrouillage, les notifications White Noise n’y affichent que le nom de White Noise et **Nouvelle notification**.

Le choix d’aperçu s’applique à tous les comptes de cet appareil. Si l’enregistrement échoue, une ligne **Réessayer** apparaît avec la note **Les modifications peuvent être perdues après un redémarrage.** Touchez **Réessayer** jusqu’à ce qu’elle disparaisse. Maintenez le doigt sur un réglage de notification pour en voir une courte explication.

## Images dans les notifications

Avec **Nom et message** ou **Nom uniquement**, une notification peut afficher l’image du contact ou du groupe. À défaut, elle revient à une pastille avec une lettre. Un message contenant une photo affiche « a envoyé une photo » avec Nom et message, et **Nouveau message** avec Nom uniquement. Avec **Masqué**, une notification n’affiche que le nom White Noise et **Nouvelle notification**.

## Profils de notification

Un profil de notification suspend certaines notifications selon un horaire ou pendant un temps donné. Tant qu’un profil est actif, seules les discussions, les personnes et les exceptions que vous avez choisies peuvent déclencher une notification sur cet appareil. Les messages continuent d’arriver et s’affichent comme non lus. Les discussions mises en sourdine le restent. Les profils s’appliquent à tous les comptes sur cet appareil.

Ouvrez **Paramètres > Notifications > Profils de notification**. White Noise fournit les profils **Sommeil**, **Travail** et **Concentration**. Les horaires de sommeil et de travail restent désactivés tant que vous ne les activez pas. Touchez un profil pour le modifier ou **Créer un profil** pour en ajouter un. Vous pouvez en avoir jusqu’à dix.

Dans un profil, vous pouvez définir les réglages suivants :

- Renseignez **Nom du profil** et sélectionnez un émoji avec **Choisir un emoji**.
- Dans **Horaire**, activez **Activer automatiquement**, puis réglez **Début**, **Fin** et **Jours**. Si l’heure de fin précède l’heure de début, la période se termine le lendemain.
- Dans **Notifications autorisées**, choisissez les **Discussions autorisées** et les **Personnes autorisées**. Les personnes autorisées peuvent déclencher une notification dans n’importe quelle discussion. Les discussions et les personnes choisies sont propres au compte connecté. Changez de compte pour faire vos choix pour un autre compte.
- Les options **Autoriser tous les messages privés**, **Notifier les mentions**, **Laisser passer les messages répétés** et **Autoriser les invitations et les changements de groupe** ajoutent des exceptions. Avec **Laisser passer les messages répétés**, un deuxième message de la même personne dans les trois minutes déclenche une notification.

Touchez **Enregistrer** pour conserver vos modifications. **Supprimer le profil** supprime le profil, son horaire et ses discussions autorisées.

### Activer ou désactiver un profil

Sur l’écran **Profils de notification**, touchez le bouton **Profils de notification** en haut de la page. Choisissez un profil et sa durée : **Pendant 1 heure**, **Jusqu'à ce que je le désactive** ou jusqu’à l’heure de fin prévue si un horaire existe. Tant qu’un profil est actif, vous pouvez le désactiver sur le même écran, où son nom est affiché.

**Accès rapide** propose deux options :

- **Afficher dans la liste des discussions** ajoute à la liste des discussions un bouton qui ouvre les mêmes options.
- **Ajouter aux réglages rapides** ajoute la tuile **Profil de notification** aux réglages rapides d’Android. La tuile active un profil jusqu’à ce que vous le désactiviez. Si l’option n’apparaît pas, ajoutez la tuile depuis l’écran de modification des réglages rapides.

Tant qu’un profil est actif, la liste des discussions affiche une indication comme « Seules les discussions autorisées vous notifient. ». Touchez-la pour changer ou désactiver le profil. Un profil activé manuellement est prioritaire sur un horaire. Si vous désactivez un profil pendant sa période prévue, il reste désactivé jusqu’à la fin de cette période.

## Répondre depuis une notification

Une notification de message propose **Répondre** et **Marquer comme lu**. **Répondre** peut aussi proposer vos réactions rapides. Si votre téléphone ou White Noise est verrouillé, White Noise vous demande de réessayer après le déverrouillage. Une réponse contenant une clé privée n’est pas envoyée. Ouvrez la discussion pour la vérifier.

## Choisir une méthode de distribution

Ouvrez **Distribution et batterie**. Sous **Réception**, choisissez une option :

- **Notifications push** utilise les serveurs de Google (Firebase Cloud Messaging) pour réveiller brièvement White Noise, qui vérifie alors les messages en toute sécurité.
- L’option **Notifications** maintient une connexion permanente tant que les notifications sont activées et les crée sur cet appareil.

Le push peut être indisponible. L’écran en indique alors la raison : **Indisponible : cette version n’a pas de serveur push configuré.**, **Nécessite des services Google Play compatibles.** ou **Indisponible : Firebase n’est pas configuré ou n’a pas pu démarrer.** Utilisez alors **Notifications**. La ligne **Distribution et batterie** de l’écran principal indique la méthode active : **Push** ou **Local**.

## Vérifier les contrôles Android

Sous **Contrôles Android**, **Distribution et batterie** affiche :

- **Autorisation des notifications** : **Autorisée** ou **Bloquée**. Les alertes n’apparaissent que si elle est autorisée.
- **Politique de batterie** : **Optimisée**, **Sans restriction**, **Restreinte** ou **Indisponible**. La politique de batterie peut retarder la distribution dans les deux modes.

Touchez un élément pour ouvrir le réglage Android correspondant. Si White Noise signale **Impossible d’ouvrir les réglages de notifications**, ouvrez les paramètres d’Android et trouvez White Noise vous-même. Les valeurs sont actualisées à votre retour.

## Sons et vibration

Ouvrez **Sons et vibration**. Android règle le son, la vibration et l’importance de chaque catégorie de notifications. Touchez une catégorie pour ouvrir ses paramètres Android. Les catégories sont Messages directs, Messages de groupe, Mentions, Réactions, Réponses des agents, Tâches terminées par les agents, Invitations, Modifications d’appartenance aux groupes, Mises à jour de l’application, Connexion à vérifier et Sécurité du compte. Android vous permet aussi de définir un son pour une discussion ou une personne.

Sous **Sons White Noise** :

- **White Noise Ding** et **White Noise Pulse** : touchez-en un pour l’écouter, et touchez de nouveau pour l’arrêter. L’aperçu suit le volume des notifications, le mode Silencieux et Ne pas déranger, et ne modifie aucune alerte.
- **Ajouter aux sons Android** ajoute les deux sonneries au sélecteur de sons d’Android. Ouvrez ensuite une catégorie et choisissez **Son**. Certains appareils les listent sous Mes sons. Cet ajout ne modifie aucune alerte. Les conversations et les personnes qui ont leur propre son le conservent.

### Discret pendant les podcasts

**Discret pendant les podcasts** est désactivé par défaut, et White Noise conserve un choix que vous avez déjà fait. Lorsque vous l’activez, les messages arrivent en silence pendant la lecture d’un podcast ou d’un livre audio, afin de ne pas l’interrompre. Les mentions déclenchent toujours une alerte.

## Voir aussi

- [Médias et téléchargements sur Android](/docs/using/media/android)
- [Notifications sur iOS](/docs/using/notifications/ios)
