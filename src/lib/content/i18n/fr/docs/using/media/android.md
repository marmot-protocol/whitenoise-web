# Médias et téléchargements

Envoyez des photos, des vidéos, des fichiers et des messages vocaux, consultez ce que vous recevez, et choisissez ce qui se télécharge automatiquement et combien de temps cela reste sur cet appareil.

## Avant de partager

- Les photos sont toujours débarrassées de leurs informations de localisation et d’appareil, même avec la qualité **Originale**.
- Avant qu’une vidéo soit jointe, White Noise supprime les informations privées comme la localisation. S’il n’y parvient pas, il ne joint pas la vidéo et affiche « Impossible de retirer les informations privées, comme la localisation, de cette vidéo. Elle n’a donc pas été jointe. » Il en va de même pour les fichiers vidéo.
- Les photos et vidéos de votre galerie sont envoyées sous des noms de fichier aléatoires. Les fichiers choisis dans **Fichiers** conservent leurs noms.
- Avant l’envoi, White Noise retire les métadonnées des PDF, par exemple l’auteur, les dates et les applications qui ont créé le fichier. Un PDF signé, protégé par mot de passe ou que White Noise ne peut pas nettoyer sans risque conserve ses métadonnées. White Noise vous demande alors de confirmer l’envoi. Voir [Métadonnées des PDF](#pdf-metadata).
- Les autres fichiers, y compris l’audio importé, sont envoyés tels quels, avec toutes les informations de localisation ou d’appareil qu’ils contiennent.
- **Partager** et **Ouvrir dans une autre application** transmettent à cette application le contenu que vous choisissez.
- Les GIF portant la mention **fourni par GIPHY** sont chargés depuis GIPHY, qui voit votre adresse IP. Ils se chargent quand vous les touchez ou automatiquement si **Charger automatiquement les GIF distants** est activé.
- **Rechercher des GIF** envoie votre recherche, votre réglage de langue et votre adresse IP à GIPHY. Les téléphones des destinataires peuvent charger automatiquement votre GIF depuis GIPHY et lui communiquer leur adresse IP.

## Envoyer des pièces jointes depuis la zone de saisie

<figure><a href="/docs/android/attachment-menu.svg"><img src="/docs/android/attachment-menu.svg" alt="Menu des pièces jointes avec Appareil photo, Photos et vidéos, Fichiers, Position, Contact, Contact de l’appareil et Créer un sondage." loading="lazy" width="208" height="390" /></a><figcaption class="type-small">Ajouter une pièce jointe ouvre des choix pour les médias, les fichiers, la position et les contacts, ainsi que Créer un sondage. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

1. Près du champ de saisie, touchez **Ajouter une pièce jointe**. Choisissez **Appareil photo** pour prendre une nouvelle photo ou vidéo, ou sélectionnez un élément existant dans **Photos et vidéos** ou **Fichiers**. Dans l’appareil photo, choisissez **Photo** ou **Vidéo**, puis touchez **Prendre une photo** ou **Démarrer l’enregistrement**. Si l’accès au microphone est désactivé, les vidéos sont enregistrées sans son.
2. Vérifiez l’aperçu, où vous pouvez :
   - Écrire une légende dans **Ajouter une légende…** si vous voulez du texte avec le média.
   - Toucher **Ajouter plus** pour choisir dans la **Photothèque** ou **Document**.
   - Marquer chaque élément **Inclus** ou **Exclu**, et vérifier sa **Position d’envoi**.
   - Lire une vidéo avec **Lire**, **Reculer de 10 secondes**, **Avancer de 10 secondes**, **Vitesse de lecture** et **Muet**.
   - Touchez **Terminé** pour garder les éléments dans le champ de saisie sans les envoyer. Chacun a son propre bouton de retrait.
   - Toucher un fichier PDF, HTML, Markdown ou texte pour le lire avant l’envoi. Cet aperçu n’a pas d’actions de partage ni d’enregistrement, et il se ferme lorsque vous retirez ou envoyez le fichier.
3. Touchez **Envoyer** et suivez la progression de **Préparation** et **Chiffrement** jusqu’à **Envoi en cours**. Si **Échec de l'envoi** s’affiche, touchez **Réessayer**.

Un envoi contient jusqu’à 100 éléments. Les éléments au-delà de 100 sont laissés de côté, et White Noise vous indique combien n’ont pas pu être inclus. Les grandes sélections sont envoyées en plusieurs messages de 10 éléments au maximum. Si un élément ne peut pas être préparé, il n’est pas envoyé et White Noise signale combien ont été ignorés.

### Métadonnées des PDF

Un PDF dans le champ de saisie affiche sa première page, le nombre de pages et le traitement prévu pour ses métadonnées :

- **Métadonnées supprimées** ou **Métadonnées supprimées à l'envoi** : les informations sont retirées avant l’envoi.
- **Envoyé avec métadonnées** : vous avez choisi de conserver les métadonnées.
- **Signé : métadonnées conservées**, **Protégé : métadonnées conservées** ou **Métadonnées non supprimables** : White Noise ne peut pas les retirer.

Si un PDF conserve ses métadonnées, toutes les personnes dans la discussion peuvent voir des informations comme l’auteur, les applications qui l’ont créé et sa date de création ou de modification. Pour les conserver volontairement, ouvrez **Options de métadonnées du PDF** sur la carte et choisissez **Conserver les métadonnées**. Lorsque vous envoyez un PDF dont les métadonnées ne peuvent pas être retirées, White Noise affiche **Envoyer avec les métadonnées ?** Touchez **Envoyer tel quel** ou **Annuler** pour conserver le PDF dans le champ de saisie.

Si les métadonnées d’un PDF ne peuvent pas être retirées, le fichier n’est pas envoyé lorsque vous le transférez ou l’importez via le menu de partage. Envoyez-le depuis le champ de saisie pour décider si vous souhaitez l’envoyer tel quel.

### Envoyer un GIF

La recherche de GIF passe par GIPHY. Lisez d’abord les informations à ce sujet dans [Avant de partager](#before-you-share). Choisissez ensuite **Rechercher des GIF** dans **Ajouter une pièce jointe** ou dans la barre d’outils du champ de saisie, puis sélectionnez un GIF pour l’envoyer.

### Modification des photos

Dans l’aperçu, touchez **Modifier la photo** pour ouvrir l’éditeur :

- **Recadrer** : faites glisser les poignées, ou choisissez **Libre**, **Original**, **1:1**, **4:3**, **3:4**, **16:9** ou **9:16**. **Ajuster le recadrage** définit précisément les bords.
- **Pivoter de 90 degrés vers la droite**.
- **Dessiner** : choisissez une couleur et une taille. **Effacer** ne supprime que les tracés de dessin. Les dessins s’arrêtent à une limite (« Limite de dessin atteinte. Annulez ou réinitialisez pour continuer. »), et un long trait peut être simplifié.
- **Annuler** et **Rétablir** parcourent vos modifications, tandis que **Réinitialiser** repart de zéro.
- **Qualité de sortie** : **Basse**, **Normale**, **Élevée** ou **Original**. Une photo modifiée réglée sur **Original** est envoyée en **Élevée**. L’image d’origine est conservée pour que vous puissiez la modifier de nouveau.

Touchez **Enregistrer** quand vous avez terminé. Fermer l’éditeur avec des modifications non enregistrées affiche **Annuler les modifications ?**, et **Continuer les modifications** vous permet de poursuivre. Si l’enregistrement échoue, la pièce jointe précédente reste inchangée. Si **Cette image ne peut pas être modifiée en toute sécurité.** s’affiche, envoyez la photo sans la modifier.

## Messages vocaux

<figure><a href="/docs/android/composer-voice.svg"><img src="/docs/android/composer-voice.svg" alt="Zone de saisie avec un champ Message, un microphone pour la dictée et une commande distincte en forme d’onde pour les messages vocaux." loading="lazy" width="320" height="60" /></a><figcaption class="type-small">Touchez le microphone pour dicter du texte ; maintenez la commande en forme d’onde pour enregistrer un message vocal. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

Les messages vocaux envoient de l’audio, tandis que **Dicter du texte** envoie du texte (voir [Messages](/docs/using/messages/android)). Un enregistrement s’arrête au bout de cinq minutes, et White Noise vous prévient 30 secondes avant.

1. Maintenez **Maintenir pour enregistrer** enfoncé pour commencer l’enregistrement. Si l’enregistrement est trop court, White Noise affiche **Maintenir plus longtemps**.
2. Relâchez pour vérifier l’enregistrement, faites glisser le doigt sur le côté pour annuler ou vers le haut pour verrouiller l’enregistrement et continuer les mains libres. Une pression brève ou **Note vocale** dans **Ajouter une pièce jointe** démarre aussi un enregistrement verrouillé. Lorsque **Verrouillé** s’affiche, vous pouvez toucher **Mettre l’enregistrement en pause** et **Reprendre**, puis **Arrêter l’enregistrement** quand vous avez terminé.
3. Dans **Vérifier le message vocal**, touchez **Lire le message vocal** pour l’écouter, puis touchez **Envoyer** ou **Réenregistrer**, ou **Abandonner** l’enregistrement.

**Supprimer** efface l’enregistrement. White Noise affiche d’abord **Supprimer le message vocal ?** Pour envoyer un enregistrement dès que vous relâchez le bouton, consultez [Messages vocaux](/docs/settings/android#voice-notes).

L’enregistrement continue si vous quittez la discussion, et ses commandes restent visibles. La liste signale les discussions dans lesquelles un enregistrement est en cours ou un message vocal n’a pas été envoyé. Un seul enregistrement peut être actif à la fois.

Lorsqu’une autre application utilise le microphone, arrêtez d’y utiliser le microphone, puis réessayez. Si une interruption arrête l’enregistrement, l’audio capturé reste disponible pour vérification avant l’envoi. **Enregistrement indisponible** signifie que la prise n’a pas pu être restaurée ; touchez alors **Réenregistrer**.

### Transcrire un message vocal reçu

Touchez **Transcrire** à côté d’un message vocal téléchargé envoyé par quelqu’un d’autre, ou choisissez cette option parmi les actions du message. Offline Speech to Text traite l’enregistrement sur votre appareil. Cette fonction exige Android 13 ou ultérieur et Offline Speech to Text 0.21.0 ou ultérieur avec un modèle de reconnaissance vocale configuré. Si l’application n’est pas installée, touchez **Obtenir Offline Speech to Text**.

La transcription s’affiche sous le message vocal avec la mention **Transcription générée · ce n’est pas le texte de l’expéditeur**. Elle peut contenir des erreurs. Touchez de nouveau **Transcrire** pour la masquer. Elle est effacée lorsque vous quittez White Noise et n’est pas enregistrée avec le message. White Noise n’enregistre pas votre microphone et n’envoie pas de message. Pour transcrire automatiquement chaque message vocal téléchargé, consultez [Messages vocaux](/docs/settings/android#voice-notes).

## Afficher et enregistrer les médias reçus

- Touchez **Appuyez pour télécharger** sur un média qui n’est pas encore téléchargé, puis touchez-le pour l’ouvrir. La visionneuse en plein écran affiche **Média 1 sur 3** et propose **Enregistrer**, **Partager**, **Transférer le message**, **Aller au message** et **Plus d’options**. Les admins du groupe peuvent aussi voir **Définir comme photo du groupe**.
- Photos : utilisez **Agrandir**, **Réduire**, **Adapter l’image à l’écran** ou **Taille réelle (1:1)**. **Afficher ou masquer les commandes** active ou désactive la barre d’outils.
- Messages vocaux : **Lire le message vocal**, avec une vitesse de lecture réglable.
- Fichiers : touchez **Ouvrir**. White Noise ne peut pas vérifier ce qu’une autre application fera du fichier. Il affiche donc **Ouvrir dans une autre application ?** et indique le type de fichier. Touchez **Ouvrir** uniquement si vous faites confiance au fichier. Si vous voyez **Aucune application installée pour ouvrir ce fichier**, enregistrez le fichier. Les fichiers texte s’ouvrent dans un lecteur proposant **Lire à voix haute**, **Copier le texte**, **Enregistrer** et **Ouvrir dans une autre application**.
- Les fichiers PDF et HTML s’ouvrent dans le lecteur intégré de White Noise. Touchez **Partager**, ou ouvrez **Plus d’options** pour **Enregistrer** et **Ouvrir dans une autre application**. Pincez ou touchez deux fois une page PDF pour zoomer. Le HTML s’ouvre sur **Rendu**, sans images, styles ni contenu intégré, et **Code source** affiche le code du fichier. Un lien dans le fichier demande une confirmation avant de s’ouvrir. Si un fichier ne peut pas être prévisualisé, touchez **Réessayer** ou **Ouvrir dans une autre application**.
- **Trop volumineux pour l'aperçu** : enregistrez ou partagez le fichier pour l’afficher dans une autre application.
- Les photos et vidéos enregistrées vont dans votre galerie. Les documents enregistrés vont dans **Download/White Noise**, sauf si vous modifiez **Enregistrer les documents dans** dans **Paramètres > Données et stockage > Gérer le stockage**. Les options sont **Téléchargements**, **Choisir un dossier…** et **Demander à chaque fois**.
- Fichiers APK : installez-les uniquement s’ils proviennent d’une source de confiance. Une application installée peut accéder à votre appareil et à vos données. Lorsque vous touchez un APK, White Noise affiche d’abord **Installer une app depuis ce chat ?** Touchez **Continuer** pour poursuivre. Si vous voyez **Cette version ne peut pas installer les pièces jointes APK.**, enregistrez le fichier et ouvrez-le avec un programme d’installation de confiance.

## Parcourir les médias partagés

Dans les détails de la discussion, cherchez **Partagé dans la discussion**. Seules les catégories qui contiennent des éléments partagés s’affichent : **Photos et vidéos**, **Liens**, **Documents** et **Vocal**. Pour les photos et vidéos, choisissez **Tous**, **Images** ou **Vidéos**.

<figure><a href="/docs/android/shared-media-entry.svg"><img src="/docs/android/shared-media-entry.svg" alt="Catégories de Partagé dans la discussion pour les photos et vidéos, les liens, les documents et la voix." loading="lazy" width="360" height="355" /></a><figcaption class="type-small">Ouvrez une catégorie de contenu partagé depuis les détails de la conversation. Seules les catégories partagées dans cette discussion apparaissent. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

Seuls les messages déjà chargés dans cette discussion sont affichés. Utilisez **Charger plus** pour parcourir les pièces jointes plus anciennes lorsque c’est proposé, ou **Réessayer** après un échec de chargement. Un résultat partiel ou en cours de chargement signifie qu’il peut rester de l’historique, et **Fin des pièces jointes locales** signifie qu’il n’y a rien d’autre sur cet appareil. Ouvrez un élément pour l’afficher ou le lire, ou touchez **Aller au message** pour y accéder. Ouvrir un lien externe contacte ce site.

Dans **Photos et vidéos**, touchez **Aller à une date** pour afficher les médias d’un jour donné. Pour partager plusieurs photos, maintenez le doigt sur la première, touchez les autres, puis touchez **Partager les photos sélectionnées**. Les vidéos ne peuvent pas être sélectionnées.

## Retrouver des fichiers et des médias dans toutes les discussions

<figure><a href="/docs/android/search.svg"><img src="/docs/android/search.svg" alt="Recherche dans les discussions avec les choix De moi, Tous, Photos et vidéos et Fichiers entourés, et Audio coupé au bord." loading="lazy" width="1080" height="290" /></a><figcaption class="type-small">Les modes de recherche se trouvent sous la barre de recherche. Faites défiler la rangée latéralement pour Toutes les pièces jointes. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

Dans la liste des discussions, ouvrez la recherche et choisissez un mode sous la barre de recherche : **Photos et vidéos**, **Fichiers**, **Audio** ou **Toutes les pièces jointes**. Chaque résultat indique qui l’a envoyé et la discussion d’où il provient. Choisissez **Tous** pour revenir à la recherche de messages. Ces modes ne listent que des pièces jointes, donc certains autres filtres ne peuvent pas leur être associés (« Ces filtres ne peuvent pas servir à parcourir les fichiers et médias »).

## Commandes de téléchargement

Pendant qu’un téléchargement est en cours, touchez **Annuler le téléchargement**. Après **Téléchargement annulé. Appuyez pour télécharger à nouveau** ou **Appuyez pour réessayer**, touchez de nouveau l’élément. Les libellés **En attente de téléchargement** et **Téléchargement en pause** dépendent de vos réglages Données et stockage, tout comme **Téléchargement bloqué par les règles**. Toucher un élément le télécharge même si les téléchargements automatiques sont désactivés, tant que la copie de l’expéditeur est toujours disponible.

Les cartes de fichiers affichent des mentions courtes comme **En attente**, **En pause**, **Nouvel essai**, **Supprimé** ou **Indisponible**. **Expéditeur absent des personnes de confiance. Télécharger une fois.** signifie que les téléchargements automatiques sont réservés aux personnes de confiance. Touchez **Télécharger une fois** pour récupérer cette pièce jointe. Les téléchargements automatiques attendent aussi lorsque la batterie est faible ou que l’économiseur de batterie est activé. Sur une connexion limitée, ils attendent tant que l’économiseur de données est activé.

## Réglages Données et stockage

<figure><a href="/docs/android/data-storage.svg"><img src="/docs/android/data-storage.svg" alt="Réglages Données et stockage avec les téléchargements automatiques pour Photos, Vidéos, Audio et Fichiers entourés." loading="lazy" width="1080" height="1970" /></a><figcaption class="type-small">Choisissez les réseaux autorisés pour chaque type de média. Les valeurs affichées sont les réglages d’un profil. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

Ouvrez **Paramètres**, puis **Données et stockage**.

- **Téléchargements automatiques** : pour **Photos**, **Audio**, **Vidéos** et **Fichiers**, choisissez les réseaux autorisés (**Wi-Fi**, **Données mobiles**, **Itinérance** ou **Réseau facturé à l’usage**), puis touchez **Terminé**. Un téléchargement ne démarre automatiquement que si toutes les règles correspondant à votre connexion l’autorisent. **Réinitialiser les paramètres de téléchargement** rétablit la valeur par défaut pour chaque type de média.
- **File de téléchargement** : **Arrêter les téléchargements automatiques** vide les téléchargements automatiques en attente pour ce profil, tandis que les téléchargements actifs et manuels continuent. **Relancer les téléchargements automatiques** reprend la file.
- **Téléchargements automatiques depuis** : **Tous les expéditeurs** ou **Personnes de confiance uniquement**. Consultez [Téléchargements et médias](/docs/settings/android#downloads-and-media).
- **Médias envoyés** : **Qualité des médias** s’applique aux nouvelles photos, aux messages vocaux et aux vidéos enregistrées avec l’appareil photo de White Noise. Les autres fichiers audio et vidéo ne sont pas réencodés. Les tailles des photos sont **Faible** (environ 150 Ko), **Normale** (environ 500 Ko), **Élevée** (environ 1,5 Mo) et **Originale** (pleine résolution, fichiers les plus volumineux).
- **Aperçus des images dans la discussion** et **Charger automatiquement les GIF distants** sont désactivés par défaut. Si vous les activez, l’hébergeur d’images ou GIPHY peut voir votre adresse IP.
- **Mode faible consommation de données** suspend les téléchargements automatiques, envoie des médias moins volumineux et évite le préchargement en arrière-plan.

## Libérer de l’espace sur cet appareil

<figure><a href="/docs/android/manage-storage.svg"><img src="/docs/android/manage-storage.svg" alt="Gérer le stockage avec 2,4 Go utilisés, répartis entre pièces jointes, messages et données des discussions, espace inutilisé de la base de données, photos de profil et de groupe et fichiers temporaires, puis les options Libérer de l’espace et Conserver les médias réglé sur Toujours." loading="lazy" width="360" height="930" /></a><figcaption class="type-small">Gérer le stockage montre ce que ce profil utilise sur cet appareil et où libérer de l’espace. Les tailles affichées sont des exemples. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

Supprimer des pièces jointes les efface de cet appareil uniquement. Les messages restent dans leurs discussions, et vous ne pouvez télécharger de nouveau une pièce jointe que tant que la copie de l’expéditeur est toujours disponible. Si elle a disparu, elle est irrécupérable.

Ouvrez **Paramètres**, puis **Données et stockage** et **Gérer le stockage**. L’espace utilisé par ce profil sur cet appareil est réparti entre **Pièces jointes**, **Messages et données des discussions**, **Espace inutilisé de la base de données**, **Photos de profil et de groupe** et **Fichiers temporaires**. Les fichiers temporaires sont partagés entre tous les profils de l’appareil. Touchez une partie de la barre d’utilisation ou une catégorie pour voir sa taille et sa part du total.

Sous **Libérer de l'espace** :

- **Pièces jointes les plus volumineuses** : choisissez une discussion, puis sélectionnez les pièces jointes, les plus volumineuses d’abord, et touchez **Supprimer**. Touchez une pièce jointe pour l’ouvrir et la vérifier d’abord. Touchez sa case ou maintenez le doigt dessus pour la sélectionner. Une pièce jointe partagée dans plusieurs discussions est comptée dans chacune. **Supprimer toutes les pièces jointes** retire toutes les pièces jointes de la discussion.
- **Supprimer les anciennes pièces jointes** : choisissez **Plus d'1 semaine**, **Plus d'1 mois**, **Plus de 3 mois**, **Plus de 6 mois** ou **Plus d'1 an**, et confirmez. Cela s’applique à toutes les discussions.
- **Effacer les photos et les fichiers temporaires** : libère de l’espace de cache. Les photos se téléchargent de nouveau quand vous en avez besoin.

Dans **Nettoyage automatique**, touchez **Conserver les médias** et choisissez **30 jours**, **6 mois**, **1 an** ou **Toujours**. Les pièces jointes plus anciennes sont retirées de cet appareil immédiatement ou dès qu’elles dépassent cette durée. Si vous téléchargez de nouveau une pièce jointe, elle est conservée pendant toute la durée choisie.

## Voir aussi

- [Messages](/docs/using/messages/android)
- [Médias et téléchargements sur iOS](/docs/using/media/ios)
