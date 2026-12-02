# Paramètres Linux

Ouvrez **Settings** (Paramètres) depuis la barre de navigation. La page d’accueil propose des tâches et des catégories ; une catégorie peut comporter plusieurs pages. Les chemins ci-dessous utilisent les libellés anglais.

Le texte suit la [source Linux examinée](/docs/compatibility#linux). Les captures d’écran montrent `v2026.10.6-build.1` avec des données synthétiques hors ligne. Les commandes peuvent différer ; la messagerie entre clients et la récupération complète n’ont pas été vérifiées.

<figure><a href="/docs/linux/settings-overview.svg"><img src="/docs/linux/settings-overview.svg" alt="Catégories des paramètres Linux, dont Appearance, General, Notifications, Keys and identity, Storage et Advanced." loading="lazy" width="1036" height="580" /></a><figcaption class="type-small">Choisissez une catégorie de paramètres, puis une tâche ou une page. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

## Général et apparence

### General > Startup

Choisissez **Launch at login** (lancer à l’ouverture de session), **Start minimized to tray** (démarrer réduit dans la zone de notification), **Close to tray** (fermer vers la zone de notification) et **Restore last selected chat on launch** (restaurer la dernière discussion sélectionnée au lancement). Le démarrage réduit prend effet au lancement suivant. La fermeture vers la zone de notification masque la fenêtre au lieu de quitter.

### General > Language

Définissez **Interface language** (langue de l’interface), **Time format** (format de l’heure) et **Date format** (format de la date). L’anglais, l’italien, l’allemand et le japonais sont disponibles.

### General > Messaging

Configurez **One-tap reactions** (réactions en un toucher) et **Custom emoji** (emojis personnalisés), y compris l’importation d’ensembles d’emojis Nostr. Prévisualiser et importer des ensembles contacte les hébergeurs de leurs images.

### Appearance > Theme

Parcourez les thèmes **Dark** (sombre) et **Light** (clair). Le survol prévisualise un thème ; le quitter ou appuyer sur Échap rétablit votre choix enregistré. Cliquez pour conserver un thème.

### Appearance > Interface

Ajustez les commandes de lecture et de conversation :

- **Interface zoom** et **Message text size**.
- **Emoji style** et **Scroll speed**.
- **Reduce motion** et **Centred conversation**.
- **Message line limit**. Une limite de lignes de 0 garde les messages développés.

### Appearance > Avatars

Modifiez l’apparence des avatars.

**Folders** (dossiers) organise les discussions et leurs règles de classement automatique. Voir [Messages](/docs/using/messages/linux) pour les commandes courantes des discussions. Entrée envoie les messages et Maj+Entrée insère une nouvelle ligne ; ces guides ne supposent pas que la préférence de la touche Entrée des mobiles existe sur Linux.

## Notifications

Ouvrez **Settings > Notifications** :

- **Desktop notifications** vous alerte des nouveaux messages en dehors de la conversation que vous consultez activement.
- **Play a sound** contrôle le son des notifications.
- **Interface sounds** joue de courtes tonalités lorsqu’un message part, arrive ou échoue à l’envoi.
- **Show message preview** règle l’affichage du texte du message dans la notification. Si vous désactivez cette option, **New message** remplace le texte et le titre reste visible.
- **Send test** envoie un test avec les choix actuels de son et d’aperçu, même si Desktop notifications est désactivé.

L’application doit rester en cours d’exécution et déverrouillée pour recevoir des messages. **Close to tray** la garde en cours d’exécution ; le verrouillage ferme les connexions jusqu’au déverrouillage. L’affichage des notifications de bureau dépend aussi de votre service de notifications Linux. Voir [Notifications](/docs/using/notifications/linux).

## Voix

**Speech > Dictation** contient les commandes de reconnaissance vocale, et **Speech > Read aloud** contient les commandes de lecture. La reconnaissance vocale traite l’audio localement une fois activée ; les modèles vocaux requis peuvent nécessiter un téléchargement. Voir [Photos, fichiers et messages vocaux](/docs/using/media/linux).

## Réseau et identité

**Network & relays > Relays** affiche la connectivité et vos listes publiées de relais de publication et de réception. **Linked events** définit les relais de récupération d’événements et le client web utilisé pour ouvrir les événements Nostr. Ce sont des listes différentes : les relais de récupération d’événements ne sont pas vos réglages de relais de discussion. Voir [Relais](/docs/settings/relays).

Les commandes **SOCKS5 proxy** exigent **Save** et un redémarrage de l’application. Utilisez une adresse IP numérique et un port, pas une URL ni un nom d’hôte. Les identifiants, lorsqu’ils sont activés, sont stockés dans le coffre. Les noms de relais sont résolus par le proxy, mais les vérifications des hébergeurs de médias utilisent toujours le DNS local, et les navigateurs externes et les autres applications n’utilisent pas ce réglage.

**Keys & identity** comporte trois pages :

- **Identity** : consultez et copiez votre **Public key (npub)**.
- **Key packages** : utilisez **Publish**, **Refresh** et **Rotate** pour publier, actualiser ou renouveler vos clés d’invitation. La rotation invalide le paquet actuel ; ce n’est pas une sauvegarde du compte.
- **Security** : **Change vault password**, ainsi que **Export encrypted key (ncryptsec)** et **Reveal private key (nsec)** pour les comptes à clé locale. Les clés privées des signataires distants ne peuvent pas être révélées ni exportées ici.

Lisez [Sauvegarder et récupérer votre compte](/docs/using/recovery/linux) avant de changer des mots de passe ou de supprimer des comptes. Le changement de compte et **Sign out** se trouvent sur les écrans de compte et de profil, plutôt que sur une page Clés du profil comme sur mobile.

## Stockage

**Settings > Storage** affiche **Cached attachments** et une action **Clear cache**, ainsi que **Location**, **Create backup...**, **Import...** et **Last backup**.

> **Avant d’effacer ou d’importer :** Vider le cache supprime les pièces jointes mises en cache localement. L’import d’une sauvegarde remplace les réglages enregistrés et les autres fichiers inclus. La sauvegarde de Storage ne contient ni les clés du compte, ni l’état de chiffrement des groupes, ni l’historique des messages, malgré le libellé **Back up everything** de la ligne. Conservez une sauvegarde d’identité distincte et lisez d’abord le [guide de récupération](/docs/using/recovery/linux).

Utilisez **Location > Copy** ou **Open folder** pour trouver le dossier de données de l’application. Le dossier des paramètres est distinct ; cet emplacement n’est donc pas un inventaire complet des fichiers de l’application.

## Paramètres avancés, agents IA et version de l’application

**Advanced > Privacy** contient **Link previews**, **Location maps**, **Open locations in**, **Share usage and diagnostics** et **Trusted link sites**. **Advanced > Audit logs** gère les fichiers de journaux enregistrés. Le partage des diagnostics et l’enregistrement d’audit sont tous deux désactivés au départ. Voir [Contrôles de confidentialité](/docs/using/privacy/linux) et [Diagnostic Linux et journaux locaux](/docs/settings/linux/diagnostics).

**Advanced > Developer > Developer mode** donne accès à **Debug** et aux outils techniques de paquets de clés. Il n’est pas nécessaire pour la messagerie ordinaire.

**AI agents** propose des invites de configuration pour les connecteurs. Relisez une invite avant de la copier dans un agent que vous exécutez et en qui vous avez confiance. Elle inclut le npub public du compte actif, pas sa clé privée ; White Noise n’installe pas le connecteur à votre place.

**About** affiche la version de l’application et les informations de session. Ne supposez pas que les commandes de mise à jour automatique de Windows sont disponibles sur Linux ; utilisez les instructions de version ou de paquet Linux correspondant à votre installation.
