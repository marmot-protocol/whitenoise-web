# Compatibilité

Cette page liste les versions publiées et les sources de référence avec lesquelles ces guides ont été vérifiés. Les autres guides renvoient ici pour regrouper les détails de version en un seul endroit. Pour les téléchargements sur iPhone, Android et Mac, rendez-vous sur [Télécharger](/download). Les paquets Linux et l’application Mac disposent également de guides d’installation : [Linux](/docs/get-started/install/linux) et [macOS](/docs/get-started/install/macos).

## Versions de référence par plateforme

### iPhone

Nécessite iOS 18 ou une version plus récente. Obtenez-la depuis l’App Store ; voir [Télécharger](/download).

- Version de l’App Store : version 2026.11.16, publiée le 18 novembre 2026. La fiche de l’App Store n’affiche pas de numéro de build. Le tag 2026.11.16 le plus récent est le build 52, `v2026.11.16-build.52`.
- Source examinée : version 2026.11.16, build 52, commit `c2ee45e980f71f175abba1948022163a9bc11cf1`, vérifiée le 17 novembre 2026. Après le tag du build 52, elle ajoute un correctif pour le défilement dans les conversations épinglées et des modifications de tests ; aucune ne change les guides.
- Images de la version actuelle : la zone de saisie des messages, les emojis personnalisés, les autocollants, les commandes de dictée, Apparence, Utilisation des données et le diagnostic ont été capturés à partir d’une version Debug-Production locale, non modifiée, de cette source. Elles montrent un profil synthétique et un groupe fictif d’un seul membre, pas des conversations personnelles.
- Images antérieures : d’autres écrans sélectionnés proviennent de la version 2026.11.10 (48), source `9e8e60372b2cbedfd77062342b9bc6c3821b55a7`. L’ancienne image de **Stockage des téléchargements** est indiquée comme historique : cet écran a été retiré de la source examinée. Chaque capture conserve sa propre source et son propre build dans l’inventaire des images.
- Environnement de capture : simulateur iPhone 17, iOS 27.2, le 17 novembre 2026. Il ne s’agit ni de binaires de l’App Store ni de captures sur un iPhone physique. La dictée par appui prolongé nécessite iOS 26 ou une version plus récente et un modèle vocal pris en charge ; l’application elle-même prend toujours en charge iOS 18.
- Vérifications manquantes : transcription vocale en direct, tests sur appareil physique et sur la version de l’App Store, distribution des messages entre appareils, notifications push, récupération et modération. Les notifications et le partage de diagnostic étaient désactivés pendant la capture. Le profil synthétique et le groupe d’un seul membre restent dans l’application de production locale ; le nettoyage n’a pas été vérifié. L’application de préproduction qui existait déjà n’a pas été touchée. La couverture d’images restante est suivie dans [le ticket 14](https://github.com/marmot-protocol/whitenoise-web/issues/14).

### Android

Nécessite Android 11 ou une version plus récente. Obtenez-la depuis Zapstore (recommandé), Google Play ou GitHub ; voir [Télécharger](/download).

- Version : `android-v2026.11.17`, build 27, source `045fd9be34aa05de3347a9337622c6a671a8a703`.
- Éléments de vérification : examen de la source de la version. Captures sur appareil en anglais, réalisées avec la version d’aperçu CI de la [pull request 3879](https://github.com/marmot-protocol/whitenoise-android/pull/3879), source `f2e491ccc2350fcc2e5fb0a0fda0d0c70e9a2221`, SDK Android 37, données de test synthétiques, parcourue sur un appareil. Cette version précède la version publiée de quatre changements sur les médias et le chargement des images, les raccourcis de l’en-tête de discussion, le lecteur PDF et HTML et un correctif de la page Membres. Aucun de ces changements ne modifie les écrans présentés.
- Vérifications manquantes : tests complets de distribution.

Les captures Android dans les autres langues proviennent de la version d’aperçu CI de [PR 4289](https://github.com/marmot-protocol/whitenoise-android/pull/4289), avec des données de test synthétiques.

### Linux

Des paquets sont disponibles pour x86-64, avec une archive portable pour ARM64. [GitHub Releases](https://github.com/marmot-protocol/whitenoise-linux/releases) propose AppImage, Flatpak et des archives portables. Les archives portables nécessitent glibc 2.39 ou une version plus récente.

- Dernière version publique : `v2026.10.6-build.1`.
- Source examinée : `7d961e3526b534bd7283e5d409677806c5c64f2c`.
- Source des captures d’écran : version publiée `acbc3bb812c4676b550b0b42451c8ec2fcc64ec8`.
- Éléments de vérification : l’archive portable x86-64 a fait l’objet d’une vérification de somme de contrôle, a été lancée et parcourue avec le pilote vidéo factice de SDL, des comptes synthétiques et le réseau désactivé. Les captures d’écran conservent les pixels rendus par l’application ; les légendes distinguent les brouillons des messages envoyés.
- Vérifications manquantes : installation d’AppImage et de Flatpak, signataires distants, récupération complète, intégration des notifications du bureau et distribution entre clients. Les captures d’écran n’établissent pas quelles commandes plus récentes de la source figurent dans la version publiée.

Les commandes de nouvelle discussion diffèrent entre ces versions de référence. La version publiée ouvre un formulaire avec une adresse et un nom de groupe, et autorise un groupe sans autre membre. La source examinée utilise un sélecteur de contacts, suivi de **New group** (Nouveau groupe), et exige un premier membre. Les guides décrivent la source examinée ; les captures d’écran sont placées à côté des commandes présentes dans la version publiée capturée.

### macOS

Nécessite macOS 15.6 ou une version plus récente sur un Mac avec puce Apple. Obtenez l’image disque notariée avec Developer ID (`White-Noise-macOS-arm64.dmg`) depuis [Télécharger](/download) ou [GitHub Releases](https://github.com/marmot-protocol/whitenoise-mac/releases/latest), ou compilez-la depuis le [dépôt source](https://github.com/marmot-protocol/whitenoise-mac) ; voir [Installer et configurer White Noise](/docs/get-started/install/macos).

- Version : `v2026.12.21`, build 34, commit `8b8a10744f2c1e4993c4151e5f4efcf75f2d984c`, vérifiée le 21 décembre 2026. Les versions DMG directes incluent les mises à jour automatiques via Sparkle 2 (**White Noise > Rechercher des mises à jour…**).
- Captures d’écran : seize captures en anglais issues d’une version Debug locale non modifiée de `v2026.12.21` (build 34) sous macOS 27.2.1, avec des profils synthétiques et un groupe fictif de deux membres, le partage de diagnostic étant désactivé. Les données de développement isolées ont été supprimées après la capture.
- Vérifications manquantes : distribution de bout en bout entre appareils distincts, actions des notifications de bureau, association d’appareils et récupération.

### Ordinateur du connecteur d’agent

Le guide de configuration actuel du site liste Mac et Linux. La prise en charge de Windows est inconnue.

## Ce que cela signifie

- Les instructions iOS et Android reposent sur les sources examinées ci-dessus. Les captures d’écran iOS couvrent deux versions locales identifiées séparément. Si une commande diffère, comparez la version de votre application avec la version de référence de sa plateforme et mettez l’application à jour lorsqu’une version plus récente est disponible.
- Les instructions macOS reposent sur la version examinée ci-dessus. Si une commande diffère, comparez la version de votre application avec la version de référence macOS et choisissez **White Noise > Rechercher des mises à jour…** (ou installez le dernier fichier DMG depuis GitHub Releases).
- Les instructions Linux reposent sur la source examinée ci-dessus, qui peut inclure des commandes plus récentes que la version publique. L’application Linux utilise un coffre chiffré par mot de passe et possède sa propre procédure de sauvegarde ; les instructions de récupération sur téléphone ne s’appliquent pas à ce coffre.
- Les captures d’écran d’appareil utilisent des données de test synthétiques et montrent comment naviguer dans l’application. La distribution des messages entre de vrais appareils sortait de leur périmètre. Les illustrations supplémentaires de l’application utilisent les rendus de référence de l’interface enregistrés dans le projet Android, à la source examinée. Elles illustrent les commandes sans prétendre que ces fonctionnalités ont été exécutées sur un appareil.
- Les guides ont été vérifiés par rapport à ces sources et n’ont pas été testés de bout en bout sur chaque version.
- Les essais n’ont pas couvert l’ensemble des combinaisons de versions et de clients.
- Sur iPhone, Android et Linux, les appareils associés sont encore en développement, et une deuxième installation ne synchronise pas votre historique. La source Mac examinée peut associer des appareils lorsque **Appareils** apparaît dans ses paramètres ; voir [Associer ce Mac à un autre appareil](/docs/using/recovery/macos#link-this-mac-to-another-device).
- Les connecteurs d’agent s’exécutent sur votre ordinateur Mac ou Linux, séparément de l’application du téléphone.

Pour la source MDK épinglée, la chaîne d’outils Rust et le résultat du test ciblé, voir [Démarrage rapide de la compilation](/docs/build/quickstart).

## Trouver votre version

Sur iPhone, ouvrez Réglages, puis Général, puis Stockage de l’iPhone, et sélectionnez White Noise pour voir la version installée. Sur Android, ouvrez **Paramètres > Aide et assistance > Aide > À propos et licences**. **Version** et **Numéro de build** indiquent ce qui est installé. Comparez-les avec les noms de versions sur GitHub Releases, par exemple `android-v2026.11.17`. Les détails système de l’application White Noise dans Android affichent aussi la version.

Sur Linux, ouvrez **Settings > About** (Paramètres > À propos) et comparez la version avec le tag de version Linux sur GitHub.

Sur macOS, ouvrez les Paramètres. La version et le build se trouvent en bas de la barre latérale, après **White Noise ·**.

## Signaler un problème

Lorsque vous signalez un problème, indiquez votre plateforme et la version de votre système, ainsi que la version et le build de votre application. Retirez d’abord les informations des autres personnes de toutes les captures d’écran. Suivez ensuite [Signaler un problème](/docs/troubleshooting/report-problem).
