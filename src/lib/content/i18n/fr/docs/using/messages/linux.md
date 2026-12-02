# Messages

Écrivez des messages, retrouvez l’historique local et exportez le texte des conversations dans White Noise pour Linux.

Le texte suit la [source Linux examinée](/docs/compatibility#linux). Les captures d’écran montrent `v2026.10.6-build.1` avec des données synthétiques hors ligne. Les commandes peuvent différer ; la messagerie entre clients différents et la récupération complète n’ont pas été vérifiées.

## Écrire et envoyer

Ouvrez une conversation, écrivez dans la zone de saisie et appuyez sur Entrée pour envoyer. Maj+Entrée insère un retour à la ligne. La mise en forme Markdown est prise en charge, y compris les liens et les blocs de formules `$$`. Utilisez **Read more** (Lire la suite) pour développer un long message réduit.

Pour une nouvelle conversation, voir [Envoyer un message](/docs/get-started/first-message/linux). Pour les pièces jointes et l’enregistrement, voir [Photos, fichiers et messages vocaux](/docs/using/media/linux).

Lorsqu’un échec de transport met un message en file d’attente, il peut être renvoyé après le retour de la connexion. Une ligne en attente ou en cours d’envoi n’est pas une confirmation de livraison. Si une ligne affiche **failed · tap to retry**, cliquez dessus pour réessayer. La commande de suppression d’une ligne en attente permet de l’abandonner lorsqu’elle est disponible.

<figure><a href="/docs/linux/composer.svg"><img src="/docs/linux/composer.svg" alt="Zone de saisie contenant le brouillon fictif The squirrels borrowed the meeting agenda, avec les commandes de pièce jointe et de microphone." loading="lazy" width="692" height="107" /></a><figcaption class="type-small">Un brouillon fictif dans la vraie zone de saisie. Le trombone ajoute des pièces jointes ; le microphone lance l’enregistrement. Rien n’a été envoyé. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

## Répondre et réagir

Faites un clic droit sur un message pour ouvrir ses actions.

- Choisissez **Reply** (Répondre) pour le citer dans votre prochain message. Vérifiez la bannière de réponse au-dessus de la zone de saisie, puis envoyez. **Cancel** (Annuler) retire la cible de la réponse.
- Choisissez **Reply in thread** (Répondre dans un fil) pour ouvrir un fil distinct pour le message.
- Choisissez un emoji dans la bande de réactions, ou ouvrez le sélecteur d’emojis pour une autre réaction.
- Choisissez **Copy text** (Copier le texte) pour placer le corps du message dans le presse-papiers.

Le menu dépend du message. Les emojis personnalisés, les pièces jointes et vos propres messages peuvent proposer des actions différentes.

## Modifier un message

1. Faites un clic droit sur un message que vous avez envoyé et choisissez **Edit message** (Modifier le message).
2. Changez son texte dans la zone de saisie. La bannière **Editing message** confirme que vous modifiez un message au lieu d’en écrire un nouveau.
3. Appuyez sur Entrée pour valider, ou utilisez **Cancel** pour laisser le message inchangé.

Cliquez sur le marqueur de modification du message pour ouvrir **Edit history** (Historique des modifications). Il affiche l’**Original**, les modifications intermédiaires lorsqu’elles sont disponibles, et le texte **Current** (actuel). Modifier n’est pas un moyen d’effacer une information que quelqu’un a déjà lue ou enregistrée.

## Transférer un message

> Transférer envoie une copie dans une autre conversation. Vérifiez la destination et si les participants de la conversation d’origine s’attendraient à ce que ce contenu y soit partagé.

1. Faites un clic droit sur le message et choisissez **Forward** (Transférer).
2. Dans **Forward to**, utilisez **Filter chats** si nécessaire.
3. Cliquez sur la discussion de destination pour transférer le message.

Les pièces jointes sont téléchargées et préparées en arrière-plan. Une bande d’état nomme la destination et reste visible si vous changez de discussion. Si le transfert échoue, ouvrez la discussion de destination et relancez l’envoi depuis la ligne du message en échec.

## Rechercher des messages

Pour la conversation ouverte, cliquez sur **Search** (Rechercher) dans son en-tête, saisissez dans **Search messages** et appuyez sur Entrée. Échap revient à la chronologie normale.

Pour rechercher dans plusieurs conversations :

1. Appuyez sur Ctrl+K pour ouvrir **Search all chats**.
2. Saisissez du texte de message littéral. Il s’agit d’une recherche de texte, pas d’une recherche par expression régulière.
3. Vous pouvez filtrer par discussion, type de pièce jointe ou expéditeur. Vous pouvez saisir le nom d’un expéditeur ou une clé publique hexadécimale, ou utiliser **Known senders**.
4. Pour les dates, saisissez `YYYY-MM-DD` dans **Start day (UTC)** et **End day (UTC, inclusive)**. Ces dates utilisent UTC, pas le fuseau horaire local de votre bureau.
5. Cliquez sur un résultat pour ouvrir la conversation à ce message. Utilisez **More results** pour une autre page de résultats.

La recherche dans toutes les discussions inclut les discussions archivées, mais ne porte que sur l’historique stocké localement. Elle ne peut pas trouver les messages qui ne se sont pas synchronisés sur cet appareil. Ouvrir un ancien résultat charge l’historique au besoin ; ouvrir un résultat archivé ne le désarchive pas.

Fermer la recherche conserve sa requête et ses résultats pour le compte actuel. Changer de compte les efface. **Search again** relance une recherche ayant échoué.

## Exporter une conversation

> Les fichiers HTML et Markdown exportés ne sont pas chiffrés par White Noise. Ils exposent le texte de la conversation et des identifiants, et le HTML peut intégrer des images. Toute personne pouvant ouvrir le fichier peut le lire. Choisissez soigneusement la destination et les destinataires.

1. Ouvrez la conversation et chargez la partie de l’historique dont vous avez besoin.
2. Ouvrez ses **Group settings** depuis le nom de la conversation ou la commande Settings de l’en-tête.
3. Sous **Export chat**, choisissez **HTML** ou **Markdown**. Vous pouvez aussi faire un clic droit sur la ligne de la liste des discussions et choisir **Export as HTML** ou **Export as Markdown**.
4. Attendez la préparation, puis choisissez une destination dans la boîte de dialogue d’enregistrement.

Les exports couvrent la fenêtre de discussion chargée, pas nécessairement tout l’historique. Le HTML prépare les images intégrées en arrière-plan et affiche la progression des images. Une image qui ne peut pas être obtenue est consignée sous forme de note d’image indisponible. Quitter la discussion ou changer de compte abandonne un export inachevé.

Le fichier exporté sert à lire la conversation. Il ne permet pas de restaurer les clés du compte ni l’état de chiffrement des groupes. Voir [Sauvegarder et récupérer votre compte](/docs/using/recovery/linux) pour les commandes de récupération distinctes et leurs limites.

## Supprimer un message

> La suppression ne peut pas retirer les captures d’écran, les exports, les messages transférés ni les copies conservées par un autre client. Ne la présentez pas comme une promesse que toutes les copies ont disparu.

Faites un clic droit sur un message et choisissez **Delete for me** (Supprimer pour moi) pour le masquer sur cet appareil tout en le laissant pour tous les autres. Sur vos propres messages, **Delete for everyone** (Supprimer pour tout le monde) est aussi disponible. Vérifiez la confirmation avant de supprimer ; la suppression pour tout le monde ne peut pas être annulée avec cette commande.

## Voir aussi

- [Photos, fichiers et messages vocaux](/docs/using/media/linux)
- [Groupes](/docs/using/groups/linux)
- [Contrôles de confidentialité](/docs/using/privacy/linux)
