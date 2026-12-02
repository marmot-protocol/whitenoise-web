# Installer et configurer White Noise

White Noise pour Android fonctionne sous Android 11 ou version ultérieure. Une fois l’application installée, vous pouvez créer un nouveau profil ou vous connecter avec une identité Nostr que vous possédez déjà.

## Obtenir l’application

1. Sur Android, nous recommandons d’installer White Noise depuis [Zapstore](https://zapstore.dev/apps/dev.ipf.whitenoise.android).
2. Sur la fiche de White Noise, choisissez **Télécharger** et suivez les instructions d’installation de Zapstore. Si Zapstore n’a pas de version pour votre téléphone, utilisez une autre option de téléchargement.
3. Si vous préférez Google Play ou un téléchargement depuis GitHub, consultez [Téléchargement](/download) pour ces options.
4. Ouvrez White Noise pour accéder à l’écran de bienvenue.

**Résultat attendu :** l’écran de bienvenue affiche **S'inscrire** et **Connexion**. Si l’application signale un problème de connexion, connectez-vous au Wi-Fi ou aux données mobiles et touchez **Réessayer**.

<figure><a href="/docs/android/welcome.svg"><img src="/docs/android/welcome.svg" alt="Écran de bienvenue avec les choix Connexion et S'inscrire." loading="lazy" width="360" height="160" /></a><figcaption class="type-small">Choisissez S'inscrire pour un nouveau profil ou Connexion pour une identité existante. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

## Créer un nouveau profil

**Avant de vous inscrire, sachez que votre profil est public.** Tout le monde sur le réseau peut voir les informations que vous publiez, y compris votre photo ; pensez donc à utiliser un pseudonyme plutôt que votre vrai nom.

1. Touchez **S'inscrire** sur l’écran de bienvenue pour ouvrir le formulaire **S'inscrire**.
2. Vérifiez le **Nom** que les gens verront. White Noise renseigne un nom généré. Modifiez-le, ou touchez **Suggérer un nom** pour en obtenir un autre. Si vous videz le champ, White Noise publie un nom généré.
3. Si vous le souhaitez, ajoutez un texte **À propos**, ou touchez **Ajouter une photo** et choisissez **Choisir des photos** ou **Choisir des fichiers**. **Rechercher une image sur le Web** envoie votre recherche et votre adresse IP à DuckDuckGo et aux hébergeurs d’images ; choisissez donc une image de votre appareil pour l’éviter. Utilisez **Changer la photo** ou **Supprimer la photo** pour l’ajuster.
4. Touchez **S'inscrire**, puis patientez pendant que White Noise affiche **Création de l’identité**, **Envoi…** et **Publication du profil…**.

<figure><a href="/docs/android/sign-up.svg"><img src="/docs/android/sign-up.svg" alt="Formulaire d’inscription avec Ajouter une photo et un champ Nom vide." loading="lazy" width="360" height="365" /></a><figcaption class="type-small">Ajoutez une photo de profil si vous le souhaitez, puis saisissez le nom que les gens verront. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

Si la création de l’identité s’interrompt, vérifiez votre connexion et touchez à nouveau **S'inscrire**. Si votre identité a été créée mais que l’envoi de la photo ou la publication du profil s’est arrêté en cours de route, touchez **Réessayer** : l’identité reste la même. Vous pouvez aussi choisir **Continuer sans ces modifications**, ce qui conserve l’identité ; modifiez votre profil plus tard depuis [Profils](/docs/using/profiles/android).

## Se connecter avec une identité existante

Pour une sauvegarde chiffrée, suivez d’abord [Import d’une sauvegarde chiffrée](/docs/settings/identity#encrypted-backup-import).

Une identité Nostr comporte deux clés : votre clé publique (npub) est l’adresse que vous partagez avec les autres, et votre clé privée (nsec) vous connecte. Gardez votre clé nsec secrète, car quiconque la possède peut agir à votre place.

1. Touchez **Connexion** sur l’écran de bienvenue pour ouvrir le formulaire de clé privée.
2. Collez ou saisissez votre nsec dans **Saisissez la clé privée**. Pour la scanner à la place, touchez **Scanner le code QR** et autorisez l’accès à l’appareil photo.
3. Touchez **Connexion** et patientez pendant l’affichage de **Connexion…**. White Noise termine ensuite la configuration de votre compte. Lorsque la connexion réussit, il efface le champ de la clé et le presse-papiers.

<figure><a href="/docs/android/sign-in.svg"><img src="/docs/android/sign-in.svg" alt="Formulaire de connexion avec un champ de clé privée vide et un bouton de scan de QR code." loading="lazy" width="360" height="235" /></a><figcaption class="type-small">Le champ de clé privée accepte votre nsec. Le bouton QR ouvre le scanner. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

**Se connecter avec Amber** n’apparaît que si l’application de signature Amber est installée. Touchez-le, approuvez la demande d’identité dans votre signataire (étape 1 sur 2), puis signez la preuve d’identité (étape 2 sur 2). Si Amber indique que la connexion a été annulée, recommencez depuis l’écran de bienvenue.

Si des profils sont enregistrés sur cet appareil, l’écran de bienvenue propose **Continuer en tant que** suivi d’un nom de profil, ou **Choisir un profil**.

Messages de connexion et marche à suivre :

- **Ceci est une clé publique. Saisissez votre clé secrète (nsec) pour vous connecter.** Remplacez le npub par votre nsec.
- **Cela ne ressemble pas à une clé nsec ou npub valide.** Vérifiez qu’il n’y a pas de fautes de frappe ni de caractères manquants.
- **Impossible de se connecter avec cette clé. Vérifiez-la et réessayez.** Ce message apparaît aussi pour une clé chiffrée commençant par `ncryptsec1`, que cet écran ne peut pas importer.
- **La configuration du compte n’est pas allée au bout. Touchez à nouveau Se connecter pour la reprendre.** ou **La configuration du compte est encore en cours. Touchez à nouveau Se connecter pour la terminer.** Touchez à nouveau **Connexion**.
- **État de compte inattendu, la connexion a été interrompue. Rien n’a été modifié.** Consultez [Problèmes d’accès](/docs/troubleshooting/access).

Sans connexion, White Noise affiche **Pas de connexion Internet** et vous demande de vous reconnecter puis de réessayer.

## Terminer la configuration du compte

Si **Connexion** reste ouvert après votre connexion, White Noise vérifie votre compte par étapes. La barre de progression indique l’étape en cours, et la page présente une décision à la fois. Les vérifications portent sur votre profil, votre liste d’abonnements, vos relais de lecture et d’écriture, vos relais de réception, l’utilisation de l’appareil et vos clés de messagerie. Vous voyez **Vérification de votre compte…**, l’étape en cours (**Étape X sur Y**) et le nombre d’étapes terminées. Certaines vérifications prennent plus de temps. Touchez **Détails** pour voir chaque vérification sous **Vérifications de configuration**, avec un statut tel que **En attente**, **Vérification**, **Prêt**, **Action requise**, **Réessayer**, **En attente de l’application de signature** ou **Ignoré**. **Autres options** liste d’autres actions.

Si une décision sur les relais apparaît, touchez **Examiner les modifications suggérées** ou **Vérifier les relais**, puis examinez les listes de lecture et d’écriture proposées. Les recommandations conservent les relais existants, tandis qu’une liste personnalisée supprime les entrées que vous omettez. Les modifications peuvent affecter vos autres applications Nostr ; examinez donc les listes avant de choisir **Enregistrer**. Choisissez **Abandonner la proposition** si vous ne voulez pas les publier.

<figure><a href="/docs/android/setup-relays.svg"><img src="/docs/android/setup-relays.svg" alt="Configuration du compte, étape 3 sur 6, relais de lecture et d’écriture, avec des exemples de listes de relais, Enregistrer et Abandonner la proposition." loading="lazy" width="360" height="665" /></a><figcaption class="type-small">Examinez les relais de lecture et d’écriture proposés, puis enregistrez-les ou abandonnez vos modifications. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

Une décision sur le profil (**Ajouter un profil ?**) propose **Modifier le profil** ou **Continuer sans profil**. Ajouter un profil met à jour votre profil dans les autres applications Nostr.

<figure><a href="/docs/android/setup-checklist.svg"><img src="/docs/android/setup-checklist.svg" alt="Configuration du compte à l’étape 1 sur 6, Profil, avec Continuer sans profil et Modifier le profil." loading="lazy" width="360" height="380" /></a><figcaption class="type-small">La configuration du compte demande s’il faut ajouter un profil. Vous pouvez continuer sans en ajouter un et le faire plus tard. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

**Discussions sur cet appareil** (aussi affiché comme **Un téléphone par compte**) vient ensuite. Les discussions ne se synchronisent pas entre téléphones : utilisez ce compte sur un seul téléphone à la fois. Si White Noise trouve des clés de messagerie provenant d’une autre application ou d’un autre appareil, cet appareil obtient ses propres discussions séparées, les discussions de l’autre application y restent, et une nouvelle discussion avec vous peut arriver dans l’une ou l’autre application. S’il ne peut pas vérifier, il l’indique et donne le même avertissement. Lisez l’avertissement, puis touchez le bouton confirmant que vous avez compris pour continuer.

<figure><a href="/docs/android/setup-device.svg"><img src="/docs/android/setup-device.svg" alt="Configuration du compte, étape 5 sur 6, Discussions sur cet appareil, expliquant que les discussions de l’autre application y restent, avec des boutons pour confirmer et continuer ou voir les Détails." loading="lazy" width="360" height="500" /></a><figcaption class="type-small">La configuration explique que cet appareil garde ses propres discussions lorsque le compte possède déjà des clés de messagerie provenant d’une autre application ou d’un autre appareil. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

Si un relais est injoignable ou si un signataire est nécessaire, choisissez **Essayer un autre relais de découverte** ou **Reconnecter l’application de signature**. Si la configuration s’arrête, touchez **Reprendre les vérifications**. Pour arrêter, choisissez **Annuler la configuration**.

Lorsque toutes les vérifications sont prêtes, White Noise affiche **Ouverture de vos discussions…** ; touchez **Ouvrir les discussions** s’il attend. Pour partir plus tôt, choisissez **Terminer plus tard** : votre progression est enregistrée, et vous choisissez à nouveau ce compte pour terminer. Tout ce qui a déjà été publié reste sur les relais.

<figure><a href="/docs/android/setup-ready.svg"><img src="/docs/android/setup-ready.svg" alt="Message Ouverture de vos discussions avec un bouton Ouvrir les discussions." loading="lazy" width="360" height="135" /></a><figcaption class="type-small">Après les six étapes, la configuration ouvre vos discussions. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

## Choisir de partager ou non des diagnostics

Une fois la configuration terminée, **Aidez à améliorer White Noise** apparaît par-dessus vos discussions avec deux interrupteurs, tous deux désactivés jusqu’à ce que vous les activiez :

- **Partager les données d’utilisation** : utilisation des fonctionnalités et performances de l’application.
- **Partager les journaux de diagnostic** : données techniques sur la messagerie.

Il n’y a pas de bouton de confirmation. Fermer la feuille enregistre votre choix, et la fermer sans choisir enregistre les deux options comme désactivées. Vous pouvez le modifier plus tard dans **Paramètres** > **Confidentialité et sécurité** > **Diagnostic et améliorations** ; consultez [Confidentialité](/docs/using/privacy/android#diagnostics).

## Récupérer une configuration inachevée

White Noise propose deux options de récupération, et aucune ne restaure l’historique des conversations précédentes.

- **Récupérer** apparaît dans l’invite **Récupérer ce compte ?** lorsqu’une connexion précédente s’est arrêtée en cours de route. La récupération efface la configuration inachevée et tente de vous reconnecter. Les clés d’invitation déjà publiées peuvent rester sur les relais. **Annuler** ferme l’invite et ne change rien.
- **Récupérer la configuration** apparaît sous **Récupérer la configuration de connexion ?** sur un profil enregistré dont la configuration doit être réparée. Cela déconnecte ce profil et efface la configuration non terminée ; vous devez donc vous reconnecter vous-même avec la clé privée du profil. Tout ce qui a déjà été publié sur les relais y reste, et rien de nouveau n’est publié. White Noise affiche ensuite **Configuration effacée. Reconnectez-vous avec la clé privée de ce profil.**

Si la connexion s’arrête à cause d’un état de compte inattendu, White Noise indique que rien n’a été modifié. Consultez [Problèmes d’accès](/docs/troubleshooting/access) pour plus d’aide.
