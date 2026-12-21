# Paramètres de confidentialité et de sécurité

La plupart de ces réglages se trouvent dans Paramètres, sous **Confidentialité et sécurité**.

## Sécurité de l’application

- **Masquer le contenu sensible** masque le contenu de l’application dans le sélecteur d’applications et pendant qu’iOS détecte un enregistrement ou un partage d’écran. Les captures d’écran ordinaires restent possibles.
- **Exiger Face ID**, **Exiger Touch ID**, **Exiger Optic ID** ou **Exiger le code** verrouille White Noise lorsque vous le quittez. L’interrupteur porte le nom de la méthode dont dispose votre iPhone, et le code de votre iPhone sert de solution de repli. Définissez d’abord un code sur votre iPhone, sinon l’interrupteur est indisponible.
- **Verrouillage automatique** apparaît une fois le verrouillage activé et détermine quand White Noise se verrouille. Consultez les [réglages iOS](/docs/settings/ios#privacy--security) pour les délais disponibles.

<figure><a href="/docs/ios/privacy.svg"><img src="/docs/ios/privacy.svg" alt="Confidentialité et sécurité montrant les commutateurs Sécurité de l’application, les commandes Media &amp; External Content, Utilisateurs bloqués et Diagnostic." loading="lazy" width="1206" height="2340" /></a><figcaption class="type-small">Confidentialité et sécurité contrôle Sécurité de l’application, Media &amp; External Content, Utilisateurs bloqués et Diagnostic. Ni Masquer le contenu sensible ni le verrouillage de l’application ne sont activés dans cet exemple. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

## Médias et contenu externe

Charger une image, un aperçu de lien ou un GIF depuis le serveur de quelqu’un d’autre peut révéler votre adresse IP à ce serveur. Sous **Confidentialité et sécurité > Media & External Content** (Médias et contenu externe), choisissez qui peut déclencher le chargement automatique :

| Ligne | Ce qu’elle contrôle |
|---|---|
| Chat Avatars (Avatars des discussions) | Les photos de profil, et le moment où les photos de profil et de groupe s’affichent sans que vous ayez à toucher. Les profils bloqués et les invitations non acceptées restent masqués. |
| Chat Attachments (Pièces jointes des discussions) | De qui les photos, l’audio, les vidéos et les fichiers suivent vos réglages de Téléchargement automatique dans **Data & Storage** (Données et stockage). |
| Link Previews (Aperçus de liens) | De qui les aperçus de liens se chargent automatiquement dans les discussions. Un aperçu communique votre adresse IP au site lié et à l’hébergeur de l’image. |
| Remote GIFs (GIF distants) | De qui les GIF se chargent automatiquement. Charger un GIF communique votre adresse IP et le GIF demandé à GIPHY. |

Chaque ligne propose **Désactivé** (touchez pour charger manuellement), **Contacts** (les personnes que vous suivez et les discussions individuelles acceptées) ou **Accepted Chats** (Discussions acceptées : vos contacts, plus toutes les discussions et tous les groupes acceptés). Dans une invitation en attente, le contenu ne se charge que si vous le touchez. Une modification s’applique immédiatement. **Reset to Defaults** (Rétablir les valeurs par défaut) apparaît après que vous avez modifié une ligne et rétablit les quatre. Si vous aviez activé ou désactivé l’ancien réglage d’aperçu des liens ou de GIF distants, ce choix est repris sous la forme **Accepted Chats** ou **Désactivé**.

## Mode Isolement

Lorsque le mode Isolement d’iOS est activé, White Noise règle par défaut les quatre lignes sur **Désactivé** et affiche au-dessus une bannière **Lockdown Mode Is On** (Le mode Isolement est activé). Les lignes que vous n’avez pas modifiées ne chargent alors les images, les pièces jointes, les aperçus de liens et les GIF que lorsque vous les touchez. Sans le mode Isolement, la valeur par défaut est **Accepted Chats**.

Une ligne que vous avez réglée vous-même conserve votre choix, que le mode Isolement soit activé ou non ; activer le mode Isolement n’annule donc pas un choix fait auparavant. Lorsque le mode Isolement est activé, le bouton de réinitialisation indique **Reset to Lockdown Mode Defaults** (Rétablir les valeurs par défaut du mode Isolement). **Data & Storage** indique aussi que les téléchargements automatiques sont désactivés par défaut lorsque le mode Isolement est activé.

## Appareils associés

Chaque appareil associé à votre profil peut lire et envoyer des messages en votre nom. N’approuvez une association que si vous l’avez lancée et que le nouvel appareil est avec vous. White Noise ne vous contacte jamais pour vous demander d’associer un appareil ou de comparer des emojis. Si **Quelqu’un d’autre a peut-être votre clé privée** apparaît dans la liste des discussions ou dans **Paramètres > Appareils**, examinez **Connexions à examiner** à cet endroit. Voir [Appareils](/docs/settings/ios#devices).

## Diagnostic

Ouvrez **Diagnostic et améliorations** pour choisir ce que vous partagez, définir la durée de conservation des journaux ou effacer les journaux de diagnostic de cet appareil. Tant qu’aucun choix n’est enregistré, le panneau **Aidez à améliorer White Noise** s’affiche par-dessus la liste des discussions. Les deux options sont désactivées au départ. Si vous touchez **Terminé** sans les modifier, aucune donnée n’est partagée. Consultez [Diagnostics iOS et journaux locaux](/docs/settings/ios/diagnostics).

## Utilisateurs bloqués

Bloquer masque les messages d’une personne et vous empêche de lui écrire dans les discussions directes. L’historique existant est conservé. **Utilisateurs bloqués** n’affiche que les initiales : l’ouvrir ne charge donc pas les photos de profil des personnes bloquées.

1. Ouvrez **Utilisateurs bloqués** depuis **Confidentialité et sécurité**.
2. Faites glisser la ligne de la personne et touchez **Débloquer**.
3. Confirmez **Débloquer cet utilisateur ?** avec **Débloquer l’utilisateur**.

Résultat attendu : ses messages réapparaissent et vous pouvez lui écrire.

## Notifications et aperçus de liens

- Dans **Notifications**, **Native Push** utilise un signal de réveil générique pour vérifier les nouveaux messages. Les détails des messages restent sur cet iPhone. Avec seulement **Notifications locales**, la distribution peut attendre que White Noise soit actif.
- Les aperçus de liens affichent le titre et l’image d’un lien. Charger un aperçu révèle votre adresse IP au site web lié et au site qui héberge son image. Choisissez de qui les aperçus se chargent sous **Confidentialité et sécurité > Media & External Content** ; voir [Médias et contenu externe](#media-and-external-content).

## Votre profil est public

Tout le monde peut voir votre nom, votre photo et votre bio, y compris les personnes qui utilisent d’autres applications sur le même réseau. Un pseudonyme convient très bien. Les photos peuvent rester en ligne après leur suppression.

## Effacer les données de l’app

> **Avertissement :** Effacer les données de l’app déconnecte tous les profils et supprime définitivement toutes les données de White Noise de cet iPhone, y compris les discussions, les médias, les brouillons, les clés et les réglages. Cette action est irréversible. Sauvegardez d’abord la clé privée de chaque profil et vérifiez que chaque sauvegarde est enregistrée. Les écrans de connexion actuels exigent une clé privée déchiffrée, indiquée par `nsec` dans ces guides. Avant d’effacer, suivez [Import d’une sauvegarde chiffrée](/docs/settings/identity#encrypted-backup-import) et vérifiez qu’une méthode de déchiffrement locale de confiance produit le `nsec` de chaque profil pendant que son profil existant reste connecté. Gardez chaque sauvegarde chiffrée et sa phrase secrète à disposition.

1. Dans **Confidentialité et sécurité**, sous **Données de l’appareil**, touchez **Effacer les données de l’app**.
2. Saisissez les trois mots affichés, exactement tels qu’ils sont écrits.
3. Confirmez.

Si vous voyez « L’effacement n’a pas été terminé. Certaines données peuvent subsister. Réessayez. », laissez ce message à l’écran et notez ses détails. Si l’écran propose une action de nouvelle tentative ou de récupération, utilisez-la. Sinon, contactez l’assistance avec les détails avant de faire autre chose, comme supprimer l’application.

## Voir aussi

- [Sauvegarder et récupérer votre compte](/docs/using/recovery/ios)
