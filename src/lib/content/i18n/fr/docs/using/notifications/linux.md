# Notifications

Réglez les alertes de bureau, les sons et les aperçus des messages dans White Noise sous Windows et Linux.

Les instructions correspondent à la version `v2026.11.27-build.2` (voir [Compatibilité](/docs/compatibility#linux-and-windows)) et s’appliquent à Windows et à Linux, sauf indication contraire. Les captures montrent la version Linux `v2026.10.6-build.1` avec des données fictives hors ligne. La messagerie entre clients et la récupération complète n’ont pas été vérifiées.

## Choisir ce qui apparaît sur votre bureau

> Les notifications du bureau s’affichent en dehors de la conversation chiffrée. Le centre de notifications ou l’écran de verrouillage de votre bureau peut les exposer. Désactiver les aperçus de messages masque le texte du message, mais le titre de la notification reste visible.

1. Ouvrez **Settings > Notifications**.
2. Sous **Desktop alerts**, réglez **Desktop notifications** pour activer ou désactiver les alertes de message.
3. Réglez **Desktop alert sound** pour le son des notifications.
4. Désactivez **Message previews** pour afficher **New message** à la place du texte du message.
5. Choisissez **Send test** à côté de **Send a test notification** pour vérifier les réglages actuels du son et de l’aperçu.

Les réglages du son, des aperçus et des tests fonctionnent uniquement si **Desktop notifications** est activé. Les notifications de bureau, les sons et les aperçus sont activés par défaut sur une nouvelle installation. Vérifiez-les avant d’utiliser White Noise sur un écran partagé.

**Message tones**, sous **In-app sounds**, est une option séparée pour les sons brefs joués à l’envoi ou à la réception d’un message, ou en cas d’échec de l’envoi. Désactivez-la aussi si vous souhaitez couper ces sons.

Sous Windows, les alertes apparaissent comme des notifications émises par une icône White Noise temporaire dans la zone de notification et utilisent le son système Astérisque. Sous Linux, les alertes sont transmises au service de notification de votre environnement de bureau.

<figure><a href="/docs/linux/notifications.svg"><img src="/docs/linux/notifications.svg" alt="Réglages des notifications de bureau, du son et des aperçus de messages, avec le bouton Send test, dans une version antérieure." loading="lazy" width="1110" height="442" /></a><figcaption class="type-small">Paramètres de notification dans une version antérieure. La version actuelle les regroupe sous Desktop alerts et In-app sounds. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

## Mettre une conversation en sourdine

1. Faites un clic droit sur la ligne de la conversation dans la liste des discussions.
2. Choisissez **Mute**.
3. Pour rétablir les alertes plus tard, faites un clic droit sur la ligne et choisissez **Unmute**.

La mise en sourdine modifie votre préférence locale, et non l’appartenance au groupe ni les réglages des autres personnes. Elle est distincte de la désactivation des notifications du bureau pour toute l’application.

La cloche dans l’en-tête d’une conversation ouvre sa boîte **Mentions**. Pour couper ou rétablir les notifications, utilisez Mute ou Unmute dans le menu de la liste des discussions.

## Comprendre quand une alerte est envoyée

La réception d’un message peut déclencher une notification si vous consultez une autre discussion ou si l’application est en arrière-plan. White Noise ne déclenche pas d’alerte si sa fenêtre est active et que vous consultez déjà cette conversation.

Les discussions en sourdine, vos propres messages et les messages des personnes bloquées ne déclenchent pas d’alerte. Les modifications, réactions, suppressions et événements système ne déclenchent pas d’alerte de nouveau message. Les comptes connectés peuvent recevoir des messages en arrière-plan pendant que vous consultez un autre compte.

Les alertes de bureau nécessitent que White Noise soit en cours d’exécution et que le compte soit connecté. **Lock now** suspend la messagerie jusqu’à ce que vous saisissiez de nouveau le mot de passe du coffre. Aucun service de notifications push ne vous avertit quand l’application est fermée.

## Si des alertes ou des sons sont absents

1. Vérifiez que **Desktop notifications** est activé, puis choisissez **Send test**. Sous Linux, l’application indique si le service de notification a accepté le test. Sous Windows, elle vous demande de vérifier si l’alerte de test s’affiche.
2. Vérifiez les paramètres de notification du système, le mode Ne pas déranger ou Concentration, et la sortie audio. Ces réglages peuvent masquer les alertes ou couper leur son même si White Noise demande de les afficher.
3. Vérifiez que la conversation n’est pas en sourdine.
4. Pour tester avec un message réel, quittez la conversation ou déplacez le focus vers une autre fenêtre. Un message qui arrive dans la conversation ouverte et active reste volontairement silencieux.
5. Si le message lui-même n’est pas arrivé, vérifiez la connexion, l’état du signataire et les réglages de notification.

Si le problème persiste, consultez [Diagnostic et journaux locaux](/docs/settings/linux/diagnostics). Avant de partager des journaux, retirez les contenus de messages et les informations de compte que vous souhaitez garder privés.

## Voir aussi

- [Paramètres sous Linux et Windows](/docs/settings/linux)
- [Groupes](/docs/using/groups/linux)
- [Contrôles de confidentialité](/docs/using/privacy/linux)
