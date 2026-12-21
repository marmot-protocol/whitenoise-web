# Photos, fichiers et messages vocaux

Envoyez et ouvrez des pièces jointes et des messages vocaux dans White Noise sous Windows et Linux.

Les instructions correspondent à la version `v2026.11.27-build.2` (voir [Compatibilité](/docs/compatibility#linux-and-windows)) et s’appliquent à Windows et à Linux, sauf indication contraire. Les captures montrent la version Linux `v2026.10.6-build.1` avec des données fictives hors ligne. La messagerie entre clients et la récupération complète n’ont pas été vérifiées.

## Envoyer des photos ou des fichiers

1. Ouvrez la conversation et cliquez sur le trombone dans la zone de saisie.
2. Choisissez un ou plusieurs fichiers dans le sélecteur de fichiers.
3. Vérifiez les pièces jointes préparées au-dessus de la zone de saisie. Cliquez sur la commande de retrait d’une pièce jointe si vous avez choisi le mauvais fichier.
4. Appuyez sur Entrée pour envoyer. Vous pouvez envoyer des pièces jointes sans ajouter de texte.

Vous pouvez aussi coller une image ou des fichiers copiés dans la zone de rédaction avec Ctrl+V. Les images et fichiers compatibles du presse-papiers sont ajoutés en tant que pièces jointes.

Les pièces jointes des discussions sont envoyées via le système de transfert chiffré de Marmot. Les photos de profil sont visibles publiquement. Voir [Votre profil](/docs/using/profiles/linux).

<figure><a href="/docs/linux/composer.svg"><img src="/docs/linux/composer.svg" alt="Zone de rédaction avec le brouillon fictif Les écureuils ont emprunté l’ordre du jour de la réunion, un bouton de pièce jointe et un bouton de microphone." loading="lazy" width="692" height="107" /></a><figcaption class="type-small">Brouillon fictif dans la zone de rédaction d’une version antérieure. Le trombone ajoute des pièces jointes et le microphone lance l’enregistrement. Aucun message n’a été envoyé. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

## Enregistrer un message vocal

Le bouton du microphone commence à enregistrer avec le périphérique d’entrée par défaut du système. Sur ordinateur, un clic suffit pour démarrer l’enregistrement. Sur mobile, il faut maintenir le bouton enfoncé.

1. Cliquez sur le microphone dans la zone de saisie.
2. Attendez que le compteur **Recording** remplace **Starting microphone…**, puis surveillez le compteur et l’indicateur de niveau d’entrée pendant que vous parlez.
3. Cliquez sur **Send** (Envoyer) ou appuyez sur Entrée pour arrêter et envoyer l’enregistrement sous forme de pièce jointe WAV.
4. Pour l’abandonner plutôt, cliquez sur **Cancel** (Annuler) ou appuyez sur Échap.

**Send** envoie tout de suite l’enregistrement, sans aperçu dans votre brouillon. Si White Noise ne peut pas accéder au microphone, vérifiez le périphérique d’entrée et les autorisations du microphone dans les paramètres système, puis réessayez. Sous Windows, vérifiez que **Autoriser les applications de bureau à accéder à votre microphone** est activé dans les paramètres Windows sous **Confidentialité et sécurité > Microphone** (**Confidentialité > Microphone** sous Windows 10).

## Lire et prévisualiser les pièces jointes

Les images peuvent apparaître sous forme d’albums, tandis que la vidéo et l’audio disposent de commandes de lecture dans la conversation. Ouvrez une pièce jointe pour utiliser son aperçu. Les aperçus pris en charge comprennent les PDF, les archives, les fichiers source avec coloration syntaxique, et les modèles STL, OBJ, FBX et GLB.

Les vignettes et aperçus PDF proposent **Fullscreen** (Plein écran). Il remplit la fenêtre de l’application, pas le bureau. Utilisez les commandes de page pour parcourir le document ; **Exit fullscreen** (Quitter le plein écran) revient à l’aperçu, et Échap le ferme.

Les aperçus GLB présentent des scènes fixes que vous pouvez examiner sous plusieurs angles, agrandir et explorer avec un inspecteur. Les animations et certaines fonctions de modèles compressés ou avancés ne sont pas prises en charge. La visionneuse ne récupère pas les ressources externes d’un modèle. Même si ces éléments ne s’affichent pas, ils peuvent être présents dans le fichier original.

Un type de fichier non pris en charge peut tout de même être enregistré. Un aperçu ne garantit pas qu’un fichier peut être exécuté sans risque dans un autre programme.

Sous Linux, les applications webxdc (`.xdc`) s’exécutent dans une visionneuse distincte. Sous Windows, elles s’affichent sous forme de vignettes sans s’exécuter. Les autres pièces jointes fonctionnent comme sous Linux.

## Enregistrer un fichier en dehors de White Noise

> Une pièce jointe enregistrée est une copie lisible en dehors du stockage chiffré de la discussion. D’autres programmes et toute personne ayant accès à la destination peuvent être en mesure de la lire. Les messages éphémères et une suppression ultérieure ne suppriment pas cette copie.

Cliquez sur **Save** (Enregistrer) dans l’aperçu d’une pièce jointe, ou faites un clic droit sur le message et choisissez **Save** suivi du nom de fichier de la pièce jointe. Choisissez une destination dans la boîte de dialogue d’enregistrement.

La commande **Files** (Fichiers) de l’en-tête de la discussion ouvre l’explorateur de fichiers de la conversation. Group settings affiche aussi les médias partagés. Ces vues aident à retrouver une pièce jointe sans parcourir la conversation à la main.

## Transcrire de l’audio ou dicter un brouillon

1. Ouvrez **Settings > Language & speech** et repérez **Speech to text**.
2. Activez-le et sélectionnez un **Transcription model** (Modèle de transcription) à télécharger. Attendez qu’il soit disponible.
3. Sur une pièce jointe audio, utilisez **Transcribe** (Transcrire) pour convertir la parole en texte localement.

Les pièces jointes M4A utilisent la carte audio et sa commande Transcribe, y compris les fichiers qu’un autre client étiquette `video/mp4`. Le téléchargement des modèles nécessite une connexion réseau ; la reconnaissance vocale elle-même s’exécute sur votre appareil.

Quand la dictée est activée, **Dictate** apparaît dans la zone de rédaction. Cette commande transcrit vos paroles en brouillon sans rien envoyer. Relisez le texte avant de l’envoyer. Pour envoyer votre voix, suivez la procédure d’enregistrement au microphone ci-dessus.

## Liens d’images et confidentialité

> Les aperçus automatiques de liens contactent des hôtes externes, qui peuvent voir votre adresse IP. Un lien vers une image n’est pas la même chose qu’une pièce jointe chiffrée envoyée via la discussion.

Les liens directs vers des images JPG, PNG, GIF et WebP peuvent afficher des aperçus intégrés. Pour arrêter les nouvelles demandes d’aperçu automatiques, désactivez **Link previews** dans **Settings > Connection**. Les téléchargements des pièces jointes aux discussions continuent.

Les liens vers des cartes peuvent aussi afficher des fiches de lieu. La première fiche demande votre autorisation avant de charger les données cartographiques. Lisez cette demande avant d’autoriser les connexions externes. Recevoir une fiche de lieu ne communique aucune information sur votre propre position. Pour envoyer un lieu, utilisez **Send location** sous **More tools** dans la zone de rédaction. Voir [Contrôles de confidentialité](/docs/using/privacy/linux#locations).

## Si un fichier n’arrive pas ou ne s’ouvre pas

Cliquez sur une image qui n’a pas pu être chargée ou sur la bannière de nouvel essai du média pour relancer le téléchargement. Pour un élément sortant marqué **Failed**, choisissez **Retry**. Vérifiez la connexion et lisez le message d’état avant d’envoyer un autre exemplaire.

Si les problèmes de téléchargement se répètent, consultez [Diagnostic et journaux locaux](/docs/settings/linux/diagnostics). Évitez de joindre des pièces jointes privées ou le texte déchiffré d’un message à un rapport de bogue public.

## Voir aussi

- [Messages](/docs/using/messages/linux)
- [Contrôles de confidentialité](/docs/using/privacy/linux)
- [Paramètres sous Linux et Windows](/docs/settings/linux)
