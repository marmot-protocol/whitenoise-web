# Signaler un problème

Un bon signalement décrit ce qui s’est passé et où, puis le compare à ce que vous attendiez. Il partage le moins possible de données de conversation.

**La confidentialité d’abord.** Les captures d’écran et les journaux peuvent exposer les noms et les clés de vos contacts. Copier des messages révèle aussi leur contenu. Recadrez ou masquez les informations des autres personnes, et demandez-leur leur accord avant de partager quoi que ce soit qu’elles ont écrit. Le partage des journaux de diagnostic des groupes est une option distincte qui requiert votre accord. Ces journaux contiennent des identifiants de groupe et de message. Sur iOS et Android, activer le partage des journaux envoie automatiquement les journaux éligibles à l’IPF. Sur macOS, l’activer peut aussi envoyer les journaux déjà conservés sur votre Mac.

## Où signaler

Sur Android, ouvrez **Paramètres > Aide et assistance > Discutez avec l’équipe de White Noise**, qui apparaît lorsqu’un profil est actif. Sur iOS, ouvrez **Paramètres > Contacter l’assistance**. Sur macOS, ouvrez les Paramètres, puis **Assistance**, et cliquez sur **Démarrer la discussion** ou **Ouvrir la discussion**. Sous Windows et Linux, ouvrez **Settings > Help & about > Reach out to support**. Chacune de ces options ouvre l’aide dans White Noise. Pour un bug reproductible, choisissez le projet concerné :

- [Tickets Android](https://github.com/marmot-protocol/whitenoise-android/issues)
- [Tickets iOS](https://github.com/marmot-protocol/whitenoise-ios/issues)
- [Tickets macOS](https://github.com/marmot-protocol/whitenoise-mac/issues)
- [Tickets Windows et Linux](https://github.com/marmot-protocol/whitenoise-linux/issues)
- [Tickets du connecteur d’agent](https://github.com/marmot-protocol/mdk/issues)
- [Tickets du site web](https://github.com/marmot-protocol/whitenoise-web/issues)

## Écran de signalement de bug sur Android

Ouvrez **Paramètres > Aide et assistance > Aide > Signaler un bug**. White Noise affiche d’abord un écran de vérification expliquant que rien n’est joint : les messages, les médias, les contacts, les informations de profil, les clés et les journaux restent hors du formulaire. Touchez **Ouvrir GitHub** pour ouvrir le formulaire de ticket public, puis relisez tout ce que vous ajoutez. Si aucun navigateur n’est disponible, revenez à Aide ou réessayez après en avoir installé un.

## Avant de signaler

Pour les commandes de journaux sous Windows et Linux et leurs limites de confidentialité, voir [Diagnostic et journaux locaux sous Linux et Windows](/docs/settings/linux/diagnostics). Pour macOS, voir [Diagnostic macOS et journaux locaux](/docs/settings/macos/diagnostics).

1. Notez votre plateforme et votre appareil. Ajoutez aussi votre version de White Noise ; [Compatibilité](/docs/compatibility#find-your-version) explique où elle apparaît.
2. Notez les étapes qui ont mené au problème et le moment où il s’est produit. Copiez aussi le libellé exact de l’erreur, si l’un est apparu.
3. Distinguez deux sortes d’état. Un message marqué comme envoyé sur votre appareil a un état local. Cela ne montre pas que le destinataire l’a lu ; confirmez donc la réception ou la lecture en le demandant au destinataire par un autre canal. Sur Android, **Détails du message** n’affiche **Reçu** que pour les messages arrivés sur votre appareil, et non comme un accusé de réception pour les messages que vous avez envoyés.
4. Vérifiez votre connexion avec [Connexion](/docs/troubleshooting/connection). Un relais ou un VPN peut bloquer ou retarder le trafic. Les fournisseurs d’accès peuvent faire de même, et White Noise dépend de tous pour sa connectivité.
5. Pour les notifications manquantes, vérifiez que le système d’exploitation autorise White Noise à vous notifier et à s’exécuter en arrière-plan. Une notification aide à repérer un message. Le destinataire peut confirmer qu’il l’a reçu.

## Garder les données locales intactes

Effacer le stockage ou réinitialiser l’application peut supprimer l’état local dont dépendent vos conversations, et la réinstallation a le même effet. Votre clé d’identité seule ne restaure pas l’historique des conversations MLS. Signalez le problème avant d’essayer l’une de ces étapes.

## Problèmes d’agent

Pour un agent connecté, indiquez le nom du runtime (par exemple Hermes ou Claude Code) et ce que l’agent a répondu. Ajoutez les erreurs du connecteur, sans contenu privé. Les guides des connecteurs se trouvent dans le dépôt MDK.

## Résultat attendu

Les mainteneurs peuvent reproduire ou cerner le problème, tandis que vos conversations privées restent privées.
