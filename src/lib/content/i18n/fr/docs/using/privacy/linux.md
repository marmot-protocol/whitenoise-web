# Contrôles de confidentialité

Les contrôles de confidentialité de Linux couvrent le coffre de l’appareil, les notifications, les requêtes réseau et le blocage local de contacts. Les discussions chiffrées ne rendent pas privées les informations de profil publiques, les fichiers téléchargés ni tous les réglages de l’application.

Le texte suit la [source Linux vérifiée](/docs/compatibility#linux). Les captures d’écran montrent `v2026.10.6-build.1` avec des données synthétiques hors ligne. Les commandes peuvent différer ; la messagerie entre clients différents et la récupération complète n’ont pas été vérifiées.

## Verrouiller le coffre de l’appareil

Choisissez **Lock now** dans la barre d’état, ou appuyez sur **Ctrl+P** et choisissez-le dans la palette de commandes. Le verrouillage ferme les connexions de l’environnement d’exécution, efface la clé du coffre et l’état de session, et revient à l’écran du mot de passe sans fermer la fenêtre. Saisissez le mot de passe de votre coffre et choisissez **Unlock** pour vous reconnecter.

Un compte avec signataire distant se déconnecte lorsqu’il est verrouillé ou redémarré sans déconnexion. Sa clé privée d’identité reste dans le signataire ; le coffre de l’appareil conserve la session client enregistrée et les clés locales.

**Close to tray** masque seulement la fenêtre. Ce n’est pas un verrouillage du coffre. Ces guides n’établissent pas l’existence, sous Linux, d’un verrouillage automatique en cas d’inactivité, d’un déverrouillage biométrique ni d’un blocage des captures d’écran. Utilisez aussi le verrouillage d’écran de votre bureau lorsque vous quittez l’ordinateur.

Conservez le mot de passe du coffre en lieu sûr. Il n’existe aucune récupération de mot de passe qui préserve les secrets chiffrés. Lisez [Sauvegarder et récupérer votre compte](/docs/using/recovery/linux) avant de changer d’appareil ou d’effectuer une réinitialisation destructive.

## Comprendre ce qui est stocké localement

Le coffre protège les secrets du compte et une clé utilisée pour les stockages locaux chiffrés tels que la file d’envoi et le cache de médias. Ce n’est pas un chiffrement de dossier complet. Le client vérifié écrit les réglages, y compris les brouillons, les surnoms privés et l’état de blocage, dans un fichier JSON de réglages distinct ; les identifiants des messages masqués sont aussi stockés séparément. Ne supposez pas que ces fichiers sont protégés par le mot de passe du coffre.

Les fichiers que vous enregistrez ou exportez délibérément sont eux aussi en dehors de cette protection. Protégez votre compte Linux et votre stockage, et vérifiez les sauvegardes avant de les partager. **Settings > Storage > Location** indique le dossier de données de l’application, et non chaque fichier de configuration séparé.

## Limiter les requêtes automatiques de liens

Ouvrez **Settings > Advanced > Privacy** et désactivez **Link previews** si vous ne voulez pas que les liens des messages soient récupérés automatiquement. Cette option est activée par défaut. Les sites qui hébergent les aperçus peuvent voir votre adresse IP. Désactiver cette option empêche les nouveaux aperçus automatiques, sans annuler les requêtes déjà envoyées. Il n’arrête pas les téléchargements de pièces jointes.

Ouvrir un lien de message peut afficher **Open this link?** avec son site et son URL complète avant de le transmettre à votre navigateur. Vérifiez les deux avant de choisir **Open**. Sélectionner **Always open links to this site** supprime la confirmation pour ce site précis par la suite. Retirez un site sous **Trusted link sites**, ou utilisez **Forget all**, puis **Confirm forget all**, pour rétablir la confirmation pour la liste.

La confirmation d’ouverture des liens n’empêche pas les requêtes d’aperçu automatiques. Désactivez les aperçus séparément si c’est votre objectif.

<figure><a href="/docs/linux/privacy.svg"><img src="/docs/linux/privacy.svg" alt="Onglet Privacy montrant Link previews activé et Share usage and diagnostics désactivé." loading="lazy" width="1036" height="356" /></a><figcaption class="type-small">Les aperçus de liens et le partage des diagnostics sont des contrôles distincts. Les hôtes d’aperçu peuvent recevoir votre adresse IP. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

## Cartes de localisation

La première carte de localisation demande avant de charger les données cartographiques. **Advanced > Privacy > Location maps** modifie ce choix par la suite. Les tuiles de carte proviennent d’OpenStreetMap, et Nominatim reçoit les coordonnées arrondies à trois décimales pour obtenir les noms de lieux. Désactiver Link previews masque aussi ces cartes.

**Open locations in** choisit OpenStreetMap, Apple Maps, Kagi Maps ou Google Maps pour le lien externe de la carte. Ouvrir ce lien envoie la localisation au site choisi ; la carte elle-même utilise toujours OpenStreetMap. L’application Linux vérifiée affiche les localisations reçues mais ne partage pas votre position actuelle.

## Aperçus de notifications

Ouvrez **Settings > Notifications** et désactivez **Show message preview** pour remplacer le corps par **New message**. Le titre de la notification est toujours transmis au bureau ; ce n’est donc pas un mode de notification anonyme. Désactivez **Desktop notifications** si cette exposition ne convient pas, et vérifiez aussi les réglages de notification et d’écran de verrouillage de votre bureau.

Les expéditeurs bloqués et les conversations en sourdine ne déclenchent pas les notifications ordinaires de nouveau message. Consultez [Notifications](/docs/using/notifications/linux) pour les autres conditions.

## Bloquer un contact

1. Ouvrez la page de contact ou de profil de la personne.
2. Choisissez **Block**, lisez **Block this contact?**, puis confirmez avec **Block**.

Le blocage est local : rien n’est publié. Ses messages sont repliés derrière une commande Show, l’historique reste, et une discussion directe avec elle n’a plus de zone de saisie. Vous pouvez choisir **Unblock** sur sa page ou dans la discussion directe pour reprendre la messagerie. Cela ne retire pas la personne des groupes partagés et n’efface pas les copies de messages sur d’autres appareils.

Linux n’expose pas dans ces contrôles le parcours mobile **Block and Report**. Consultez [Contacts](/docs/using/contacts/linux) pour trouver une personne et gérer vos étiquettes locales.

## Limites du proxy et des diagnostics

**Network & relays** propose **Use a SOCKS5 proxy**. Enregistrez les modifications et redémarrez pour les appliquer. Les noms de relais sont résolus via le proxy, mais les vérifications des hôtes de médias utilisent toujours le DNS local. Les navigateurs externes et les autres applications n’utilisent pas ce réglage. Ne considérez pas cet interrupteur comme une garantie d’anonymat à l’échelle de l’appareil.

**Share usage and diagnostics** et **Audit logs** sont des contrôles distincts à activer volontairement, tous deux désactivés au départ. Les métriques peuvent inclure un identifiant d’installation, des détails sur l’application et l’appareil et des libellés de relais, et leur collecteur reçoit votre adresse IP. Les journaux d’audit contiennent l’activité de diagnostic et des identifiants hachés. La conservation côté serveur sous Linux et le comportement de transport du suivi d’audit ne sont pas établis par ces guides ; consultez [Diagnostics Linux et journaux locaux](/docs/settings/linux/diagnostics) avant d’activer ou de partager des journaux.

Votre profil Nostr et votre photo de profil sont publics. Utilisez un nom et une photo que vous acceptez de publier ; les pièces jointes des discussions chiffrées suivent un autre chemin. Consultez [Votre profil](/docs/using/profiles/linux) et la [politique de confidentialité](/privacy).
