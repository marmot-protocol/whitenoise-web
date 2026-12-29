# Installer et configurer White Noise

White Noise pour Android fonctionne sous Android 11 ou version ultérieure. Une fois l’application installée, vous pouvez créer un nouveau profil ou vous connecter avec une identité Nostr que vous possédez déjà.

## Obtenir l’application

1. Téléchargez White Noise depuis [Zapstore](https://zapstore.dev/apps/dev.ipf.whitenoise.android), que nous recommandons, ou depuis [Google Play](https://play.google.com/store/apps/details?id=dev.ipf.whitenoise.android) ou [GitHub](https://github.com/marmot-protocol/whitenoise-android/releases/latest).
2. Zapstore et Google Play : installez l’application depuis la fiche de White Noise. Si la boutique n’a pas de version pour votre téléphone, utilisez une autre option.
3. GitHub : téléchargez le fichier qui se termine par `.apk` et ouvrez-le. Android peut vous demander d’autoriser les installations depuis votre navigateur.
4. Ouvrez White Noise.

**Résultat attendu :** la première fois que vous utilisez l’application, elle s’ouvre sur un écran accueillant qui vous propose déjà un nom aléatoire, comme « Scarlet Penguin ». Voir [Première ouverture de White Noise](#first-time-opening-white-noise). Si vous êtes toujours connecté, vos discussions s’ouvrent tout de suite. Si vous êtes déconnecté alors que vous avez déjà utilisé White Noise ou que votre téléphone contient déjà des données de l’application, vous voyez un écran de bienvenue avec **S'inscrire** et **Connexion**. Si l’application signale un problème de connexion, connectez-vous au Wi-Fi ou activez les données mobiles, puis touchez **Réessayer**.

<figure><a href="/docs/android/welcome.svg"><img src="/docs/android/welcome.svg" alt="Écran de bienvenue avec les choix Connexion et S'inscrire." loading="lazy" width="360" height="160" /></a><figcaption class="type-small">Choisissez S'inscrire pour un nouveau profil ou Connexion pour une identité existante. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

## Première ouverture de White Noise

Quand vous ouvrez White Noise pour la première fois, un nom aléatoire vous attend déjà, comme « Scarlet Penguin ». L’écran affiche **Tout est prêt pour discuter. Oui, déjà.** Rien n’est encore créé ni publié.

**Dès que White Noise crée votre compte, le nom apparaît sur votre profil public.** Pour le modifier avant cela, touchez le message d’accueil pour ouvrir **Changer de nom**, modifiez le champ **Nom** ou demandez une autre suggestion, puis touchez **Enregistrer**. Tant que le compte n’existe pas, le nom reste enregistré uniquement sur cet appareil.

Les actions suivantes créent votre compte, publient le nom, puis se poursuivent comme prévu :

- **Partager votre contact**
- **Nouveau groupe**
- **Discuter avec l’équipe**
- **Rechercher par nom** sur la page **Trouver des personnes**
- Ouvrir un contact collé ou scanné sur la page **Trouver des personnes**

**Trouver des personnes**, **Faire un tour rapide**, le bouton des paramètres et **Utiliser un compte existant** ne créent rien. Dans **Trouver des personnes**, saisissez un npub ou un lien de contact dans **Lien de contact ou clé publique**, ou touchez **Scanner le code QR**. Le champ refuse les clés privées et affiche **Gardez vos identifiants secrets. Utilisez une clé publique ou un lien de contact.**

Pendant la création du compte, White Noise affiche **Configuration de votre compte…** En cas d’échec, le message **Impossible de créer votre compte. Réessayez ou connectez-vous à un compte que vous avez déjà.** apparaît. Touchez **Réessayer** pour terminer l’action choisie ou connectez-vous à la place.

Pour utiliser un compte que vous avez déjà, touchez **Utiliser un compte existant**. Voir [Se connecter avec une identité existante](#sign-in-with-an-existing-identity).

## Créer un nouveau profil

**Avant de vous inscrire, sachez que votre profil est public.** Tout le monde sur le réseau peut voir les informations que vous publiez, y compris votre photo ; pensez donc à utiliser un pseudonyme plutôt que votre vrai nom.

1. Touchez **S'inscrire** sur l’écran de bienvenue pour ouvrir le formulaire **S'inscrire**.
2. Vérifiez le **Nom** généré que les autres verront. Modifiez-le ou touchez **Suggérer un nom** pour en obtenir un autre. Si vous videz le champ, White Noise publie un nom généré.
3. Si vous le souhaitez, ajoutez un texte dans **À propos**, ou touchez **Ajouter une photo** et choisissez **Choisir dans les photos** ou **Choisir dans les fichiers**. **Rechercher une image sur le Web** transmet votre recherche et votre adresse IP à DuckDuckGo et aux hébergeurs des images. Pour éviter cela, choisissez une image sur votre appareil. Utilisez **Changer la photo** ou **Supprimer la photo** pour la modifier.
4. Touchez **S'inscrire**, puis patientez pendant que White Noise affiche **Création de l’identité**, **Envoi…** et **Publication du profil…**.

<figure><a href="/docs/android/sign-up.svg"><img src="/docs/android/sign-up.svg" alt="Le formulaire d’inscription affiche Ajouter une photo, un champ Nom rempli avec « Scarlet Penguin » et un bouton Suggérer un nom." loading="lazy" width="1080" height="1400" /></a><figcaption class="type-small">White Noise suggère un nom aléatoire. Vous pouvez le garder ou saisir le nom que vous voulez. Quel que soit votre choix, c’est le nom que les gens verront. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

Si la création de l’identité s’interrompt, vérifiez votre connexion et touchez à nouveau **S'inscrire**. Si votre identité a été créée mais que l’envoi de la photo ou la publication du profil s’est arrêté en cours de route, touchez **Réessayer** : l’identité reste la même. Vous pouvez aussi choisir **Continuer sans ces modifications**, ce qui conserve l’identité ; modifiez votre profil plus tard depuis [Profils](/docs/using/profiles/android).

## Se connecter avec une identité existante

Pour une sauvegarde chiffrée, suivez d’abord [Import d’une sauvegarde chiffrée](/docs/settings/identity#encrypted-backup-import).

Une identité Nostr comporte deux clés : votre clé publique (npub) est l’adresse que vous partagez avec les autres, et votre clé privée (nsec) vous connecte. Gardez votre clé nsec secrète, car quiconque la possède peut agir à votre place.

1. Touchez **Connexion** sur l’écran de bienvenue ou **Utiliser un compte existant** après une nouvelle installation pour ouvrir le formulaire de clé privée.
2. Collez ou saisissez votre nsec dans **Saisissez la clé privée**. Pour la scanner à la place, touchez **Scanner le code QR** et autorisez l’accès à l’appareil photo.
3. Touchez **Connexion** et patientez pendant l’affichage de **Connexion…**. White Noise termine ensuite la configuration de votre compte. Lorsque la connexion réussit, il efface le champ de la clé et le presse-papiers.

<figure><a href="/docs/android/sign-in.svg"><img src="/docs/android/sign-in.svg" alt="Formulaire de connexion avec un champ de clé privée vide et un bouton de scan de QR code." loading="lazy" width="360" height="235" /></a><figcaption class="type-small">Le champ de clé privée accepte votre nsec. Le bouton QR ouvre le scanner. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

**Se connecter avec Amber** n’apparaît que si l’application de signature Amber est installée. Touchez-le, approuvez la demande d’identité dans votre signataire (étape 1 sur 2), puis signez la preuve d’identité (étape 2 sur 2). Si Amber indique que la connexion a été annulée, recommencez depuis l’écran de bienvenue.

Si un profil est enregistré sur cet appareil, l’écran de bienvenue propose **Continuer en tant que** ou **Choisir un profil**.

Si l’un de vos autres appareils a dissocié un profil enregistré sur cet appareil, l’écran de bienvenue propose de le supprimer de cet appareil. La suppression efface les discussions et les données de ce profil uniquement sur cet appareil. Vos autres appareils conservent leurs données. Si vous saisissez la clé privée du profil pour vous connecter, White Noise vous demande d’abord de confirmer et propose **Supprimer et se connecter**. Voir [Appareils associés](/docs/using/devices/android#when-this-device-is-unlinked).

### Se connecter avec une application de signature à distance

Votre clé privée reste dans une application de signature ou sur un autre appareil. White Noise demande à cette application d’approuver chaque action. Un lien `bunker://` fonctionne comme un mot de passe, alors gardez-le secret. White Noise ne l’affiche pas et ne l’enregistre pas.

1. Dans le formulaire de clé privée, touchez **Utiliser une application de signature à distance**. Si vous saisissez un lien `bunker://` dans le champ de la clé et touchez **Connexion**, White Noise ouvre **Signature à distance** avec ce lien.
2. Choisissez **Utiliser un lien Bunker** pour coller ou scanner le lien fourni par votre application de signature, puis touchez **Continuez**. Vous pouvez aussi choisir **Afficher un code de connexion** pour que votre application de signature scanne le code affiché à l’écran. Le code de connexion parvient à votre application de signature via les relais `relay.nsec.app` et `nos.lol`.
3. Sur **Permettez cette application de signature**, vérifiez les autorisations que White Noise demandera à votre application de signature. Touchez **Afficher toutes les autorisations** pour les voir une à une. Elles sont toutes nécessaires et restent soumises à l’approbation de l’application de signature. Touchez **Approuver et connecter**.
4. Approuvez la demande dans votre application de signature. Avec un lien Bunker, White Noise affiche **Connecter à votre application de signature...** Cela peut prendre jusqu’à 90 secondes. Avec un code de connexion, scannez celui qui apparaît sous **Scanner avec votre application de signature**, ou touchez **Copie du code de connexion** et collez-le dans votre application de signature. White Noise efface le code copié du presse-papiers après une minute.
5. Si White Noise affiche **Votre application de signature demande une vérification supplémentaire**, touchez **Page d'approbation ouverte**, terminez la vérification dans votre navigateur, puis touchez **J'ai fini**.

**Résultat attendu :** White Noise affiche **Connexion en cours…**, puis poursuit la configuration du compte.

Si votre application de signature refuse la demande, ne répond pas à temps ou est inaccessible, touchez **Essayez encore .** Si elle a répondu pour un autre compte, ne peut pas exécuter une action nécessaire ou a mis fin à la connexion, rien n’est enregistré. Touchez **Commencez à nouveau** et refaites l’association.

Messages de connexion et marche à suivre :

- **Ceci est une clé publique. Saisissez votre clé secrète (nsec) pour vous connecter.** Remplacez le npub par votre nsec.
- **Cela ne ressemble pas à une clé nsec ou npub valide.** Vérifiez qu’il n’y a pas de fautes de frappe ni de caractères manquants.
- **Impossible de se connecter avec cette clé. Vérifiez-la et réessayez.** Ce message apparaît aussi pour une clé chiffrée commençant par `ncryptsec1`, que cet écran ne peut pas importer.
- **La configuration du compte n’est pas allée au bout. Touchez à nouveau Se connecter pour la reprendre.** ou **La configuration du compte est encore en cours. Touchez à nouveau Se connecter pour la terminer.** Touchez à nouveau **Connexion**.
- **État de compte inattendu, la connexion a été interrompue. Rien n’a été modifié.** Consultez [Problèmes d’accès](/docs/troubleshooting/access).

Sans connexion, White Noise affiche **Pas de connexion Internet** et vous demande de vous reconnecter puis de réessayer.

## Terminer la configuration du compte

Si **Configurer le compte** s’ouvre après la connexion, White Noise vérifie votre compte par étapes. La barre de progression indique l’étape en cours, et la page vous présente une décision à la fois. Les vérifications portent sur votre profil, votre liste d’abonnements, vos relais de lecture et d’écriture, vos relais de réception, l’utilisation de l’appareil et vos clés de messagerie. Vous voyez **Vérification de votre compte…**, l’étape en cours (**Étape X sur Y**) et le nombre d’étapes terminées. Certaines vérifications prennent plus de temps. Touchez **Détails** pour voir chaque vérification sous **Vérifications de configuration**, avec un état comme **En attente**, **Vérification**, **Prêt**, **Action requise**, **Réessayer**, **En attente de l’application de signature** ou **Ignoré**. **Autres options** affiche d’autres actions.

Si vous devez prendre une décision sur les relais, touchez **Examiner les modifications suggérées** ou **Modifier les relais**, puis vérifiez les listes de relais de lecture et d’écriture proposées. Les recommandations conservent les entrées existantes, tandis qu’une liste personnalisée supprime celles que vous omettez. Les modifications peuvent affecter vos autres applications Nostr. Vérifiez donc les listes avant de choisir **Enregistrer**. Choisissez **Abandonner la proposition** si vous ne souhaitez pas publier les modifications. Si certains relais sont inutilisables, **Retirer les relais inutilisables** les retire de la liste. Rien n’est publié avant l’enregistrement.

<figure><a href="/docs/android/setup-relays.svg"><img src="/docs/android/setup-relays.svg" alt="Configuration du compte, étape 3 sur 6, relais de lecture et d’écriture, avec des exemples de listes de relais, Enregistrer et Abandonner la proposition." loading="lazy" width="360" height="665" /></a><figcaption class="type-small">Examinez les relais de lecture et d’écriture proposés, puis enregistrez-les ou abandonnez vos modifications. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

Une décision sur le profil (**Ajouter un profil ?**) propose **Modifier le profil** ou **Continuer sans profil**. Ajouter un profil met à jour votre profil dans les autres applications Nostr.

<figure><a href="/docs/android/setup-checklist.svg"><img src="/docs/android/setup-checklist.svg" alt="Configuration du compte à l’étape 1 sur 6, Profil, avec Continuer sans profil et Modifier le profil." loading="lazy" width="360" height="380" /></a><figcaption class="type-small">La configuration du compte demande s’il faut ajouter un profil. Vous pouvez continuer sans en ajouter un et le faire plus tard. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

Vient ensuite **Discussions sur cet appareil**. White Noise indique s’il a trouvé des signes d’une connexion antérieure à ce compte, sur un autre appareil ou dans une autre application. Si c’est le cas, vous pouvez associer cet appareil après la connexion pour y retrouver les discussions de vos autres appareils. Voir [Appareils associés](/docs/using/devices/android). Si White Noise n’a pas pu terminer la vérification, il indique que les discussions d’une autre application n’apparaîtront pas ici automatiquement. Confirmez que vous avez compris pour continuer.

<figure><a href="/docs/android/setup-device.svg"><img src="/docs/android/setup-device.svg" alt="Configuration du compte, étape 5 sur 6, Discussions sur cet appareil, expliquant que les discussions de l’autre application y restent, avec des boutons pour confirmer et continuer ou voir les Détails." loading="lazy" width="360" height="500" /></a><figcaption class="type-small">Capture de la version 2026.11.17 : la configuration indique que les discussions d’une autre application n’apparaissent pas automatiquement ; dans la version 2026.12.18, vous pouvez associer cet appareil par la suite. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

Si un relais est injoignable ou si un signataire est nécessaire, choisissez **Essayer un autre relais de découverte** ou **Reconnecter l’application de signature**. Si la configuration s’arrête, touchez **Reprendre les vérifications**. Pour arrêter, choisissez **Annuler la configuration**.

Lorsque toutes les vérifications sont prêtes, White Noise affiche **Ouverture de vos discussions…** ; touchez **Ouvrir les discussions** s’il attend. Pour partir plus tôt, choisissez **Terminer plus tard** : votre progression est enregistrée, et vous choisissez à nouveau ce compte pour terminer. Tout ce qui a déjà été publié reste sur les relais.

<figure><a href="/docs/android/setup-ready.svg"><img src="/docs/android/setup-ready.svg" alt="Message Ouverture de vos discussions avec un bouton Ouvrir les discussions." loading="lazy" width="360" height="135" /></a><figcaption class="type-small">Après les six étapes, la configuration ouvre vos discussions. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

Si White Noise a trouvé ce compte sur un autre appareil, il affiche **Associer cet appareil ?** après la configuration. Voir [Associer un nouvel appareil](/docs/using/devices/android#link-a-new-device).

## Choisir de partager ou non des diagnostics

Après vos débuts dans White Noise, la liste des discussions affiche **Aidez-nous à corriger les bugs plus vite**. Touchez **Vérifier et partager** pour ouvrir **Aidez à améliorer White Noise**. Les deux options de partage sont désactivées au départ :

- **Partager les données d’utilisation** : les fonctionnalités utilisées et leur temps de réponse.
- **Partager les journaux de diagnostic** : les événements d’envoi, de réception et de synchronisation qui aident à corriger les problèmes de remise.

Il n’y a pas de bouton de confirmation. Fermer la feuille enregistre votre choix, et la fermer sans choisir enregistre les deux options comme désactivées. Après une nouvelle installation, White Noise conserve localement les journaux de diagnostic jusqu’à 24 heures sans les envoyer tant que vous n’avez pas répondu, et activer **Partager les journaux de diagnostic** peut envoyer des journaux admissibles déjà présents sur l’appareil (voir [Quand White Noise pose la question pour la première fois](/docs/settings/android/diagnostics#when-white-noise-first-asks)). Vous pouvez le modifier plus tard dans **Paramètres** > **Confidentialité et sécurité** > **Diagnostic et améliorations** ; consultez [Confidentialité](/docs/using/privacy/android#diagnostics).

## Récupérer une configuration inachevée

White Noise propose deux options de récupération, et aucune ne restaure l’historique des conversations précédentes.

- **Récupérer** apparaît dans l’invite **Récupérer ce compte ?** lorsqu’une connexion précédente s’est arrêtée en cours de route. La récupération efface la configuration inachevée et tente de vous reconnecter. Les clés d’invitation déjà publiées peuvent rester sur les relais. **Annuler** ferme l’invite et ne change rien.
- **Récupérer la configuration** apparaît sous **Récupérer la configuration de connexion ?** sur un profil enregistré dont la configuration doit être réparée. Cela déconnecte ce profil et efface la configuration non terminée ; vous devez donc vous reconnecter vous-même avec la clé privée du profil. Tout ce qui a déjà été publié sur les relais y reste, et rien de nouveau n’est publié. White Noise affiche ensuite **Configuration effacée. Reconnectez-vous avec la clé privée de ce profil.**

Si la connexion s’arrête à cause d’un état de compte inattendu, White Noise indique que rien n’a été modifié. Consultez [Problèmes d’accès](/docs/troubleshooting/access) pour plus d’aide.
