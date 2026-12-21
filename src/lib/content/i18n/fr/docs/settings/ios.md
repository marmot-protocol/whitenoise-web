# Paramètres iOS

## Disposition des paramètres

Votre carte de profil se trouve en haut des Paramètres. Touchez la carte ou l’icône de code QR à côté pour ouvrir **Partager et se connecter**. Un badge de cadenas apparaît à côté de la carte lorsque cet appareil est prêt pour les discussions à chiffrement résistant au quantique. Touchez le badge pour afficher une courte note qui l’indique. Voir [Chiffrement résistant au quantique](/docs/using/groups/ios#quantum-safe-encryption).

Sous la carte, **Ajouter un profil** apparaît lorsqu’un seul profil est connecté. Avec plusieurs profils, **Changer de profil** affiche jusqu’à trois de vos autres profils, avec un badge +nombre lorsque vous en avez davantage.

Les autres lignes sont réparties en quatre groupes :

1. **Profil**, **Clés du profil** et **Appareils**
2. **Notifications** et **Apparence**
3. **Confidentialité et sécurité**, **Data & Storage** (Données et stockage), **Relais** et **Agents IA**
4. **Contacter l’assistance**, **Faire un don** et **Outils de développement**

**Supprimer le profil** et **Se déconnecter** se trouvent en bas, suivis de la version de l’application (White Noise · version). Sur iPad, les Paramètres s’ouvrent dans la barre latérale, et **Partager et se connecter** et **Appareils** s’ouvrent dans la zone principale.

<figure><a href="/docs/ios/settings.svg"><img src="/docs/ios/settings.svg" alt="Paramètres iOS montrant le profil synthétique avec le badge Résistant au quantique et les paramètres regroupés, dont Appareils, Data &amp; Storage et Agents IA." loading="lazy" width="1206" height="2420" /></a><figcaption class="type-small">Paramètres regroupés par commandes de compte et d’application, avec le badge Résistant au quantique à côté du profil synthétique. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

## Profils

- **Changer de profil** vous permet de choisir un profil connecté ou d’en ajouter un nouveau.
- **Profil** affiche votre Nom et votre texte À propos, ainsi qu’une Adresse Nostr vérifiée (une adresse du type name@example.com). Touchez **Modifier** pour les changer, puis **Terminé** pour enregistrer. Touchez **Réessayer** si l’enregistrement échoue. Voir [Profils](/docs/using/profiles/ios).
- Touchez votre **carte de profil en haut des Paramètres**, ou l’icône de code QR à côté, pour ouvrir **Partager et se connecter**. **Partager** affiche votre code QR et les actions de partage ; **Se connecter** scanne le code QR du profil d’une autre personne. Ce n’est pas une ligne distincte des Paramètres.
- **Clés du profil** affiche votre `npub` public et les commandes de sauvegarde de la clé privée : **Sauvegarder avec un mot de passe** ou **Sauvegarder sans mot de passe**. Afficher ou copier la clé privée exige une confirmation. Voir [Identité et clés](/docs/settings/identity).
- **Appareils** liste les appareils associés à ce profil et permet d’en associer de nouveaux. Voir [Appareils](#devices).
- **Relais** propose les Relais de compte et les Relais de boîte de réception. Voir [Relais](/docs/settings/relays).

## Appareils

Un appareil associé reçoit vos discussions et peut lire et envoyer des messages en votre nom. N’associez qu’un appareil que vous configurez vous-même et que vous avez devant vous. White Noise ne vous contacte jamais pour vous demander d’associer un appareil ou de comparer des emojis : si quelqu’un vous demande l’un ou l’autre, c’est une arnaque.

Ouvrez **Paramètres > Appareils**. **Cet appareil** apparaît en premier, puis **Vos autres appareils**. Chaque ligne affiche le nom de l’appareil, l’application, sa dernière activité et un éventuel état, comme **Inactif** ou **Inactif depuis 30 jours**. Si cet appareil n’est pas encore associé, l’écran indique **Cet appareil n’est associé à aucun autre appareil.**

<figure><a href="/docs/ios/devices.svg"><img src="/docs/ios/devices.svg" alt="Paramètres Appareils montrant Ajouter un nouvel appareil, Associer à un autre appareil, Connexions à examiner et Device Group Repair." loading="lazy" width="1206" height="2200" /></a><figcaption class="type-small">Appareils affiche les actions d’association, Connexions à examiner et Device Group Repair. Aucun appareil n’a été associé pendant la capture. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

### Associer un nouvel appareil

Les deux appareils doivent disposer d’une version à jour de White Noise et être en ligne. L’appareil qui contient déjà vos discussions doit avoir un code, sinon il ne peut pas afficher les emojis. Un profil peut compter jusqu’à 20 appareils.

1. Sur le nouvel appareil, installez White Noise et connectez-vous avec la clé privée de ce profil. Si le nouvel appareil en est encore à la première configuration, il propose de l’associer tout de suite ; voir [Associer cet iPhone](/docs/get-started/install/ios#link-this-iphone) et reprenez à l’étape 3.
2. Sur le nouvel appareil, ouvrez **Paramètres > Appareils**, touchez **Associer à un autre appareil**, puis **Commencer l’association**. La demande expire au bout de 10 minutes.
3. Sur l’appareil qui contient vos discussions, touchez la bannière **Un appareil souhaite être associé** dans la liste des discussions, ou la demande sous **Demandes d’association** dans **Paramètres > Appareils**.
4. **Avez-vous lancé cette demande ?** vous demande de confirmer que vous avez lancé l’association et que le nouvel appareil est devant vous. Si c’est bien le cas, touchez **Le nouvel appareil est avec moi**. Ce bouton devient disponible au bout de quelques secondes, ou après une attente plus longue si vous êtes en communication téléphonique.
5. Touchez le bouton qui affiche les emojis et authentifiez-vous avec Face ID, Touch ID ou votre code.
6. Vérifiez que les deux appareils affichent les mêmes emojis, dans le même ordre. Sur le nouvel appareil, touchez **Ils correspondent**.
7. Sur l’appareil qui contient vos discussions, vous pouvez modifier le nom du nouvel appareil ainsi que les commutateurs **Ajouter à toutes mes discussions** et **Transférer l’historique des discussions**. Les deux sont activés par défaut. Confirmez ensuite que les emojis correspondent pour associer l’appareil.

Le nouvel appareil affiche alors **Appareil associé**, et vous pouvez l’y nommer avec **Enregistrer le nom**. Les discussions y apparaissent à mesure que votre autre appareil l’y ajoute. Les discussions qui nécessitent une mise à jour s’activent dès que tous leurs participants ont mis à jour White Noise. Voir [Appareils associés dans une discussion](/docs/using/groups/ios#linked-devices-in-a-chat).

**Ajouter un nouvel appareil** dans **Paramètres > Appareils** affiche ces étapes sur l’appareil qui contient vos discussions et attend la demande. Si cet appareil est déjà associé à d’autres, l’associer à un autre appareil le fait passer dans la liste de cet appareil.

Si les emojis diffèrent, touchez **Ils ne correspondent pas**. Les appareils ne sont pas associés. Si vous ne vous attendiez pas à des emojis différents, quelqu’un d’autre a peut-être votre clé privée.

Si vous n’avez pas lancé de demande, ou si quelqu’un vous a demandé de l’approuver, touchez **Je n’ai pas lancé cette demande** ou **Quelqu’un m’a demandé de le faire**. White Noise arrête l’association et signale cette connexion comme n’étant pas de vous.

Si plusieurs appareils demandent à être associés en même temps, aucun d’eux ne peut l’être. Annulez sur le nouvel appareil et réessayez.

### Modifier un appareil associé

Touchez un appareil dans **Paramètres > Appareils** pour ouvrir ses détails.

- **Nom** : vos appareils voient ce nom. Modifiez-le, puis touchez **Enregistrer**.
- **Ajouter à toutes mes discussions** : permet à vos appareils d’ajouter celui-ci aux discussions dont il ne fait pas encore partie. Le désactiver ne le retire d’aucune discussion.
- **Transférer l’historique des discussions** : lui envoie les messages précédents lorsqu’il est ajouté à une discussion.
- **Conserver même inactif** : empêche vos appareils de le retirer après une longue absence. Ce commutateur n’apparaît pas pour l’appareil que vous utilisez.

Vos appareils marquent un appareil comme **Inactif** lorsqu’ils n’en ont pas eu de nouvelles depuis environ un mois. Sauf si vous touchez **Conserver cet appareil**, il est retiré au bout d’environ trois mois.

### Retirer un appareil

Retirer un appareil le supprime de votre liste d’appareils et de toutes les discussions dont il peut être retiré, et il cesse de recevoir les messages de ces discussions. Un administrateur de discussion peut le retirer de toute discussion qui l’inclut encore. Pour réutiliser cet appareil, il faut s’y connecter et l’associer à nouveau.

Ouvrez **Paramètres > Appareils**, touchez l’appareil, touchez **Supprimer l’appareil**, puis confirmez avec **Supprimer**.

Pour l’appareil que vous utilisez, déconnectez-vous avec **Effacer les données locales** activé. Voir [Se déconnecter et supprimer le profil](#sign-out-and-delete-profile).

Si un autre de vos appareils retire celui-ci, **Appareil dissocié** apparaît, et cet appareil cesse de recevoir les messages de ce profil. Touchez **Supprimer de cet appareil** pour supprimer les données de ce profil ici, ou **Plus tard**.

### Examiner les connexions

**Connexions à examiner** liste les connexions à ce profil que cet appareil ne reconnaît pas. Touchez **Vérifier maintenant** pour vérifier à nouveau.

- Si une connexion vient de vous, touchez-la ou choisissez dans son menu d’actions l’option qui permet de la confirmer et d’associer l’appareil. Poursuivez sur l’appareil à l’origine de cette connexion.
- **Pas maintenant** la laisse pour plus tard.
- **Ce n’était pas moi** demande **Indiquer que cette connexion n’est pas de vous ?**. Vos appareils refuseront alors d’associer cette connexion et vous avertiront à son sujet. C’est difficile à annuler : ne l’utilisez que si vous n’êtes pas à l’origine de cette connexion.
- **Non, repartir de zéro** cesse de vous interroger sur les connexions précédentes. Ensuite, seules les discussions auxquelles vous êtes invité à partir de ce moment apparaissent sur cet appareil. Vous pouvez toujours l’associer plus tard à l’un de vos autres appareils.

Si **Quelqu’un d’autre a peut-être votre clé privée** apparaît, White Noise a détecté une activité de votre profil qu’il n’a pas pu attribuer à vos appareils. Toute personne qui possède votre clé privée peut utiliser votre profil. Voir [Identité et clés](/docs/settings/identity).

### Résoudre les problèmes d’association

- **Cet appareil n’est plus synchronisé** signifie que cet appareil ne peut plus se resynchroniser avec vos autres appareils. Touchez **Réinitialiser et associer à nouveau**, puis associez-le de nouveau à un autre appareil.
- Sous **Device Group Repair** (Réparation du groupe d’appareils), **Reset Device Group** (Réinitialiser le groupe d’appareils) supprime uniquement la copie, sur cet appareil, du groupe d’appareils caché qui relie vos appareils. Cela ne vous déconnecte pas, ne supprime pas de discussions et ne retire pas vos clés. Ensuite, associez de nouveau vos appareils.

## Apparence

| Commande | Effet |
|---|---|
| Thème | Suivre l’apparence de votre appareil, ou utiliser toujours un thème clair ou sombre. |
| Densité | Choisissez un espacement **Compacte**, **Standard** ou **Aérée**. |
| Langue | **Système** suit la langue de votre appareil. Les autres choix modifient White Noise immédiatement. |
| Réaction par double appui | Choisissez l’emoji envoyé lorsque vous touchez deux fois un message. La valeur par défaut est 👍. |
| Maintenir pour dicter | Sous iOS 26 ou version ultérieure, maintenez le doigt sur le champ de message, clavier masqué, et relâchez pour envoyer le texte reconnu. Activé par défaut ; la section **Dictée** affiche aussi l’état du **Modèle vocal** et **Télécharger le modèle vocal** si nécessaire. |

Retour ajoute une nouvelle ligne ; il n’y a pas de commutateur **Return Key Sends** dans cette version. Les aperçus de liens ont été déplacés dans **Confidentialité et sécurité** ; voir [Confidentialité et sécurité](#privacy--security). La dictée transcrit la voix sur cet appareil sans enregistrer ni envoyer son audio, mais iOS peut télécharger un modèle vocal depuis Apple. Voir [Dictée par appui prolongé](/docs/using/messages/ios#hold-to-dictate) pour l’annulation, le verrouillage, les langues prises en charge et l’envoi au relâchement.

<figure><a href="/docs/ios/appearance.svg"><img src="/docs/ios/appearance.svg" alt="Paramètres d’apparence avec Thème, Densité, Langue, Réaction par double appui et Dictée." loading="lazy" width="1206" height="2280" /></a><figcaption class="type-small">Apparence contrôle Thème, Densité, Langue, Réaction par double appui et Dictée. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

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

Ouvrez **Paramètres > Data & Storage** (Données et stockage). Cet écran remplace les lignes distinctes Utilisation des données et Gérer le stockage.

- **Chat Attachments** (Pièces jointes des discussions) : choisissez de qui les photos, l’audio, les vidéos et les fichiers sont téléchargés automatiquement : **Désactivé**, **Contacts** (les personnes que vous suivez et les discussions individuelles acceptées) ou **Accepted Chats** (Discussions acceptées : vos contacts, plus toutes les discussions et tous les groupes acceptés). La valeur par défaut est **Accepted Chats**, ou **Désactivé** lorsque le mode Isolement d’iOS est activé. Vous pouvez toujours toucher un média pour le télécharger. Le même réglage figure dans **Confidentialité et sécurité**.
- **Téléchargement automatique** : réglez Photos, Audio, Vidéos et Fichiers sur **Jamais**, **Wi-Fi uniquement** ou **Wi-Fi et données cellulaires**. Wi-Fi uniquement exclut les points d’accès personnels et le mode Données réduites. Ces lignes affichent Désactivé et ne peuvent pas être modifiées tant que **Chat Attachments** est sur **Désactivé**. **Réinitialiser les réglages de téléchargement automatique** apparaît après la modification des valeurs par défaut.
- **Qualité des médias envoyés** : sous **Médias envoyés**, choisissez **Standard** ou **Élevée** pour **Photos et messages vocaux**. Les métadonnées d’identification des photos, y compris la localisation, sont supprimées aux deux niveaux. Les vidéos conservent leur qualité d’origine, mais leurs métadonnées de localisation, d’appareil et de date sont supprimées avant l’envoi, même si cet écran indique que les vidéos sont envoyées telles quelles.
- **Gérer le stockage** : sous **Storage** (Stockage). Voir [Gérer le stockage](#manage-storage).

Le chargement automatique des GIF distants se règle désormais dans **Confidentialité et sécurité** ; voir [Confidentialité et sécurité](#privacy--security). La version examinée ne propose plus l’ancien écran de paramètres **Stockage des téléchargements**.

## Gérer le stockage

Ouvrez **Paramètres > Data & Storage**, puis touchez **Gérer le stockage** sous **Storage** (Stockage). Cet écran montre ce que ce profil conserve sur cet appareil sous **Stockage utilisé**. Les autres profils sont comptés séparément.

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
| Chat Avatars (Avatars des discussions) | Sous **Media & External Content** (Médias et contenu externe), choisit de qui les photos de profil sont téléchargées automatiquement et quand les photos de profil et de groupe s’affichent sans que vous ayez à toucher. Les profils bloqués et les invitations non acceptées restent masqués. |
| Chat Attachments (Pièces jointes des discussions) | Choisit de qui les photos, l’audio, les vidéos et les fichiers suivent vos réglages de Téléchargement automatique dans **Data & Storage** (Données et stockage). |
| Link Previews (Aperçus de liens) | Choisit de qui les aperçus de liens se chargent automatiquement dans les discussions. Charger un aperçu communique votre adresse IP au site lié et à l’hébergeur de l’image. |
| Remote GIFs (GIF distants) | Choisit de qui les GIF se chargent automatiquement. Charger un GIF communique votre adresse IP et le GIF demandé à GIPHY. Lorsque ce réglage est désactivé, touchez un GIF pour le charger. |
| Utilisateurs bloqués | Liste les personnes que vous avez bloquées. Voir ci-dessous. |
| Politique de confidentialité | Ouvre la politique de confidentialité de White Noise. |
| Diagnostic et améliorations | Affiche un résumé de votre choix de partage et ouvre les commandes de diagnostic. Voir [Diagnostic iOS](/docs/settings/ios/diagnostics). |
| Effacer les données de l’app | Sous **Données de l’appareil**, déconnecte tous les profils et supprime toutes les données de White Noise de cet iPhone. |

Chaque ligne de **Media & External Content** propose **Désactivé**, **Contacts** ou **Accepted Chats** (Discussions acceptées). Les contacts sont les personnes que vous suivez et les discussions individuelles acceptées. Dans une invitation en attente, le contenu ne se charge que si vous le touchez. Les quatre lignes sont réglées par défaut sur **Accepted Chats**, ou sur **Désactivé** lorsque le mode Isolement d’iOS est activé. Un choix que vous faites reste en place, que le mode Isolement soit activé ou non. **Reset to Defaults** (Rétablir les valeurs par défaut) apparaît après que vous avez modifié une ligne. Voir [Mode Isolement](/docs/using/privacy/ios#lockdown-mode).

> **Avertissement :** Effacer les données de l’app est définitif. Cela supprime tous les profils et l’ensemble des discussions, médias, brouillons, clés et réglages locaux de cet iPhone. Pour continuer, vous devez saisir exactement trois mots de confirmation. Sauvegardez d’abord la clé privée de chaque profil. Avant d’effacer, suivez [Importer une sauvegarde chiffrée](/docs/settings/identity#encrypted-backup-import) et vérifiez que vous pouvez récupérer chaque clé. Si l’effacement s’arrête en cours de route, notez l’erreur. N’utilisez une action de nouvelle tentative ou de récupération que si l’application en propose une ; sinon, contactez l’assistance avant de supprimer l’application ou de réessayer.

**Utilisateurs bloqués** : bloquer une personne masque ses messages et vous empêche de lui écrire dans les discussions directes, et l’historique existant est conservé. La liste n’affiche que les initiales et ne charge pas les photos de profil. Si vous débloquez quelqu’un, ses messages réapparaissent et vous pouvez de nouveau lui écrire. Lorsque vous bloquez quelqu’un depuis son profil, **Bloquer et signaler** prévient aussi l’équipe de White Noise. Voir [Confidentialité](/docs/using/privacy/ios).

## Agents IA

Votre agent s’exécute sur votre propre machine ou serveur sous la forme d’un compte Marmot distinct, et vous discutez avec lui ici comme avec n’importe quel contact. N’utilisez qu’un agent que vous exécutez vous-même et en qui vous avez confiance.

1. Sous **Prompt de configuration**, touchez **Prompt de configuration de l'agent** pour afficher le prompt, ou touchez le bouton de copie pour le copier.
2. Collez le prompt dans votre agent. Il inclut votre npub, qui est votre clé publique. Votre clé privée ne figure pas dans le prompt.
3. L’agent explique son fonctionnement et demande votre accord avant de modifier quoi que ce soit.
4. Lorsque l’agent partage son npub, ajoutez-le comme contact depuis **Nouvelle discussion** et commencez à discuter.

**Agents pris en charge** liste les agents avec lesquels le prompt fonctionne. **Configuration manuelle** affiche votre npub avec un bouton de copie et renvoie vers la **Documentation du connecteur d'agent**.

<figure><a href="/docs/ios/ai-agents.svg"><img src="/docs/ios/ai-agents.svg" alt="Paramètres Agents IA montrant À propos des agents IA, le Prompt de configuration de l'agent et Agents pris en charge." loading="lazy" width="1206" height="2380" /></a><figcaption class="type-small">Agents IA contient le Prompt de configuration de l'agent et la liste Agents pris en charge. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

## Assistance et dons

- **Contacter l’assistance** ouvre votre discussion avec l’assistance White Noise. En cas d’échec, touchez **Réessayer**.
- **Faire un don** soutient l’Internet Privacy Foundation (IPF). Vous pouvez donner **Une fois** ou **Mensuel**. L’écran peut afficher l’activité de facturation récente, tous les Paiements, les factures et **Gérer le don mensuel**, et il vous indique lorsque Apple Pay n’est pas disponible. Si l’accès à l’historique des dons n’est plus disponible sur cet appareil, un nouveau don ne restaurera pas les paiements antérieurs.

## Outils de développement

Les **Outils de développement** servent uniquement au développement et aux tests. Le commutateur **Outils de développement** active des outils techniques pour ce profil.

- **Démonstration pour l’examen de l’app** crée Johnny Appleseed comme second profil et publie de véritables événements de profil, de KeyPackage, de groupe et de message via vos relais. **Effacer la configuration enregistrée de la démonstration** laisse en place les profils et les événements déjà publiés.
- **Mode débogage des discussions** ajoute des détails techniques aux conversations. **Simulate Lockdown Mode** (Simuler le mode Isolement) applique sur cet appareil, pour les tests, les réglages par défaut du mode Isolement pour les médias, les avatars, les aperçus de liens et les GIF.
- **Paquets de clés** indique pour chaque clé publiée **Résistant au quantique** ou **Classique**. **Diagnostics de démarrage** et **Groupes en quarantaine** se trouvent aussi ici. Dans Groupes en quarantaine, **Réessayer la récupération** conserve votre historique et la validation en place, et votre appartenance au groupe reste la même.
- **Journaux de diagnostic** vous permet d’exporter les journaux d’audit. Voir [Diagnostic iOS](/docs/settings/ios/diagnostics).

## Se déconnecter et supprimer le profil

Les deux actions se trouvent en bas de l’écran principal des Paramètres et s’appliquent au profil actif.

- **Se déconnecter** ouvre une fenêtre. Avec **Effacer les données locales** désactivé, votre profil et vos discussions restent sur cet appareil ; touchez **Se déconnecter**. Avec cette option activée, les discussions, les médias et la clé secrète de ce profil sont effacés de cet appareil. Si vous avez des appareils associés, ils conservent les discussions dont ils font partie et finissent d’y retirer cet appareil, et vous quittez les autres discussions. Sans appareils associés, vous quittez vos groupes. Saisissez le nom du profil sous **Nom du profil**, puis touchez **Se déconnecter et supprimer les données**. Si la déconnexion échoue, la fenêtre indique « Impossible de se déconnecter. Réessayez. »
- **Supprimer le profil** vous déconnecte et supprime définitivement de cet appareil les discussions, les médias, les brouillons, la clé secrète et les réglages locaux de ce profil. Si vous avez des appareils associés, ils conservent les discussions dont ils font partie et finissent d’y retirer cet appareil, et vous quittez les autres discussions. Sans appareils associés, vous quittez vos groupes. Vos autres profils ne sont pas affectés. Saisissez le nom du profil sous **Nom du profil** pour activer le bouton. En cas d’échec, l’écran indique « Impossible d’effacer le profil ».

Les copies de messages et d’informations de profil détenues par d’autres personnes ou par des relais indépendants peuvent subsister. Gardez White Noise ouvert jusqu’à la fin du nettoyage. Quitter les discussions peut prendre jusqu’à une minute ; avec des appareils associés, vos autres appareils finissent de retirer celui-ci en 30 secondes environ. Consultez **Détails du nettoyage** si une partie du nettoyage n’a pas pu aboutir. Cet écran peut aussi indiquer que vos autres appareils n’ont pas pu être joints ; ils peuvent alors continuer à afficher cet appareil jusqu’à ce que vous le retiriez depuis l’un d’eux. Si d’autres profils sont connectés, choisissez-en un pour continuer ; sinon, utilisez **Se connecter**. Un profil enregistré sous **Prêt à se connecter** a toujours besoin de sa clé privée.

Lisez [Identité et clés](/docs/settings/identity) avant d’utiliser l’une ou l’autre.

## En quoi iOS diffère d’Android

| Sujet | iOS | Android |
|---|---|---|
| Thème | Appareil, clair ou sombre | Ajoute AMOLED, la couleur d’action et les couleurs des bulles |
| Touche Entrée | Retour ajoute une nouvelle ligne | Choix du comportement de la touche Entrée, et Maj+Entrée ajoute toujours une nouvelle ligne |
| Dictée | Maintenez le champ de message sous iOS 26+ ; commutateur et état du modèle dans Apparence | Paramètres de dictée distincts |
| Emojis personnalisés et autocollants | Menu **+** de la zone de saisie, avec des ensembles d’emojis et des packs d’autocollants | Commandes et paramètres distincts |
| Dossiers, lecture à voix haute et traduction | **Lire à voix haute** se trouve dans les actions sur les messages (pas d’écran de paramètres distinct) ; aucun paramètre de dossiers ni de traduction | Écrans de paramètres distincts |
| Confidentialité de l’écran | Masquer le contenu sensible, et les captures d’écran fonctionnent toujours | La sécurité de l’écran bloque les captures d’écran |
| Verrouillage de l’app | Face ID/Touch ID/code, avec délai de verrouillage automatique | Verrouillage d’écran de l’appareil, avec verrouillage automatique |
| Suppression des données | Se déconnecter (avec Effacer les données locales en option) et Supprimer le profil dans les Paramètres, Effacer les données de l’app dans Confidentialité et sécurité | Se déconnecter et Se déconnecter & effacer dans Clés du profil |
| Signalement de bugs | Contacter l’assistance | Signaler un bug (GitHub public) et Contacter l’assistance |
| Dons | Unique ou mensuel dans l’application | Ouvre une page de dons |
