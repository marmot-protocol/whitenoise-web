# Notifications

Autorisez les alertes, choisissez comment White Noise vérifie les messages et décidez de ce qui apparaît dans les notifications. Ouvrez **Paramètres**, puis **Notifications**.

## Autoriser les notifications

Si iOS n’a pas encore posé la question, l’écran affiche **Autorisez les notifications pour utiliser ces options** avec un bouton **Autoriser les notifications**.

1. Touchez **Autoriser les notifications**.
2. Acceptez la demande d’autorisation d’iOS.

Résultat attendu : les choix de notification deviennent disponibles.

Si l’écran affiche **Les notifications sont désactivées**, touchez **Ouvrir Réglages**, activez les notifications pour White Noise dans les Réglages iOS, puis revenez.

<figure><a href="/docs/ios/notifications.svg"><img src="/docs/ios/notifications.svg" alt="Les notifications sont désactivées, avec Ouvrir Réglages et des choix d’aperçu des notifications grisés." loading="lazy" width="1206" height="2340" /></a><figcaption class="type-small">Lorsque les notifications iOS sont désactivées, utilisez Ouvrir Réglages pour les autoriser. Les choix d’aperçu restent indisponibles tant que les notifications locales ne peuvent pas être distribuées. Cette image ne démontre pas la distribution push. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

## Choisir comment les messages arrivent

Sous **Profil actuel**, chaque profil a ses propres choix :

- **Notifications locales** affiche les notifications de messages sur cet iPhone. Si Native Push est désactivé, la distribution peut attendre que White Noise soit actif.
- **Native Push** utilise un signal de réveil générique pour que White Noise puisse vérifier les nouveaux messages en arrière-plan, et aide les notifications à arriver lorsque White Noise est fermé. Les détails des messages restent sur cet iPhone.

Pour être alerté pendant que White Noise est en arrière-plan, activez les deux interrupteurs. Si **La configuration des notifications push natives est incomplète.** apparaît, touchez **Réessayer** en dessous.

## Mentions dans les discussions en sourdine

Lorsque **Mentions dans les discussions en sourdine** est activé, vous continuez à recevoir une notification quand on vous mentionne dans les discussions en sourdine, y compris celles réglées sur **Rien**. Ce réglage s’applique à tous les profils de cet appareil. Désactivez-le pour garder les discussions en sourdine totalement silencieuses.

## Aperçus sur l’écran verrouillé

Sous **Tous les profils sur cet appareil**, **Aperçu des notifications** s’applique à chaque profil. Choisissez **Expéditeur et message**, **Expéditeur uniquement** ou **Générique** ; la ligne d’exemple montre ce que chaque mode affiche. Choisissez un aperçu plus réduit si d’autres personnes peuvent voir votre téléphone. Une mention dans un aperçu affiche le nom de la personne, ou un npub abrégé lorsque le nom est inconnu.

Lorsque cet iPhone est dissocié d’un profil, White Noise supprime les notifications de ce profil de cet iPhone. Les notifications de vos autres profils restent.

Les réglages d’aperçu et de mentions ne sont disponibles que si **Notifications locales** est activé et si les notifications sont autorisées dans iOS.

## Outils de développement

Après avoir activé **Outils de développement** dans **Paramètres > Outils de développement**, l’écran des notifications affiche aussi une section **Développeur**. Elle indique l’état du jeton APNS et du serveur push, avec **Demander un jeton APNS**, **Actualiser le jeton APNS** et **Synchroniser l'enregistrement natif** pour diagnostiquer l’enregistrement push. La configuration ordinaire des notifications n’a besoin que des choix ci-dessus.

## Si les notifications sont en retard ou absentes

1. Vérifiez que les notifications sont autorisées pour White Noise dans les Réglages iOS.
2. Vérifiez que **Notifications locales** est activé pour le profil actuel.
3. Activez **Native Push** pour que les vérifications puissent s’exécuter en arrière-plan.
4. Ouvrez White Noise. Les messages en attente arrivent pendant que l’application est active.

## Voir aussi

- [Médias et téléchargements sur iOS](/docs/using/media/ios)
- [Notifications sur Android](/docs/using/notifications/android)
