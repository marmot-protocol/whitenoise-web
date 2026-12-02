# Sauvegarder et récupérer votre compte

Sauvegardez chaque identité avant de supprimer un compte, d’effacer un coffre ou de passer à un autre ordinateur. Le mot de passe de votre coffre, un export d’identité et la sauvegarde des réglages Linux protègent des choses différentes.

Le texte suit la [source Linux vérifiée](/docs/compatibility#linux). Les captures d’écran montrent `v2026.10.6-build.1` avec des données synthétiques hors ligne. Les commandes peuvent différer ; la messagerie entre clients différents et la récupération complète n’ont pas été vérifiées.

## Savoir ce que couvre chaque sauvegarde

### Export d’identité locale

La clé privée d’un compte local, sous forme de nsec ou d’export chiffré `ncryptsec`, vous permet de vous connecter avec la même identité Nostr. Elle ne restaure pas l’historique des messages de cet appareil, l’état des groupes MLS, les envois en file d’attente ni le cache de médias.

### Sauvegarde du signataire distant

La propre sauvegarde du signataire distant protège l’identité gérée par ce signataire, selon sa procédure de récupération. Elle ne restaure pas l’état des discussions que White Noise conserve sur cet appareil.

### Sauvegarde des réglages de stockage

La sauvegarde `.wnbk` de Storage comprend :

- Les réglages et les brouillons.
- Les surnoms privés et l’état de blocage.
- Les identifiants des messages masqués.
- Les emoji personnalisés et les thèmes utilisateur.

Elle ne restaure pas les clés privées des comptes, l’état MLS, l’historique des messages, la file d’envoi hors ligne, ni les stockages de médias, d’autocollants et de GIF liés au coffre.

Dans Storage, **Back up everything** sauvegarde uniquement les réglages. Le coffre et le compte ne sont pas sauvegardés dans leur intégralité. Ne supprimez pas l’installation d’origine après avoir enregistré seulement un fichier `.wnbk`.

### Mot de passe du coffre

Le mot de passe de votre coffre déverrouille le coffre chiffré de cet appareil. Il n’offre aucune récupération sans le coffre et les données d’application associées.

Une clé vous permet de récupérer votre identité sans restaurer vos discussions. Gardez l’ancien appareil et les données de son application jusqu’à ce que vous sachiez ce qui a été récupéré. Ces guides ne fournissent ni migration complète de l’état vérifiée ni restauration de conversations entre plateformes. Si l’état local des groupes est perdu, demandez à un administrateur de groupe une nouvelle invitation plutôt que de supposer que l’ancien historique reviendra.

## Exporter une identité locale

> **Avant d’exporter :** quiconque possède votre nsec peut agir à votre place. Quiconque possède un export de clé chiffré et son mot de passe le peut aussi. Utilisez un stockage de confiance et gardez le mot de passe séparé de l’export.

1. Passez au compte que vous voulez sauvegarder.
2. Ouvrez **Settings > Keys & identity > Security**.
3. Sous **Export encrypted key (ncryptsec)**, choisissez **Export**, puis **Confirm**.
4. Saisissez un mot de passe unique pour cet export. Il n’a pas besoin d’être le mot de passe du coffre de l’appareil.
5. Choisissez **Export key**.
6. Utilisez **Save file** ou **Copy** pour conserver la clé chiffrée obtenue, puis fermez la boîte de dialogue avec **Done**.

Vérifiez que la destination choisie a enregistré la valeur complète. Répétez l’opération pour chaque compte local ; exporter le compte actif ne sauvegarde pas les autres.

**Reveal private key (nsec)** propose **Reveal**, puis **Confirm reveal**, suivis de **Show/Hide** et **Copy**. N’utilisez cela que si vous avez besoin de la clé privée brute, et placez-la directement dans un gestionnaire de mots de passe de confiance. Évitez les captures d’écran, les messages de discussion et les convertisseurs de clés en ligne.

<figure><a href="/docs/linux/security.svg"><img src="/docs/linux/security.svg" alt="Commandes Change vault password, Export encrypted key et Reveal private key sans clé révélée." loading="lazy" width="1036" height="457" /></a><figcaption class="type-small">Exportez une identité chiffrée séparément de la sauvegarde des réglages. Aucune clé privée n’est affichée. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

### Importer un export d’identité chiffré

Le formulaire de connexion **I have an nsec** de Linux n’a pas de champ de mot de passe pour déchiffrer un export NIP-49 `ncryptsec`. **Import backup** sert aux sauvegardes de réglages `.wnbk`, et non aux clés d’identité chiffrées.

Avant de supprimer le compte d’origine ou les données de son application, procurez-vous une méthode locale de confiance pour déchiffrer l’export NIP-49 et vérifiez que vous pouvez récupérer le bon nsec. Demandez aux mainteneurs du runtime ou de l’application si vous avez besoin d’aide pour choisir cette méthode. Gardez l’installation d’origine jusqu’à ce que la récupération soit confirmée ; n’envoyez pas la clé et le mot de passe vers un site web.

Pour vous connecter avec un nsec récupéré, suivez [Installer et configurer White Noise](/docs/get-started/install/linux). Cela vous connecte à l’identité, et non à une copie restaurée de l’ancienne base de messages.

### Comptes avec signataire distant

Linux ne peut ni révéler ni exporter la clé privée d’identité d’un signataire distant. Sauvegardez-la dans le signataire lui-même. Gardez ses instructions de récupération à disposition, puis reconnectez-vous avec **Connect with a bunker link** ou **Pair with a remote signer** si nécessaire. Une sauvegarde de réglages n’est pas une sauvegarde de signataire, et reconnecter un signataire n’est pas une restauration de l’historique des messages.

## Créer une sauvegarde des réglages

1. Ouvrez **Settings > Storage**.
2. Sous **Back up everything**, choisissez **Create backup...**.
3. Choisissez un mot de passe pour la sauvegarde, puis choisissez **Create backup**.
4. Terminez la boîte de dialogue d’enregistrement. Le nom de fichier par défaut est `whitenoise-backup.wnbk`.

L’application indique **Backup created.** une fois le fichier écrit et met à jour **Last backup**. Un enregistrement annulé n’est pas une sauvegarde enregistrée. Conservez ce mot de passe : ni le mot de passe du coffre ni celui d’une clé d’identité n’ouvrira le fichier, sauf si vous avez délibérément utilisé la même valeur.

## Importer une sauvegarde des réglages

> **Avant d’importer :** la sauvegarde remplace les réglages et les fichiers inclus, y compris les brouillons et les préférences locales. Enregistrez d’abord tout ce dont vous avez besoin dans l’installation de destination. Elle ne fusionne pas les comptes et ne restaure ni les clés ni les conversations.

1. Ouvrez **Settings > Storage**.
2. Choisissez **Import...**, puis **Confirm import**.
3. Sélectionnez le fichier `.wnbk`.
4. Saisissez le mot de passe choisi lors de la création de ce fichier et choisissez **Import backup**.
5. Lisez **Backup imported: … files restored.** et vérifiez les réglages dont vous aviez besoin.

L’écran de connexion propose aussi **Import backup** pour le même format de réglages. Si le fichier ne peut pas être ouvert, vérifiez que vous avez sélectionné le bon fichier et le bon mot de passe. Une importation réussie indique un nombre de fichiers, et non la preuve que chaque réglage souhaité a été restauré.

## Perte de mot de passe, déconnexion et suppression de compte

Vous pouvez changer un mot de passe de coffre connu sous **Keys & identity > Security > Change vault password**. Saisissez le mot de passe actuel, un nouveau mot de passe et sa confirmation, puis choisissez **Change password**. Cela ne modifie pas les mots de passe des clés précédemment exportées ni des fichiers `.wnbk`.

**Sign out** sur votre profil conserve les clés de ce compte dans le coffre de l’appareil, ce qui vous permet de vous reconnecter depuis l’écran des comptes. Pour un signataire distant, il supprime la session de signataire enregistrée et tente une déconnexion à distance ; gardez le signataire disponible pour une connexion ultérieure.

> **Avant de supprimer un compte :** l’action corbeille sur la ligne d’un compte supprime définitivement ses clés et ses discussions locales de cet appareil. Elle n’informe pas les groupes que le compte les a quittés. Sauvegardez d’abord l’identité ; une sauvegarde de clé n’annulera pas la perte de l’état local des conversations.

L’action corbeille du compte ouvre **Remove this account?** ; **Remove** la confirme. Utilisez plutôt **Sign out** si vous voulez conserver les données locales du compte.

> **Avant d’effacer un coffre :** **Delete this vault** sur l’écran du mot de passe est une réinitialisation destructive, et non une récupération de mot de passe. Elle supprime le coffre, ainsi que la file d’envoi, le cache de médias, les autocollants et les GIF enregistrés qui y sont associés. Une sauvegarde `.wnbk` ne remplace pas ces secrets. Il n’existe aucune récupération de mot de passe qui les préserve.

N’utilisez pas **Confirm: delete this vault** pour résoudre un problème de mot de passe incorrect. Si vous avez perdu le mot de passe, conservez les données d’application existantes et vérifiez vos sauvegardes d’identité ou de signataire distinctes avant de réinitialiser quoi que ce soit. Consultez [Problèmes d’accès](/docs/troubleshooting/access) pour de l’aide afin de décrire le problème.
