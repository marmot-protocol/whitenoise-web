# Paramètres Android

Ouvrez **Paramètres** sur l’écran principal. Les entrées sont réparties en trois groupes sans titre. Le premier contient **Profil**, le deuxième **Notifications**, **Discussions**, **Apparence**, **Voix et langue**, **Confidentialité et sécurité** et **Données et stockage**, et le troisième **Agents IA** et **Aide et assistance**. Chaque réglage indique s’il s’applique au profil actif ou à tous les profils de l’appareil. Certains réglages de discussion se définissent aussi par profil sous **Valeurs par défaut des discussions** et par discussion sous **Paramètres de la discussion**.

## Disposition des paramètres

Votre profil et votre avatar apparaissent en haut, avec **Modifier la photo de profil** et **Ouvrir Partager et connecter**. Le même groupe contient **Profil** et **Ajouter un profil**, qui devient **Changer de profil** dès que vous avez au moins deux profils. Les autres paramètres suivent, par groupes, puis viennent **Se déconnecter** et la version de l’application. La recherche est l’icône **Rechercher dans les paramètres** de la barre d’outils.

<figure><a href="/docs/android/settings.svg"><img src="/docs/android/settings.svg" alt="Lignes des paramètres, de Profil et Changer de profil jusqu’à Aide et assistance, avec Profil entouré." loading="lazy" width="1080" height="1600" /></a><figcaption class="type-small">Les paramètres s’ouvrent sur Profil, puis une ligne pour chaque domaine. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

### Rechercher dans les paramètres

<figure><a href="/docs/android/settings-search.svg"><img src="/docs/android/settings-search.svg" alt="Recherche dans les paramètres de police, avec Taille du texte et Police de l’application, tous deux sous Apparence." loading="lazy" width="360" height="235" /></a><figcaption class="type-small">Recherchez un paramètre par son nom. Chaque résultat indique l’écran auquel il appartient. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

Saisissez un mot dans **Rechercher dans les paramètres** pour trouver un paramètre par son nom. Choisir un résultat ouvre l’écran correspondant. Si rien ne correspond, l’application affiche **Aucun paramètre trouvé. Essayez un autre mot.**

### Mises à jour de l’application

Sur les versions installées en dehors d’une boutique d’applications, la ligne **Mises à jour de l'application** affiche **À jour**, une note indiquant qu’une version plus récente est disponible sur Zapstore, ou **Rechercher des mises à jour**. Si la vérification échoue, la ligne affiche **Impossible de rechercher les mises à jour. Touchez pour réessayer.** Lorsqu’une version plus récente est disponible, la ligne remonte sous le groupe de votre profil. Sinon, elle reste près de la version, en bas.

### Ajouter un profil ou changer de profil

**Ajouter un profil** connecte un autre profil sur cet appareil. Avec au moins deux profils, la ligne devient **Changer de profil**, qui change le profil actif. Voir [Profils](/docs/using/profiles/android).

### Se déconnecter

Se déconnecter conserve vos groupes, votre historique de messages et vos brouillons de texte sur cet appareil. Les messages vocaux non envoyés sont supprimés. **Se déconnecter & effacer** est différent. Cette action supprime définitivement les messages de ce profil et ses données de chiffrement de groupe, et retire sa clé de cet appareil. Elle retire aussi ses clés d’invitation des relais. Sauvegardez d’abord votre clé privée. Voir [Identité et clés](/docs/settings/identity).

## Profil

<figure><a href="/docs/android/settings-account.svg"><img src="/docs/android/settings-account.svg" alt="Paramètres du profil avec Profil, Clés du profil et Relais réseau." loading="lazy" width="1080" height="700" /></a><figcaption class="type-small">Capture de la version 2026.11.17 : Profil affiche Profil, Clés du profil et Relais réseau ; la version 2026.12.18 ajoute Appareils et Valeurs par défaut des discussions. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

**Profil** contient **Profil**, **Clés du profil**, **Relais réseau**, **Appareils** et **Valeurs par défaut des discussions**.

### Profil

Modifiez votre nom, votre photo et les autres informations de votre profil. Voir [Profils](/docs/using/profiles/android).

### Partager et se connecter

**Partager et connecter** propose les commandes suivantes.

| Commande | Effet |
|---|---|
| Partager l’URL du profil | Ouvre le partage Android avec un lien vers votre profil. |
| Partager l’image du profil | Partage une carte image qui dit : Sur White Noise ? Écrivez-moi ici. |
| Enregistrer dans la galerie | Enregistre l’image de la carte de profil. En cas d’échec, l’application affiche : Impossible d'enregistrer l'image. |
| Copier la clé publique | Copie votre clé publique. |
| Code QR du profil | Une personne peut scanner ce code pour se connecter avec vous. |
| Scanner le code QR | Scanne le code d’une autre personne. Seuls les codes qui contiennent un profil White Noise sont acceptés. |

### Clés du profil

**Clés du profil** affiche vos clés publique et privée, ainsi que l’état de la session du compte. Les lignes de clé privée ci-dessous n’apparaissent que pour un profil qui signe avec sa propre clé ; afficher, copier ou exporter la clé demande le verrouillage d’écran ou une confirmation biométrique de votre appareil lorsqu’il y en a un de configuré. Un profil connecté avec Amber ou une application de signature à distance garde sa clé dans cette application de signature.

- **Copier la clé privée** place la clé dans le presse-papiers. Toute application qui lit le presse-papiers peut la voir ; l’application vide le presse-papiers après environ 60 secondes, mais Android peut effectuer cet effacement en retard.
- **Exporter la clé privée chiffrée** et **Exporter le nsec** enregistrent une sauvegarde. L’export en clair affiche d’abord un avertissement, car toute personne qui possède la clé contrôle votre compte.
- **Se déconnecter** et **Se déconnecter & effacer**, décrits sous [Se déconnecter](#sign-out).

Certaines de ces actions sont définitives ; lisez donc [Identité et clés](/docs/settings/identity) avant de les utiliser.

### Relais réseau

Cet écran contrôle où votre profil publie des informations et reçoit des invitations. Voir [Relais](/docs/settings/relays).

### Appareils

**Appareils** liste les appareils associés à ce profil, les connexions à examiner et l’état de synchronisation de chaque discussion. Un indicateur sur la ligne signale une connexion à vérifier ou une alerte de sécurité en attente. Consultez [Appareils associés](/docs/using/devices/android).

### Valeurs par défaut des discussions

Sous **Valeurs par défaut des discussions**, définissez les valeurs de départ pour **Messages de groupe larges**, **Réduire les longs messages**, **Raccourcis dans l'en-tête de discussion**, **Traduire automatiquement les messages**, **Langue cible**, **Champ de message**, **Lire les messages à voix haute** et **Couleurs des bulles**. Une icône de téléphone à côté de la valeur indique qu’elle suit le réglage de l’appareil. Une icône de personne indique que le profil utilise sa propre valeur. Touchez une ligne et choisissez **Par défaut** pour revenir au réglage de l’appareil, ou choisissez une valeur pour ce profil. Une indication comme **Personnalisé dans 2 discussions** montre combien de discussions ont leur propre valeur dans **Paramètres de la discussion**.

## Discussions

**Discussions** contient **Dossiers**, **Actions de balayage**, **Champ de message**, **Raccourcis dans l'en-tête de discussion**, **Comportement de la touche Entrée**, **Emoji personnalisés**, **Messages de groupe larges**, **Réduire les longs messages** et **Changement rapide de compte**.

| Commande | Effet |
|---|---|
| Comportement de la touche Entrée | **Envoyer le message** ou **Nouvelle ligne**. Sur un clavier physique, Maj+Entrée insère toujours une nouvelle ligne. |
| Messages de groupe larges | Masque les photos des expéditeurs à côté des messages de groupe reçus pour élargir les bulles. Les noms restent visibles dans les messages. |
| Réduire les longs messages | Affiche un aperçu des longs messages. |
| Changement rapide de compte | Affiche vos autres profils à côté de votre avatar pour que vous puissiez changer d’un seul toucher. |

### Champ de message

**Champ de message** est décrit comme « Raccourcis, ordre et disposition ». Il définit ce que font les boutons situés à côté de la zone de message.

- **Disposition** est **Automatique** ou **Toujours agrandi**.
- Chaque côté a ses propres raccourcis. Utilisez **Déplacer avant**, **Déplacer après**, **Ajouter un raccourci** et **Retirer le raccourci** pour les organiser.
- Les raccourcis disponibles sont Emojis, Coller, Dictée, Traduire, Note vocale, Appareil photo, Galerie, Fichiers, Localisation, Personne, Contact, Sondage et Sticker. Localisation envoie votre position une seule fois, sous forme de lien de carte.
- **Note vocale** définit l’emplacement de la commande vocale.
- **Rétablir les valeurs par défaut** restaure la disposition.

### Raccourcis dans l’en-tête de discussion

**Raccourcis dans l'en-tête de discussion** ajoute des boutons à côté du nom de la discussion, en haut de chaque discussion. Aucun n’est activé au départ. Cochez ceux que vous voulez parmi **Rechercher dans la discussion**, **Couper / activer le son**, **Lire les messages à voix haute**, **Messages éphémères**, **Membres** et **Ajouter des membres**. L’en-tête en affiche autant qu’il peut en contenir à côté du nom de la discussion, dans l’ordre où vous les cochez.

Un bouton n’apparaît que dans les discussions où il s’applique. **Membres** s’affiche dans les groupes, **Messages éphémères** et **Ajouter des membres** s’affichent là où vous avez le droit de les modifier, et **Lire les messages à voix haute** nécessite un moteur vocal sur l’appareil. Couper le son demande pour combien de temps, tandis que réactiver le son s’applique tout de suite. Définissez la valeur par défaut de l’appareil ici, ou personnalisez-la par profil sous **Valeurs par défaut des discussions** et par discussion dans **Paramètres de la discussion**.

### Emoji personnalisés

Les images que vous ajoutez ici deviennent des emojis :shortcode: que vous pouvez utiliser dans les messages et les réactions, et elles sont stockées sur cet appareil.

1. Ouvrez **Paramètres > Discussions > Emoji personnalisés**, puis touchez **Choisir dans les photos** ou **Choisir dans les fichiers** pour sélectionner l’image à ajouter.
2. Saisissez un code court composé de lettres, de chiffres et du symbole _, puis touchez **Enregistrer**. Si le code court est déjà utilisé, l’application prévient que la nouvelle image remplacera l’actuelle. Les emojis intégrés restent prioritaires pour leurs propres codes courts.

L’image doit être au format PNG, GIF, WebP ou JPEG et peser 1 Mo ou moins. Lorsqu’un message, une réponse ou une réaction utilise un emoji personnalisé, l’image est chiffrée puis envoyée dans cette discussion pour que ses membres puissent la voir. Une modification n’envoie que le code court. Retirer un emoji le supprime de cet appareil, tandis que les messages que vous avez déjà envoyés gardent l’image envoyée avec eux. Si un emoji affiche **Affichage uniquement, ne peut pas être envoyé. Touchez pour supprimer.**, touchez-le pour le retirer.

Les ensembles d’emojis peuvent ajouter beaucoup d’emojis d’un coup. Charger l’aperçu d’un ensemble ou installer un ensemble partage votre adresse IP avec les serveurs qui hébergent les images. Utilisez **Installer l’ensemble**, **Mettre à jour l’ensemble** et **Rechercher une mise à jour** pour les gérer.

### Actions de balayage

Les sections **Messages** et **Discussions** ont chacune une ligne **Balayer à gauche** et une ligne **Balayer à droite**. Gauche et droite décrivent la direction que suit votre doigt ; un choix explicite reste donc le même lorsque vous changez la langue de l’application. **Par défaut** suit le sens de réponse de votre langue, et la ligne affiche l’action à laquelle il correspond actuellement, par exemple Par défaut : Répondre. Les balayages sur les discussions sont désactivés par défaut.

Les choix sont Par défaut, Désactivé, Répondre, Réagir, Transférer, Couper / activer le son, Épingler / désépingler et Lu / non lu. Chaque message ou ligne de discussion décide encore si l’action choisie s’applique à lui. **Tirer vers le bas pour afficher les discussions non lues** est activé par défaut. Lorsqu’il est activé, tirer vers le bas sur la liste des discussions n’affiche que les discussions non lues, et **Tout afficher** revient à la liste complète. **Retourner pour afficher le code QR** vous permet d’incliner le bord supérieur de votre téléphone vers l’avant pour afficher le code QR de votre profil sans quitter une discussion. **Rétablir les valeurs par défaut** restaure les valeurs par défaut.

### Dossiers

<figure><a href="/docs/android/chat-folders.svg"><img src="/docs/android/chat-folders.svg" alt="Écran Dossiers avec les dossiers Non lus, Archivées, Groupes et Travail, des poignées de réorganisation, des menus de ligne et Restaurer les dossiers par défaut." loading="lazy" width="360" height="505" /></a><figcaption class="type-small">Réorganisez, modifiez ou ajoutez des dossiers. Restaurer les dossiers par défaut rétablit les dossiers intégrés manquants. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

Les dossiers répartissent votre liste de discussions en groupes, et supprimer un dossier laisse vos discussions là où elles sont.

- **Nouveau dossier** crée un dossier.
- **Monter** et **Descendre** changent l’ordre des dossiers.
- **Restaurer les dossiers par défaut** rajoute les dossiers par défaut manquants (Discussions, Non lus, Archivées et Groupes) et conserve vos modifications sur les dossiers que vous avez déjà.

### Modifier un dossier

| Champ | Effet |
|---|---|
| Nom du dossier, Description | Libellés du dossier. |
| Inclure toutes les discussions actives | Inclut chaque discussion active. |
| Toujours inclure des discussions / Discussions incluses | Les discussions que vous ajoutez ici restent dans le dossier même si elles sortent des règles. |
| Discussions exclues | Discussions retirées de ce dossier. Décochez une discussion pour la réintégrer. |
| Filtres | Les discussions correspondantes sont ajoutées automatiquement. Voir ci-dessous. |
| Afficher même vide | Garde le dossier visible quand aucune discussion ne correspond. |
| Trier les discussions par | Activité la plus récente, Nom A–Z ou Non lues en premier. Les invitations et les discussions épinglées apparaissent toujours en premier, et les discussions épinglées gardent l’ordre que vous avez défini. |
| Aperçu | Montre quelles discussions correspondent avant que vous enregistriez. |
| Supprimer le dossier | Supprime le dossier et conserve vos discussions. |

Si vous quittez l’écran avec des modifications non enregistrées, l’application demande si vous voulez **Abandonner les modifications** ou **Continuer la modification**. Si l’enregistrement échoue, vos modifications restent à l’écran pour que vous puissiez réessayer.

Les **Filtres** peuvent utiliser l’état de lecture, les mentions non lues, les personnes (au moins une, toutes ou exclues), les brouillons, les messages en attente d’envoi, les discussions mises en sourdine, archivées ou acceptées, le type de discussion, les mots présents dans le titre et les discussions épinglées. Vous pouvez aussi ajouter des clés publiques au format npub ou hexadécimal. Regroupez les conditions avec **Tous les critères** ou **Un des critères**. **Exclure les correspondances (NON)** écarte les discussions qui correspondent à une condition ou à un groupe. Un ensemble de règles peut comporter jusqu’à quatre niveaux et 64 conditions ou groupes. Les préréglages comprennent **Tout lu** et **Mentions non lues**. Le préréglage de lecture indique que tous les messages ont été lus. Il ne vous dit pas si un agent a terminé son travail.

Certains dossiers utilisent d’anciennes règles enregistrées. Pour ceux-ci, les discussions qui correspondent à une personne ou à un mot-clé doivent aussi remplir chaque catégorie sélectionnée, et une discussion retirée qui correspond toujours revient. Si un jeu de règles est illisible, la correspondance automatique est désactivée jusqu’à ce que vous remplaciez les règles. **Remplacer les règles** conserve le nom du dossier et les discussions incluses.

## Apparence

**Apparence** propose les sections **Thème et couleurs** et **Texte et langue**, avec **Date et heure** sous Texte et langue, ainsi qu’un aperçu de lisibilité.

| Commande | Options | Portée et effet |
|---|---|---|
| Thème | Par défaut du système, Clair, Sombre, AMOLED | Par défaut du système suit votre appareil. AMOLED utilise des arrière-plans noir pur avec des contours de bulles personnalisables. |
| Couleur d'action | Une couleur d’accent par thème | S’applique au profil actif et laisse les arrière-plans et les surfaces neutres tels quels. Elle est masquée en AMOLED, où les boutons d’action sont toujours blancs. **Rétablir les valeurs par défaut** annule votre changement. |
| Couleurs des bulles | Vos messages, Autres messages | Règle la couleur des bulles du thème actuel sur cet appareil. En mode AMOLED, ces couleurs s’appliquent aux contours et l’intérieur reste noir. Chaque profil peut choisir ses couleurs dans **Valeurs par défaut des discussions**, et chaque discussion dans **Paramètres de la discussion**. Enregistrer **Par défaut** supprime les couleurs choisies ici de tous les thèmes. |
| Police de l'application | Système et autres polices | Définit la police de l’application. |
| Taille du texte | Petite, Par défaut, Grande, Très grande | Appliquée en plus du réglage de taille de police de votre appareil. |
| Date et heure | Automatique, Date, Heure ; 12 heures ou 24 heures | **Automatique suit la langue de l’app et votre région.** |

Le sélecteur de couleur propose des curseurs Teinte, Saturation et Luminosité, ainsi qu’un champ Couleur hexadécimale qui accepte six chiffres hexadécimaux, par exemple 1D4ED8 après le signe #.

L’aperçu de lisibilité montre un exemple de texte. Ses commutateurs pour la disposition de droite à gauche et le texte agrandi ne changent que l’aperçu, et **Réinitialiser l’aperçu** les efface.

<figure><a href="/docs/android/appearance.svg"><img src="/docs/android/appearance.svg" alt="Paramètres d’apparence avec Thème entouré, puis Couleur d’action, Couleurs des bulles, Police de l’application, Taille du texte, Date et heure et Aperçu de lisibilité." loading="lazy" width="1080" height="1740" /></a><figcaption class="type-small">Thème ouvre le choix entre Par défaut du système, Clair, Sombre ou AMOLED. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

## Voix et langue

**Voix et langue** contient **Langue**, **Messages vocaux**, **Lecture à voix haute**, **Dictée** et **Traduire**.

### Langue

**Langue** change la langue de White Noise sur cet appareil, et le changement s’applique immédiatement. **Système** suit la langue définie dans vos paramètres Android.

### Messages vocaux

- **Envoyer le message vocal en relâchant après un appui prolongé** est désactivé par défaut. Si l’option est active, un message vocal enregistré en maintenant le bouton enfoncé est envoyé dès que vous le relâchez.
- **Transcrire automatiquement les messages vocaux reçus** affiche, lorsque vous consultez la discussion, la transcription des messages vocaux téléchargés. Offline Speech to Text est nécessaire et transcrit sur cet appareil.

### Lecture à voix haute

> **Confidentialité :** Un moteur vocal distinct peut envoyer le texte déchiffré des messages à son fournisseur. Pour une voix sur l’appareil, l’application recommande [RHVoice](https://f-droid.org/en/packages/com.github.olga_yakovleva.rhvoice.android/) ou [eSpeak NG](https://f-droid.org/packages/com.reecedunn.espeak/).

1. Ouvrez **Paramètres > Voix et langue > Lecture à voix haute** et choisissez un **Moteur**.
2. Choisissez une **Voix** hors ligne installée, ou utilisez **Voix hors ligne automatique**. **Ouvrir les paramètres Android** vous mène aux paramètres vocaux du système lorsque vous devez configurer le moteur.
3. Revenez dans une conversation, maintenez le doigt sur un message et choisissez **Lire à voix haute**. Voir les [commandes de lecture](/docs/using/messages/android#read-a-message-aloud).

<figure><a href="/docs/android/read-aloud-settings.svg"><img src="/docs/android/read-aloud-settings.svg" alt="Valeurs par défaut de la lecture à voix haute, Parler par-dessus un contenu audio en cours de lecture et volume de la voix sur le média." loading="lazy" width="360" height="308" /></a><figcaption class="type-small">La lecture automatique et les préférences de mixage audio sont des commandes distinctes. Vérifiez-les avant d’activer la lecture par défaut. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

**Lecture à voix haute** propose les commandes suivantes.

| Commande | Effet |
|---|---|
| Moteur | Le moteur vocal installé, étiqueté **Moteur sur l'appareil** ou **Peut utiliser la voix en réseau**. |
| Voix | **Voix hors ligne automatique** utilise la meilleure voix hors ligne installée pour la langue du message. Vous pouvez sélectionner une voix lorsqu’elle est installée et fonctionne hors ligne. Si votre voix enregistrée n’est pas disponible, l’application vous indique quelle voix elle utilise à la place. |
| Débit de parole | **Système** suit le réglage de votre appareil. Vous pouvez aussi choisir un préréglage, ou choisir **Personnalisée** et saisir un débit de 0,1× à 10,0×. |
| Lire les messages à voix haute par défaut | À l’ouverture d’une discussion, les messages non lus sont lus à voix haute, sauf si **Valeurs par défaut des discussions** de votre profil ou **Paramètres de la discussion** de cette discussion remplace ce réglage. |
| Parler par-dessus un contenu audio en cours de lecture | La voix se superpose aux autres sons en cours de lecture. |
| Volume de la voix sur le média | Disponible uniquement lorsque **Parler par-dessus un contenu audio en cours de lecture** est activé. Faible, Moyen ou Fort : 35, 60 ou 85 pour cent du volume du moteur vocal. |
| Actualiser | Recherche de nouveau les moteurs et les voix. |

### Traduire

Utilisez [Traduire les messages](/docs/settings/android/translation) pour installer Offline Translator, choisir les langues et gérer la traduction automatique.

### Dictée

Utilisez [Dicter du texte](/docs/settings/android/dictation) pour configurer un fournisseur vocal et choisir comment le texte reconnu entre dans votre brouillon.

## Notifications

Si l’autorisation de notification est désactivée, touchez **Autoriser les notifications**. Vous pouvez aussi activer les notifications dans les paramètres Android.

- **Distribution et batterie** permet de choisir **Notifications push** ou **Notifications**. Les notifications push passent par les serveurs de Google (Firebase Cloud Messaging) pour réveiller brièvement White Noise, qui vérifie alors de façon sécurisée s’il y a des messages. Les notifications locales maintiennent une connexion permanente ouverte tant que les notifications sont activées. La politique de batterie (Optimisée, Sans restriction, Restreinte ou Indisponible) peut retarder la distribution avec l’une ou l’autre option. Les notifications push sont indisponibles lorsque la version n’a pas de serveur push, lorsque Firebase n’est pas configuré ou ne peut pas démarrer, et sur les appareils sans services Google Play compatibles.
- **Sons et vibration** permet d’écouter un aperçu des sonneries **White Noise Ding** et **White Noise Pulse** et propose **Ajouter aux sons Android**. Choisissez le son de chaque catégorie dans Android. **Discret pendant les podcasts** est désactivé au départ sur les nouvelles installations, et votre choix enregistré est conservé. Lorsqu’il est activé, les messages arrivent en silence pendant la lecture d’un podcast ou d’un livre audio. Les mentions vous alertent toujours.
- **Profils de notification** suspend les notifications selon un horaire ou pendant un temps donné. Les discussions, personnes et exceptions choisies peuvent toujours déclencher des notifications. Consultez [Notifications](/docs/using/notifications/android#notification-profiles).
- **Catégories de notifications** comprend Messages directs, Messages de groupe, Mentions, Réactions, Réponses des agents, Tâches terminées par les agents, Invitations, Modifications d’appartenance aux groupes, Mises à jour de l’application, Connexion à vérifier et Sécurité du compte. Android règle le son, la vibration et l’importance de chaque catégorie. **Paramètres de notification Android** ouvre ces réglages.

Les aperçus de messages et les autres options de notification sont décrits dans [Notifications](/docs/using/notifications/android).

## Confidentialité et sécurité

**Confidentialité et sécurité** propose les commandes suivantes.

| Commande | Effet |
|---|---|
| Sécurité de l'écran | Bloque les captures d’écran et les aperçus dans les applications récentes. Désactivez-la pour autoriser les captures d’écran. |
| Clavier incognito | Demande à votre clavier de ne pas apprendre de ce que vous saisissez. Certains claviers l’ignorent, ce qui ne peut donc pas être garanti. |
| Effacer en cas de dissociation | Si un autre de vos appareils dissocie celui-ci, l’appareil efface les discussions, les médias et les clés du profil dès qu’il apprend la dissociation. S’il est éteint ou hors ligne, il les conserve jusqu’à sa prochaine connexion. |
| Exiger l’authentification de l’appareil | Vous demande de vous authentifier avec le moyen de déverrouillage de votre appareil quand vous revenez dans White Noise. Configurez d’abord un verrouillage d’écran avec **Ouvrir les paramètres de sécurité Android**. |
| Verrouillage automatique | Définit combien de temps White Noise peut rester en arrière-plan avant de vous demander de vous authentifier à nouveau. Le délai va de zéro à 15 minutes. |
| Personnes bloquées | Liste les personnes que vous avez bloquées. Vous pouvez les débloquer à cet endroit. |
| Messages éphémères par défaut | S’applique aux nouvelles discussions et aux nouveaux groupes que ce profil crée. Les conversations existantes gardent leur réglage, et vous pouvez modifier chacune d’elles plus tard. |
| Diagnostic et améliorations | Partage d’usage facultatif et journaux techniques. Voir [Diagnostic Android](/docs/settings/android/diagnostics). |

La sécurité de l’écran, le clavier incognito, l’effacement en cas de dissociation et l’authentification s’appliquent à l’appareil. Consultez [Confidentialité](/docs/using/privacy/android).

## Données et stockage

**Données et stockage** gère les sauvegardes de l’historique, les téléchargements, la qualité des médias envoyés et l’espace occupé par les pièces jointes sur cet appareil. Vous y trouverez aussi **Mode faible consommation de données** et **Effacer toutes les données de l’app**.

### Sauvegardes de l’historique

**Sauvegardes de l’historique** enregistre l’historique chiffré des discussions dans un espace de stockage en ligne sur des serveurs Blossom. Vos relais abritent un enregistrement chiffré qui permet à l’application de retrouver les sauvegardes. Vous ne pouvez restaurer les messages que dans les discussions auxquelles cet appareil participe.

1. Ouvrez **Paramètres > Données et stockage > Sauvegardes de l’historique** et activez **Sauvegardes**.
2. Assurez-vous que personne ne voit votre écran, touchez **Afficher** et notez vos mots de récupération. Vous en aurez besoin pour restaurer une sauvegarde. Conservez-les en lieu sûr, puis touchez **Je les ai enregistrés**.
3. Saisissez les deux mots demandés par l’application pour confirmer.

L’appareil sur lequel vous avez activé les sauvegardes en crée environ une par jour lorsqu’il est en charge et connecté au Wi-Fi. Pour restaurer l’historique, rejoignez d’abord vos discussions sur le nouvel appareil. Saisissez ensuite tous vos mots de récupération et touchez **Restaurer l’historique**. **Obtenir de nouveaux mots de récupération** crée de nouveaux mots pour les futures sauvegardes. Les anciennes sauvegardes nécessitent toujours les mots précédents. **Désactiver les sauvegardes** arrête les nouvelles sauvegardes. Celles déjà effectuées restent en ligne. Si l’écran affiche **Cette version de White Noise ne peut pas encore créer ni restaurer de sauvegardes de l’historique.**, les sauvegardes ne sont pas encore disponibles pour votre profil.

### Gérer le stockage

**Gérer le stockage** montre l’espace utilisé par chaque type de données et comporte une section **Libérer de l'espace**.

- **Pièces jointes les plus volumineuses** liste les fichiers les plus gros pour que vous puissiez les supprimer.
- **Supprimer les anciennes pièces jointes** supprime les pièces jointes de plus de 1 semaine, 1 mois, 3 mois, 6 mois ou 1 an.
- **Effacer les photos et les fichiers temporaires** supprime les copies en cache.
- **Conserver les médias** (sous **Nettoyage automatique**) propose **Toujours**, **1 an**, **6 mois** ou **30 jours**. Choisir une période plus courte vous demande d’abord de confirmer.
- **Enregistrer les documents dans** choisit l’emplacement des documents enregistrés : **Téléchargements**, **Choisir un dossier…** ou **Demander à chaque fois**.
- Chaque discussion propose **Supprimer toutes les pièces jointes**. Une pièce jointe partagée dans plusieurs discussions compte dans chacune.

Les pièces jointes restent visibles dans les messages après la suppression des fichiers téléchargés. Vous pouvez les télécharger de nouveau tant que la copie de l’expéditeur est encore disponible.

### Téléchargements et médias

Les **Téléchargements automatiques** vous permettent de définir une règle distincte pour chaque type de média : Photos, Audio, Vidéos et Fichiers. Chaque règle couvre Wi-Fi, Données mobiles, Itinérance et Réseau facturé à l’usage, ou vous pouvez choisir Jamais. Un téléchargement automatique ne démarre que si toutes les règles réseau applicables l’autorisent. Vous pouvez toujours télécharger un média vous-même.

- **Téléchargements automatiques depuis** propose **Tous les expéditeurs** ou **Personnes de confiance uniquement**. Avec **Personnes de confiance uniquement**, seuls les envois des personnes figurant dans **Gérer les personnes de confiance** sont téléchargés automatiquement. Cette liste privée propre au profil reste sur cet appareil et n’est jamais publiée. Si elle est vide, aucun téléchargement automatique n’a lieu. Ajouter une personne autorise les téléchargements automatiques issus de ses messages. Son identité n’est pas vérifiée.
- **File de téléchargement** : **Arrêter les téléchargements automatiques** efface les téléchargements automatiques en attente pour ce profil, tandis que les téléchargements actifs et ceux que vous avez lancés vous-même continuent. **Relancer les téléchargements automatiques** les réactive.
- **Réinitialiser les paramètres de téléchargement** restaure la règle par défaut pour chaque type de média.
- **Aperçus des images dans la discussion** est désactivé par défaut. Lorsqu’il est activé, les liens Blossom JPEG directs dans une discussion affichent un aperçu de l’image. Charger un aperçu peut révéler votre adresse IP à l’hébergeur de l’image. Lorsqu’il est désactivé, le lien reste un lien ordinaire.
- **Charger automatiquement les GIF distants** est désactivé par défaut. Le chargement d’un GIF communique votre adresse IP et le GIF demandé à GIPHY. Si l’option est désactivée, touchez un GIF pour le charger.
- **Qualité des médias** pour les médias envoyés : Faible (environ 150 Ko par photo), Normale (environ 500 Ko), Élevée (environ 1,5 Mo) ou Originale. La qualité s’applique aux nouvelles photos, aux messages vocaux et aux vidéos enregistrées avec l’appareil photo de White Noise.

Les photos perdent toujours leurs informations de localisation et d’appareil, même avec **Originale**. Les vidéos perdent leurs balises de fichier, et l’audio importé est envoyé tel quel. Voir [Médias](/docs/using/media/android).

**Mode faible consommation de données** suspend les téléchargements automatiques de médias, limite à « Faible » la qualité des photos envoyées, des messages vocaux et des vidéos enregistrées avec l’appareil photo de White Noise, arrête le chargement des photos de profil en arrière-plan et reporte les vérifications automatiques de mises à jour. Lorsque vous le désactivez, vos réglages de téléchargement et de qualité s’appliquent de nouveau.

### Effacer toutes les données de l’app

> **Avertissement :** cette action supprime définitivement tous les profils de cet appareil, avec leurs discussions, messages, médias et clés enregistrées. Elle retire aussi leurs clés d’invitation des relais et efface les réglages, brouillons, notifications, raccourcis et contenus de widgets de White Noise. Les fichiers que vous avez enregistrés sur le téléphone sont conservés. Sauvegardez d’abord la clé privée de chaque profil et confirmez une méthode de déchiffrement locale fonctionnelle pour toute sauvegarde chiffrée `ncryptsec1` ; voir [Importer une sauvegarde chiffrée](/docs/settings/identity#encrypted-backup-import). Si l’effacement ne se termine pas complètement, certaines données locales peuvent rester sur l’appareil.

Touchez **Effacer toutes les données de l’app**, vérifiez la liste puis saisissez **Effacer** pour confirmer. Si l’authentification de l’appareil est activée, l’application vous demande d’abord de vous authentifier avec le verrouillage de l’écran. White Noise se ferme à la fin de l’effacement et affiche l’écran de bienvenue au prochain lancement.

## Agents IA

Utilisez **Agents IA** pour connecter un assistant exécuté sur un ordinateur ou un serveur que vous contrôlez. Chaque agent possède son propre compte. Vous discutez avec lui comme dans toute autre discussion chiffrée de bout en bout. **Fonctionne avec** affiche les logiciels d’agents pris en charge, comme Claude Code, Codex, Cursor et OpenCode.

1. Touchez **Copier l’invite de configuration**. Rien n’est copié avant que vous touchiez ce bouton.
2. Collez l’instruction dans votre agent sur votre ordinateur. Elle ne contient que votre clé publique et demande à l’agent d’expliquer son plan et d’attendre votre accord avant toute modification. Utilisez-la uniquement avec un agent en qui vous avez confiance.
3. Lorsque l’agent affiche sa clé publique ou son lien de profil, touchez **Vérifier la clé de l’agent**, collez le texte et touchez **Vérifier la clé**. Comparez la clé à celle affichée par votre agent, puis touchez **Ouvrir le profil** pour démarrer une discussion. **Copier la clé publique** copie votre propre clé.

**Lire le guide de configuration** ouvre les instructions de configuration dans votre navigateur. Utilisez un groupe distinct pour chaque projet. Consultez [Discuter avec des agents IA](/docs/using/agents/android).

## Aide et assistance

| Ligne | Effet |
|---|---|
| Découvrir White Noise | Une courte visite de l’application par thème, de la recherche de personnes et de groupes à la confidentialité et aux agents IA. La discussion d’exercice n’envoie rien. |
| Aide > Signaler un bug | Ouvre un écran de vérification. Rien n’est joint, et les tickets GitHub sont publics ; vérifiez donc ce que vous ajoutez. Touchez **Ouvrir GitHub** pour ouvrir le formulaire de ticket dans votre navigateur. Voir [Signaler un problème](/docs/troubleshooting/report-problem#android-bug-report-screen). |
| Aide > À propos et licences | Affiche la version, le numéro de build et la version de MarmotKit, les licences open source et la politique de confidentialité. |
| Discutez avec l’équipe de White Noise | Ouvre **Assistance White Noise**. **Démarrer la discussion** démarre une discussion avec l’assistance depuis votre profil actif ou ouvre une discussion existante. Cette ligne apparaît uniquement pour un profil actif, qui doit d’abord avoir publié un relais de réception. S’il en manque un, touchez **Ouvrir les relais**. |
| Faire un don | Ouvre la page de dons dans votre navigateur. Le don est facultatif, et l’application n’envoie aucune donnée à cette page. |
| Outils de développement | Voir ci-dessous. |

## Outils de développement

Les **Outils de développement** servent uniquement au développement et aux tests, car ils peuvent exposer des informations techniques et modifier le comportement de l’application. Ouvrez **Paramètres > Aide et assistance > Outils de développement**. Pour afficher la ligne **Développeur** dans **À propos et licences**, touchez **Version** sept fois. L’application confirme que les outils sont déverrouillés.

- L’interrupteur **Mode développeur** ajoute **Groupes en quarantaine**, **Streaming debug**, **Diagnostic** et **Review environment** lorsque vous l’activez.
- **Gestion des paquets de clés** est toujours affichée. Elle liste vos clés d’invitation publiées. Voir [Identité et clés](/docs/settings/identity).
- **Groupes en quarantaine** liste les groupes qui n’ont pas pu être chargés en toute sécurité. **Réessayer la récupération** conserve votre historique et laisse inchangée votre appartenance au groupe.
- **Débogage du streaming** affiche les événements de flux d’agent et de signalisation MLS dans les conversations.
- **Diagnostic** affiche l’état des relais et les détails internes de MLS. Consultez [Diagnostic Android](/docs/settings/android/diagnostics).
- **Review environment** crée une discussion de démonstration avec un deuxième profil pour les essais. L’opération ajoute ce profil et publie sur vos relais de véritables événements de profil, de paquet de clés, de groupe et de message. **Clear saved demo setup** retire uniquement l’enregistrement de cette configuration. Le profil, la discussion et les événements publiés restent en place.
