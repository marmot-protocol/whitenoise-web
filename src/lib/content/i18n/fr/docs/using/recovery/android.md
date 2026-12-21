# Sauvegarder et récupérer votre compte

Votre clé privée est ce qui vous permet de vous reconnecter à ce profil, et vous seul la détenez. White Noise n’a aucun moyen de la récupérer à votre place ; sauvegardez-la donc avant de vous déconnecter, d’effacer un compte ou de changer de téléphone.

## Ce que restaure une sauvegarde de clé

Une sauvegarde de clé privée restaure votre identité : votre profil et la possibilité de vous connecter en tant que vous-même. L’historique des messages et l’état du chiffrement de groupe (MLS) se trouvent sur l’appareil où ils ont été créés et ne font pas partie de la sauvegarde. Si vous passez à un nouveau téléphone avec seulement votre clé, votre identité vous suit et vos conversations restent sur l’ancien appareil. Pour rejoindre à nouveau des groupes depuis un nouvel appareil, demandez aux membres de vous réinviter.

Si votre ancien téléphone est encore connecté, associez plutôt le nouveau. Connectez-vous sur le nouveau téléphone, choisissez **Associer cet appareil** et confirmez les émojis sur l’ancien téléphone. Vos appareils ajoutent ensuite le nouveau téléphone aux discussions auxquelles le compte participe déjà. Consultez [Appareils associés](/docs/using/devices/android). Si les [Sauvegardes de l’historique](/docs/settings/android#history-backups) sont activées, vous pouvez aussi utiliser des mots de récupération distincts pour restaurer les anciens messages dans les discussions que le nouveau téléphone a rejointes.

## Import d’une sauvegarde chiffrée

White Noise exporte les sauvegardes d’identité sous forme de chaînes NIP-49 `ncryptsec1` protégées par votre phrase secrète. Les écrans de connexion actuels exigent une clé privée déchiffrée, indiquée par `nsec` dans ces guides. Avant de supprimer une identité ou les données de son application, gardez le profil existant connecté sur son appareil et gardez la sauvegarde `ncryptsec1` et sa phrase secrète à disposition. Demandez aux mainteneurs du runtime ou de l’application une méthode de confiance pour déchiffrer NIP-49 localement, et vérifiez qu’elle produit votre `nsec` avant de supprimer quoi que ce soit. Gardez la clé et la phrase secrète sur des appareils de confiance ; évitez les convertisseurs en ligne et les envois sur le web.

## Sauvegarder votre clé privée

<figure><a href="/docs/android/backup-dialog.svg"><img src="/docs/android/backup-dialog.svg" alt="Boîte de dialogue Clé privée chiffrée avec les champs de mot de passe et de confirmation vides." loading="lazy" width="360" height="416" /></a><figcaption class="type-small">Utilisez un mot de passe long et unique et confirmez-le avant d’exporter votre clé privée chiffrée. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

Sous **Clés du profil**, chaque action concernant la clé privée, y compris l’affichage, la copie et les deux types d’export, demande d’abord de déverrouiller l’écran ou de vous authentifier par biométrie sous **Authentifiez-vous pour accéder à votre clé privée**. Si aucun verrouillage d’écran n’est configuré, l’application affiche **Configurez d’abord un verrouillage d’écran dans les paramètres Android.**

Si vous avez créé ce profil avec **S'inscrire** sur ce téléphone, la liste des discussions affiche **Enregistrez votre clé privée** dès que vous avez une discussion. **Enregistrer la clé** ouvre **Clés du profil**. **Pas maintenant** masque définitivement le rappel. Il disparaît aussi lorsque vous copiez ou exportez la clé.

1. Allez dans **Paramètres** > **Profil** > **Clés du profil**.
2. Sous **Exporter**, touchez **Exporter la clé privée chiffrée**.
3. Saisissez un **Mot de passe** et répétez-le dans **Confirmer le mot de passe**. Choisissez un mot de passe long et unique ; l’indicateur de **Robustesse** l’évalue de **Trop courte** à **Phrase forte**. Vous avez besoin de ce mot de passe pour ouvrir le fichier.
4. Touchez **Exporter** pour enregistrer la sauvegarde dans un fichier de votre choix, ou touchez **Voir la sauvegarde** pour la consulter d’abord.
5. Terminez l’enregistrement à l’emplacement choisi.

Résultat attendu : un fichier de sauvegarde chiffré à l’emplacement choisi. La sauvegarde n’existe qu’une fois l’enregistrement terminé. Vérifiez que le fichier se trouve à l’emplacement choisi. Conservez le mot de passe séparément de la sauvegarde, car vous avez besoin des deux pour restaurer.

**Voir la sauvegarde** ouvre **Votre sauvegarde chiffrée** avec **Copier** et **Exporter**. L’aperçu se masque après 30 secondes ou lorsque vous quittez l’écran. Une sauvegarde copiée est effacée du presse-papiers après environ une minute.

### Copier ou exporter la clé privée brute

Quiconque possède votre clé privée contrôle votre profil. Il est impossible de récupérer ou de réinitialiser cette clé. Utilisez la sauvegarde chiffrée, ou ne conservez la clé brute que dans un gestionnaire de mots de passe de confiance.

- **Afficher la clé privée** affiche la clé sur cet écran sans la copier ni la partager. La clé est de nouveau masquée après 30 secondes ou lorsque vous quittez l’écran.
- **Copier la clé privée** la copie dans le presse-papiers, marquée comme sensible. White Noise l’efface après environ 60 secondes, même si vous quittez l’écran. L’effacement est ignoré si vous copiez autre chose entre-temps. Android peut l’exécuter avec un léger retard ; collez donc la clé immédiatement et ne vous fiez pas au minuteur.
- **Exporter le nsec** ouvre **Gardez votre clé privée en sécurité**. Choisissez **Partager** pour envoyer la clé en texte brut à une application de votre choix, ou **Exporter le nsec** pour l’enregistrer dans un fichier texte brut sans mot de passe. Le partage expose la clé à l’application que vous choisissez.

Vous pouvez utiliser la même clé privée pour vous connecter à d’autres applications Nostr avec la même identité, avec la même clé publique. Ne la donnez qu’aux applications à qui vous faites confiance pour la conserver, ou gardez-la dans une application de signature comme Amber, qui signe pour d’autres applications sans leur remettre la clé.

Si **Clés du profil** affiche **Connecté avec Amber**, Amber détient la clé privée de ce profil. Gérez les sauvegardes dans Amber. Si vous voyez **Connectez-vous avec une application de connexion à distance**, votre application de signature détient la clé et approuve chaque action. Sauvegardez la clé depuis cette application.

### Si un export s’arrête

- **Export expiré** : retournez dans **Clés du profil** et recommencez. Aucune donnée de clé n’a été écrite.
- **Impossible d’enregistrer le fichier** : choisissez un autre emplacement et réessayez.
- **Impossible d’ouvrir le partage** : choisissez une autre application ou enregistrez plutôt la clé dans un fichier.

## Se déconnecter

Sauvegardez d’abord votre clé privée si ce n’est pas déjà fait. Dans **Paramètres**, ou dans **Clés du profil** sous **Session du compte**, touchez **Se déconnecter**. La déconnexion conserve sur l’appareil les données locales de ce compte, notamment les groupes, l’historique des messages et les brouillons de texte, ainsi que la connexion enregistrée. Pendant la déconnexion, les notifications de ce compte s’arrêtent et les données temporaires sont effacées. Les messages vocaux non envoyés sont supprimés. Reconnectez-vous depuis le sélecteur de compte pour revenir.

La fenêtre de déconnexion comporte une option **Retirer les clés d’invitation des relais**, activée par défaut. Tant qu’elle est activée, la déconnexion retire vos clés d’invitation publiées des relais, de sorte que personne ne peut vous inviter dans de nouveaux groupes avant votre prochaine connexion. Désactivez l’option pour que les clés restent publiées.

Un avis indiquant que certaines clés d’invitation peuvent encore se trouver sur les relais signifie que la déconnexion s’est terminée alors que le nettoyage des relais est incomplet.

## Se déconnecter et effacer

> **Avertissement :** **Se déconnecter & effacer** supprime définitivement les messages et les données de chiffrement de groupe de ce compte, retire sa clé de connexion de cet appareil et retire ses clés d’invitation publiées des relais. Vous pourrez vous reconnecter plus tard avec la même clé. Les anciens groupes, messages et médias disparaissent définitivement de cet appareil, et rejoindre à nouveau des groupes nécessite de nouvelles invitations.

1. Sauvegardez d’abord votre clé privée, et vérifiez que la sauvegarde est enregistrée.
2. Sous **Session du compte**, touchez **Se déconnecter & effacer** et lisez **Ce qui est supprimé**.
3. Touchez **Se déconnecter & effacer** pour continuer.
4. Saisissez WIPE dans **Validation**, puis touchez **Effacer**.

Résultat attendu : la progression passe de la sortie des groupes et du retrait des clés d’invitation à l’effacement des données locales. Elle se termine par **Compte effacé de cet appareil**. Cela peut prendre une minute. Laissez White Noise ouvert jusqu’à la fin.

Si une opération n’a pas abouti, l’application affiche **Effacement terminé avec … problèmes** avec le nombre de problèmes. La liste peut aussi indiquer que la sortie de certaines discussions est laissée à vos autres appareils ou qu’il n’a pas été possible de leur demander de terminer la déconnexion de cet appareil. Dans ce cas, ils peuvent toujours l’afficher jusqu’à ce que vous le supprimiez depuis l’un d’entre eux.

Si le résultat affiche **Effacement des données locales incomplet** ou **Impossible d'effacer le compte**, lisez la liste du résultat et notez ce qu’elle indique avant de toucher **Fermer**. N’utilisez une action de récupération que si l’application en propose explicitement une. Contactez ensuite l’assistance avec ces détails. Ne réinstallez pas, n’effacez pas le stockage de l’application et ne relancez pas l’effacement tant que l’assistance ne le conseille pas, car répéter des étapes destructrices peut rendre l’état restant plus difficile à démêler.

## Voir aussi

- [Paramètres de confidentialité et de sécurité](/docs/using/privacy/android)
