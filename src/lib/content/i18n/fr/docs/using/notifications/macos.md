# Notifications

White Noise pour macOS envoie des notifications sur votre Mac lorsque l’application est ouverte. L’application Mac ne dispose pas de réglage de notifications push. Vous ne recevez donc aucune notification tant qu’elle est fermée. Ouvrez les paramètres, puis **Notifications**.

Ce guide s’appuie sur le [code source macOS examiné](/docs/compatibility#macos).

## Autoriser les notifications

Si macOS n’a pas encore demandé votre autorisation, la page affiche **Les notifications ne sont pas encore autorisées** et le bouton **Autoriser les notifications**.

1. Cliquez sur **Autoriser les notifications**.
2. Dans la demande d’autorisation de macOS, autorisez les notifications.

Si la page affiche **Les notifications sont désactivées**, cliquez sur **Ouvrir Réglages Système**, autorisez les notifications de White Noise, puis revenez à l’application.

## Activer les notifications de messages

Chaque profil a son propre réglage. Activez **Notifications locales** pour recevoir des notifications de ce profil sur votre Mac lorsque White Noise est ouvert.

Pour continuer à recevoir des notifications après un redémarrage, activez **Lancer White Noise à l’ouverture de session** dans les [Préférences](/docs/settings/macos#preferences).

## Choisir ce que les notifications affichent

**Avant de choisir :** macOS affiche le texte des notifications dans les bannières, le conserve dans le centre de notifications et peut aussi l’afficher sur l’écran verrouillé.

Vous pouvez choisir le contenu des notifications sous **Aperçu**.

- **Afficher l'aperçu du message** : la personne qui a envoyé le message, le nom du groupe et le texte du message.
- **Expéditeur uniquement** : la personne qui a envoyé le message, sans le texte.
- **Tout masquer** : une notification générique, sans expéditeur ni texte.

<figure><a href="/docs/macos/notifications.svg"><img src="/docs/macos/notifications.svg" alt="Paramètres Notifications dans White Noise pour macOS affichant Autoriser les notifications, Notifications locales et les options Aperçu." loading="lazy" width="760" height="672" /></a><figcaption class="type-small">Paramètres Notifications affichant l’état d’autorisation, Notifications locales et les choix d’Aperçu. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

## Agir depuis une notification

Les notifications de message incluent **Répondre** (saisissez votre texte dans **Message** puis cliquez sur **Envoyer**) et **Marquer comme lu** pour vous permettre de réagir sans ramener White Noise au premier plan. Ces deux actions nécessitent de déverrouiller votre Mac avant de s’exécuter.

## Ce qui ne déclenche pas de notification

- La discussion ouverte et visible à l’écran.
- Les discussions mises en sourdine. Pour mettre une discussion en sourdine, faites un clic droit sur celle-ci dans la liste et choisissez **Couper le son**, ou cliquez sur **Couper le son** dans ses informations.
- Les discussions archivées.
- Les messages dans les invitations que vous n’avez pas acceptées. L’invitation elle-même déclenche une notification.

Lorsque les notifications sont autorisées, l’icône White Noise dans le Dock indique le nombre de messages non lus.

## Si vous ne recevez pas de notifications

1. Vérifiez que vous avez autorisé les notifications de White Noise dans les Réglages Système.
2. Vérifiez que l’option **Notifications locales** est activée pour le profil actuel.
3. Vérifiez que la discussion n’est ni en sourdine ni archivée.
4. Gardez White Noise ouvert. L’application vérifie si vous avez de nouveaux messages à son ouverture.

## Voir aussi

- [Messages](/docs/using/messages/macos)
- [Paramètres macOS](/docs/settings/macos)
- [Problèmes de notifications](/docs/troubleshooting/notifications)
