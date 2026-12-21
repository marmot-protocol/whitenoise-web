# Diagnostic Android et journaux locaux

White Noise pour Android propose deux options de partage facultatives, et les deux s’appliquent à tous les profils de l’appareil. Aucun envoi ne démarre avant que vous activiez le partage. Vous pouvez à tout moment consulter, exporter ou effacer les journaux de diagnostic stockés sur l’appareil. Voir la [politique de confidentialité](/privacy).

## Ouvrir les commandes

1. Ouvrez **Paramètres > Confidentialité et sécurité**.
2. Touchez **Diagnostic et améliorations**. La valeur de la ligne affiche Activé, Utilisation, Journaux ou Désactivé. L’écran s’ouvre sur **Partager les données d’utilisation et de télémétrie** et **Partager les journaux de diagnostic des groupes**, puis **Envoi des journaux d’audit** et **Journaux de diagnostic stockés**.

Si l’écran affiche **Impossible de charger ou d’enregistrer les réglages.**, touchez **Réessayer**. S’il affiche **Le partage d’usage inclut désormais l’activité des fonctions. Relisez-le et choisissez à nouveau.**, relisez les informations sur le partage et faites de nouveau votre choix.

## Quand White Noise pose la question pour la première fois

Après une nouvelle installation, White Noise conserve les journaux de diagnostic uniquement sur cet appareil, sans les envoyer. Dès que vous avez une discussion ou après environ cinq minutes d’utilisation, la liste des discussions affiche **Aidez-nous à corriger les bugs plus vite**.

- **Vérifier et partager** ouvre **Aidez à améliorer White Noise**, qui propose **Partager les données d’utilisation** et **Partager les journaux de diagnostic**. Sous chaque option, **Détails** indique ce qu’elle partage. Activer **Partager les journaux de diagnostic** peut aussi envoyer les journaux admissibles déjà présents sur l’appareil. Chaque option prend effet sans autre confirmation.
- **Non merci** laisse les deux options désactivées et efface les journaux conservés depuis la configuration.

Si vous fermez le panneau sans rien partager ou laissez la question sans réponse pendant 24 heures, l’enregistrement s’arrête aussi et ces journaux sont effacés. Les données d’utilisation sont collectées à partir du moment où vous activez leur partage.

## Partager les données d’utilisation et de télémétrie

**Partager les données d’utilisation et de télémétrie** partage l’utilisation des fonctionnalités et les performances pour tous les profils de cet appareil. Les données comprennent un identifiant de session temporaire et un identifiant d’installation que vous pouvez réinitialiser, et elles n’incluent ni identifiants de compte ni identifiants de groupe.

## Partager les journaux de diagnostic des groupes

Lorsque vous l’activez, White Noise enregistre des journaux de diagnostic des groupes pour chaque profil de cet appareil et les envoie au collecteur d’audit de White Noise, exploité par l’Internet Privacy Foundation.

> **Avant de l’activer :** Les journaux déjà stockés sur cet appareil peuvent aussi être envoyés. Les journaux peuvent inclure des identifiants de groupe et de message, des adresses de relais, des horodatages, des références de compte pseudonymes, un identifiant d’installation, le modèle de votre appareil et la version de l’application, les membres étant désignés par des références hachées. Le contenu des messages, les noms de profil, les noms de groupe et les clés privées sont exclus.

1. Activez **Partager les journaux de diagnostic des groupes**.
2. Lisez la confirmation, puis touchez **Activer le partage automatique**, ou touchez **Annuler** pour laisser le partage désactivé.

Si les détails du partage changent, l’application affiche **Les détails du partage ont changé. Relisez-les avant de réactiver les journaux.**

## Conservation et désactivation du partage

Les serveurs de White Noise suppriment les journaux de diagnostic des groupes après 30 jours, la télémétrie après 90 jours et les statistiques produit après 180 jours. Lorsque vous désactivez le partage, l’enregistrement et les nouveaux envois s’arrêtent, même si un envoi déjà en cours peut se terminer. Les journaux de cet appareil restent jusqu’à ce que vous les effaciez, et les copies déjà envoyées suivent les durées de conservation ci-dessus.

## Messages d’état

| État | Signification |
|---|---|
| Prêt à partager | Le partage est configuré. |
| Consentement requis | Une autorisation est d’abord nécessaire. |
| Non configuré, Indisponible dans cette version | Le partage est désactivé dans cette version. |
| Configuration refusée | La configuration a été refusée. |
| Non chargé | L’état n’a pas encore été chargé. |
| Impossible de charger ou d’enregistrer les réglages. | Touchez **Réessayer**. |

## Envoi des journaux d’audit

<figure><a href="/docs/android/audit-delivery.svg"><img src="/docs/android/audit-delivery.svg" alt="Envoi des journaux d’audit en pause après une réponse HTTP 403, dernière vérification réussie Jamais, 8,2 ko en attente d’envoi, avec Reprendre l’envoi et Actualiser." loading="lazy" width="360" height="325" /></a><figcaption class="type-small">L’envoi des journaux d’audit indique si les envois sont en pause, la dernière vérification réussie et la quantité de données en attente. Reprendre l’envoi relance les envois en pause. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

**Envoi des journaux d’audit** indique si les journaux de groupe parviennent au collecteur : Désactivé, Non configuré, Actif, Nouvelle tentative automatique, En pause, Statut indisponible ou Chargement. Il ajoute le code HTTP lorsqu’il y en a un.

- **Dernière vérification réussie** affiche une date et une heure, ou **Jamais**. Elle est masquée tant que l’envoi est Désactivé ou Non configuré.
- **En attente d’envoi** affiche la quantité de données stockées en attente, s’il y en a.
- **Reprendre l’envoi** n’apparaît que lorsque l’envoi est En pause. S’il échoue, l’application affiche **Impossible de reprendre l’envoi**.
- **Actualiser** vérifie de nouveau l’état, sauf si l’envoi est Désactivé.

**Conserver les journaux d’audit pendant** définit combien de temps cet appareil conserve les journaux d’audit : 1, 3, 7, 14 ou 30 jours, ou la valeur déjà enregistrée. Cela fonctionne que le partage soit activé ou non. Une durée plus courte supprime définitivement les journaux plus anciens de cet appareil, y compris ceux qui attendent encore d’être envoyés ; l’application demande donc une confirmation avec **Supprimer les anciens journaux** sous **Supprimer les anciens journaux d’audit ?**.

## Exporter les journaux stockés

Pour n’exporter que certains fichiers, touchez **Choisir les fichiers d’audit**, sélectionnez les fichiers et touchez **Exporter**. S’il n’y a rien à exporter, l’application indique **Aucun journal de diagnostic à exporter**.

Pour tout exporter :

1. Sous **Journaux de diagnostic stockés**, touchez **Exporter les journaux de diagnostic**.
2. Lisez l’avertissement indiquant que les journaux contiennent des identifiants techniques et des détails d’activité, puis touchez **Continuer**.
3. Choisissez **Enregistrer sur l'appareil** ou **Partager**.

Les journaux sont regroupés dans un seul fichier .zip. Ne le partagez qu’avec une personne de confiance. Si la préparation ou l’enregistrement échoue, l’application affiche une erreur et vous pouvez réessayer.

## Effacer les journaux stockés

1. Touchez **Effacer les journaux de diagnostic**.
2. Confirmez avec **Effacer les journaux**.

La boîte de dialogue **Effacer les journaux de diagnostic ?** avertit que cela supprime définitivement de cet appareil les journaux de diagnostic de tous les profils. Vos réglages de partage restent tels quels, et les copies déjà envoyées restent sur les serveurs.

## Diagnostic pour développeurs

Activez le **Mode développeur** dans **Paramètres > Aide et assistance > Outils de développement**, puis ouvrez **Diagnostic**. Son menu **Actions** propose **État et performances** (Relay Health, Durée d’exécution et Journaux de performances), **Envoyer à soi-même** et **Effacer**, et l’écran liste les Événements. **Envoyer à soi-même** lance un test d’envoi. Il crée un groupe temporaire, y envoie un message de test et l’archive.

Les **Journaux de performances** collectent pendant une durée limitée des mesures de durée qui préservent la confidentialité sur cet appareil, et s’arrêtent après 30 minutes ou au redémarrage de White Noise. **Copier les journaux de performances** copie les événements de la session en cours ou de la plus récente, et cette session est aussi incluse dans votre prochain export des journaux stockés.

## Signaler un problème

**Paramètres > Aide et assistance > Aide > Signaler un bug** ouvre un écran de vérification indiquant qu’aucun fichier n’est joint, puis un formulaire GitHub public et vide. Tout ajout y devient public. Si vous joignez des journaux, exportez-les d’abord et retirez ce que vous souhaitez garder privé. Vous pouvez aussi toucher **Discutez avec l’équipe de White Noise** dans **Aide et assistance**, puis **Démarrer la discussion** sur **Assistance White Noise**. L’option apparaît uniquement lorsqu’un profil est actif, et ce profil doit d’abord avoir publié un relais de réception. Consultez [Signaler un problème](/docs/troubleshooting/report-problem).
