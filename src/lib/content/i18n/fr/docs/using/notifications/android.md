# Notifications

Choisissez ce que les notifications affichent, comment White Noise les reçoit en arrière-plan et quels sons elles utilisent. Ouvrez **Paramètres**, puis **Notifications**. L’écran propose un choix **Aperçu des notifications** et trois liens : **Sons et vibration**, **Distribution et batterie** et **Paramètres de notification Android**.

## Autoriser les notifications

1. Touchez **Autoriser les notifications**.
2. Acceptez la demande d’autorisation d’Android.

Si vous refusez, White Noise affiche **Autorisation de notification refusée**. L’écran affiche alors **Les notifications sont désactivées**. Touchez-le pour ouvrir les paramètres d’Android, activez les notifications pour White Noise, puis revenez.

<figure><a href="/docs/android/notifications.svg"><img src="/docs/android/notifications.svg" alt="Paramètres de notifications avec les choix d’aperçu Nom et message, Nom uniquement et Masqué entourés." loading="lazy" width="1080" height="1730" /></a><figcaption class="type-small">L’aperçu des notifications détermine si les alertes incluent les noms et le texte des messages. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

## Choisir ce que les notifications affichent

Sous **Aperçu des notifications**, choisissez une option :

- **Nom et message** affiche l’expéditeur et le texte du message.
- **Nom uniquement** affiche l’expéditeur et la conversation, et masque le texte du message et l’emoji de réaction.
- **Masqué** affiche le nom White Noise et une ligne générique **Nouvelle notification**.

Tant que vous n’avez pas accepté une invitation à un groupe, seule l’invitation déclenche une notification. Elle indique **Invitation à** suivi du nom du groupe, ou **Ouvrez White Noise pour afficher l’invitation** lorsque le groupe n’a pas de nom, et ne nomme jamais la personne qui vous a invité. Les messages, les réactions et les changements d’administration dans ce groupe restent silencieux jusqu’à ce que vous acceptiez.

Le choix d’aperçu s’applique à tous les comptes de cet appareil. Si l’enregistrement échoue, une ligne **Réessayer** apparaît avec la note **Les modifications peuvent être perdues après un redémarrage.** Touchez **Réessayer** jusqu’à ce qu’elle disparaisse. Maintenez le doigt sur un réglage de notification pour en voir une courte explication.

## Images dans les notifications

Avec **Nom et message** ou **Nom uniquement**, une notification peut afficher l’image du contact ou du groupe. À défaut, elle revient à une pastille avec une lettre. Un message contenant une photo affiche « a envoyé une photo » avec Nom et message, et **Nouveau message** avec Nom uniquement. Avec **Masqué**, une notification n’affiche que le nom White Noise et **Nouvelle notification**.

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

Ouvrez **Sons et vibration**. Android définit le son, la vibration et l’importance pour chaque catégorie de notification ; touchez donc une catégorie pour ouvrir ses réglages Android. Les catégories sont Messages directs, Messages de groupe, Mentions, Réactions, Invitations, Modifications d’appartenance aux groupes, Activité de l'agent, Mises à jour de l'application et Résumé des notifications. Android vous permet aussi de définir un son pour une seule conversation ou une seule personne.

Sous **Sons White Noise** :

- **White Noise Ding** et **White Noise Pulse** : touchez-en un pour l’écouter, et touchez de nouveau pour l’arrêter. L’aperçu suit le volume des notifications, le mode Silencieux et Ne pas déranger, et ne modifie aucune alerte.
- **Ajouter aux sons Android** ajoute les deux sonneries au sélecteur de sons d’Android. Ouvrez ensuite une catégorie et choisissez **Son**. Certains appareils les listent sous Mes sons. Cet ajout ne modifie aucune alerte. Les conversations et les personnes qui ont leur propre son le conservent.

### Discret pendant les podcasts

**Discret pendant les podcasts** est désactivé par défaut, et White Noise conserve un choix que vous avez déjà fait. Lorsque vous l’activez, les messages arrivent en silence pendant la lecture d’un podcast ou d’un livre audio, afin de ne pas l’interrompre. Les mentions déclenchent toujours une alerte.

## Voir aussi

- [Médias et téléchargements sur Android](/docs/using/media/android)
- [Notifications sur iOS](/docs/using/notifications/ios)
