# Contrôles de confidentialité

Les contrôles de confidentialité de White Noise sous Windows et Linux couvrent le coffre de l’appareil, les notifications, les requêtes réseau et le blocage local de contacts. Le chiffrement des discussions protège le contenu des messages. Votre profil public, les fichiers téléchargés et certains paramètres de l’application restent en dehors de cette protection.

Les instructions correspondent à la version `v2026.11.27-build.2` (voir [Compatibilité](/docs/compatibility#linux-and-windows)) et s’appliquent à Windows et à Linux, sauf indication contraire. Les captures montrent la version Linux `v2026.10.6-build.1` avec des données fictives hors ligne. La messagerie entre clients et la récupération complète n’ont pas été vérifiées.

## Verrouiller le coffre de l’appareil

Choisissez **Lock now** dans la barre d’état ou dans le menu de la liste des discussions, ou appuyez sur **Ctrl+P** et choisissez cette option dans la liste des commandes. Le verrouillage ferme les connexions de l’application et efface de la mémoire la clé du coffre et l’état de la session. La fenêtre reste ouverte sur l’écran du mot de passe. Saisissez le mot de passe de votre coffre pour vous reconnecter.

Un compte avec signataire distant se déconnecte quand vous verrouillez ou redémarrez White Noise. La clé privée de l’identité reste dans le signataire. Le coffre de l’appareil conserve les clés de session client enregistrées et les clés locales.

**Close to tray** masque uniquement la fenêtre. Le coffre reste ouvert. Ces guides ne couvrent ni le verrouillage automatique en cas d’inactivité, ni la connexion biométrique, ni le blocage des captures d’écran. Pensez aussi à verrouiller l’écran de l’ordinateur lorsque vous vous éloignez.

Conservez le mot de passe du coffre en lieu sûr. Si vous l’oubliez, vous devrez effacer le coffre et les secrets chiffrés qu’il contient. Lisez [Sauvegarder et récupérer votre compte](/docs/using/recovery/linux) avant de changer d’appareil ou de lancer une réinitialisation qui supprime les données.

## Comprendre ce qui est stocké localement

Le coffre protège les secrets de compte et une clé utilisée pour les espaces de stockage locaux chiffrés, comme la file d’envoi et le cache des médias. Le chiffrement ne couvre que ces espaces, sans s’étendre à tout le dossier. White Noise écrit les paramètres, dont les brouillons, les surnoms privés et l’état de blocage, dans un fichier de paramètres séparé. Les identifiants des messages masqués sont également stockés à part. Le mot de passe du coffre ne protège pas ces fichiers.

Les fichiers que vous enregistrez ou exportez vous-même restent également en dehors de cette protection. Protégez votre compte utilisateur et votre espace de stockage, et vérifiez les sauvegardes avant de les partager. **Settings > Privacy & storage > Data folder** affiche le dossier de données de l’application. Sous Linux, il peut ne pas inclure tous les fichiers de configuration distincts.

Sous Windows, le dossier de données est `%LOCALAPPDATA%\whitenoise` pour le programme d’installation comme pour l’archive ZIP portable. Désinstaller White Noise ou relancer Setup efface le contenu de ce dossier. Lisez d’abord l’avertissement dans [Installer et configurer White Noise](/docs/get-started/install/linux#windows).

## Limiter les requêtes automatiques de liens

Ouvrez **Settings > Connection** et désactivez **Link previews** si vous souhaitez empêcher la récupération automatique des liens dans les messages. L’option est activée par défaut. Les sites qui hébergent les aperçus peuvent voir votre adresse IP. Désactiver l’option empêche uniquement les nouveaux aperçus automatiques. Les requêtes précédentes et les téléchargements de pièces jointes restent inchangés.

Ouvrir un lien de message peut afficher **Open this link?** avec son site et son URL complète avant de le transmettre à votre navigateur. Vérifiez les deux avant de choisir **Open**. Sélectionner **Always open links to this site** supprime la confirmation pour ce site précis par la suite. Retirez un site sous **Trusted link sites**, ou utilisez **Forget all**, puis **Confirm forget all**, pour rétablir la confirmation pour la liste.

La confirmation d’ouverture d’un lien laisse les demandes d’aperçu automatiques actives. Désactivez les aperçus séparément pour les arrêter.

<figure><a href="/docs/linux/privacy.svg"><img src="/docs/linux/privacy.svg" alt="Onglet Confidentialité d’une version antérieure, avec Link previews activé et Share usage and diagnostics désactivé." loading="lazy" width="1036" height="356" /></a><figcaption class="type-small">Aperçus de liens et partage des diagnostics dans une version antérieure. La version actuelle place Link previews sous Settings > Connection et le partage des diagnostics sous Settings > Privacy &amp; storage. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

<a id="location-cards"></a>

## Lieux

La première fiche de lieu demande votre autorisation avant de charger les données cartographiques. **Settings > Connection > Location maps** permet de modifier ce choix par la suite. Les images des cartes proviennent d’OpenStreetMap, qui voit votre adresse IP et la zone que vous consultez. Nominatim reçoit les coordonnées arrondies à environ 100 m pour fournir les noms des lieux. Désactiver **Link previews** masque aussi ces fiches.

**Open locations in** permet de choisir OpenStreetMap, Apple Maps, Kagi Maps ou Google Maps pour le lien externe de la fiche. Ouvrir ce lien envoie les coordonnées au site choisi. La fiche elle-même continue d’utiliser OpenStreetMap.

Dans **More tools**, dans la zone de rédaction, **Send location** permet d’envoyer à la discussion un point que vous placez sur la carte. Rien n’est envoyé avant que vous choisissiez **Send location**. Sous Linux, **Use current location** demande votre position au système. Sous Windows, l’application indique qu’elle n’a pas pu déterminer votre position. Placez vous-même le repère sur la carte.

## Aperçus de notifications

Ouvrez **Settings > Notifications** et désactivez **Message previews** pour remplacer le texte par **New message**. Le titre de la notification reste transmis à votre environnement de bureau. Désactivez **Desktop notifications** pour désactiver entièrement les notifications de bureau, et vérifiez les paramètres de notification et de verrouillage de l’écran du système.

Les personnes bloquées et les conversations en sourdine ne déclenchent pas de notification. Consultez [Notifications](/docs/using/notifications/linux) pour les autres conditions.

## Bloquer un contact

1. Ouvrez la fiche de la personne.
2. Choisissez **Block**, lisez **Block this contact?**, puis confirmez avec **Block**.

Le blocage est local et ne publie rien. Les messages de la personne restent masqués tant que vous ne choisissez pas de les afficher. La zone de rédaction disparaît de votre discussion directe, mais l’historique est conservé. Choisissez **Unblock** sur sa fiche ou dans la discussion directe pour reprendre les échanges. La personne reste dans les groupes que vous partagez et les copies des messages sur d’autres appareils sont conservées.

Le parcours **Block and Report** des applications mobiles n’existe pas dans l’application de bureau. Consultez [Contacts](/docs/using/contacts/linux) pour retrouver une personne et gérer vos libellés locaux.

## Limites du proxy et des diagnostics

**Settings > Connection > SOCKS5 proxy** propose **Use a SOCKS5 proxy**. Enregistrez les modifications et redémarrez pour les appliquer. Le proxy résout les noms des relais, mais les vérifications des hébergeurs de médias utilisent le DNS local. Les navigateurs externes, les autres applications et les vérifications des mises à jour sous Windows contournent le proxy ; ce réglage couvre donc uniquement les connexions de l’application et des relais de White Noise.

**Share usage and diagnostics** et **Audit logs** sont des options indépendantes, désactivées par défaut. Les métriques peuvent inclure un identifiant d’installation, des informations sur l’application et l’appareil, ainsi que des libellés de relais. Leur collecteur reçoit votre adresse IP. Les journaux d’audit contiennent des données de diagnostic et des identifiants hachés. La conservation côté serveur et le mode de transmission au collecteur d’audit n’ont pas été vérifiés. Consultez [Diagnostic et journaux locaux](/docs/settings/linux/diagnostics) avant d’activer l’une de ces options ou de partager des journaux.

Votre profil Nostr et votre photo de profil sont publics. Utilisez un nom et une photo que vous acceptez de publier ; les pièces jointes des discussions chiffrées suivent un autre chemin. Consultez [Votre profil](/docs/using/profiles/linux) et la [politique de confidentialité](/privacy).
