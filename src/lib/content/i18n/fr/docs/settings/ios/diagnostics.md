# Diagnostic iOS et journaux locaux

White Noise pour iOS propose deux réglages de partage facultatifs, et les deux s’appliquent à tous les profils de l’appareil. Aucun envoi ne démarre avant que vous activiez le partage. Vous pouvez aussi choisir combien de temps les journaux restent sur votre iPhone, les effacer et exporter les journaux d’audit. Voir la [politique de confidentialité](/privacy).

Tant qu’aucun choix n’est enregistré, le panneau **Aidez à améliorer White Noise** s’affiche une seule fois dans la liste des discussions et présente les deux mêmes réglages. Ils sont désactivés par défaut. Si vous touchez **Terminé** sans les modifier, le partage reste désactivé. Vous pourrez les modifier plus tard.

## Ouvrir les commandes

Ouvrez **Paramètres > Confidentialité et sécurité** et, sous **Diagnostic**, touchez **Diagnostic et améliorations**. La ligne affiche un résumé de votre choix actuel.

<figure><a href="/docs/ios/diagnostics.svg"><img src="/docs/ios/diagnostics.svg" alt="Diagnostic et améliorations avec les deux options de partage désactivées, Conserver les journaux réglé sur 30 jours et aucun journal de diagnostic stocké." loading="lazy" width="1206" height="1600" /></a><figcaption class="type-small">Les deux choix de partage sont désactivés. Conserver les journaux est réglé sur 30 jours ; aucun journal de diagnostic n’est stocké dans cet exemple. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

## Ce que partage chaque réglage

| Réglage | Ce qui est envoyé |
|---|---|
| Partager les données d’utilisation et de télémétrie | Compteurs d’utilisation des fonctionnalités et mesures de performance de l’application. Les données d’utilisation utilisent des identifiants de session temporaires, et la télémétrie utilise un identifiant d’installation que vous pouvez réinitialiser. Les identifiants de compte et de groupe sont exclus. |
| Partager les journaux de diagnostic des groupes | Journaux techniques pouvant inclure des identifiants de groupe et de message, des horodatages et des changements de membres, les membres étant désignés par des références hachées. Le contenu des messages, les noms de profil, les noms de groupe et les clés privées sont exclus. |

> **Avant d’activer le partage des journaux :** Les journaux déjà stockés sur cet appareil peuvent aussi être envoyés.

Les serveurs de White Noise suppriment les journaux de diagnostic des groupes après 30 jours, la télémétrie après 90 jours et les statistiques produit après 180 jours. Désactiver le partage arrête l’enregistrement et les nouveaux envois automatiques, même si un lot déjà en cours d’envoi peut se terminer. Les journaux stockés sur cet appareil suivent **Conserver les journaux**, ou vous pouvez les effacer plus tôt. Les données envoyées suivent les durées de conservation des serveurs ci-dessus.

## Effacer les journaux stockés

Sous **Journaux de diagnostic stockés**, **Conserver les journaux** définit combien de temps les journaux restent sur cet iPhone : 1, 3, 7, 14 ou 30 jours. Les journaux plus anciens sont supprimés de cet appareil, y compris ceux qui n’ont pas encore été envoyés. Une durée plus longue s’applique immédiatement. Pour une durée plus courte, White Noise demande **Supprimer les journaux plus anciens ?** ; touchez **Supprimer les journaux plus anciens** pour confirmer.

Pour tout supprimer :

1. Sous **Journaux de diagnostic stockés**, touchez **Effacer les journaux de diagnostic**. Le bouton n’apparaît que lorsque des journaux sont stockés.
2. Confirmez avec **Effacer les journaux**.

Cela supprime définitivement de cet iPhone l’activité de diagnostic enregistrée pour tous les profils. Les copies déjà envoyées restent sur les serveurs, et l’enregistrement et les envois automatiques continuent tant que le partage est activé.

## Exporter les journaux d’audit

Vous pouvez exporter les journaux d’audit depuis les Outils de développement.

1. Ouvrez **Paramètres > Outils de développement** et activez **Outils de développement**.
2. Sous **Journaux de diagnostic**, touchez **Exporter les derniers journaux d’audit**, puis choisissez **Dernières 24 heures**, **Dernières 48 heures** ou **Dernières 72 heures**. White Noise regroupe les journaux modifiés pendant cette période dans un seul fichier .zip que vous enregistrez avec Fichiers.
3. Pour exporter un seul journal, touchez sa ligne et choisissez **Partager** ou **Enregistrer dans Fichiers**.

Les exports conservent le JSONL d’origine complet, y compris les détails des événements, et les journaux peuvent inclure des identifiants de groupe et de message. Vérifiez un export avant de l’envoyer, et ne le partagez qu’avec une personne de confiance. Lorsque la liste des journaux est vide, l’écran indique Il n’y a aucun journal.

## Autres outils

Lorsque les **Outils de développement** sont activés, le **Mode débogage des discussions** ajoute des détails techniques de conversation, et **Paquets de clés** et **Diagnostics de démarrage** affichent des informations techniques pour les tests. **Simulate Lockdown Mode** (Simuler le mode Isolement) applique sur cet appareil, pour les tests, les réglages par défaut du [mode Isolement](/docs/using/privacy/ios#lockdown-mode) pour les médias, les avatars, les aperçus de liens et les GIF. **Envoi des journaux** indique l’état des envois de journaux de ce profil. Si l’envoi est en pause, **Reprendre l’envoi** réessaie. **Utilisation et diagnostic** propose une action **Actualiser** qui recharge votre choix de partage.

## Signaler un problème

Utilisez **Contacter l’assistance** dans les Paramètres pour poser une question ou signaler un problème. Décrivez ce qui s’est passé avant d’envoyer des journaux. Voir [Signaler un problème](/docs/troubleshooting/report-problem).
