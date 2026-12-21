# Installer et configurer White Noise

White Noise pour macOS fonctionne sur un Mac doté d’une puce Apple avec macOS 15.6 ou une version plus récente. Créez un profil ou connectez-vous avec une identité Nostr que vous possédez déjà.

Ce guide s’appuie sur le [code source macOS examiné](/docs/compatibility#macos). Les captures d’écran montrent une version locale de `v2026.12.21` (build 34) avec des profils synthétiques.

## Obtenir l’application

1. Téléchargez l’image disque notariée (`White-Noise-macOS-arm64.dmg`) depuis [Télécharger](/download) ou [GitHub Releases](https://github.com/marmot-protocol/whitenoise-mac/releases/latest).
2. Ouvrez le fichier `.dmg` et faites glisser **White Noise** dans votre dossier **Applications**.
3. Ouvrez **White Noise** depuis **Applications**. Les versions DMG directes recherchent les mises à jour automatiquement, et vous pouvez les vérifier manuellement dans **White Noise > Rechercher des mises à jour…**.

Pour compiler l’application vous-même, suivez les [instructions de compilation sur GitHub](https://github.com/marmot-protocol/whitenoise-mac/blob/master/README.md#building-and-running). Il vous faut Xcode avec la chaîne d’outils Swift 6 et une connexion réseau pour la première compilation.

> **Avant de compiler depuis les sources :** exécuter le projet depuis Xcode compile une application de développement appelée **White Noise Dev**. Elle garde ses données séparées de celles de l’application White Noise habituelle, si bien que les profils et les discussions créés dans l’une n’apparaissent pas dans l’autre. Si vous testez la connexion avec une véritable identité, sauvegardez d’abord sa clé privée.

**Résultat attendu :** White Noise s’ouvre sur un écran de bienvenue avec **Se connecter** et **S'inscrire**.

<figure><a href="/docs/macos/welcome.svg"><img src="/docs/macos/welcome.svg" alt="Écran de bienvenue de White Noise pour macOS avec les boutons Se connecter et S'inscrire." loading="lazy" width="480" height="680" /></a><figcaption class="type-small">L’écran de bienvenue sur macOS avec Se connecter et S'inscrire. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

## Créer un nouveau profil

**Votre profil est public.** Tout le monde peut voir votre nom, votre photo et votre texte À propos, y compris les personnes qui utilisent d’autres applications sur le même réseau. Vous pouvez utiliser un pseudonyme comme nom. Les photos peuvent rester en ligne même après leur suppression de votre profil.

1. Cliquez sur **S'inscrire** sur l’écran de bienvenue.
2. Sous **Créez votre profil**, saisissez un **Nom**. **À propos** et une photo sont facultatifs.
3. Pour ajouter une photo, cliquez sur **Ajouter une photo**, puis choisissez **Choisir un fichier…** ou **Trouver une image sur le web…**. La recherche sur le web envoie vos termes de recherche à Openverse, et l’image choisie est copiée sur un serveur de médias public avant d’être utilisée.
4. Cliquez sur **Créer le profil**.

Si vous partez avant d’avoir terminé, White Noise demande **Abandonner ce profil ?** Cliquez sur **Abandonner** pour effacer ce que vous avez saisi, ou sur **Annuler** pour continuer la modification.

<figure><a href="/docs/macos/sign-up.svg"><img src="/docs/macos/sign-up.svg" alt="Écran Créez votre profil dans White Noise pour macOS affichant Nom, À propos, Ajouter une photo, la note de visibilité publique et Créer le profil." loading="lazy" width="480" height="680" /></a><figcaption class="type-small">Créez votre profil avec un nom synthétique et un texte À propos. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

## Se connecter avec une clé privée

Votre clé publique (`npub`) est l’adresse que vous partagez avec les autres. Votre clé privée (`nsec`) vous permet de vous connecter. Toute personne qui possède votre `nsec` peut utiliser votre profil. White Noise ne peut pas récupérer une clé privée perdue.

1. Cliquez sur **Se connecter** sur l’écran de bienvenue.
2. Collez votre clé dans **Clé privée**. Elle commence par `nsec`.
3. Cliquez sur **Se connecter**.

Si White Noise affiche **Cette clé privée n’est pas valide. Vérifiez-la et réessayez.**, vérifiez que vous avez copié la clé entière. L’écran de connexion accepte une clé `nsec`, et non une sauvegarde chiffrée `ncryptsec1` ; voir [Import d’une sauvegarde chiffrée](/docs/settings/identity#encrypted-backup-import).

<figure><a href="/docs/macos/sign-in.svg"><img src="/docs/macos/sign-in.svg" alt="Écran Se connecter dans White Noise pour macOS avec un champ Clé privée vide et le bouton Utiliser un signataire distant." loading="lazy" width="480" height="680" /></a><figcaption class="type-small">Se connecter accepte une clé privée nsec ou permet de passer à Utiliser un signataire distant. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

## Se connecter avec un signataire distant

Avec un signataire distant, votre clé privée reste dans votre application de signature et White Noise lui demande de signer. Il vous faut un lien bunker NIP-46 fourni par le signataire.

1. Sur l’écran **Se connecter**, cliquez sur **Utiliser un signataire distant**.
2. Collez le lien dans **Lien bunker**. Il commence par `bunker://`. Cliquez sur **Continuer**.
3. Sous **Autoriser ce signataire**, examinez les autorisations que demande White Noise. La connexion ne s’établit qu’après votre approbation. Cliquez sur **Approuver et connecter**.
4. Approuvez la demande de connexion dans votre application de signature. Si **Approbation du signataire requise** apparaît, cliquez sur **Ouvrir la page d’approbation**, terminez dans votre navigateur, puis cliquez sur **J’ai terminé**.

## Terminer la configuration

Après votre connexion, White Noise parcourt une liste de vérification : **Votre profil**, **Personnes suivies**, **Vos relais**, **Réception des messages**, **Discussions sur ce Mac** et **Messagerie sécurisée**. Chaque élément affiche **En attente**, **Vérification…**, **Terminé** ou **Ignoré**. Les éléments marqués **Examiner ou ignorer** ou **À corriger pour continuer** demandent votre attention ; cliquez sur **Examiner et continuer** pour les voir.

**Avant d’enregistrer une liste de relais :** l’enregistrement publie la nouvelle liste à la place de l’ancienne. Les relais absents de la nouvelle liste en sont retirés. Vérifiez chaque adresse avant de l’approuver.

- **Votre profil** : si White Noise ne trouve aucun profil, il vous en demande un. Cliquez sur **Enregistrer** pour le publier, ou sur **Pas maintenant** pour ignorer cette étape.
- **Vos relais** et **Réception des messages** : les relais de réception reçoivent les invitations à de nouvelles discussions et à des groupes. Si aucune liste de relais utilisable n’est trouvée, choisissez **Utiliser les relais par défaut**, ou **Trouver mes relais** pour chercher sur un relais que vous avez déjà utilisé avec ce profil. La recherche ne publie rien. Les rôles de lecture et d’écriture se définissent pour chaque relais ; gardez au moins un relais en écriture. Cliquez sur **Vérifier les modifications** pour contrôler la liste avant sa publication.
- **Discussions sur ce Mac** : la connexion seule ne restaure pas vos discussions ni vos messages existants. Si vous utilisez un autre appareil, conservez son application et ses données jusqu’à ce que vous ayez vérifié vos discussions ici. Pour récupérer les discussions d’un autre appareil, voir [Associer ce Mac à un autre appareil](/docs/using/recovery/macos#link-this-mac-to-another-device).
- **Messagerie sécurisée** doit être prête avant que vous puissiez ouvrir les discussions.

Lorsque la liste indique **Tout est prêt pour discuter**, cliquez sur **Ouvrir les discussions**. Si une étape échoue, cliquez sur **Réessayer**. Si la configuration ne parvient pas à restaurer une session de connexion enregistrée, utilisez **Récupérer la configuration de connexion** comme indiqué dans [Se connecter avec sa clé](/docs/using/recovery/macos#sign-in-with-your-key). Pour arrêter, cliquez sur **Annuler la connexion**. Le profil reste déconnecté sur ce Mac et conserve les modifications déjà apportées.

## Choisir ce que vous partagez

À la première ouverture de la liste des discussions, le panneau **Aidez-nous à améliorer White Noise** propose deux réglages de partage. Les deux sont désactivés au départ. Si vous fermez le panneau sans en activer un, l’application enregistre votre refus. Voir [Diagnostic macOS et journaux locaux](/docs/settings/macos/diagnostics).

Avant de supprimer l’application ou de passer à un autre Mac, [sauvegardez votre clé privée](/docs/using/recovery/macos). Suivez ensuite [Envoyer un message](/docs/get-started/first-message/macos).
