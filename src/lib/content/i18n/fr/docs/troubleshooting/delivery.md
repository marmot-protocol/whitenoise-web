# Distribution des messages

**Résultat :** Vous pouvez suivre un message depuis votre appareil jusqu’à son destinataire et trouver le point où il s’est bloqué.

L’état affiché sur votre appareil ne suit que la progression locale de l’envoi. Seul le destinataire peut confirmer que le message a été récupéré et déchiffré, et il en va de même pour savoir s’il l’a lu.

Sur Android, vos propres messages affichent **Envoi…**, **Envoyé** ou **Échec**, et un message dont White Noise n’a pas pu confirmer la publication affiche **Livraison non confirmée**. **Reçu** apparaît sur les messages d’autres personnes : cela signifie que le message est arrivé et a été déchiffré sur votre appareil. Ce n’est pas un accusé de réception pour les messages que vous envoyez. **Détails du message** affiche l’état, les heures et l’expéditeur d’un message.

## Diagnostic

1. Vérifiez l’état sur votre appareil. Un message bloqué sur **Envoi…** indique en général un problème de connexion ou de relais ; parcourez donc d’abord [Connexion](/docs/troubleshooting/connection). Sur iOS, si **Aucun des relais de cette discussion n’est utilisable, donc rien n’a été envoyé.** apparaît, ouvrez les informations de la discussion et vérifiez **Relais**.
2. Un message échoué propose **Supprimer le message échoué**, qui le retire de la discussion. Sinon, demandez au destinataire s’il est arrivé, dans la conversation ou par un autre canal de confiance. La distribution ralentit lorsqu’un participant est hors ligne ou lorsque les participants n’ont pas de relais que tous peuvent joindre.
3. Avant de renvoyer, déterminez si l’original est arrivé, car les doublons encombrent un groupe et peuvent amener un agent à répéter une action. Gardez le texte exact du message avec son libellé d’erreur.
4. Vérifiez que le destinataire est toujours membre du groupe. Une fois qu’un retrait prend effet, le membre retiré perd la capacité de déchiffrer les nouveaux messages.
5. Pour un agent, envoyez un message de test sans conséquence. Demandez-lui par exemple de répondre par un mot précis. Vérifiez que la réponse vient du runtime et du compte attendus, et qu’elle correspond au groupe et au projet attendus. Donnez à chaque environnement un groupe dédié.
6. Si une tâche d’agent a pu s’exécuter en partie, vérifiez les effets de son exécution ailleurs avant de lui demander de réessayer. Regardez les fichiers modifiés et les commits, ainsi que les services que la tâche a touchés.

## Résultat attendu

Le destinataire confirme la réception, ou vous avez identifié le participant ou le relais qui ne parvient pas à se connecter.

## Escalade

Rassemblez votre version et votre plateforme. Ajoutez les horodatages et les libellés d’erreur, puis suivez [Signaler un problème](/docs/troubleshooting/report-problem).

**Avant de partager des journaux :** le partage des journaux de diagnostic des groupes est facultatif. Ces journaux contiennent des identifiants de groupe et de message. Sur iOS, Android et macOS, activer le partage des journaux envoie automatiquement les journaux éligibles à l’Internet Privacy Foundation. Sur Android et macOS, l’option est **Partager les journaux de diagnostic des groupes**. Elle couvre tous les profils de l’appareil, et les journaux déjà stockés peuvent aussi être envoyés. Demandez le consentement des autres participants avant de partager des journaux ou des captures d’écran qui les révèlent.
