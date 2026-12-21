# Paramètres sous Linux et Windows

Ouvrez **Settings** dans la barre de navigation. Les paramètres sont répartis en catégories. **Search settings** permet de rechercher un réglage par son nom. Les chemins ci-dessous reprennent les libellés anglais de l’application.

Les instructions correspondent à la version `v2026.11.27-build.2` (voir [Compatibilité](/docs/compatibility#linux-and-windows)) et s’appliquent à Windows et à Linux, sauf indication contraire. Les captures montrent la version Linux `v2026.10.6-build.1` avec des données fictives hors ligne. La messagerie entre clients et la récupération complète n’ont pas été vérifiées.

<figure><a href="/docs/linux/settings-overview.svg"><img src="/docs/linux/settings-overview.svg" alt="Catégories de paramètres dans une version antérieure, dont Appearance, General, Notifications, Keys and identity, Storage et Advanced." loading="lazy" width="1036" height="580" /></a><figcaption class="type-small">Paramètres dans une version antérieure. La version actuelle les répartit entre les catégories Account &amp; devices, Appearance, Notifications, Chats, Language &amp; speech, Privacy &amp; storage, Connection, Advanced et Help &amp; about. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

<a id="linux-settings"></a>
<a id="network-and-identity"></a>

## Compte et appareils

- **Profile & devices** regroupe **Edit profile** et **Linked devices**. Voir [Votre profil](/docs/using/profiles/linux).
- **Keys & identity** permet de copier ou d’afficher votre **Public key (npub)**.
- **Device vault** propose **Change vault password** ainsi que **Export encrypted key (ncryptsec)** pour les comptes à clé locale.
- **Key packages** permet, avec **Publish** et **Refresh**, de publier ou de renouveler les clés d’invitation qui permettent aux autres de vous ajouter à des discussions.
- Dans **Security actions**, **Rotate key package now** invalide le paquet actuel et en publie un nouveau. Cette action ne sauvegarde pas le compte. **Reveal secret key (nsec)** affiche la clé secrète d’un compte local.

Les clés secrètes des signataires distants ne peuvent être ni affichées ni exportées ici. Consultez [Sauvegarder et récupérer votre compte](/docs/using/recovery/linux) avant de changer de mot de passe, d’associer des appareils ou de retirer des comptes. Le changement de compte, **Sign out** et **Sign out and wipe** se trouvent dans votre profil.

<a id="general-and-appearance"></a>
<a id="appearance--theme"></a>
<a id="appearance--interface"></a>
<a id="appearance--avatars"></a>

## Apparence

- Dans **Theme**, choisissez **System**, **Light**, **Dark** ou **Browse themes**. Survolez un thème pour l’essayer. Éloignez le pointeur ou appuyez sur Échap pour rétablir votre choix enregistré.
- **Text & size** permet de régler **Message text size** et **Interface zoom**.
- **Accent color** règle la couleur d’accentuation.
- **Interface** regroupe **Hand-drawn filter**, **Theme font**, **Emoji style** et **Scroll speed**.
- **Layout** regroupe **Center the conversation**, **Message line limit** et la forme des avatars. Le choix **Never** garde les messages dépliés.
- Sous **Sharing**, **Share this theme** envoie un thème personnalisé à une discussion.
- **Accessibility** regroupe **Reduce motion** et **Increase contrast**.

## Notifications

**Desktop alerts** regroupe **Desktop notifications**, **Desktop alert sound**, **Message previews** et **Send a test notification**. Pour régler le son, les aperçus et les tests, activez **Desktop notifications**. **In-app sounds** comprend **Message tones**. Voir [Notifications](/docs/using/notifications/linux).

<a id="general--messaging"></a>

## Discussions

- **Customize composer** détermine quels raccourcis apparaissent à côté de votre brouillon.
- **Quick reactions** permet de définir jusqu’à 16 réactions dans **One-tap reactions**.
- **Custom emoji** permet de gérer les émojis importés et de parcourir les packs avec **Browse emoji sets**. L’affichage de leurs aperçus et leur importation sollicitent leurs hébergeurs d’images.
- **GM button** détermine ce que le bouton GM envoie.
- **Folders** organise les discussions et leurs règles de classement automatique. Voir [Messages](/docs/using/messages/linux).

La touche Entrée envoie le message. Maj+Entrée insère un saut de ligne.

<a id="general--language"></a>
<a id="speech"></a>

## Langue et voix

- **Language and formats** regroupe **Interface language**, **Time format** et **Date format**. L’interface de l’application est disponible en anglais, italien, allemand, japonais et coréen.
- **Message translation** traduit les messages reçus sur votre appareil après un téléchargement d’environ 2,5 Go. En activant **Enable local translation**, vous acceptez les conditions de Gemma et ses règles sur les utilisations interdites. Cette fonction est réservée aux versions Linux natives, dont l’AppImage et le Flatpak. Sous Windows et avec les archives tar portables, la page affiche **Message translation is available in native Linux builds.**
- **On this device** (sur cet appareil) regroupe **Speech to text** et **Read aloud**. Activer **Speech to text** ajoute **Transcription model**, et activer **Read aloud** ajoute **Speech model**. Chaque fonction s’exécute sur votre appareil une fois son modèle téléchargé à cet endroit. Voir [Photos, fichiers et messages vocaux](/docs/using/media/linux).

<a id="storage"></a>

## Confidentialité et stockage

- Sous **Disappearing messages**, **Default disappearing messages** définit la durée de conservation des messages dans les nouvelles discussions que vous créez avec le compte actif. Les discussions existantes conservent leurs réglages.
- Sous **Usage reporting**, **Share usage and diagnostics** est désactivé par défaut. Voir [Diagnostic](/docs/settings/linux/diagnostics).
- Sous **Media cache**, **Cached attachments** propose **Clear cache**.
- Sous **Data folder**, **Location** propose **Copy** et **Open folder**. Sous Windows, ce dossier est `%LOCALAPPDATA%\whitenoise`.
- **Encrypted backups** regroupe **Back up local data**, **Import a backup** et **Last backup**.

> **Avant de vider le cache ou d’importer une sauvegarde :** vider le cache supprime les pièces jointes mises en cache sur cet appareil. Importer une sauvegarde y remplace les paramètres, les brouillons, les émojis personnalisés et les thèmes. Les sauvegardes ne contiennent ni les clés de compte, ni l’état du chiffrement des groupes, ni l’historique des messages. Conservez une sauvegarde d’identité distincte et lisez d’abord le [guide de récupération](/docs/using/recovery/linux).

Sous Linux, l’application peut conserver certains de ses fichiers, dont les paramètres, dans un dossier de configuration séparé.

## Connexion

**Relay status** indique l’état des connexions aux relais. **Published outbox relays** et **Published inbox relays** sont vos listes de relais publiées. Pour les republier, utilisez **Republish relay lists**. **Event fetch relays** sert à ouvrir les événements Nostr accessibles par un lien et utilise des relais distincts de ceux de vos discussions. Voir [Relais](/docs/settings/relays).

Cette page contient aussi **Link previews**, **Trusted link sites**, **Location maps**, **Open locations in**, **Open events in** et **Open git patches in**. Voir [Contrôles de confidentialité](/docs/using/privacy/linux).

Dans **SOCKS5 proxy**, activez **Use a SOCKS5 proxy**, saisissez une adresse IP numérique et un port, choisissez **Save**, puis redémarrez White Noise. **Use username and password** enregistre les identifiants dans votre coffre. Le proxy résout les noms des relais, mais les vérifications des hébergeurs de médias utilisent le DNS local. Ce réglage ne s’applique ni aux navigateurs externes ni aux autres applications. Sous Windows, il ne s’applique pas non plus aux vérifications des mises à jour. Sous Linux, les vérifications des mises à jour de l’AppImage sont désactivées tant qu’un proxy est configuré.

<a id="general--startup"></a>
<a id="advanced-ai-agents-and-about"></a>

## Paramètres avancés

- **Audit logs** enregistre les journaux d’audit des groupes sur cet appareil. L’option est désactivée par défaut. Voir [Diagnostic](/docs/settings/linux/diagnostics).
- Sous **Graphics**, **Renderer** permet de choisir le moteur de rendu. Si la fenêtre s’affiche mal, essayez OpenGL ou CPU, puis redémarrez White Noise.
- **Startup** regroupe **Launch at login**, **Start minimized to tray**, **Close to tray** et **Restore last selected chat on launch**. Le lancement en mode réduit prend effet au prochain démarrage. Avec **Close to tray**, fermer la fenêtre laisse White Noise actif dans la zone de notification.
- **AI agents** propose des instructions pour configurer des connecteurs d’agents. Lisez ces instructions avant de les coller dans un agent que vous exécutez et auquel vous faites confiance. Elles contiennent le npub public du compte actif et omettent sa clé secrète. White Noise n’installe pas le connecteur à votre place.
- Sous **Developer**, **Developer mode** ajoute **Debug** et le **KP inspector**. Vous pouvez utiliser la messagerie sans activer ce mode.

Sous Windows, **Launch at login** ajoute une entrée `WhiteNoise` aux programmes de démarrage de votre compte utilisateur. Si vous déplacez le dossier portable, désactivez puis réactivez ce réglage pour qu’il pointe vers le nouvel emplacement.

## Aide et à propos

- Sous **Support**, **Reach out to support** ouvre une discussion privée avec l’assistance White Noise. **Keyboard shortcuts** répertorie les raccourcis clavier.
- **Troubleshooting** renvoie vers l’aide sur les problèmes courants.
- La version de l’application et **Updates**. Sous Windows et dans l’AppImage, **Updates** affiche l’état de la mise à jour et propose **Check now**. L’AppImage propose aussi **Automatically download updates**. Les autres paquets Linux n’affichent aucun réglage de mise à jour. Voir [Mettre White Noise à jour](/docs/get-started/install/linux#keep-white-noise-up-to-date).
