# Photos, fichiers et messages vocaux

Joignez des fichiers, enregistrez de l’audio et ouvrez les médias reçus dans White Noise pour Linux.

Le texte suit la [source Linux examinée](/docs/compatibility#linux). Les captures d’écran montrent `v2026.10.6-build.1` avec des données synthétiques hors ligne. Les commandes peuvent différer ; la messagerie entre clients différents et la récupération complète n’ont pas été vérifiées.

## Envoyer des photos ou des fichiers

1. Ouvrez la conversation et cliquez sur le trombone dans la zone de saisie.
2. Choisissez un ou plusieurs fichiers dans le sélecteur de fichiers.
3. Vérifiez les pièces jointes préparées au-dessus de la zone de saisie. Cliquez sur la commande de retrait d’une pièce jointe si vous avez choisi le mauvais fichier.
4. Appuyez sur Entrée pour envoyer. Vous pouvez envoyer des pièces jointes sans ajouter de texte.

Vous pouvez aussi coller une image copiée ou des fichiers copiés dans la zone de saisie avec Ctrl+V. Une image ou un fichier du presse-papiers pris en charge devient une pièce jointe préparée au lieu d’un texte collé.

Les pièces jointes des discussions sont envoyées via le système de transfert chiffré de Marmot. Les photos de profil sont visibles publiquement. Voir [Votre profil](/docs/using/profiles/linux).

<figure><a href="/docs/linux/composer.svg"><img src="/docs/linux/composer.svg" alt="Zone de saisie contenant le brouillon fictif The squirrels borrowed the meeting agenda, avec les commandes de pièce jointe et de microphone." loading="lazy" width="692" height="107" /></a><figcaption class="type-small">Un brouillon fictif dans la vraie zone de saisie. Le trombone ajoute des pièces jointes ; le microphone lance l’enregistrement. Rien n’a été envoyé. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

## Enregistrer un message vocal

Le bouton du microphone lance l’enregistrement avec le périphérique d’entrée par défaut de votre système. Contrairement aux commandes mobiles à maintenir pour enregistrer, Linux démarre par un clic.

1. Cliquez sur le microphone dans la zone de saisie.
2. Surveillez la minuterie **Recording** (Enregistrement) et l’indicateur de niveau d’entrée pendant que vous parlez.
3. Cliquez sur **Send** (Envoyer) ou appuyez sur Entrée pour arrêter et envoyer l’enregistrement sous forme de pièce jointe WAV.
4. Pour l’abandonner plutôt, cliquez sur **Cancel** (Annuler) ou appuyez sur Échap.

**Send** envoie l’enregistrement ; il ne place pas d’aperçu dans votre brouillon pour vérification. Si White Noise ne peut pas ouvrir le microphone, vérifiez le périphérique d’entrée et l’accès au microphone dans les paramètres de votre bureau, puis réessayez.

## Lire et prévisualiser les pièces jointes

Les images peuvent apparaître sous forme d’albums, tandis que la vidéo et l’audio disposent de commandes de lecture dans la conversation. Ouvrez une pièce jointe pour utiliser son aperçu. Les aperçus pris en charge comprennent les PDF, les archives, les fichiers source avec coloration syntaxique, et les modèles STL, OBJ, FBX et GLB.

Les vignettes et aperçus PDF proposent **Fullscreen** (Plein écran). Il remplit la fenêtre de l’application, pas le bureau. Utilisez les commandes de page pour parcourir le document ; **Exit fullscreen** (Quitter le plein écran) revient à l’aperçu, et Échap le ferme.

Les aperçus GLB sont des scènes statiques que vous pouvez examiner en tournant autour du modèle, en zoomant ou en ouvrant l’inspecteur. Les animations et certaines fonctions de modèle compressées ou avancées ne sont pas prises en charge, et la visionneuse ne récupère pas les ressources externes d’un modèle. Un fichier qui s’ouvre sans ces fonctions ne signifie pas que le fichier d’origine en est dépourvu.

Un type de fichier non pris en charge peut tout de même être enregistré. Un aperçu ne garantit pas qu’un fichier peut être exécuté sans risque dans un autre programme.

## Enregistrer un fichier en dehors de White Noise

> Une pièce jointe enregistrée est une copie lisible en dehors du stockage chiffré de la discussion. D’autres programmes et toute personne ayant accès à la destination peuvent être en mesure de la lire. Les messages éphémères et une suppression ultérieure ne suppriment pas cette copie.

Cliquez sur **Save** (Enregistrer) dans l’aperçu d’une pièce jointe, ou faites un clic droit sur le message et choisissez **Save** suivi du nom de fichier de la pièce jointe. Choisissez une destination dans la boîte de dialogue d’enregistrement.

La commande **Files** (Fichiers) de l’en-tête de la discussion ouvre l’explorateur de fichiers de la conversation. Group settings affiche aussi les médias partagés. Ces vues aident à retrouver une pièce jointe sans parcourir la conversation à la main.

## Transcrire de l’audio ou dicter un brouillon

1. Ouvrez Settings (Paramètres) et repérez **Speech to text** (Reconnaissance vocale).
2. Activez-le et sélectionnez un **Transcription model** (Modèle de transcription) à télécharger. Attendez qu’il soit disponible.
3. Sur une pièce jointe audio, utilisez **Transcribe** (Transcrire) pour convertir la parole en texte localement.

Les pièces jointes M4A utilisent la carte audio et sa commande Transcribe, y compris les fichiers qu’un autre client étiquette `video/mp4`. Le téléchargement des modèles nécessite une connexion réseau ; la reconnaissance vocale elle-même s’exécute sur votre appareil.

Lorsque la reconnaissance vocale est activée, **Dictate** (Dicter) apparaît dans la zone de saisie. Elle produit du texte de brouillon plutôt que d’envoyer un enregistrement vocal. Relisez ce texte avant de l’envoyer. Pour envoyer votre voix elle-même, suivez les étapes d’enregistrement au microphone ci-dessus.

## Liens d’images et confidentialité

> Les aperçus automatiques de liens contactent des hôtes externes, qui peuvent voir votre adresse IP. Un lien vers une image n’est pas la même chose qu’une pièce jointe chiffrée envoyée via la discussion.

Les liens directs JPG, PNG, GIF et WebP peuvent afficher des cartes d’image en ligne. Pour arrêter les nouvelles requêtes d’aperçu automatique, désactivez **Link previews** (Aperçus de liens) dans **Settings > Advanced > Privacy**. Cela n’arrête pas les téléchargements de pièces jointes de discussion.

Les liens de carte peuvent aussi afficher des cartes de localisation. La première carte demande votre autorisation avant de charger les données cartographiques. Lisez la demande avant d’autoriser les requêtes externes. Recevoir une carte ne fait pas partager votre propre position par l’application Linux. Voir [Contrôles de confidentialité](/docs/using/privacy/linux).

## Si un fichier n’arrive pas ou ne s’ouvre pas

Cliquez sur la bannière de nouvelle tentative d’une image ou d’un média en échec pour relancer le téléchargement. Pour une ligne sortante **failed · tap to retry**, cliquez dessus pour relancer l’envoi. Vérifiez la connexion et lisez le message d’état avant d’envoyer une autre copie.

En cas de problèmes de téléchargement répétés, consultez [Diagnostics Linux et journaux locaux](/docs/settings/linux/diagnostics). Évitez d’inclure des pièces jointes privées ou du texte de message déchiffré dans un rapport de bogue public.

## Voir aussi

- [Messages](/docs/using/messages/linux)
- [Contrôles de confidentialité](/docs/using/privacy/linux)
- [Paramètres Linux](/docs/settings/linux)
