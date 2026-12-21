# Compatibilité

Cette page indique les versions et les révisions du code source sur lesquelles reposent les vérifications de ces guides. Les autres guides renvoient ici pour regrouper les détails de version. Consultez [Télécharger](/download) pour les paquets iPhone, Android, Windows et Linux.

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

<a id="linux"></a>

### Linux et Windows

L’application de bureau fonctionne sous Windows 10 ou version ultérieure et sous Linux. Les [versions GitHub](https://github.com/marmot-protocol/whitenoise-linux/releases) proposent un programme d’installation et une archive ZIP portable pour Windows x86-64, une AppImage et un Flatpak pour x86-64, ainsi que des archives tar portables pour x86-64 et ARM64. Les archives tar portables nécessitent glibc 2.39 ou une version ultérieure. Voir [Installer et configurer White Noise](/docs/get-started/install/linux).

- Dernière version stable : `v2026.11.27-build.2`, publiée le 27 novembre 2026. (Une préversion plus récente, `v2026.11.28-build.1`, est également publiée sur GitHub Releases et fournit certaines captures localisées.)
- Code source examiné : le commit de la version, `084ac37092f613167f255546fb26e331540aeb98`.
- Source des captures d’écran : version antérieure `v2026.10.6-build.1`, build `acbc3bb812c4676b550b0b42451c8ec2fcc64ec8`. Nous avons vérifié la somme de contrôle de l’archive tar portable x86-64, puis lancé et parcouru l’application avec le pilote vidéo factice de SDL, des comptes fictifs et le réseau désactivé. Les légendes signalent les différences avec la version actuelle.
- Vérifications Windows : la liste des fichiers de la version et `SHA256SUMS.txt`, l’en-tête du fichier d’installation, qui ne comporte aucune signature de code, et la liste des fichiers de l’archive ZIP portable. L’emplacement d’installation, le dossier de données, les mises à jour et la désinstallation ont été vérifiés dans le code source de l’application et de son outil de mise à jour Velopack 1.2.158.
- Vérifications restantes : exécution des deux paquets Windows, installation de l’AppImage et du Flatpak, connexion avec des signataires distants, appareils associés, récupération complète, intégration des notifications de bureau et livraison de messages entre clients.

### Ordinateur du connecteur d’agent

Le guide de configuration actuel du site liste Mac et Linux. La prise en charge de Windows est inconnue.

## Ce que cela signifie

- Les instructions iOS et Android reposent sur les sources examinées ci-dessus. Les captures d’écran iOS couvrent deux versions locales identifiées séparément. Si une commande diffère, comparez la version de votre application avec la version de référence de sa plateforme et mettez l’application à jour lorsqu’une version plus récente est disponible.
- Les instructions Linux et Windows suivent la dernière version stable. L’application de bureau utilise un coffre chiffré par mot de passe et suit sa propre procédure de sauvegarde. Les instructions de récupération sur téléphone ne s’appliquent pas à ce coffre.
- Les captures d’écran d’appareil utilisent des données de test synthétiques et montrent comment naviguer dans l’application. La distribution des messages entre de vrais appareils sortait de leur périmètre. Les illustrations supplémentaires de l’application utilisent les rendus de référence de l’interface enregistrés dans le projet Android, à la source examinée. Elles illustrent les commandes sans prétendre que ces fonctionnalités ont été exécutées sur un appareil.
- Les guides ont été vérifiés par rapport à ces sources et n’ont pas été testés de bout en bout sur chaque version.
- Les essais n’ont pas couvert l’ensemble des combinaisons de versions et de clients.
- L’association d’appareils est une nouveauté de l’application Linux et Windows qui n’a pas été testée pour ces guides. Sans association, une deuxième installation ne synchronise pas votre historique.
- Les connecteurs d’agent s’exécutent sur votre ordinateur Mac ou Linux, séparément de l’application du téléphone.

Pour la source MDK épinglée, la chaîne d’outils Rust et le résultat du test ciblé, voir [Démarrage rapide de la compilation](/docs/build/quickstart).

## Trouver votre version

Sur iPhone, ouvrez Réglages, puis Général, puis Stockage de l’iPhone, et sélectionnez White Noise pour voir la version installée. Sur Android, ouvrez **Paramètres > Aide et assistance > Aide > À propos et licences**. **Version** et **Numéro de build** indiquent ce qui est installé. Comparez-les avec les noms de versions sur GitHub Releases, par exemple `android-v2026.11.17`. Les détails système de l’application White Noise dans Android affichent aussi la version.

Sous Windows et Linux, ouvrez **Settings > Help & about** et comparez la version au tag de l’application de bureau sur GitHub.

## Signaler un problème

Lorsque vous signalez un problème, indiquez votre plateforme et la version de votre système, ainsi que la version et le build de votre application. Retirez d’abord les informations des autres personnes de toutes les captures d’écran. Suivez ensuite [Signaler un problème](/docs/troubleshooting/report-problem).
