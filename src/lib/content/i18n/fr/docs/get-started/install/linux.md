# Installer et configurer White Noise

White Noise pour Linux existe en AppImage et en paquet Flatpak pour x86-64, ainsi qu’en archives tarball portables pour x86-64 et ARM64. Choisissez le paquet correspondant à votre processeur, puis créez un coffre d’appareil protégé par mot de passe et ajoutez un compte Nostr.

Le texte suit la [source Linux vérifiée](/docs/compatibility#linux). Les captures d’écran montrent `v2026.10.6-build.1` avec des données synthétiques hors ligne. Les commandes peuvent différer ; la messagerie entre clients différents et la récupération complète n’ont pas été vérifiées.

## Obtenir l’application

Ouvrez les [versions GitHub](https://github.com/marmot-protocol/whitenoise-linux/releases) du projet. Téléchargez un seul paquet, et non les trois formats.

Les utilisateurs d’ARM64 doivent utiliser le tarball ARM64, et non une AppImage ou un Flatpak x86-64. Les instructions de version vérifiées ne fournissent ni paquet Linux 32 bits ni garantie de compatibilité avec musl/Alpine.

### AppImage

L’AppImage est uniquement pour x86-64 et embarque ses bibliothèques, ses polices et ses emoji. Le texte japonais nécessite une police système Noto Sans CJK : installez `noto-fonts-cjk` sur Arch, ou `fonts-noto-cjk` sur Debian et Ubuntu.

Dans le dossier contenant votre téléchargement, rendez cette AppImage exécutable et lancez-la. Les commandes avec caractères génériques ci-dessous supposent qu’il n’y a qu’un seul téléchargement correspondant dans ce dossier :

```sh
chmod +x WhiteNoise-*-x86_64.AppImage
./WhiteNoise-*-x86_64.AppImage
```

### Flatpak

Le paquet Flatpak est réservé à x86-64. Il nécessite Flatpak et l’environnement d’exécution GNOME 50.

Installez le paquet téléchargé pour votre compte utilisateur, puis lancez-le :

```sh
flatpak install --user WhiteNoise-*-x86_64.flatpak
flatpak run dev.ipf.whitenoise
```

Flatpak conserve les données de l’application sous `~/.var/app/dev.ipf.whitenoise/`. Le réglage **Launch at login** fonctionne en dehors du bac à sable.

### Tarball portable

Le tarball portable nécessite glibc 2.39 ou une version plus récente. Téléchargez `WhiteNoise-<version>-linux-amd64.tar.gz` pour x86-64 ou `WhiteNoise-<version>-linux-arm64.tar.gz` pour ARM64.

Extrayez toute l’archive avec votre gestionnaire d’archives et gardez ses fichiers ensemble. Ouvrez le dossier extrait et lancez son script `whitenoise` de premier niveau. Ne lancez pas un binaire interne après l’avoir séparé des ressources fournies.

« Portable » décrit le paquet, et non une promesse que les données du compte restent à côté de l’exécutable. **Settings > Storage > Location** (Paramètres > Stockage > Emplacement) indique le répertoire de données de l’application.

## Créer le coffre de l’appareil

> **Avant de continuer :** il n’existe aucune réinitialisation du mot de passe du coffre qui préserve vos secrets. Conservez le mot de passe en lieu sûr. Le perdre peut vous empêcher d’utiliser les clés et les données chiffrées de cet appareil, même si vous avez encore une sauvegarde des réglages.

1. Ouvrez White Noise. Une nouvelle installation vous demande de choisir un mot de passe.
2. Saisissez un mot de passe unique dans **Password**, puis répétez-le dans **Confirm password**.
3. Choisissez **Continue**. Si la vérification de robustesse le rejette, utilisez des mots sans rapport entre eux ou un mot de passe généré par un gestionnaire de mots de passe.

La vérification de robustesse du mot de passe s’exécute hors ligne. Elle n’exige aucun mélange particulier de types de caractères. Les lancements suivants affichent **Unlock**, qui demande le mot de passe du coffre de cet appareil. Ce mot de passe est distinct de votre clé privée Nostr et de tout mot de passe que vous choisissez pour une sauvegarde exportée.

<figure><a href="/docs/linux/vault-setup.svg"><img src="/docs/linux/vault-setup.svg" alt="Configuration du mot de passe du coffre avec les deux champs de mot de passe vides." loading="lazy" width="990" height="625" /></a><figcaption class="type-small">L’écran de configuration du coffre. Malgré son libellé, tous les fichiers de réglages ne sont pas chiffrés ; consultez le <a href="/docs/using/privacy/linux#understand-what-is-stored-locally">guide de confidentialité</a>. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

## Ajouter un compte

L’écran de connexion propose quatre choix :

- **Generate a new key** crée une identité Nostr et publie un profil de départ. Les détails du profil publiés et les photos de profil sont publics. Modifiez-les plus tard depuis [Votre profil](/docs/using/profiles/linux).
- **I have an nsec** importe une clé privée existante. Collez la valeur `nsec1...` et choisissez **Continue**. Un `npub` est public et ne peut pas vous connecter.
- **Connect with a bunker link** accepte un lien `bunker://` fourni par votre signataire distant NIP-46. Choisissez **Continue**, gardez le signataire ouvert et approuvez-y ses demandes.
- **Pair with a remote signer** demande l’adresse d’un relais utilisé par le signataire, par exemple `wss://...`. Choisissez **Create pairing link**, puis scannez le code affiché dans votre signataire ou utilisez **Copy pairing link** pour obtenir son lien `nostrconnect://`. Approuvez la connexion et les signatures demandées dans le signataire.

Un compte local conserve sa clé privée dans le coffre chiffré de cet appareil. Un compte avec signataire distant conserve la clé privée de l’identité dans le signataire ; White Noise stocke dans le coffre les clés de sa session client et les clés propres à l’appareil. L’affichage et l’export ne sont pas disponibles pour la clé privée d’un signataire distant. Conservez une sauvegarde séparée dans ce signataire.

**Import backup** sur l’écran de connexion importe la sauvegarde des réglages Linux, et non une sauvegarde de compte ou d’historique de messages. Pour une sauvegarde d’identité chiffrée `ncryptsec`, lisez [Sauvegarder et récupérer votre compte](/docs/using/recovery/linux) avant de supprimer votre ancienne installation.

Si la connexion échoue, lisez l’erreur et utilisez **Copy error** si vous avez besoin d’aide. Les connexions distantes peuvent proposer **Review signer approval link** ou **Cancel connection**. Ne générez pas une autre clé pour récupérer l’identité que vous utilisez déjà.

<figure><a href="/docs/linux/sign-in.svg"><img src="/docs/linux/sign-in.svg" alt="Choix de connexion Linux pour les clés locales et les signataires distants." loading="lazy" width="990" height="548" /></a><figcaption class="type-small">Choisissez une clé locale ou un signataire distant après avoir déverrouillé le coffre de l’appareil. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

## Terminer la connexion

Sur une page Chats vide, **Get started** vérifie la connectivité aux relais, votre paquet de clés publié et votre première discussion. Utilisez **Check now** pour une vérification en attente et **Publish** si aucun paquet de clés n’est publié. Les paquets de clés permettent aux autres de vous inviter.

Avant de changer d’appareil ou de supprimer un compte, [sauvegardez son identité](/docs/using/recovery/linux). Suivez ensuite [Envoyer un message](/docs/get-started/first-message/linux).
