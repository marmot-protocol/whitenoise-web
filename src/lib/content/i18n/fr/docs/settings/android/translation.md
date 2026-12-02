# Traduire les messages

La traduction est assurée par **Offline Translator**, une application distincte qui effectue la traduction sur votre appareil. White Noise transmet le texte des messages à cette application, et vous gérez les packs de langues à l’intérieur de celle-ci.

> **Confidentialité :** Offline Translator peut écrire le texte des messages et leurs traductions dans les journaux système d’Android. White Noise ne peut pas garantir la sécurité d’un texte traité par une autre application.

## Configurer Offline Translator

La version Android de White Noise actuellement examinée ne fonctionne qu’avec Offline Translator signé par son développeur d’origine, dans ses versions 0.8.3, 0.8.4 et 0.8.5. White Noise n’accepte pas automatiquement les versions plus récentes. Chaque nouvelle version doit être soumise à un contrôle de compatibilité avant que White Noise la prenne en charge.

1. Installez [Offline Translator 0.8.5](https://github.com/DavidVentura/offline-translator/releases/tag/v0.8.5) depuis la publication GitHub de l’éditeur. S’il n’est pas installé, **Paramètres > Voix et langue > Traduire** affiche **Installer depuis Zapstore** lorsque Zapstore propose une version prise en charge, et sinon **Installer depuis GitHub**. Pour le moment, Zapstore liste une version plus ancienne ; l’application ouvre donc GitHub.
2. Ouvrez Offline Translator et installez les packs de langues dont vous avez besoin. Installez un pack pour chaque langue source et chaque langue cible que vous voulez utiliser.
3. Revenez dans White Noise. Maintenez le doigt sur un message texte, puis touchez **Traduire**.

La première fois que vous traduisez, l’application affiche un avis de confidentialité. Touchez **Accepter** pour continuer. Le moteur détecte la langue du message et traduit vers la langue cible de la discussion. Si la langue cible de la discussion ne peut pas être utilisée, le moteur choisit la langue de votre appareil. Les messages de plus de 16 384 caractères ne peuvent pas être traduits.

Lorsque la traduction est prête, un bouton à côté du message permet de basculer entre la traduction et l’original. Il affiche un anneau de progression pendant que l’application est en **Traduction sur l’appareil…**. Voir [Traduire un message](/docs/using/messages/android#translate-a-message) pour les commandes du message.

### Traduire avant d’envoyer

Ajoutez le raccourci **Traduire** au champ de message, ou activez **Traduire** à cet endroit, pour traduire votre propre texte. La première utilisation affiche le même avis de confidentialité. Le champ de message affiche **La traduction s'affiche ici** et **Sera envoyé**, et envoie le texte traduit, pas votre original. L’envoi est bloqué tant que la traduction est absente, en attente ou périmée. La langue cible des messages sortants est enregistrée pour chaque discussion. La traduction est désactivée pendant que vous dictez. Si l’application ne parvient pas à détecter la langue, elle vous demande de saisir un peu plus de texte.

### Dépannage

- **Installez Offline Translator pour traduire sur cet appareil :** Installez-le depuis le lien ci-dessus.
- **Ce moteur n’est pas vérifié ou compatible. Aucun texte n’a été envoyé :** Installez une version prise en charge depuis le lien ci-dessus.
- **Choisissez une langue source et réessayez :** L’application n’a pas pu détecter la langue. Choisissez-la dans le moteur, puis réessayez.
- **Installez le pack de la langue source dans le moteur :** Ouvrez Offline Translator, installez le pack de cette langue, puis réessayez.
- **Cette langue nécessite une version plus récente d’Offline Translator :** Mettez Offline Translator à jour vers une version prise en charge, puis réessayez.
- **La traduction a échoué. Vérifiez les packs de langues et réessayez :** Ouvrez Offline Translator et vérifiez que les packs dont vous avez besoin sont installés.
- **Traduction indisponible. Appuyez sur Traduire pour réessayer :** Touchez de nouveau **Traduire**.
- **Aucune app n’a pu ouvrir Offline Translator ni sa page de téléchargement :** Installez un navigateur web, puis réessayez.
- **La langue cible enregistrée n’est pas disponible dans Offline Translator. Choisissez une autre langue :** Choisissez une autre **Langue cible**.

## Paramètres globaux

<figure><a href="/docs/android/translation-settings.svg"><img src="/docs/android/translation-settings.svg" alt="Paramètres de traduction avec l’avis Offline Translator, Traduire automatiquement les messages désactivé, Langue cible et Installer depuis GitHub." loading="lazy" width="360" height="440" /></a><figcaption class="type-small">Les paramètres de traduction nomment le moteur recommandé et expliquent où le texte est traité avant que vous activiez la traduction automatique. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

Ouvrez **Paramètres > Voix et langue > Traduire**. L’écran recommande Offline Translator, qui traduit sur votre appareil, et répète l’avertissement de confidentialité ci-dessus.

| Commande | Effet |
|---|---|
| Traduire automatiquement les messages | Active ou désactive la traduction automatique pour chaque discussion qui utilise le réglage global. Elle est désactivée au départ. |
| Langue cible | La langue vers laquelle les messages sont traduits. L’anglais est la langue par défaut. Choisir une langue dans la liste n’installe pas le pack correspondant. Installez-le dans Offline Translator. |
| Ouvrir le moteur | Ouvre Offline Translator, où vous installez et gérez les packs de langues. S’il n’est pas installé, cette commande affiche à la place **Installer depuis Zapstore** ou **Installer depuis GitHub**. |

**Traduire** sur un message fonctionne toujours, quel que soit ce réglage. La traduction automatique ne s’exécute que là où le réglage effectif de la discussion est activé.

## Une discussion

Ouvrez les détails d’une discussion et touchez **Traduire automatiquement les messages** pour le définir pour cette discussion. Le choix est enregistré séparément pour chaque profil. Les changements s’appliquent dès que vous les faites, et **Fermer** ferme la boîte de dialogue.

- **Utiliser le réglage global** suit **Paramètres > Voix et langue > Traduire**. **Activé** ou **Désactivé** le remplace pour cette discussion uniquement.
- **Utiliser la langue cible globale** est coché au départ. Décochez-le pour choisir une **Langue cible** différente pour cette discussion.
- **Ouvrir le moteur** ouvre Offline Translator, ou affiche une action d’installation s’il n’est pas installé.

Changer le mode ne change pas la langue cible. Ces paramètres ne mémorisent que vos choix. Le texte des messages et les traductions n’y sont pas conservés.

[Paramètres Android](/docs/settings/android)
