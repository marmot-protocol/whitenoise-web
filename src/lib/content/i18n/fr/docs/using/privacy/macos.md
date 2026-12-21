# Paramètres de confidentialité et de sécurité

La plupart de ces réglages se trouvent sous **Confidentialité et sécurité** dans les paramètres.

Ce guide s’appuie sur le [code source macOS examiné](/docs/compatibility#macos).

## Votre profil est public

Tout le monde peut voir votre nom, votre photo et votre présentation, y compris les personnes qui utilisent d’autres applications sur le même réseau. Vous pouvez choisir un pseudonyme. Les photos peuvent rester accessibles en ligne après leur retrait de votre profil.

## Diagnostics

**Diagnostic et améliorations** contient deux réglages de partage : **Partager les données d’utilisation et de télémétrie** et **Partager les journaux de diagnostic des groupes**. Ils s’appliquent à tous les comptes sur ce Mac. La première fois que vous ouvrez la liste des discussions, l’écran **Aidez-nous à améliorer White Noise** vous présente ces deux choix. Ils sont désactivés au départ. Si vous fermez l’écran sans en activer un, l’application enregistre les deux comme désactivés. Voir [Diagnostic macOS et journaux locaux](/docs/settings/macos/diagnostics).

## Contenu distant

Certains contenus sont hébergés sur des serveurs externes à vos discussions. Leur chargement communique votre adresse IP à ces serveurs. Vous pouvez choisir quels éléments charger sous **Contenu distant**.

- **Charger automatiquement les GIF distants** : lorsque ce réglage est activé, ouvrir une discussion peut communiquer à GIPHY votre adresse IP et le GIF demandé. Lorsqu’il est désactivé, vous devez cliquer sur un GIF reçu pour le charger.
- **Charger automatiquement les autocollants** : lorsque ce réglage est activé, ouvrir une discussion peut communiquer votre adresse IP et l’autocollant demandé au serveur du pack. Lorsqu’il est désactivé, vous devez cliquer sur les autocollants des packs que vous n’avez pas installés pour les charger.
- **Afficher les aperçus de liens** : affiche le titre et l’image des liens dans les discussions, ainsi que les publications Nostr vers lesquelles ils pointent. Le chargement d’un aperçu communique votre adresse IP au site lié, aux sites qui hébergent ses images et aux relais et services de recherche qui fournissent la publication. Les aperçus récupérés sont mis en cache de façon chiffrée sur ce Mac et supprimés avec les caches de médias partagés lorsque vous vous déconnectez, dissociez ou supprimez un compte.

Vos recherches sont aussi envoyées aux services concernés lorsque vous cherchez sur GIPHY un GIF à envoyer ou une photo de profil sur le web.

<figure><a href="/docs/macos/privacy-security.svg"><img src="/docs/macos/privacy-security.svg" alt="Paramètres Confidentialité et sécurité dans White Noise pour macOS affichant les commutateurs Contenu distant et Diagnostic et améliorations." loading="lazy" width="760" height="672" /></a><figcaption class="type-small">Confidentialité et sécurité contrôle Contenu distant, Diagnostic et améliorations ainsi que les journaux conservés. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

## Personnes bloquées

Bloquer quelqu’un masque ses messages et vous empêche de lui écrire dans les discussions directes. Votre historique est conservé.

1. Ouvrez **Utilisateurs bloqués** depuis **Confidentialité et sécurité**.
2. Cliquez sur **Débloquer** à côté de la personne.

Résultat attendu : ses messages réapparaissent et vous pouvez lui écrire. Pour bloquer une personne, consultez [Contacts](/docs/using/contacts/macos#block-someone).

## Effacer les données de l’application

> **Attention :** **Effacer les données de l’app…** déconnecte tous les comptes et efface définitivement toutes les données de White Noise sur ce Mac, y compris les discussions et les messages. White Noise revient à son état d’origine, comme lors d’une nouvelle installation. Cette action est irréversible. Sauvegardez d’abord la clé privée de chaque profil et vérifiez que vous disposez d’une copie exploitable ou d’une méthode locale de confiance pour la déchiffrer avant d’effacer ; voir [Importer une sauvegarde chiffrée](/docs/settings/identity#encrypted-backup-import).

1. Dans **Confidentialité et sécurité**, sous **Données de l’appareil**, cliquez sur **Effacer les données de l’app…**.
2. Dans **Effacer les données de l’app ?**, cliquez sur **Effacer les données de l’app**.

Pour supprimer un seul profil, consultez [Votre profil](/docs/using/profiles/macos#delete-a-profile).

## Voir aussi

- [Sauvegarder et récupérer votre compte](/docs/using/recovery/macos)
- [Notifications](/docs/using/notifications/macos)
- [Paramètres macOS](/docs/settings/macos)
