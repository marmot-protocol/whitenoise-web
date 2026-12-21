# Diagnostic macOS et journaux locaux

White Noise pour macOS propose deux réglages de partage facultatifs, qui s’appliquent tous deux à chaque compte de ce Mac. Les envois ne commencent qu’une fois le partage activé. Vous pouvez aussi choisir combien de temps les journaux restent sur votre Mac, les effacer et exporter les journaux d’audit. Voir la [politique de confidentialité](/privacy).

Ce guide s’appuie sur le [code source macOS examiné](/docs/compatibility#macos).

À la première ouverture de la liste des discussions, le panneau **Aidez-nous à améliorer White Noise** propose les deux mêmes réglages. Ils sont désactivés au départ. Si vous fermez le panneau sans en activer un, l’application enregistre les deux comme désactivés. Vous pouvez les modifier plus tard.

<figure><a href="/docs/macos/diagnostics-consent.svg"><img src="/docs/macos/diagnostics-consent.svg" alt="Panneau Aidez-nous à améliorer White Noise dans White Noise pour macOS avec les deux commutateurs de partage facultatifs désactivés." loading="lazy" width="1040" height="700" /></a><figcaption class="type-small">Le panneau de premier lancement Aidez-nous à améliorer White Noise avec les deux choix de partage désactivés par défaut. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

## Ouvrir les commandes

Ouvrez les Paramètres, puis **Confidentialité et sécurité**. Les réglages de partage se trouvent sous **Diagnostic et améliorations**.

## Ce que partage chaque réglage

| Réglage | Ce qui est envoyé |
|---|---|
| Partager les données d’utilisation et de télémétrie | Le nombre d’utilisations des fonctionnalités et des mesures de performance de l’application. Les données d’utilisation utilisent des identifiants de session temporaires, et la télémétrie un identifiant d’installation qui peut être réinitialisé. Aucune des deux n’inclut d’identifiant de compte ou de groupe. |
| Partager les journaux de diagnostic des groupes | Des journaux techniques qui incluent des identifiants de groupe et de message, des horodatages et les changements dans la composition des groupes. Les membres sont uniquement identifiés par des références hachées. Ils ne contiennent jamais le contenu des messages, les noms de profil, les noms de groupe ni les clés privées. |

> **Avant d’activer le partage des journaux :** les journaux déjà conservés sur ce Mac peuvent aussi être envoyés.

Lorsque le partage des données d’utilisation est activé, **Utilisation** et **Télémétrie** indiquent si chacun peut envoyer des données, par exemple **Prêt à partager** ou **Non configuré**.

Les serveurs de White Noise suppriment les journaux de diagnostic des groupes après 30 jours, la télémétrie après 90 jours et les statistiques produit après 180 jours. Désactiver le partage arrête tout nouvel enregistrement et tout nouvel envoi automatique, même si un lot déjà en cours d’envoi peut se terminer. Cela ne supprime pas les données déjà conservées sur ce Mac ni sur les serveurs.

## Journaux conservés

**Journaux de diagnostic conservés** indique la quantité conservée **Sur ce Mac**, ou **Aucun journal conservé sur ce Mac**.

- **Envoyer maintenant** envoie les journaux conservés sans attendre le prochain envoi automatique.
- **Effacer les journaux…** ouvre **Effacer les journaux de diagnostic ?**. Cliquez sur **Effacer les journaux** pour supprimer définitivement de ce Mac toute l’activité de diagnostic enregistrée. Votre réglage de partage ne change pas, et les copies déjà envoyées restent sur les serveurs.

Sous **Conservation des journaux**, **Conserver les journaux pendant** définit le nombre de jours pendant lesquels les journaux restent sur ce Mac, et **Limite de stockage par compte** plafonne l’espace qu’ils occupent. Les journaux sont supprimés automatiquement à la fin de la durée de conservation. Si la limite de stockage est dépassée, les journaux les plus anciens déjà envoyés ou sans destination d’envoi sont supprimés en premier. Les journaux en attente d’envoi restent sur le Mac jusqu’à la fin de leur durée de conservation.

## Exporter les journaux d’audit

1. Ouvrez les Paramètres, puis **Outils de développement**, et activez le **Mode développeur**.
2. Sous **Fichiers de journal d’audit**, cliquez sur **Exporter…** à côté d’un fichier et choisissez où l’enregistrer.

Les journaux peuvent inclure des identifiants de groupe et de message. Vérifiez un export avant de l’envoyer, et ne le partagez qu’avec une personne de confiance.

## Autres outils

Lorsque le **Mode développeur** est activé, **Outils de développement** indique aussi où White Noise conserve ses données sur ce Mac, avec **Afficher dans le Finder**, et propose les pages **Paquets de clés** et **Groupes en quarantaine**. **Paquets de clés** affiche les paquets de clés actifs dans **Actuel sur ce Mac**, **Autres KeyPackages sur les relais** (indiqués comme **Résistant au quantique** ou **Classique**) et **Historique des événements des relais**, avec **Actualiser** pour interroger vos relais. Un groupe est mis en quarantaine lorsque White Noise ne peut pas charger en toute sécurité son état de chiffrement enregistré sur ce Mac. **Réessayer la récupération** fait une nouvelle tentative sans supprimer l’historique ni rejoindre à nouveau le groupe.

## Signaler un problème

Dans les Paramètres, ouvrez **Assistance** et cliquez sur **Démarrer la discussion** ou **Ouvrir la discussion** pour poser une question ou signaler un problème. Décrivez ce qui s’est passé avant d’envoyer des journaux. Voir [Signaler un problème](/docs/troubleshooting/report-problem).
