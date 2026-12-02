# Paramètres de confidentialité et de sécurité

La plupart de ces réglages se trouvent dans Paramètres, sous **Confidentialité et sécurité**.

## Sécurité de l’application

- **Masquer le contenu sensible** masque le contenu de l’application dans le sélecteur d’applications et pendant qu’iOS détecte un enregistrement ou un partage d’écran. Les captures d’écran ordinaires restent possibles.
- **Exiger Face ID**, **Exiger Touch ID**, **Exiger Optic ID** ou **Exiger le code** verrouille White Noise lorsque vous le quittez. L’interrupteur porte le nom de la méthode dont dispose votre iPhone, et le code de votre iPhone sert de solution de repli. Définissez d’abord un code sur votre iPhone, sinon l’interrupteur est indisponible.
- **Verrouillage automatique** apparaît une fois le verrouillage activé et détermine quand White Noise se verrouille. Consultez les [réglages iOS](/docs/settings/ios#privacy--security) pour les délais disponibles.

<figure><a href="/docs/ios/privacy.svg"><img src="/docs/ios/privacy.svg" alt="Confidentialité et sécurité avec Masquer le contenu sensible et Exiger Face ID désactivés, ainsi que le diagnostic et Effacer les données de l’app." loading="lazy" width="1206" height="2160" /></a><figcaption class="type-small">Ni Masquer le contenu sensible ni le verrouillage de l’application ne sont activés dans cet exemple. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

## Diagnostic

Ouvrez **Diagnostic et améliorations** pour choisir ce que vous partagez, définir la durée de conservation des journaux ou effacer les journaux de diagnostic de cet appareil. Tant qu’aucun choix n’est enregistré, le panneau **Aidez à améliorer White Noise** s’affiche par-dessus la liste des discussions. Les deux options sont désactivées au départ. Si vous touchez **Terminé** sans les modifier, aucune donnée n’est partagée. Consultez [Diagnostics iOS et journaux locaux](/docs/settings/ios/diagnostics).

## Utilisateurs bloqués

Bloquer masque les messages d’une personne et vous empêche de lui écrire dans les discussions directes. L’historique existant est conservé.

1. Ouvrez **Utilisateurs bloqués** depuis **Confidentialité et sécurité**.
2. Faites glisser la ligne de la personne et touchez **Débloquer**.
3. Confirmez **Débloquer cet utilisateur ?** avec **Débloquer l’utilisateur**.

Résultat attendu : ses messages réapparaissent et vous pouvez lui écrire.

## Notifications et aperçus de liens

- Dans **Notifications**, **Native Push** utilise un signal de réveil générique pour vérifier les nouveaux messages. Les détails des messages restent sur cet iPhone. Avec seulement **Notifications locales**, la distribution peut attendre que White Noise soit actif.
- Dans **Apparence**, les aperçus de liens affichent le titre et l’image d’un lien. Charger un aperçu révèle votre adresse IP au site web lié et au site qui héberge son image.

## Votre profil est public

Tout le monde peut voir votre nom, votre photo et votre bio, y compris les personnes qui utilisent d’autres applications sur le même réseau. Un pseudonyme convient très bien. Les photos peuvent rester en ligne après leur suppression.

## Effacer les données de l’app

> **Avertissement :** Effacer les données de l’app déconnecte tous les profils et supprime définitivement toutes les données de White Noise de cet iPhone, y compris les discussions, les médias, les brouillons, les clés et les réglages. Cette action est irréversible. Sauvegardez d’abord la clé privée de chaque profil et vérifiez que chaque sauvegarde est enregistrée. Les écrans de connexion actuels exigent une clé privée déchiffrée, indiquée par `nsec` dans ces guides. Avant d’effacer, suivez [Import d’une sauvegarde chiffrée](/docs/settings/identity#encrypted-backup-import) et vérifiez qu’une méthode de déchiffrement locale de confiance produit le `nsec` de chaque profil pendant que son profil existant reste connecté. Gardez chaque sauvegarde chiffrée et sa phrase secrète à disposition.

1. Dans **Confidentialité et sécurité**, sous **Données de l’appareil**, touchez **Effacer les données de l’app**.
2. Saisissez les trois mots affichés, exactement tels qu’ils sont écrits.
3. Confirmez.

Si vous voyez « L’effacement n’a pas été terminé. Certaines données peuvent subsister. », laissez ce message à l’écran et notez ses détails. Si l’écran propose une action de nouvelle tentative ou de récupération, utilisez-la. Sinon, contactez l’assistance avec les détails avant de faire autre chose, comme supprimer l’application.

## Voir aussi

- [Sauvegarder et récupérer votre compte](/docs/using/recovery/ios)
