# Paramètres iOS

## Disposition des paramètres

Le haut des Paramètres affiche votre profil et jusqu’à trois autres profils connectés, avec un badge +nombre lorsque vous en avez davantage. **Changer de profil** et **Ajouter un profil** s’y trouvent aussi. Le bas de l’écran contient **Supprimer le profil** et **Se déconnecter**, et la version de l’application (White Noise · version) y apparaît également.

<figure><a href="/docs/ios/settings.svg"><img src="/docs/ios/settings.svg" alt="Paramètres iOS montrant le profil synthétique et les principales destinations des paramètres." loading="lazy" width="1206" height="2240" /></a><figcaption class="type-small">Votre profil et Ajouter un profil apparaissent au-dessus des principaux paramètres. Cet exemple a un seul profil connecté. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

## Profils

- **Changer de profil** vous permet de choisir un profil connecté ou d’en ajouter un nouveau.
- **Profil** affiche votre Nom et votre texte À propos, ainsi qu’une Adresse Nostr vérifiée (une adresse du type name@example.com). Touchez **Modifier** pour les changer, puis **Terminé** pour enregistrer. Touchez **Réessayer** si l’enregistrement échoue. Voir [Profils](/docs/using/profiles/ios).
- Touchez votre **carte de profil en haut des Paramètres** pour ouvrir **Partager et se connecter**. **Partager** affiche votre code QR et les actions de partage ; **Se connecter** scanne le code QR du profil d’une autre personne. Ce n’est pas une ligne distincte des Paramètres.
- **Clés du profil** affiche votre `npub` public et les commandes de sauvegarde de la clé privée : **Sauvegarder avec un mot de passe** ou **Sauvegarder sans mot de passe**. Afficher ou copier la clé privée exige une confirmation. Voir [Identité et clés](/docs/settings/identity).
- **Relais** propose les Relais de compte et les Relais de boîte de réception. Voir [Relais](/docs/settings/relays).

## Apparence

| Commande | Effet |
|---|---|
| Thème | Suivre l’apparence de votre appareil, ou utiliser toujours un thème clair ou sombre. |
| Densité | Choisissez un espacement **Compacte**, **Standard** ou **Aérée**. |
| Langue | **Système** suit la langue de votre appareil. Les autres choix modifient White Noise immédiatement. |
| Afficher les aperçus de liens | Affiche le titre et l’image des liens dans les discussions. Charger un aperçu révèle votre adresse IP au site lié et au site qui héberge son image. |
| Maintenir pour dicter | Sous iOS 26 ou version ultérieure, maintenez le doigt sur le champ de message, clavier masqué, et relâchez pour envoyer le texte reconnu. Activé par défaut ; la section **Dictée** affiche aussi l’état du **Modèle vocal** et **Télécharger le modèle vocal** si nécessaire. |

Retour ajoute une nouvelle ligne ; il n’y a pas de commutateur **Return Key Sends** dans cette version. La dictée transcrit la voix sur cet appareil sans enregistrer ni envoyer son audio, mais iOS peut télécharger un modèle vocal depuis Apple. Voir [Dictée par appui prolongé](/docs/using/messages/ios#hold-to-dictate) pour l’annulation, le verrouillage, les langues prises en charge et l’envoi au relâchement.

<figure><a href="/docs/ios/appearance.svg"><img src="/docs/ios/appearance.svg" alt="Paramètres d’apparence avec le thème Système, la densité Standard, la Langue et Afficher les aperçus de liens désactivé." loading="lazy" width="1206" height="2280" /></a><figcaption class="type-small">Choisissez ici le thème, la densité et la langue. Les aperçus de liens sont désactivés ; la section Dictée suit plus bas. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

<figure><a href="/docs/ios/dictation.svg"><img src="/docs/ios/dictation.svg" alt="Paramètres de dictée avec Maintenir pour dicter activé, Modèle vocal Prêt et les instructions : relâcher pour envoyer, glisser vers le haut pour verrouiller ou vers la gauche pour annuler." loading="lazy" width="1206" height="780" /></a><figcaption class="type-small">Apparence inclut Maintenir pour dicter et Modèle vocal sous iOS 26 ou version ultérieure. Prêt est l’état du modèle indiqué par le simulateur, et non une transcription vocale vérifiée. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

## Notifications

| Commande | Effet |
|---|---|
| Notifications locales | Sous **Profil actuel**, crée des notifications de messages sur cet iPhone pour ce profil. Sans Native Push, elles peuvent n’arriver que lorsque White Noise est actif. |
| Native Push | Sous **Profil actuel**, utilise un signal de réveil générique pour vérifier en arrière-plan s’il y a de nouveaux messages. Les détails des messages restent sur cet iPhone. |
| Mentions dans les discussions en sourdine | Vous recevez toujours une notification quand on vous mentionne dans une discussion en sourdine, y compris celles réglées sur Rien. S’applique à tous les profils de cet appareil. |
| Aperçu des notifications | Sous **Tous les profils sur cet appareil**, contrôle la quantité d’informations sur le message qu’affiche une notification. Voir les modes ci-dessous. |

| Mode d’aperçu | Exemple pour un message de discussion de groupe |
|---|---|
| Expéditeur et message | Captain Acorn: Bring emergency snacks. |
| Expéditeur uniquement | Captain Acorn sent a message |
| Générique | Formulation générale qui omet l’expéditeur et le message |

Si les notifications sont désactivées, touchez **Autoriser les notifications** ou **Ouvrir Réglages**, selon ce qui est proposé, et autorisez-les dans les Réglages d’iOS. Les commandes d’aperçu et de mentions nécessitent que les Notifications locales soient activées et autorisées. **Réessayer** sous Native Push relance une configuration push incomplète. Une section Développeur apparaît lorsque les Outils de développement sont activés. Voir [Notifications](/docs/using/notifications/ios).

## Utilisation des données

- **Téléchargement automatique** : réglez Photos, Audio, Vidéos et Fichiers sur **Jamais**, **Wi-Fi uniquement** ou **Wi-Fi et données cellulaires**. Wi-Fi uniquement exclut les points d’accès personnels et le mode Données réduites. **Réinitialiser les réglages de téléchargement automatique** apparaît après la modification des valeurs par défaut.
- **Charger automatiquement les GIF distants** : lorsqu’il est activé, l’ouverture d’une conversation peut indiquer à GIPHY votre adresse IP et quel GIF a été demandé. Lorsqu’il est désactivé, les GIF reçus ne se chargent que lorsque vous les touchez.
- **Qualité des médias envoyés** : choisissez **Standard** ou **Élevée** pour **Photos et messages vocaux**. Les métadonnées d’identification des photos sont supprimées aux deux niveaux. Les vidéos sont envoyées telles quelles ; vérifiez vous-même qu’elles ne contiennent pas de détails d’identification.

La version examinée ne propose plus l’ancien écran de paramètres **Stockage des téléchargements**.

## Gérer le stockage

**Gérer le stockage** montre ce que ce profil conserve sur cet appareil sous **Stockage utilisé**. Les autres profils sont comptés séparément.

- **Conserver les médias** : conservez les pièces jointes **Toujours**, ou pendant **1 an**, **6 mois** ou **30 jours**. Une période plus courte supprime les pièces jointes plus anciennes tout de suite, puis au fil du temps.
- **Cache** : **Vider le cache** supprime les photos de profil et de groupe téléchargées. Elles se téléchargent de nouveau lorsque vous en avez besoin.
- **Libérer de l’espace** : **Pièces jointes les plus volumineuses** liste les pièces jointes par taille, et **Supprimer les anciennes pièces jointes** supprime les pièces jointes plus anciennes que l’âge que vous choisissez. Ouvrez une discussion sous **Discussions** pour toucher **Supprimer toutes les pièces jointes** ou supprimer les plus anciennes pour cette discussion uniquement. Balayez une pièce jointe vers la gauche pour la supprimer.

Les pièces jointes restent visibles dans les messages après la suppression des fichiers téléchargés. Vous pouvez les télécharger de nouveau tant qu’elles sont encore disponibles.

Voir [Médias](/docs/using/media/ios).

## Confidentialité et sécurité

| Commande | Effet |
|---|---|
| Masquer le contenu sensible | Masque le contenu de l’application dans le sélecteur d’applications, et pendant que iOS détecte un enregistrement ou un partage d’écran. Les captures d’écran ordinaires fonctionnent toujours. |
| Exiger Face ID / Touch ID / Optic ID / le code | Verrouille White Noise lorsque vous la quittez. Le libellé du commutateur nomme la méthode disponible, et le code de votre appareil fonctionne lorsque l’authentification biométrique n’est pas disponible. Définissez d’abord un code sur l’appareil. |
| Verrouillage automatique | Apparaît lorsque le verrouillage est activé. Choisissez immédiatement, après 1 minute, après 5 minutes ou après 15 minutes. |
| Diagnostic et améliorations | Affiche un résumé de votre choix de partage et ouvre les commandes de diagnostic. Voir [Diagnostic iOS](/docs/settings/ios/diagnostics). |
| Utilisateurs bloqués | Liste les personnes que vous avez bloquées. Voir ci-dessous. |
| Effacer les données de l’app | Déconnecte tous les profils et supprime toutes les données de White Noise de cet iPhone. |
| Politique de confidentialité | Ouvre la politique de confidentialité de White Noise. |

> **Avertissement :** Effacer les données de l’app est définitif. Cela supprime tous les profils et l’ensemble des discussions, médias, brouillons, clés et réglages locaux de cet iPhone. Pour continuer, vous devez saisir exactement trois mots de confirmation. Sauvegardez d’abord la clé privée de chaque profil. Avant d’effacer, suivez [Importer une sauvegarde chiffrée](/docs/settings/identity#encrypted-backup-import) et vérifiez que vous pouvez récupérer chaque clé. Si l’effacement s’arrête en cours de route, notez l’erreur. N’utilisez une action de nouvelle tentative ou de récupération que si l’application en propose une ; sinon, contactez l’assistance avant de supprimer l’application ou de réessayer.

**Utilisateurs bloqués** : bloquer une personne masque ses messages et vous empêche de lui écrire dans les discussions directes, et l’historique existant est conservé. Si vous débloquez quelqu’un, ses messages réapparaissent et vous pouvez de nouveau lui écrire. Lorsque vous bloquez quelqu’un depuis son profil, **Bloquer et signaler** prévient aussi l’équipe de White Noise. Voir [Confidentialité](/docs/using/privacy/ios).

## Agents IA

Votre agent s’exécute sur votre propre machine ou serveur sous la forme d’un compte Marmot distinct, et vous discutez avec lui ici comme avec n’importe quel contact. L’écran comporte une liste de **Connecteurs** et une **Configuration manuelle**. La **Documentation du connecteur d'agent** s’y trouve aussi. Chaque invite inclut votre npub, qui est votre clé publique, et votre clé privée ne figure dans aucune invite. L’agent doit expliquer le connecteur et demander votre accord avant d’installer quoi que ce soit. N’utilisez qu’un agent que vous exécutez vous-même et en qui vous avez confiance.

## Assistance et dons

- **Contacter l’assistance** ouvre votre discussion avec l’assistance White Noise. En cas d’échec, touchez **Réessayer**.
- **Faire un don** soutient l’Internet Privacy Foundation (IPF). Vous pouvez donner **Une fois** ou **Mensuel**. L’écran peut afficher l’activité de facturation récente, tous les Paiements, les factures et **Gérer le don mensuel**, et il vous indique lorsque Apple Pay n’est pas disponible. Si l’accès à l’historique des dons n’est plus disponible sur cet appareil, un nouveau don ne restaurera pas les paiements antérieurs.

## Outils de développement

Les **Outils de développement** servent uniquement au développement et aux tests. Le commutateur **Outils de développement** active des outils techniques pour ce profil.

- **Démonstration pour l’examen de l’app** crée Johnny Appleseed comme second profil et publie de véritables événements de profil, de KeyPackage, de groupe et de message via vos relais. **Effacer la configuration enregistrée de la démonstration** laisse en place les profils et les événements déjà publiés.
- **Debug Mode** ajoute des détails techniques aux conversations. **Debug Events** et **Diagnostics de démarrage** sont aussi listés ici.
- **Paquets de clés** et **Groupes en quarantaine** se trouvent aussi ici. Dans Groupes en quarantaine, **Réessayer la récupération** conserve votre historique et la validation en place, et votre appartenance au groupe reste la même.
- **Journaux de diagnostic** vous permet d’exporter les journaux d’audit. Voir [Diagnostic iOS](/docs/settings/ios/diagnostics).

## Se déconnecter et supprimer le profil

Les deux actions se trouvent en bas de l’écran principal des Paramètres et s’appliquent au profil actif.

- **Se déconnecter** ouvre une fenêtre. Avec **Effacer les données locales** désactivé, votre profil et vos discussions restent sur cet appareil ; touchez **Se déconnecter**. Avec cette option activée, les discussions, les médias et la clé secrète de ce profil sont effacés de cet appareil, et vous quittez vos groupes. Saisissez le nom du profil sous **Nom du profil**, puis touchez **Se déconnecter et supprimer les données**. Si la déconnexion échoue, la fenêtre indique « Impossible de se déconnecter. Réessayez. »
- **Supprimer le profil** vous déconnecte et supprime définitivement de cet appareil les discussions, les médias, les brouillons, la clé secrète et les réglages locaux de ce profil. Vous quittez vos groupes, et vos autres profils ne sont pas affectés. Saisissez le nom du profil sous **Nom du profil** pour activer le bouton. En cas d’échec, l’écran indique « Impossible d’effacer le profil ».

Les copies de messages et d’informations de profil détenues par d’autres personnes ou par des relais indépendants peuvent subsister. Le nettoyage peut prendre jusqu’à une minute : gardez White Noise ouvert jusqu’à la fin. Consultez **Détails du nettoyage** si une partie du nettoyage n’a pas pu aboutir. Si d’autres profils sont connectés, choisissez-en un pour continuer ; sinon, utilisez **Se connecter**. Un profil enregistré sous **Prêt à se connecter** a toujours besoin de sa clé privée.

Lisez [Identité et clés](/docs/settings/identity) avant d’utiliser l’une ou l’autre.

## En quoi iOS diffère d’Android

| Sujet | iOS | Android |
|---|---|---|
| Thème | Appareil, clair ou sombre | Ajoute AMOLED, la couleur d’action et les couleurs des bulles |
| Touche Entrée | Retour ajoute une nouvelle ligne | Choix du comportement de la touche Entrée, et Maj+Entrée ajoute toujours une nouvelle ligne |
| Dictée | Maintenez le champ de message sous iOS 26+ ; commutateur et état du modèle dans Apparence | Paramètres de dictée distincts |
| Emojis personnalisés et autocollants | Menu **+** de la zone de saisie, avec des ensembles d’emojis et des packs d’autocollants | Commandes et paramètres distincts |
| Dossiers, lecture à voix haute et traduction | Aucun paramètre correspondant sur iOS | Écrans de paramètres distincts |
| Confidentialité de l’écran | Masquer le contenu sensible, et les captures d’écran fonctionnent toujours | La sécurité de l’écran bloque les captures d’écran |
| Verrouillage de l’app | Face ID/Touch ID/code, avec délai de verrouillage automatique | Verrouillage d’écran de l’appareil, avec verrouillage automatique |
| Suppression des données | Se déconnecter (avec Effacer les données locales en option) et Supprimer le profil dans les Paramètres, Effacer les données de l’app dans Confidentialité et sécurité | Se déconnecter et Se déconnecter & effacer dans Clés du profil |
| Signalement de bugs | Contacter l’assistance | Signaler un bug (GitHub public) et Contacter l’assistance |
| Dons | Unique ou mensuel dans l’application | Ouvre une page de dons |
