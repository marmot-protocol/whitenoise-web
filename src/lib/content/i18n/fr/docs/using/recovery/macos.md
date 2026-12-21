# Sauvegarder et récupérer votre compte

Votre clé privée (nsec) vous permet d’accéder à nouveau à ce profil. Sauvegardez-la avant de vous déconnecter, de supprimer le profil, d’effacer les données de l’application ou de changer de Mac.

Ce guide s’appuie sur le [code source macOS examiné](/docs/compatibility#macos).

## Ce que restaure une sauvegarde de la clé

Une sauvegarde de la clé privée restaure votre identité, c’est-à-dire votre profil et la possibilité de vous connecter en votre nom. Elle ne contient pas vos discussions. L’historique des messages et l’état du chiffrement de groupe (MLS) restent sur chaque appareil. Si vous vous connectez sur un nouveau Mac avec votre clé, vos discussions existantes n’y apparaissent pas. Pour les récupérer, [associez ce Mac à un autre appareil](#link-this-mac-to-another-device) qui possède encore vos discussions. Sinon, demandez aux membres des groupes de vous inviter à nouveau.

## Sauvegarder votre clé privée

Ouvrez les paramètres, puis **Clés du profil**. Sous **Sauvegardez votre clé privée**, cliquez sur **Sauvegarder la clé privée…**.

**Avec un mot de passe (recommandé)**

1. Cliquez sur **Exporter avec un mot de passe…**.
2. Saisissez un **Mot de passe** et répétez-le sous **Confirmer le mot de passe**. Utilisez un mot de passe long et unique. Vous en aurez besoin pour ouvrir la sauvegarde et White Noise ne le conserve pas.
3. Cliquez sur **Exporter**, choisissez où enregistrer le fichier, puis cliquez à nouveau sur **Exporter**.

Résultat attendu : un fichier texte contenant votre clé chiffrée, qui commence par `ncryptsec1`, est enregistré à l’emplacement choisi. Conservez le mot de passe séparément du fichier. L’écran de connexion actuel a besoin du nsec déchiffré. Consultez aussi [Importer une sauvegarde chiffrée](/docs/settings/identity#encrypted-backup-import).

**Sans mot de passe**

> **Attention :** **Exporter sans mot de passe…** enregistre votre clé privée en clair. Toute personne qui obtient le fichier peut utiliser votre profil. Utilisez la sauvegarde avec mot de passe, sauf si vous avez besoin du nsec en clair.

Cliquez sur **Exporter sans mot de passe…**, puis choisissez où enregistrer le fichier.

La ligne **Clé privée** propose aussi **Afficher la clé privée** et **Copier la clé privée**. La copie nécessite une confirmation. Utilisez ces options seulement si vous en avez besoin.

Si vous vous êtes connecté avec un service de signature distant, **Clé privée** affiche **Non stockée sur ce Mac**. Sauvegardez la clé dans votre application de signature.

## Se connecter avec sa clé

1. Sur l’écran de bienvenue, cliquez sur **Se connecter**.
2. Collez votre clé dans **Clé privée**. Elle commence par nsec.
3. Cliquez sur **Se connecter** et suivez la liste des étapes de configuration.

Si White Noise ne parvient pas à reprendre la configuration de connexion enregistrée pour un profil, il propose **Récupérer la configuration de connexion**. Cette opération déconnecte le profil et remplace les données de configuration illisibles. Les informations déjà publiées sur les relais restent en place. Vous aurez ensuite besoin de la clé privée ou de votre service de signature distant pour vous reconnecter.

## Associer ce Mac à un autre appareil

L’association ajoute un appareil à votre profil. Quand vous approuvez la demande, vous pouvez décider si cet appareil a accès à vos discussions et à leur historique. Les deux appareils doivent être en ligne et l’association d’appareils doit être activée dans White Noise sur chacun (**Appareils** n’apparaît dans les paramètres que lorsque l’association d’appareils est disponible dans votre version). Ouvrez les paramètres, puis **Appareils**. Choisissez **Ajouter un appareil…** pour approuver la demande de votre autre appareil ou **Associer ce Mac…** si ce Mac est le nouvel appareil.

**Si ce Mac est le nouvel appareil**

1. Connectez-vous sur ce Mac avec la clé privée du profil.
2. Ouvrez les paramètres, puis **Appareils**, et cliquez sur **Associer ce Mac…**.
3. Ouvrez White Noise sur un appareil déjà connecté à ce profil. La demande s’affiche sur cet appareil et expire au bout de 10 minutes.
4. Sous **Comparez les emoji**, vérifiez que les mêmes émojis s’affichent dans le même ordre sur l’autre appareil. Cliquez sur **Ils correspondent** uniquement si c’est le cas.
5. Choisissez **Associer l’appareil** sur l’autre appareil pour terminer. Gardez White Noise ouvert sur ce Mac jusqu’à ce qu’il affiche **Ce Mac est associé**.

**Si le nouvel appareil n’est pas ce Mac**

1. Sur le nouvel appareil, connectez-vous à ce profil avec sa clé privée.
2. Ouvrez les paramètres, puis **Appareils**, et demandez à associer l’appareil.
3. Sur ce Mac, cliquez sur **Ajouter un appareil…**. La demande apparaît ici.
4. Comparez les émojis sur les deux écrans. Cliquez sur **Ils correspondent** seulement si vous voyez les mêmes dans le même ordre. Sinon, cliquez sur **Ils ne correspondent pas**.
5. Nommez l’appareil, puis choisissez ses options. **Ajouter à toutes mes discussions** permet à vos appareils de l’ajouter aux discussions auxquelles vous participez. Avec **Apporter l’historique des discussions**, vos appareils envoient aussi l’historique quand ils ajoutent le nouvel appareil à une discussion.
6. Cliquez sur **Associer l’appareil**.

Vous pouvez associer jusqu’à 20 appareils. Sous **Vos appareils**, **Retirer l’appareil…** retire un appareil de vos discussions. Il cesse alors d’en recevoir les messages. Pour retirer ce Mac, déconnectez-vous.

**Vérifier les connexions :** sous **Connexions**, White Noise répertorie les connexions à votre profil qu’aucun de vos appareils ne reconnaît. Si vous n’êtes pas à l’origine d’une connexion, cliquez sur **Ce n’était pas moi…**. Il se peut que quelqu’un d’autre ait votre clé privée. Retirez les appareils que vous ne reconnaissez pas et envisagez de passer à un nouveau compte.

<figure><a href="/docs/macos/devices.svg"><img src="/docs/macos/devices.svg" alt="Paramètres Appareils dans White Noise pour macOS affichant Ajouter un appareil, Associer ce Mac et les Connexions non reconnues." loading="lazy" width="760" height="672" /></a><figcaption class="type-small">Paramètres Appareils avec Ajouter un appareil, Associer ce Mac et la liste des Connexions non reconnues. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

## Importer une sauvegarde chiffrée

White Noise exporte les sauvegardes d’identité protégées par mot de passe sous forme de chaînes NIP-49 `ncryptsec1`. Les écrans de connexion actuels exigent une clé privée déchiffrée (`nsec`). Avant de supprimer un profil ou d’effacer les données de l’application, gardez une installation existante connectée et vérifiez que vous disposez d’une méthode locale de confiance pour déchiffrer votre sauvegarde `ncryptsec1`. Voir [Importer une sauvegarde chiffrée](/docs/settings/identity#encrypted-backup-import).

## Se déconnecter ou supprimer un profil

Consultez [Votre profil](/docs/using/profiles/macos#sign-out) pour vous déconnecter, effacer un profil de ce Mac ou le supprimer. Pour supprimer tous les profils et toutes les données de White Noise, consultez [Effacer les données de l’application](/docs/using/privacy/macos#erase-app-data).

## Voir aussi

- [Paramètres d’identité](/docs/settings/identity)
- [Paramètres de confidentialité et de sécurité](/docs/using/privacy/macos)
