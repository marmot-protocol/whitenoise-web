# Sauvegarder et récupérer votre compte

Sauvegardez chaque identité avant d’effacer un compte, de supprimer un coffre, de désinstaller White Noise ou de passer à un autre ordinateur. Le mot de passe du coffre, l’export d’une identité et la sauvegarde des paramètres protègent des éléments différents.

Les instructions correspondent à la version `v2026.11.27-build.2` (voir [Compatibilité](/docs/compatibility#linux-and-windows)) et s’appliquent à Windows et à Linux. Les captures montrent la version Linux `v2026.10.6-build.1` avec des données fictives hors ligne. La messagerie entre clients et la récupération complète n’ont pas été vérifiées.

## Savoir ce que couvre chaque sauvegarde

### Export d’identité locale

La clé secrète d’un compte local, sous forme de nsec ou d’export chiffré `ncryptsec`, vous permet de vous connecter avec la même identité Nostr. Elle ne restaure ni l’historique des messages de cet appareil, ni l’état MLS des groupes, ni les envois en attente, ni le cache des médias.

### Sauvegarde du signataire distant

La propre sauvegarde du signataire distant protège l’identité gérée par ce signataire, selon sa procédure de récupération. Elle ne restaure pas l’état des discussions que White Noise conserve sur cet appareil.

<a id="storage-settings-backup"></a>

### Sauvegarde des paramètres

La sauvegarde des paramètres `.wnbk` comprend :

- Les paramètres et les brouillons.
- Les surnoms privés et l’état de blocage.
- Les identifiants des messages masqués.
- Les émojis personnalisés et les thèmes utilisateur.

Elle ne restaure ni les clés secrètes des comptes, ni l’état MLS, ni l’historique des messages, ni la file d’envoi hors ligne, ni les notes et photos privées de vos contacts, ni les données des espaces de stockage des médias, des autocollants et des GIF liés au coffre. Conservez l’installation d’origine si vous avez uniquement sauvegardé un fichier `.wnbk`.

### Mot de passe du coffre

Le mot de passe de votre coffre déverrouille le coffre chiffré de cet appareil. Il n’offre aucune récupération sans le coffre et les données d’application associées.

Une clé peut rétablir votre identité sans rétablir vos conversations. Conservez l’ancien appareil et les données de l’application jusqu’à ce que vous sachiez ce qui a été récupéré. Ces guides ne décrivent aucune procédure vérifiée de migration complète ni de restauration de conversations entre plateformes. Si l’état local d’un groupe est perdu, demandez une nouvelle invitation à un administrateur du groupe. Ne comptez pas sur le retour de l’ancien historique.

## Avant de désinstaller ou de réinstaller sous Windows

> **Avant de désinstaller l’application ou de relancer Setup sous Windows :** chacune de ces actions supprime de cet ordinateur le coffre de l’appareil, les clés des comptes locaux, les discussions et les paramètres. Windows considère le dossier d’installation `%LOCALAPPDATA%\WhiteNoise` et le dossier de données `%LOCALAPPDATA%\whitenoise` comme un seul dossier, que ces deux actions vident. Cela s’applique aussi si vous avez utilisé l’archive ZIP portable. Exportez d’abord l’identité de chaque compte local et, si vous le souhaitez, une sauvegarde des paramètres. Conservez ces exports en dehors de ce dossier.

Pour mettre White Noise à jour sous Windows, utilisez son outil de mise à jour intégré, décrit dans [Mettre White Noise à jour](/docs/get-started/install/linux#keep-white-noise-up-to-date). Relancer Setup ne met pas l’application à jour.

## Exporter une identité locale

> **Avant d’exporter :** quiconque possède votre nsec peut agir à votre place. Quiconque possède un export de clé chiffré et son mot de passe le peut aussi. Utilisez un stockage de confiance et gardez le mot de passe séparé de l’export.

1. Passez au compte que vous voulez sauvegarder.
2. Ouvrez **Settings > Account & devices**.
3. Sous **Device vault**, repérez **Export encrypted key (ncryptsec)** et choisissez **Export**.
4. Dans **Back up your key**, saisissez un mot de passe unique pour cet export sous **PASSWORD** et **CONFIRM PASSWORD**. Vous pouvez choisir un mot de passe différent de celui du coffre.
5. Choisissez **Export key**.
6. Utilisez **Save file** ou **Copy** pour conserver la clé chiffrée obtenue, puis fermez la boîte de dialogue avec **Done**.

Vérifiez que la valeur complète a bien été enregistrée à l’emplacement choisi. Répétez l’opération pour chaque compte local ; exporter le compte actif ne sauvegarde pas les autres.

Sous **Security actions**, **Reveal secret key (nsec)** propose **Reveal**, puis **Confirm reveal**, et enfin **Show/Hide** et **Copy**. Utilisez cette procédure uniquement si vous avez besoin de la clé secrète brute et collez-la directement dans un gestionnaire de mots de passe de confiance. Évitez les captures d’écran, les messages et les convertisseurs de clés en ligne.

<figure><a href="/docs/linux/security.svg"><img src="/docs/linux/security.svg" alt="Réglages Change vault password, Export encrypted key et Reveal private key dans une version antérieure, sans clé affichée." loading="lazy" width="1036" height="457" /></a><figcaption class="type-small">Réglages des clés dans une version antérieure. La version actuelle les affiche sous Settings > Account &amp; devices (renommé Reveal secret key (nsec)). Aucune clé secrète n’est affichée. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

### Importer un export d’identité chiffré

Le formulaire de connexion **Import a secret key (nsec)** ne comporte aucun champ de mot de passe pour déchiffrer un export NIP-49 `ncryptsec`. **Import settings backup** sert uniquement aux sauvegardes de paramètres `.wnbk`.

Avant de supprimer le compte d’origine ou ses données, procurez-vous un moyen local et fiable de déchiffrer l’export NIP-49 et vérifiez que vous pouvez retrouver le bon nsec. Conservez l’installation d’origine jusqu’à ce que la récupération soit confirmée. N’envoyez pas la clé et le mot de passe à un site web.

Pour vous connecter avec un nsec récupéré, suivez [Installer et configurer White Noise](/docs/get-started/install/linux). Cela vous connecte à l’identité, et non à une copie restaurée de l’ancienne base de messages.

### Comptes avec signataire distant

White Noise ne peut ni afficher ni exporter la clé secrète de l’identité d’un signataire distant. Sauvegardez-la dans le signataire lui-même. Gardez ses instructions de récupération à portée de main, puis reconnectez le signataire avec **Connect with a bunker link** ou **Pair with a remote signer** si nécessaire. Une sauvegarde de paramètres ne sauvegarde pas le signataire. Reconnecter le signataire ne restaure pas l’historique des messages.

## Associer un autre appareil

Conservez l’ordinateur d’origine et la sauvegarde de l’identité jusqu’à ce que le nouvel ordinateur affiche les discussions dont vous avez besoin. L’association n’a pas été testée pour ces guides. Dans certaines discussions, un administrateur doit autoriser les appareils associés. Les anciens messages peuvent mettre du temps à arriver.

1. Connectez-vous avec le même compte sur les deux ordinateurs. Sur le nouveau, ouvrez **Settings > Account & devices > Linked devices**, choisissez **Link to another device**, puis **Start linking**.
2. Sur l’ordinateur qui contient vos discussions, ouvrez la demande au-dessus de **Your devices**. Si elle ne s’affiche pas, choisissez **Add a new device**, puis **Check now**.
3. Comparez les sept émojis numérotés sur les deux ordinateurs. Choisissez **They match** uniquement si tous les émojis sont identiques et dans le même ordre.
4. Sur l’ordinateur qui contient vos discussions, **Add to all chats** et **Bring chat history** sont activés par défaut. Vérifiez les deux options avant d’approuver l’association. Sur le nouvel ordinateur, choisissez ensuite **Open chats** pour voir les discussions disponibles.

## Créer une sauvegarde des réglages

1. Ouvrez **Settings > Privacy & storage**.
2. Sous **Encrypted backups**, repérez **Back up local data** et choisissez **Create backup...**.
3. Choisissez un mot de passe de sauvegarde, saisissez-le une seconde fois, puis choisissez **Create backup**.
4. Terminez la boîte de dialogue d’enregistrement. Le nom de fichier par défaut est `whitenoise-backup.wnbk`.

L’application indique **Backup created.** une fois le fichier écrit et met à jour **Last backup**. Si vous annulez l’enregistrement, le fichier de sauvegarde n’est pas créé. Conservez ce mot de passe : ni le mot de passe du coffre ni celui d’une clé d’identité n’ouvrira le fichier, sauf si vous avez délibérément utilisé la même valeur.

## Importer une sauvegarde des réglages

> **Avant d’importer :** la sauvegarde remplace les paramètres, les brouillons, les émojis personnalisés et les thèmes sur cet appareil. Sauvegardez d’abord ce que vous souhaitez conserver dans l’installation de destination. L’importation ne fusionne pas les comptes et ne restaure ni les clés ni les conversations.

1. Ouvrez **Settings > Privacy & storage**.
2. Sous **Import a backup**, choisissez **Import...**, puis **Confirm import**.
3. Sélectionnez le fichier `.wnbk`.
4. Saisissez le mot de passe choisi lors de la création de ce fichier et choisissez **Import backup**.
5. Lisez **Backup imported: … files restored.** et vérifiez les réglages dont vous aviez besoin.

L’écran de compte propose aussi **Import settings backup** pour le même format. Si le fichier ne s’ouvre pas, vérifiez que vous avez choisi le bon fichier et saisi le bon mot de passe. Une importation réussie indique un nombre de fichiers. Vérifiez que vous avez bien retrouvé tous les réglages souhaités.

## Perte de mot de passe, déconnexion et suppression de compte

Si vous connaissez le mot de passe du coffre, vous pouvez le changer sous **Settings > Account & devices > Device vault**. Choisissez **Change...** à côté de **Change vault password**, saisissez le mot de passe actuel et le nouveau mot de passe, confirmez-le, puis choisissez **Change password**. Cette modification ne change pas les mots de passe des clés ou des fichiers `.wnbk` déjà exportés.

> **Avant de vous déconnecter :** la déconnexion supprime de cet appareil les notes et photos privées des contacts de ce compte.

Dans votre profil, **Sign out** conserve les clés et les discussions de ce compte dans le coffre de l’appareil. Vous pouvez donc vous reconnecter sans votre clé secrète. Si vous utilisez un signataire distant, vous devez reconnecter le signataire pour vous reconnecter au compte.

> **Avant d’effacer un compte :** dans votre profil, **Sign out and wipe** supprime de cet appareil les clés et les discussions de ce compte de façon irréversible. Sans appareil associé, cet appareil essaie d’abord de quitter ses discussions. Les appareils associés conservent leurs propres discussions. Sauvegardez d’abord l’identité. Une sauvegarde de clé ne permettra pas de récupérer les conversations de cet appareil.

L’effacement affiche **Sign out and wipe your profile?**. Choisissez **Sign out and wipe** pour confirmer, ou utilisez **Sign out** si vous souhaitez conserver les discussions du compte sur cet appareil.

> **Avant d’effacer un coffre :** effacer le coffre depuis l’écran de saisie du mot de passe supprime les données locales. Cette réinitialisation ne récupère pas le mot de passe. L’effacement supprime tous les comptes du coffre sur cet ordinateur ainsi que leurs accès, les envois en attente, les médias mis en cache et les autocollants et GIF enregistrés. Une sauvegarde `.wnbk` ne les remplace pas. Les autres appareils, les profils publics et l’appartenance aux groupes restent inchangés.

Si vous oubliez le mot de passe, **Forgot password?** présente les options disponibles. **Review local data deletion** indique ce que l’effacement supprimera. **Keep vault** laisse le coffre en place et **Delete vault** le supprime. N’effacez pas le coffre pour résoudre un problème de mot de passe incorrect. Préservez les données existantes de l’application et vérifiez vos sauvegardes séparées de l’identité ou du signataire avant toute réinitialisation. Consultez [Problèmes d’accès](/docs/troubleshooting/access) pour décrire le problème.
