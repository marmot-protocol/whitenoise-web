# Notifications

**Résultat :** Les nouveaux messages déclenchent une alerte pendant que White Noise s’exécute en arrière-plan.

Les notifications ne sont que des alertes. L’absence d’alerte ne signifie pas qu’un message a échoué, et une alerte ne prouve pas la distribution.

## Diagnostic

1. Ouvrez White Noise et cherchez le message attendu. S’il apparaît, concentrez-vous sur les réglages d’alerte ci-dessous. S’il est absent, consultez aussi la [distribution des messages](/docs/troubleshooting/delivery).
2. Assurez-vous que votre système d’exploitation autorise les notifications pour White Noise. Vous gérez cette autorisation dans les réglages système de votre appareil. Sur Android, **Paramètres > Notifications > Distribution et batterie** affiche **Autorisation des notifications** comme Autorisée ou Bloquée sous **Contrôles Android**, et **Paramètres de notification Android** sur l’écran Notifications ouvre la page système.
3. Vérifiez ce qui peut limiter l’activité en arrière-plan. L’économie de batterie, l’économie de données, les modes de concentration et les restrictions d’exécution en arrière-plan peuvent retarder ou masquer les alertes. Sur Android, **Paramètres > Notifications > Distribution et batterie** indique si les alertes arrivent en **Push** ou en **Local**, et la **Politique de batterie** comme Optimisée, Sans restriction ou Restreinte.
4. Assurez-vous que l’appareil reste connecté en arrière-plan. Les VPN et les réseaux restrictifs peuvent bloquer les services dont dépendent les alertes.
5. Vérifiez les réglages de sourdine de la discussion (et les réglages de mentions lorsqu’ils sont disponibles). Voir Groupes pour [Android](/docs/using/groups/android#notifications-and-disappearing-messages), [iOS](/docs/using/groups/ios#notifications-and-disappearing-messages), [macOS](/docs/using/groups/macos) ou [Linux](/docs/using/groups/linux).
6. Vérifiez les options de distribution pour [Android](/docs/using/notifications/android), [iOS](/docs/using/notifications/ios), [macOS](/docs/using/notifications/macos) ou [Linux](/docs/using/notifications/linux). Les notifications push du téléphone ont leurs propres flux de données, décrits dans la [politique de confidentialité](/privacy).
7. Gardez votre installation. Réinstaller pour réparer les alertes peut supprimer les conversations stockées sur l’appareil.

## Résultat attendu

Lorsque l’application est en arrière-plan, un message de test d’un contact déclenche une alerte, et le message est visible à l’ouverture de l’application.

## Escalade

Signalez la version de l’application, la plateforme, la version du système d’exploitation et tous les réglages que vous avez modifiés. Masquez les aperçus de messages et les noms de contacts dans les captures d’écran.
