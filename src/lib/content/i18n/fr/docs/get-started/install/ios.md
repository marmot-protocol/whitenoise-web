# Installer et configurer White Noise

White Noise pour iOS fonctionne sous iOS 18 ou version ultérieure. Une fois l’application installée, vous pouvez créer un nouveau profil ou vous connecter avec une identité Nostr que vous possédez déjà.

## Obtenir l’application

1. Rendez-vous sur l’[App Store](https://apps.apple.com/app/id6773000993) et installez White Noise.
2. Ouvrez White Noise. La première fois, l’écran de bienvenue renvoie, au-dessus de ses boutons, vers les Conditions d’utilisation et la Politique d’utilisation acceptable. Lisez-les d’abord, car toucher **Se connecter** ou **S’inscrire** vaut acceptation.

**Résultat attendu :** l’écran de bienvenue affiche **S’inscrire** et **Se connecter**.

<figure><a href="/docs/ios/welcome.svg"><img src="/docs/ios/welcome.svg" alt="Écran de bienvenue de White Noise avec les boutons Se connecter et S’inscrire." loading="lazy" width="1206" height="1520" /></a><figcaption class="type-small">L’écran de bienvenue avec Se connecter et S’inscrire. Au premier lancement, toucher l’un ou l’autre bouton vaut acceptation des conditions liées. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

## Créer un nouveau profil

**Avant de vous inscrire, sachez que votre profil est public.** Tout le monde peut voir votre nom et votre photo ainsi que votre bio, y compris les personnes qui utilisent d’autres applications sur le même réseau. Les photos peuvent rester en ligne même après leur suppression ; pensez donc à utiliser un pseudonyme et une image que vous acceptez de partager.

1. Touchez **S’inscrire** sur l’écran de bienvenue pour ouvrir le formulaire de profil.
2. Gardez le **Nom** suggéré ou saisissez le vôtre. Le texte **À propos** et une photo sont facultatifs.
3. Touchez **S’inscrire** pour créer votre profil.

<figure><a href="/docs/ios/sign-up.svg"><img src="/docs/ios/sign-up.svg" alt="Formulaire d’inscription avec le nom fictif Emerald Flounder et un champ À propos vide." loading="lazy" width="1206" height="2340" /></a><figcaption class="type-small">Un pseudonyme suffit. Le bouton S’inscrire exige un nom. Votre nom, votre photo et votre bio sont publics. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

Si l’enregistrement de votre progression d’inscription échoue, libérez de l’espace de stockage sur votre appareil et réessayez. Si la restauration d’une inscription inachevée échoue, touchez **Réessayer** ou **Supprimer le brouillon**. Supprimer le brouillon n’efface que le formulaire d’inscription enregistré sur cet appareil et conserve vos comptes, ainsi que tout ce qui a déjà été envoyé ou publié.

## Se connecter avec une identité existante

Pour une sauvegarde chiffrée, suivez d’abord [Import d’une sauvegarde chiffrée](/docs/settings/identity#encrypted-backup-import).

Votre clé publique (npub) est l’adresse que vous partagez avec les autres, et votre clé privée (nsec) vous connecte. Gardez votre nsec secrète, car quiconque la possède peut agir à votre place.

**Avant d’approuver une liste de relais :** l’enregistrer la publie comme votre liste de relais publique. Elle remplace la liste précédente et supprime toutes les entrées que vous omettez ; vérifiez donc chaque adresse avant de l’approuver.

1. Touchez **Se connecter** sur l’écran de bienvenue pour ouvrir le formulaire de clé privée.
2. Saisissez votre **Clé privée**, qui commence par nsec. Vous pouvez aussi scanner un QR code qui la contient.
3. Touchez **Se connecter** et patientez pendant que White Noise prépare votre compte.

<figure><a href="/docs/ios/sign-in.svg"><img src="/docs/ios/sign-in.svg" alt="Feuille Se connecter avec un champ de clé privée vide, un bouton Coller et une commande de scan de QR code." loading="lazy" width="1206" height="900" /></a><figcaption class="type-small">Le champ de clé privée est vide dans cet exemple. Ne partagez jamais une capture d’écran contenant votre clé privée. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

Après votre connexion, une liste **Préparation de vos discussions** vérifie votre profil, les personnes que vous suivez, les relais, la boîte de réception des messages, les discussions sur cet appareil et la messagerie sécurisée. Touchez **Examiner et continuer** pour tout élément qui demande votre attention, et vérifiez chaque proposition avant de l’approuver. Lorsque tout est prêt, touchez **Ouvrir les discussions**.

**Votre profil.** Si White Noise ne trouve aucun profil, ou un profil que vous devez examiner, le formulaire de profil s’ouvre de lui-même. Sans profil, il s’intitule **Ajoutez votre profil**, et vous pouvez ajouter un nom et une photo maintenant ou plus tard dans les Paramètres. Touchez **Enregistrer** pour le publier, ou **Pas maintenant** pour l’ignorer. Si l’étape échoue, touchez **Réessayer**. Lorsqu’elle ne peut pas continuer, **Annuler la connexion** apparaît aussi ici.

**Relais.** Les relais de réception reçoivent les invitations à de nouvelles discussions et à des groupes. Si White Noise ne trouve aucune liste de relais utilisable, il propose des relais par défaut ou la recherche d’un relais que vous avez utilisé avec ce profil. La recherche ne fait que lire depuis ce relais. Choisir **Remplacer par les relais par défaut** vous demande d’abord de confirmer. Si vous avez déjà une liste de relais de réception, les relais par défaut la remplacent et les relais que vous omettez cessent de recevoir vos invitations. Vous examinez la modification avant que quoi que ce soit ne soit publié.

**Discussions sur cet appareil.** Chaque connexion démarre avec son propre historique de discussions. Les discussions d’une autre application ou d’un autre appareil y restent et n’apparaissent pas ici. Lorsque quelqu’un démarre une nouvelle discussion avec vous, elle peut arriver dans l’une ou l’autre application. Lors de la connexion, White Noise valide généralement cette étape à votre place et ne l’affiche que si quelque chose mérite votre attention. Touchez alors **Continuer**, ou **Continuer quand même** si White Noise a trouvé des clés de messagerie provenant d’une autre application ou n’a pas pu vérifier. Une fois la configuration terminée, vous pouvez [associer cet iPhone](#link-this-iphone) à un autre appareil sur lequel vous êtes connecté au même profil.

La configuration peut s’arrêter à quelques endroits :

- **Une étape demande un nouvel examen :** touchez **Vérifier à nouveau** pour répéter les vérifications, ou **Examiner et continuer** pour corriger l’élément affiché.
- **La configuration s’arrête avec une erreur :** touchez **Réessayer**.
- **Cette connexion ne peut pas continuer :** touchez **Annuler la connexion**, puis confirmez. Vous vous reconnectez ensuite ; les modifications déjà publiées sont conservées.
- **Votre clé est rejetée :** vérifiez qu’il n’y a pas de caractères manquants ou en trop.
- **Un code scanné contient autre chose qu’une clé privée :** touchez **Réessayer** et scannez le bon code.
- **Un autre de vos appareils a dissocié celui-ci :** White Noise demande **Supprimer le profil dissocié ?** La suppression efface la copie des discussions de ce profil présente sur cet appareil. Touchez **Supprimer et se connecter** pour le supprimer et vous reconnecter, puis associez de nouveau cet appareil. Touchez **Annuler** pour le conserver.

## Associer cet iPhone

L’association amène sur cet iPhone les discussions d’un appareil sur lequel vous êtes déjà connecté au même profil. Connectez-vous d’abord sur cet iPhone avec la clé privée du profil. Les deux appareils doivent disposer d’une version à jour de White Noise.

Si White Noise constate que ce profil était connecté sur un autre appareil avant celui-ci, la liste des discussions demande une fois, après la configuration, **Déjà connecté sur un autre appareil ?** Touchez **Associer cet iPhone** pour commencer, ou **Pas maintenant** pour passer. Pour l’associer plus tard, ouvrez **Paramètres**, touchez **Appareils**, puis **Associer à un autre appareil**.

1. Sur l’écran **Associer cet appareil**, touchez **Commencer l’association** s’il apparaît. Depuis la liste des discussions, l’association démarre immédiatement.
2. Ouvrez White Noise sur votre autre appareil. Il doit être en ligne. La demande y apparaît et expire au bout de 10 minutes.
3. Vérifiez que les deux appareils affichent les mêmes sept emojis, dans le même ordre. Ne touchez **Ils correspondent** que si c’est le cas.
4. Confirmez sur votre autre appareil. Gardez White Noise ouvert sur les deux appareils pendant qu’il ajoute celui-ci.
5. Lorsque **Appareil associé** apparaît, vous pouvez saisir un nom sous **Nommer cet iPhone** et toucher **Enregistrer le nom**. Touchez **Terminé**.

Si les emojis ne correspondent pas, touchez **Ils ne correspondent pas**. Les appareils ne sont pas associés. Si vous ne vous attendiez pas à des emojis différents, quelqu’un d’autre a peut-être votre clé privée. Le même avertissement apparaît lorsque les appareils ne peuvent pas se vérifier mutuellement.

Si l’association s’interrompt, l’écran en explique la raison, par exemple lorsqu’elle a pris trop de temps ou que l’autre appareil doit être mis à jour. Touchez **Réessayer** avec les deux appareils ouverts, ou **Fermer**.

Les discussions prêtes apparaissent à mesure que votre autre appareil ajoute celui-ci. Les discussions plus anciennes qui nécessitent une mise à jour restent sur votre autre appareil jusqu’à ce que tout le monde ait mis à jour White Noise, puis s’activent automatiquement. Touchez **Pourquoi mes discussions ne sont-elles pas ici ?** sur une liste de discussions vide, ou **Plus d’infos** sur la bannière **Des discussions anciennes manquent ?**, pour en savoir plus.

Si vous préférez ne pas associer cet appareil, vous pouvez repartir de zéro. White Noise cesse alors de vous interroger sur vos connexions précédentes, et seules les discussions auxquelles vous êtes invité à partir de maintenant apparaissent ici. Vous pouvez toujours associer cet appareil plus tard. Ouvrez **Paramètres > Appareils**, touchez **Non, repartir de zéro** sous **Connexions à examiner**, puis confirmez.

Sur iPad, les mêmes étapes utilisent **Associer cet iPad**. Pour approuver une association sur votre autre appareil, retirer un appareil ou examiner les connexions, voir [Appareils](/docs/settings/ios#devices).

## Récupérer une configuration inachevée

White Noise propose deux options de récupération. Toutes deux ne réparent que la configuration, et l’historique des conversations précédentes n’est restauré avec aucune des deux.

- **Récupérer l’identité** apparaît lorsqu’une connexion précédente s’est arrêtée avant la fin de la configuration. Elle supprime cette configuration incomplète de cet appareil, puis tente à nouveau la connexion. Un paquet de clés (KeyPackage) issu de la tentative échouée peut rester publié sur les relais.
- **Récupérer la configuration** apparaît sur l’écran **Récupération de connexion** lorsque White Noise ne peut pas restaurer la configuration de connexion enregistrée d’un profil. Elle déconnecte le profil et réinitialise sa configuration ; vous devez donc vous reconnecter vous-même avec la clé privée. Rien ne change sur les relais. Le même écran propose **Supprimer le profil de cet appareil**, qui supprime la clé enregistrée et les discussions locales de ce profil.

Après une déconnexion normale, le parcours de bienvenue liste le profil sous **Prêt à se connecter**. Son bouton **Se connecter** demande toujours la clé privée du profil. Touchez **Se connecter avec un autre compte** pour utiliser une autre clé.

Pour plus d’aide, consultez [Problèmes d’accès](/docs/troubleshooting/access), ou suivez [Signaler un problème](/docs/troubleshooting/report-problem) si le problème persiste. Une fois la configuration terminée, passez à [Envoyer un message](/docs/get-started/first-message/ios).
