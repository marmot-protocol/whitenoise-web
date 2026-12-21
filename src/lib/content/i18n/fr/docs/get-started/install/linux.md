# Installer et configurer White Noise

White Noise est la même application de bureau sous Windows et sous Linux. Sous Windows, vous avez le choix entre un programme d’installation et une archive ZIP portable. Sous Linux, une AppImage et un paquet Flatpak sont disponibles pour x86-64, ainsi que des archives tar portables pour x86-64 et ARM64. Choisissez le paquet correspondant à votre système, puis créez un coffre protégé par mot de passe sur l’appareil et ajoutez un compte Nostr.

Les instructions correspondent à la version `v2026.11.27-build.2` (voir [Compatibilité](/docs/compatibility#linux-and-windows)). Les captures montrent la version Linux `v2026.10.6-build.1` avec des données fictives hors ligne. Certains écrans ont changé depuis. Les paquets Windows n’ont pas été exécutés pour ce guide. La messagerie entre clients et la récupération complète n’ont pas été vérifiées.

## Obtenir l’application

Ouvrez la [dernière version du projet sur GitHub](https://github.com/marmot-protocol/whitenoise-linux/releases/latest). Téléchargez uniquement le paquet correspondant à votre système.

La version contient également le fichier `SHA256SUMS.txt`. Pour vérifier un téléchargement, comparez son empreinte SHA-256 à la ligne correspondante de ce fichier.

### Windows

White Noise requiert Windows 10 ou une version ultérieure sur un PC x86-64. Il n’existe pas de paquet Windows pour les processeurs ARM.

> **Avant de désinstaller l’application ou de relancer Setup :** la désinstallation de White Noise supprime de cet ordinateur le coffre de l’appareil, les clés des comptes locaux, les discussions et les paramètres. Si Setup propose de remplacer une installation, confirmer supprime aussi ces données, même si vous utilisiez auparavant l’archive ZIP portable. Windows considère le dossier d’installation `%LOCALAPPDATA%\WhiteNoise` et le dossier de données `%LOCALAPPDATA%\whitenoise` comme un seul dossier. [Exportez d’abord l’identité chiffrée de chaque compte local](/docs/using/recovery/linux#export-a-local-identity) et, si vous le souhaitez, [une sauvegarde des paramètres](/docs/using/recovery/linux#create-a-settings-backup). Conservez-les ailleurs. Pour mettre White Noise à jour, utilisez son outil de mise à jour intégré.

Choisissez un paquet.

- [`WhiteNoise-win-Setup.exe`](https://github.com/marmot-protocol/whitenoise-linux/releases/latest/download/WhiteNoise-win-Setup.exe) installe White Noise pour votre compte utilisateur Windows. Aucun droit d’administrateur n’est requis. Le programme ajoute des raccourcis sur le Bureau et dans le menu Démarrer, ainsi qu’une entrée dans la liste des applications installées de Windows, puis ouvre White Noise.
- [`WhiteNoise-win-Portable.zip`](https://github.com/marmot-protocol/whitenoise-linux/releases/latest/download/WhiteNoise-win-Portable.zip) s’exécute sans installation. Extrayez toute l’archive dans un dossier dans lequel vous pouvez écrire, gardez ses fichiers ensemble, puis lancez `White Noise.exe` à la racine du dossier.

Les paquets Windows ne comportent aucune signature de code. À l’ouverture, Microsoft Defender SmartScreen peut afficher **Windows a protégé votre ordinateur** et signaler un éditeur inconnu. Téléchargez les paquets uniquement depuis la page de la version du projet sur GitHub. Pour vérifier le fichier dans PowerShell, exécutez `Get-FileHash .\WhiteNoise-win-Setup.exe` (ou utilisez le nom de l’archive ZIP), puis comparez l’empreinte à celle de `SHA256SUMS.txt`. Choisissez ensuite **Informations complémentaires**, puis **Exécuter quand même**.

Les deux paquets conservent vos données dans `%LOCALAPPDATA%\whitenoise`. Ce dossier contient le coffre de l’appareil, les clés des comptes locaux, les messages, les médias et les paramètres. L’archive ZIP portable ne conserve pas les données à côté de l’application. **Settings > Privacy & storage > Data folder** indique le dossier utilisé.

Pour retirer White Noise après avoir constitué ces sauvegardes, désinstallez-le depuis la liste des applications installées de Windows. Si vous utilisez l’archive ZIP portable, supprimez le dossier extrait. Vos données restent dans `%LOCALAPPDATA%\whitenoise` jusqu’à ce que vous les supprimiez.

### AppImage

L’AppImage est réservée à x86-64 et contient ses bibliothèques, polices et émojis. Les textes en japonais et en coréen nécessitent la police système Noto Sans CJK. Installez `noto-fonts-cjk` sous Arch ou `fonts-noto-cjk` sous Debian et Ubuntu.

Dans le dossier contenant votre téléchargement, rendez cette AppImage exécutable et lancez-la. Les commandes avec caractères génériques ci-dessous supposent qu’il n’y a qu’un seul téléchargement correspondant dans ce dossier :

```sh
chmod +x WhiteNoise-*-x86_64.AppImage
./WhiteNoise-*-x86_64.AppImage
```

Conservez l’AppImage dans un dossier accessible en écriture uniquement à votre compte utilisateur pour qu’elle puisse se mettre à jour.

### Flatpak

Le Flatpak est réservé à x86-64 et utilise l’environnement d’exécution GNOME 50. Vous pouvez l’installer de deux façons.

- Via [Orchard](https://github.com/Letdown2491/orchard) 0.3 ou une version ultérieure, qui installe White Noise depuis son catalogue et le tient à jour. Orchard vérifie la version signée avant de l’installer. Le fichier `orchard.txt` du dépôt White Noise indique la clé de l’éditeur à comparer.
- Depuis le paquet autonome de la version. Ce paquet ne se met jamais à jour tout seul. Installez-le pour votre compte utilisateur, puis lancez-le.

```sh
flatpak install --user WhiteNoise-*-x86_64.flatpak
flatpak run dev.ipf.whitenoise
```

Flatpak conserve les données de l’application sous `~/.var/app/dev.ipf.whitenoise/`. Le réglage **Launch at login** fonctionne en dehors du bac à sable.

### Tarball portable

L’archive tar portable nécessite glibc 2.39 ou une version ultérieure. Téléchargez le fichier qui se termine par `-linux-amd64.tar.gz` pour x86-64 ou par `-linux-arm64.tar.gz` pour ARM64. Sous ARM64, utilisez l’archive tar ARM64, car l’AppImage et le Flatpak existent uniquement pour x86-64. La version ne propose aucun paquet Linux 32 bits et ne garantit pas la compatibilité avec musl ou Alpine.

Extrayez toute l’archive avec votre gestionnaire d’archives et gardez ses fichiers ensemble. Ouvrez le dossier extrait et lancez le script `whitenoise` à la racine du dossier. Ne lancez pas un binaire interne après l’avoir séparé des ressources fournies.

La mention « portable » décrit le paquet. Les données du compte peuvent être stockées ailleurs qu’à côté de l’exécutable. **Settings > Privacy & storage > Data folder** affiche le dossier de données utilisé.

## Mettre White Noise à jour

La procédure de mise à jour dépend du paquet.

- **Programme d’installation Windows et archive ZIP portable :** White Noise vérifie les versions du projet sur GitHub au lancement puis toutes les six heures et télécharge toute nouvelle version stable en arrière-plan. Un bandeau affiche alors **White Noise *version* is ready to install.** Choisissez **Restart now**, ou **Later** pour appliquer la mise à jour au prochain lancement de White Noise. **Settings > Help & about > Updates** affiche l’état de la mise à jour et propose **Check now**. La vérification des mises à jour se connecte directement à GitHub, sans passer par le proxy SOCKS5 de l’application.
- **AppImage :** ouvrez **Settings > Help & about > Updates** et choisissez **Check now**. Pour vérifier au lancement puis toutes les six heures, activez **Automatically download updates**, désactivé par défaut. Les mises à jour doivent être signées avec la même clé que l’AppImage que vous exécutez. Quand une mise à jour est prête, choisissez **Restart now**. Les vérifications sont désactivées si un proxy SOCKS5 est configuré. Téléchargez vous-même la nouvelle version.
- **Flatpak :** Orchard installe les mises à jour. Le paquet autonome ne se met pas à jour. Installez vous-même le paquet de la version suivante.
- **Archive tar portable :** téléchargez et extrayez chaque nouvelle version vous-même.

Sous Windows, relancer Setup pour mettre l’application à jour efface vos données. Lisez l’avertissement de la section [Windows](#windows).

## Créer le coffre de l’appareil

> **Avant de continuer :** White Noise ne peut pas réinitialiser ce mot de passe pour déverrouiller votre coffre existant. Conservez-le en lieu sûr. Si vous l’oubliez, vous devrez effacer le coffre pour continuer à utiliser cet appareil. Ses clés, ses discussions et ses envois en attente seront supprimés. Une sauvegarde des paramètres ne permet pas de les récupérer.

1. Ouvrez White Noise. Une nouvelle installation affiche **First, protect your saved keys.** Choisissez **Continue**.
2. Sous **Choose a vault password**, saisissez un mot de passe unique et choisissez **Continue**.
3. Sous **Confirm your password**, saisissez-le de nouveau et choisissez **Create vault**.

La vérification de la robustesse du mot de passe se fait hors ligne et n’exige aucune combinaison particulière de types de caractères. Si le mot de passe est jugé faible, choisissez-en un plus long, par exemple des mots sans rapport entre eux ou un mot de passe généré par un gestionnaire. **Use this password anyway** conserve le mot de passe faible.

À chaque lancement suivant, White Noise demande ce mot de passe avant d’ouvrir le coffre. Le mot de passe du coffre est distinct de votre clé secrète Nostr et de tout mot de passe que vous choisissez pour une sauvegarde exportée.

<figure><a href="/docs/linux/vault-setup.svg"><img src="/docs/linux/vault-setup.svg" alt="Configuration du mot de passe du coffre dans une version antérieure, avec les deux champs de mot de passe vides." loading="lazy" width="990" height="625" /></a><figcaption class="type-small">Configuration du coffre dans une version antérieure, qui affichait les deux champs de mot de passe ensemble. La version actuelle demande d’abord le mot de passe, puis sa confirmation. Certains fichiers de paramètres ne sont pas chiffrés. Consultez le <a href="/docs/using/privacy/linux#understand-what-is-stored-locally">guide de confidentialité</a>. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

## Ajouter un compte

Après la création du coffre, White Noise vous demande de choisir un compte.

- **Create an account** crée une identité Nostr distincte des comptes que vous utilisez déjà. White Noise affiche ensuite **Review your public profile**, avec un nom et une photo proposés. Modifiez le champ **DISPLAY NAME** si vous le souhaitez, puis choisissez **Create and publish**. Votre nom et un lien vers votre photo sont envoyés aux relais Nostr publics. La photo elle-même est envoyée au serveur d’images public indiqué à l’écran. Vos discussions ne sont pas publiées. Vous pouvez modifier votre profil plus tard depuis [Votre profil](/docs/using/profiles/linux).
- **Use an existing account** ouvre les méthodes de connexion.
  - **Import a secret key (nsec)** enregistre une clé secrète existante dans le coffre de cet appareil. Collez la valeur `nsec1...` et choisissez **Continue**. Un `npub` est public et ne permet pas de se connecter.
  - **Connect with a bunker link** accepte un lien `bunker://` de votre signataire distant NIP-46. Choisissez **Continue**, laissez le signataire ouvert et approuvez ses demandes.
  - **Pair with a remote signer** demande un relais pour le signataire, tel que `wss://...`. Choisissez **Create pairing link**, puis scannez le code affiché dans votre signataire ou utilisez **Copy pairing link** pour copier son lien `nostrconnect://`. Approuvez la connexion et les signatures demandées dans le signataire.

Un compte local conserve sa clé secrète dans le coffre chiffré de cet appareil. Pour un compte avec signataire distant, la clé secrète de l’identité reste dans le signataire. White Noise conserve dans le coffre ses clés de session client et ses clés locales. Cet appareil ne peut ni afficher ni exporter la clé d’un signataire distant. Conservez une sauvegarde distincte dans ce signataire.

Sur l’écran de compte, **Import settings backup** restaure uniquement les paramètres. Cette option ne restaure ni les comptes, ni les clés secrètes, ni les discussions. Pour une sauvegarde d’identité chiffrée `ncryptsec`, consultez [Sauvegarder et récupérer votre compte](/docs/using/recovery/linux) avant de supprimer l’ancienne installation.

Si la connexion échoue, lisez l’erreur et utilisez **Copy error** si vous avez besoin d’aide. Les connexions distantes peuvent proposer **Review signer approval link** ou **Cancel connection**. Pour récupérer votre identité actuelle, ne créez pas de nouveau compte.

<figure><a href="/docs/linux/sign-in.svg"><img src="/docs/linux/sign-in.svg" alt="Méthodes de connexion par clé locale et signataire distant dans une version antérieure." loading="lazy" width="990" height="548" /></a><figcaption class="type-small">Écran de connexion d’une version antérieure, qui affichait toutes les méthodes au même endroit. La version actuelle demande d’abord de choisir Create an account ou Use an existing account. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

## Terminer la connexion

Avant votre première discussion, la page Chats affiche trois vérifications pour la connexion aux relais, votre paquet de clés et votre première discussion. Utilisez **Check now** si les relais ne sont pas encore connectés, **Check for a key package** pour rechercher un paquet existant, et **Publish** si aucun paquet n’est publié. Les paquets de clés permettent à vos contacts de vous inviter dans des discussions chiffrées.

Avant de changer d’appareil ou de supprimer un compte, [sauvegardez son identité](/docs/using/recovery/linux). Suivez ensuite [Envoyer un message](/docs/get-started/first-message/linux).
