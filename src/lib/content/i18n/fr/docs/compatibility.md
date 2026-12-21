# Compatibilité

Cette page liste les versions publiées et les sources de référence avec lesquelles ces guides ont été vérifiés. Les autres guides renvoient ici pour regrouper les détails de version en un seul endroit. Pour les applications mobiles, rendez-vous sur [Télécharger](/download). Pour les paquets Linux, voir [Installer et configurer White Noise](/docs/get-started/install/linux).

## Versions de référence par plateforme

### iPhone

Nécessite iOS 18 ou une version plus récente. Obtenez-la depuis l’App Store ; voir [Télécharger](/download).

- Version de l’App Store : le 20 décembre 2026, l’App Store proposait la version 2026.11.16, publiée le 18 novembre 2026. La fiche de l’App Store n’affiche pas de numéro de build.
- Source examinée : version 2026.12.18, build 61, commit `0d165f0a4243c55a2b9b3594cb31cea6380441cc` sur la branche `master` d’iOS, vérifiée le 20 décembre 2026. C’est le build en cours de test pour la prochaine version de l’App Store. Il ajoute les appareils associés, l’état du chiffrement résistant au quantique, les sessions d’agent dans les discussions et d’autres commandes absentes de la version 2026.11.16. Si votre application affiche 2026.11.16, certaines étapes décrivent des commandes que vous n’avez pas encore.
- Images du build actuel : Bienvenue, Se connecter, Discussions, Paramètres, Appareils, Apparence, Confidentialité et sécurité, Data & Storage, Gérer le stockage, Agents IA, Nouveau sondage, Infos du groupe, Relais du groupe et Modération du groupe ont été capturés le 21 décembre 2026 à partir d’une version Debug-Production locale, non modifiée, de la source examinée, version 2026.12.18 (61), commit `0d165f0a4243c55a2b9b3594cb31cea6380441cc`. Elles montrent un profil synthétique et un groupe fictif d’un seul membre, pas des conversations personnelles.
- Images antérieures : la zone de saisie des messages, les emojis personnalisés, les autocollants, les commandes de dictée et le diagnostic proviennent de la version 2026.11.16 (52), source `c2ee45e980f71f175abba1948022163a9bc11cf1`. D’autres écrans sélectionnés proviennent de la version 2026.11.10 (48), source `9e8e60372b2cbedfd77062342b9bc6c3821b55a7`. L’ancienne image de **Stockage des téléchargements** est indiquée comme historique : cet écran a été retiré de la source examinée. Chaque capture conserve sa propre source et son propre build dans l’inventaire des images.
- Environnement de capture : simulateur iPhone 17, iOS 27.2 (17 novembre et 21 décembre 2026). Il ne s’agit ni de binaires de l’App Store ni de captures sur un iPhone physique. La dictée par appui prolongé et l’action **Transcrire** des messages vocaux nécessitent iOS 26 ou une version plus récente et un modèle vocal pris en charge ; l’application elle-même prend toujours en charge iOS 18.
- Vérifications manquantes : transcription vocale en direct, tests sur appareil physique et sur la version de l’App Store, association d’appareils, mises à niveau vers le chiffrement résistant au quantique, distribution des messages entre appareils, notifications push, récupération et modération. Les notifications et le partage de diagnostic étaient désactivés pendant la capture. Le profil synthétique et le groupe d’un seul membre restent dans l’application de production locale ; le nettoyage n’a pas été vérifié. L’application de préproduction qui existait déjà n’a pas été touchée. La couverture d’images restante est suivie dans [le ticket 14](https://github.com/marmot-protocol/whitenoise-web/issues/14).

### Android

Nécessite Android 11 ou une version plus récente. Obtenez-la depuis Zapstore (recommandé), Google Play ou GitHub ; voir [Télécharger](/download).

- Dernière version publique : `android-v2026.11.17`.
- Source examinée : version 2026.12.18, build 31, commit `a9e483251263dc3d31e32530527958b93eb4e98f`. Les commandes documentées à partir de la source examinée peuvent être plus récentes que la dernière version publique jusqu’à la publication de la version 2026.12.18.
- Éléments de vérification : examen du code source. Les captures d’écran en anglais ont été réalisées sur un appareil avec des données de test synthétiques à partir de la version de prévisualisation CI de la [pull request 3879](https://github.com/marmot-protocol/whitenoise-android/pull/3879), source `f2e491ccc2350fcc2e5fb0a0fda0d0c70e9a2221`, Android SDK 37. Cette version est antérieure à la version 2026.11.17. Certains écrans ont changé depuis. Lorsque la capture diffère de l’application, le texte du guide suit le code source examiné.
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

### Ordinateur du connecteur d’agent

Le guide de configuration actuel du site liste Mac et Linux. La prise en charge de Windows est inconnue.

## Ce que cela signifie

- Les instructions iOS et Android reposent sur les sources examinées ci-dessus. La source iOS examinée est plus récente que la version de l’App Store. Les captures d’écran iOS couvrent trois versions locales identifiées séparément, dont quatorze captures provenant du build examiné 2026.12.18 (61). Si une commande diffère, comparez la version de votre application avec la version de référence de sa plateforme et mettez l’application à jour lorsqu’une version plus récente est disponible.
- Les instructions Linux reposent sur la source examinée ci-dessus, qui peut inclure des commandes plus récentes que la version publique. L’application Linux utilise un coffre chiffré par mot de passe et possède sa propre procédure de sauvegarde ; les instructions de récupération sur téléphone ne s’appliquent pas à ce coffre.
- Les captures d’écran réalisées sur un appareil utilisent des données de test synthétiques et montrent comment naviguer dans l’application. Elles ne couvrent pas la remise de messages entre appareils réels. D’autres illustrations reprennent les rendus de référence intégrés au projet Android pour la version 2026.11.17. Elles montrent les commandes disponibles sans attester que ces fonctions ont été utilisées sur un appareil.
- Les guides ont été vérifiés par rapport à ces sources et n’ont pas été testés de bout en bout sur chaque version.
- Les essais n’ont pas couvert l’ensemble des combinaisons de versions et de clients.
- Sur Android et dans la source iOS examinée, vous pouvez associer vos appareils pour utiliser le même compte sur chacun ; les discussions compatibles peuvent les ajouter et partager les messages précédents (voir [Appareils associés](/docs/using/devices/android) sur Android et [Appareils](/docs/settings/ios#devices) sur iOS). La synchronisation multi-appareils sur les autres plateformes dépend de la version de référence de chaque plateforme.
- Les connecteurs d’agent s’exécutent sur votre ordinateur Mac ou Linux, séparément de l’application du téléphone.

Pour la source MDK épinglée, la chaîne d’outils Rust et le résultat du test ciblé, voir [Démarrage rapide de la compilation](/docs/build/quickstart).

## Trouver votre version

Sur iPhone, ouvrez Réglages, puis Général, puis Stockage de l’iPhone, et sélectionnez White Noise pour voir la version installée. Sur Android, ouvrez **Paramètres > Aide et assistance > Aide > À propos et licences**. **Version** et **Numéro de build** indiquent ce qui est installé. Comparez-les avec les noms de versions sur GitHub Releases, par exemple `android-v2026.11.17`. Les détails système de l’application White Noise dans Android affichent aussi la version.

Sur Linux, ouvrez **Settings > About** (Paramètres > À propos) et comparez la version avec le tag de version Linux sur GitHub.

## Signaler un problème

Lorsque vous signalez un problème, indiquez votre plateforme et la version de votre système, ainsi que la version et le build de votre application. Retirez d’abord les informations des autres personnes de toutes les captures d’écran. Suivez ensuite [Signaler un problème](/docs/troubleshooting/report-problem).
