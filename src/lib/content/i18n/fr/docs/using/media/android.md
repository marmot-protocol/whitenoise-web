# Médias et téléchargements

Envoyez des photos, des vidéos, des fichiers et des messages vocaux, consultez ce que vous recevez, et choisissez ce qui se télécharge automatiquement et combien de temps cela reste sur cet appareil.

## Avant de partager

- Les photos sont toujours débarrassées de leurs informations de localisation et d’appareil, même en qualité **Original**.
- Avant qu’une vidéo soit jointe, White Noise supprime les informations privées comme la localisation. S’il n’y parvient pas, il ne joint pas la vidéo et affiche « Impossible de retirer les informations privées, comme la localisation, de cette vidéo. Elle n’a donc pas été jointe. » Il en va de même pour les fichiers vidéo.
- Les autres fichiers, y compris l’audio importé, sont envoyés tels quels, avec toutes les informations de localisation ou d’appareil qu’ils contiennent.
- **Partager** et **Ouvrir dans une autre application** transmettent à cette application le contenu que vous choisissez.
- Les GIF marqués **GIF fourni par GIPHY** sont chargés depuis GIPHY lorsque vous les téléchargez.

## Envoyer des pièces jointes depuis la zone de saisie

<figure><a href="/docs/android/attachment-menu.svg"><img src="/docs/android/attachment-menu.svg" alt="Menu des pièces jointes avec Appareil photo, Photos et vidéos, Fichiers, Position, Contact, Contact de l’appareil et Créer un sondage." loading="lazy" width="208" height="390" /></a><figcaption class="type-small">Ajouter une pièce jointe ouvre des choix pour les médias, les fichiers, la position et les contacts, ainsi que Créer un sondage. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

1. Dans la zone de saisie, touchez **Ajouter une pièce jointe**, puis choisissez **Appareil photo** pour prendre quelque chose de nouveau, ou sélectionnez des éléments existants dans **Photos et vidéos** ou **Fichiers**.
2. Vérifiez l’aperçu, où vous pouvez :
   - Écrire une légende dans **Ajouter une légende…** si vous voulez du texte avec le média.
   - Toucher **Ajouter plus** pour choisir dans la **Photothèque** ou **Document**.
   - Marquer chaque élément **Inclus** ou **Exclu**, et vérifier sa **Position d’envoi**.
   - Lire une vidéo avec **Lire**, **Reculer de 10 secondes**, **Avancer de 10 secondes**, **Vitesse de lecture** et **Muet**.
   - Toucher **Retirer la pièce jointe** pour écarter un élément.
   - Toucher un fichier PDF, HTML, Markdown ou texte pour le lire avant l’envoi. Cet aperçu n’a pas d’actions de partage ni d’enregistrement, et il se ferme lorsque vous retirez ou envoyez le fichier.
3. Touchez **Envoyer** et suivez la progression de **Préparation** et **Chiffrement** jusqu’à **Envoi en cours**. Si **Échec de l'envoi** s’affiche, touchez **Réessayer**.

Un envoi contient jusqu’à 100 éléments. Les éléments au-delà de 100 sont laissés de côté, et White Noise vous indique combien n’ont pas pu être inclus. Les grandes sélections sont envoyées en plusieurs messages de 10 éléments au maximum. Si un élément ne peut pas être préparé, il n’est pas envoyé et White Noise signale combien ont été ignorés.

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

1. Maintenez appuyé **Maintenir pour enregistrer** pour démarrer l’enregistrement. Si vous relâchez trop tôt, l’application vous demande **Maintenir plus longtemps**.
2. Relâchez pour vérifier, ou glissez hors de la zone pour annuler. Tant que l’enregistrement est **Verrouillé**, touchez **Arrêter l’enregistrement** quand vous avez terminé.
3. Dans **Vérifier le message vocal**, touchez **Lire le message vocal** pour l’écouter, puis touchez **Envoyer** ou **Réenregistrer**, ou **Abandonner** l’enregistrement.

Lorsqu’une autre application utilise le microphone, arrêtez d’y utiliser le microphone, puis réessayez. Si une interruption arrête l’enregistrement, l’audio capturé reste disponible pour vérification avant l’envoi. **Enregistrement indisponible** signifie que la prise n’a pas pu être restaurée ; touchez alors **Réenregistrer**.

### Transcrire un message vocal reçu

Sous un message vocal téléchargé provenant de quelqu’un d’autre, touchez **Transcrire**, lisez l’avis, puis touchez de nouveau **Transcrire**. Offline Speech to Text traite l’enregistrement sur votre appareil. Il nécessite Android 13 ou une version ultérieure et Offline Speech to Text 0.21.0 ou une version ultérieure avec un modèle de reconnaissance vocale configuré. Si Offline Speech to Text n’est pas installé, touchez **Obtenir Offline Speech to Text**.

La **Transcription audio** porte la mention **Transcription générée · ce n’est pas le texte de l’expéditeur**. Elle peut être inexacte, et elle est effacée lorsque vous la fermez ou quittez l’écran. White Noise n’enregistre pas votre microphone et n’envoie aucun message.

## Afficher et enregistrer les médias reçus

- Touchez **Appuyez pour télécharger** sur un média qui n’est pas encore téléchargé, puis touchez-le pour l’ouvrir. La visionneuse en plein écran affiche **Média 1 sur 3** et propose **Enregistrer**, **Partager**, **Transférer le message**, **Aller au message** et **Plus d’options**. Les admins du groupe peuvent aussi voir **Définir comme photo du groupe**.
- Photos : utilisez **Agrandir**, **Réduire**, **Adapter l’image à l’écran** ou **Taille réelle (1:1)**. **Afficher ou masquer les commandes** active ou désactive la barre d’outils.
- Messages vocaux : **Lire le message vocal**, avec une vitesse de lecture réglable.
- Fichiers : touchez **Ouvrir**. Si **Aucune application installée pour ouvrir ce fichier** s’affiche, enregistrez plutôt le fichier. Les fichiers texte s’ouvrent dans un lecteur avec **Lire à voix haute**, **Copier le texte**, **Enregistrer** et **Ouvrir dans une autre application**.
- Les fichiers PDF et HTML s’ouvrent dans le lecteur intégré de White Noise. Touchez **Partager**, ou ouvrez **Plus d’options** pour **Enregistrer** et **Ouvrir dans une autre application**. Pincez ou touchez deux fois une page PDF pour zoomer. Le HTML s’ouvre sur **Rendu**, sans images, styles ni contenu intégré, et **Code source** affiche le code du fichier. Un lien dans le fichier demande une confirmation avant de s’ouvrir. Si un fichier ne peut pas être prévisualisé, touchez **Réessayer** ou **Ouvrir dans une autre application**.
- **Trop volumineux pour l'aperçu** : enregistrez ou partagez le fichier pour l’afficher dans une autre application.
- Fichiers APK : ne les installez que depuis une source de confiance. Si **Cette version ne peut pas installer les pièces jointes APK.** s’affiche, enregistrez le fichier et ouvrez-le depuis un programme d’installation fiable.

## Parcourir les médias partagés

Ouvrez les détails d’une conversation et repérez **Partagé dans la discussion**. Choisissez **Photos et vidéos**, **Documents** ou **Voix** ; **Liens** apparaît lorsque des liens sont disponibles. Les photos et vidéos peuvent être filtrées par **Tous**, **Images** ou **Vidéos**.

<figure><a href="/docs/android/shared-media-entry.svg"><img src="/docs/android/shared-media-entry.svg" alt="Catégories de Partagé dans la discussion pour les photos et vidéos, les liens, les documents et la voix." loading="lazy" width="360" height="355" /></a><figcaption class="type-small">Ouvrez une catégorie de contenu partagé depuis les détails de la conversation. Les liens apparaissent lorsqu’ils sont disponibles. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

Seuls les messages déjà chargés dans cette discussion sont affichés. Utilisez **Charger plus** pour parcourir les pièces jointes plus anciennes lorsque c’est proposé, ou **Réessayer** après un échec de chargement. Un résultat partiel ou en cours de chargement signifie qu’il peut rester de l’historique, et **Fin des pièces jointes locales** signifie qu’il n’y a rien d’autre sur cet appareil. Ouvrez un élément pour l’afficher ou le lire, ou touchez **Aller au message** pour y accéder. Ouvrir un lien externe contacte ce site.

## Retrouver des fichiers et des médias dans toutes les discussions

<figure><a href="/docs/android/search.svg"><img src="/docs/android/search.svg" alt="Recherche dans les discussions avec les choix De moi, Tous, Photos et vidéos et Fichiers entourés, et Audio coupé au bord." loading="lazy" width="1080" height="290" /></a><figcaption class="type-small">Les modes de recherche se trouvent sous la barre de recherche. Faites défiler la rangée latéralement pour Toutes les pièces jointes. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

Dans la liste des discussions, ouvrez la recherche et choisissez un mode sous la barre de recherche : **Photos et vidéos**, **Fichiers**, **Audio** ou **Toutes les pièces jointes**. Chaque résultat indique qui l’a envoyé et la discussion d’où il provient. Choisissez **Tous** pour revenir à la recherche de messages. Ces modes ne listent que des pièces jointes, donc certains autres filtres ne peuvent pas leur être associés (« Ces filtres ne peuvent pas servir à parcourir les fichiers et médias »).

## Commandes de téléchargement

Pendant qu’un téléchargement est en cours, touchez **Annuler le téléchargement**. Après **Téléchargement annulé. Appuyez pour télécharger à nouveau** ou **Appuyez pour réessayer**, touchez de nouveau l’élément. Les libellés **En attente de téléchargement** et **Téléchargement en pause** dépendent de vos réglages Données et stockage, tout comme **Téléchargement bloqué par les règles**. Toucher un élément le télécharge même si les téléchargements automatiques sont désactivés, tant que la copie de l’expéditeur est toujours disponible.

## Réglages Données et stockage

<figure><a href="/docs/android/data-storage.svg"><img src="/docs/android/data-storage.svg" alt="Réglages Données et stockage avec les téléchargements automatiques pour Photos, Vidéos, Audio et Fichiers entourés." loading="lazy" width="1080" height="1970" /></a><figcaption class="type-small">Choisissez les réseaux autorisés pour chaque type de média. Les valeurs affichées sont les réglages d’un profil. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

Ouvrez **Paramètres**, puis **Données et stockage**.

- **Téléchargements automatiques** : pour **Photos**, **Audio**, **Vidéos** et **Fichiers**, choisissez les réseaux autorisés (**Wi-Fi**, **Données mobiles**, **Itinérance** ou **Réseau facturé à l’usage**), puis touchez **Terminé**. Un téléchargement ne démarre automatiquement que si toutes les règles correspondant à votre connexion l’autorisent. **Réinitialiser les paramètres de téléchargement** rétablit la valeur par défaut pour chaque type de média.
- **File de téléchargement** : **Arrêter les téléchargements automatiques** vide les téléchargements automatiques en attente pour ce profil, tandis que les téléchargements actifs et manuels continuent. **Relancer les téléchargements automatiques** reprend la file.
- **Médias envoyés** : **Qualité des médias** s’applique aux nouvelles photos et aux nouveaux messages vocaux. Les vidéos et les fichiers audio ne sont jamais ré-encodés. Les tailles de photo sont **Basse** (environ 150 Ko), **Normale** (environ 500 Ko), **Élevée** (environ 1,5 Mo) et **Originale** (pleine résolution, fichiers les plus volumineux).

## Libérer de l’espace sur cet appareil

<figure><a href="/docs/android/manage-storage.svg"><img src="/docs/android/manage-storage.svg" alt="Gérer le stockage avec 2,4 Go utilisés, répartis entre pièces jointes, messages et données des discussions, espace inutilisé de la base de données, photos de profil et de groupe et fichiers temporaires, puis les options Libérer de l’espace et Conserver les médias réglé sur Toujours." loading="lazy" width="360" height="930" /></a><figcaption class="type-small">Gérer le stockage montre ce que ce profil utilise sur cet appareil et où libérer de l’espace. Les tailles affichées sont des exemples. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

Supprimer des pièces jointes les efface de cet appareil uniquement. Les messages restent dans leurs discussions, et vous ne pouvez télécharger de nouveau une pièce jointe que tant que la copie de l’expéditeur est toujours disponible. Si elle a disparu, elle est irrécupérable.

Ouvrez **Paramètres**, puis **Données et stockage**, puis **Gérer le stockage**. Cet écran montre ce que ce profil utilise sur cet appareil, réparti en **Pièces jointes**, **Messages et données des discussions**, **Espace inutilisé de la base de données**, **Photos de profil et de groupe** et **Fichiers temporaires**. Les fichiers temporaires sont partagés par tous les profils de l’appareil.

Sous **Libérer de l'espace** :

- **Pièces jointes les plus volumineuses** : choisissez une discussion, puis sélectionnez des pièces jointes, les plus volumineuses d’abord, et touchez **Supprimer**. Une pièce jointe partagée dans plusieurs discussions compte dans chacune. Dans une discussion, **Supprimer toutes les pièces jointes** efface toutes les pièces jointes qui s’y trouvent.
- **Supprimer les anciennes pièces jointes** : choisissez **Plus d'1 semaine**, **Plus d'1 mois**, **Plus de 3 mois**, **Plus de 6 mois** ou **Plus d'1 an**, et confirmez. Cela s’applique à toutes les discussions.
- **Effacer les photos et les fichiers temporaires** : libère de l’espace de cache. Les photos se téléchargent de nouveau quand vous en avez besoin.

Sous **Conserver les médias**, choisissez **30 jours**, **6 mois**, **1 an** ou **Toujours**. Les pièces jointes dont la durée de conservation est déjà dépassée sont supprimées de l’appareil immédiatement. Les autres sont supprimées à la fin de leur durée de conservation. Les télécharger de nouveau les conserve pendant toute la période.

## Voir aussi

- [Messages](/docs/using/messages/android)
- [Médias et téléchargements sur iOS](/docs/using/media/ios)
