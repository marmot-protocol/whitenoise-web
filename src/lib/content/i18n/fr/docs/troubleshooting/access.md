# Accès au compte

**Résultat :** Vous pouvez de nouveau utiliser votre identité White Noise, et vous comprenez exactement ce que restaure votre clé privée.

**Prérequis :** L’appareil sur lequel le compte est déjà configuré, ou une sauvegarde sécurisée de votre clé privée.

**Avant d’agir :** White Noise ne peut ni réinitialiser ni récupérer votre clé privée ; gardez donc votre sauvegarde en lieu sûr. Votre clé ne restaure que votre identité. L’historique des messages et l’état de chiffrement des groupes se trouvent sur l’appareil qui les détient, et réinstaller l’application ou effacer ses données supprime les conversations stockées sur cet appareil.

Pour une sauvegarde d’identité chiffrée sur Android, iOS ou macOS, suivez d’abord [Importer une sauvegarde chiffrée](/docs/settings/identity#encrypted-backup-import). Pour l’accès au coffre Linux et les limites de la sauvegarde, utilisez [Sauvegarder et récupérer votre compte](/docs/using/recovery/linux) avant de modifier ou de supprimer des fichiers.

## Diagnostic

1. Commencez sur l’appareil où le compte est déjà configuré. Si l’application s’ouvre mais fonctionne mal, redémarrez-la et parcourez [Connexion](/docs/troubleshooting/connection) avant de changer quoi que ce soit d’autre.
2. Gardez l’installation existante. Les données des conversations se trouvent sur l’appareil ; considérez donc la réinstallation ou l’effacement du stockage comme un dernier recours.
3. Vous changez d’appareil ? Importez-y votre clé privée pour garder la même identité. Les conversations antérieures et leur état de chiffrement restent sur l’ancien appareil, sauf si vous associez des appareils là où cette option est prise en charge (voir [Associer ce Mac à un autre appareil](/docs/using/recovery/macos#link-this-mac-to-another-device)) ; sinon, attendez-vous à repartir de zéro et demandez à vos contacts de vous inviter de nouveau.
4. Si votre appareil ou votre clé a pu être volé, considérez l’identité comme compromise et prévenez vos contacts par un autre canal de confiance. Les messages déjà stockés sur l’appareil volé y restent, car le chiffrement ne peut pas les effacer.
5. Ne partagez que votre clé publique (`npub`). Ne communiquez votre clé privée ni dans les discussions, ni dans les demandes d’assistance, ni dans les instructions données aux agents.

## Résultat attendu

Le compte s’ouvre avec la même clé publique. Sur une nouvelle installation, vos contacts devront peut-être vous réinviter dans les conversations.

## Escalade

Si le compte ne se charge toujours pas, notez la version de votre application et votre plateforme. Copiez aussi le libellé exact de l’erreur, puis suivez [Signaler un problème](/docs/troubleshooting/report-problem). Avant de partager des captures d’écran, retirez-en les clés et les noms de contacts. Retirez-en aussi le contenu des messages.
