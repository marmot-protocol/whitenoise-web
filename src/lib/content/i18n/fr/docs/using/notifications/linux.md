# Notifications

Gérez les alertes du bureau, les sons et les aperçus de messages dans White Noise pour Linux.

Le texte suit la [source Linux vérifiée](/docs/compatibility#linux). Les captures d’écran montrent `v2026.10.6-build.1` avec des données synthétiques hors ligne. Les commandes peuvent différer ; la messagerie entre clients différents et la récupération complète n’ont pas été vérifiées.

## Choisir ce qui apparaît sur votre bureau

> Les notifications du bureau s’affichent en dehors de la conversation chiffrée. Le centre de notifications ou l’écran de verrouillage de votre bureau peut les exposer. Désactiver les aperçus de messages masque le texte du message, mais le titre de la notification reste visible.

1. Ouvrez **Settings > Notifications**.
2. Sous **Incoming messages**, réglez **Desktop notifications** pour activer ou désactiver les alertes de messages.
3. Réglez **Play a sound** pour l’audio des notifications.
4. Désactivez **Show message preview** si vous voulez que le corps indique **New message** au lieu d’afficher le texte du message.
5. Utilisez **Send test** sous **Send a test notification** pour vérifier les choix actuels de son et d’aperçu.

Le bouton de test envoie une alerte même lorsque Desktop notifications est désactivé, afin que vous puissiez examiner l’alerte avant de l’activer. Les aperçus de messages et les sons de notification sont activés dans une nouvelle configuration ; vérifiez-les avant d’utiliser White Noise sur un écran partagé.

**Interface sounds** est un interrupteur distinct pour de courtes sonneries lorsqu’un message part, arrive ou ne peut pas être envoyé. Désactivez-le aussi si vous voulez couper ces sons de l’application.

<figure><a href="/docs/linux/notifications.svg"><img src="/docs/linux/notifications.svg" alt="Interrupteurs de notification du bureau, de son et d’aperçu des messages avec le bouton Send test." loading="lazy" width="1110" height="442" /></a><figcaption class="type-small">Les alertes du bureau, les sons de notification, les sons de l’interface et les aperçus de messages ont des interrupteurs distincts. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

## Mettre une conversation en sourdine

1. Faites un clic droit sur la ligne de la conversation dans la liste des discussions.
2. Choisissez **Mute**.
3. Pour rétablir les alertes plus tard, faites un clic droit sur la ligne et choisissez **Unmute**.

La mise en sourdine modifie votre préférence locale, et non l’appartenance au groupe ni les réglages des autres personnes. Elle est distincte de la désactivation des notifications du bureau pour toute l’application.

La cloche dans l’en-tête d’une conversation ouvre sa boîte de mentions ; ce n’est pas l’interrupteur de sourdine. Utilisez le menu de la liste des discussions pour Mute et Unmute.

## Comprendre quand une alerte est envoyée

Un message entrant peut déclencher une notification lorsque vous consultez une autre discussion ou que l’application est en arrière-plan. White Noise n’affiche pas l’alerte lorsque sa fenêtre est active et que vous consultez déjà cette conversation.

Les discussions en sourdine, vos propres messages et les messages de personnes que vous avez bloquées ne produisent pas d’alertes de bureau entrantes. Les modifications, les réactions, les suppressions et les lignes système ne sont pas des alertes de nouveau message. Les comptes connectés peuvent recevoir des messages en arrière-plan sans être le compte que vous consultez actuellement.

Pour recevoir les alertes du bureau, laissez White Noise ouvert et gardez le compte connecté. Verrouiller White Noise ferme son environnement de messagerie jusqu’à ce que vous le déverrouilliez ; ce n’est pas un service de notifications push mobile qui fonctionne indépendamment de l’application.

## Si des alertes ou des sons sont absents

1. Cliquez sur **Send test**. Cela vérifie l’affichage sur le bureau et les choix actuels d’aperçu et de son sans exiger de nouveau message.
2. Vérifiez les réglages de notification de votre bureau, le mode Ne pas déranger et la sortie audio. La politique du bureau peut masquer ou couper une alerte même lorsque White Noise en demande une.
3. Vérifiez que la conversation n’est pas en sourdine et que Desktop notifications est activé.
4. Pour tester avec un message réel, quittez la conversation ou déplacez le focus vers une autre fenêtre. Un message qui arrive dans la conversation ouverte et active reste volontairement silencieux.
5. Si le message lui-même n’est pas arrivé, vérifiez la connexion et l’état du signataire plutôt que seulement les interrupteurs de notification.

Si le problème persiste, utilisez [Diagnostics Linux et journaux locaux](/docs/settings/linux/diagnostics). Supprimez le contenu des messages et les détails du compte que vous ne voulez pas divulguer avant de partager des journaux.

## Voir aussi

- [Réglages Linux](/docs/settings/linux)
- [Groupes](/docs/using/groups/linux)
- [Contrôles de confidentialité](/docs/using/privacy/linux)
