# Traduire les messages

La traduction est assurée par **Offline Translator**, une application distincte qui effectue la traduction sur votre appareil. White Noise transmet le texte des messages à cette application, et vous gérez les packs de langues à l’intérieur de celle-ci.

> **Confidentialité :** Offline Translator peut écrire les messages et leurs traductions dans les journaux système d’Android. White Noise ne peut pas garantir la sécurité des textes traités par une autre application.

## Configurer Offline Translator

White Noise fonctionne uniquement avec Offline Translator à partir de la version 0.8.3, signée par son développeur d’origine. White Noise refuse toute copie portant une autre signature et ne lui envoie aucun texte.

1. Ouvrez **Paramètres > Voix et langue > Traduire** et touchez **Installer Offline Translator**. Sur la plupart des téléphones, Offline Translator s’ouvre dans Zapstore ou sur sa page Zapstore dans le navigateur. Sur les autres appareils, [Offline Translator 0.8.7](https://github.com/DavidVentura/offline-translator/releases/tag/v0.8.7) s’ouvre sur la page de publication GitHub de son éditeur.
2. Ouvrez Offline Translator et installez les packs de langues dont vous avez besoin. Installez un pack pour chaque langue source et chaque langue cible que vous voulez utiliser.
3. Revenez dans White Noise. Maintenez le doigt sur un message texte, puis touchez **Traduire**.

À la première traduction, l’application affiche un avis de confidentialité. Touchez **Accepter** pour continuer. Le moteur détecte la langue du message et traduit le texte dans la langue cible de la discussion. Il ne peut pas traduire les messages de plus de 16 384 caractères.

Lorsque la traduction est prête, un bouton à côté du message permet de basculer entre la traduction et l’original. Il affiche un anneau de progression pendant que l’application est en **Traduction sur l’appareil…**. Voir [Traduire un message](/docs/using/messages/android#translate-a-message) pour les commandes du message.

### Traduire avant d’envoyer

Ajoutez le raccourci **Traduire** au champ de saisie ou activez-y **Traduire** pour traduire votre propre texte. Le même avis de confidentialité s’affiche à la première utilisation. Le champ affiche **La traduction s'affiche ici** et **Sera envoyé**. Il envoie le texte traduit. L’envoi est bloqué si la traduction manque, est en cours ou est obsolète. La langue cible des messages sortants est enregistrée pour chaque discussion. Si vous dictez du texte avec **Traduire** activé, il est traduit à la fin de la dictée. Si l’application ne détecte pas la langue, elle vous demande de saisir un peu plus de texte.

### Dépannage

- **Installez Offline Translator pour traduire sur cet appareil :** Installez-le en suivant les étapes ci-dessus.
- **Ce moteur n’est pas vérifié ou compatible. Aucun texte n’a été envoyé.** Installez Offline Translator depuis la source de son développeur en suivant les étapes ci-dessus.
- **Cette version d’Offline Translator n’est pas prise en charge. Mettez-la à jour, puis réessayez.** Mettez Offline Translator à jour vers la version 0.8.3 ou une version ultérieure.
- **Impossible de joindre Offline Translator. Ouvrez-le une fois, puis réessayez.** Ouvrez Offline Translator, puis revenez et réessayez.
- **Offline Translator s’est arrêté ou a mis trop de temps. Réessayez.** Réessayez. Les messages longs prennent plus de temps à traduire.
- **Choisissez une langue source et réessayez :** L’application n’a pas pu détecter la langue. Choisissez-la dans le moteur, puis réessayez.
- **Installez le pack de la langue source dans le moteur :** Ouvrez Offline Translator, installez le pack de cette langue, puis réessayez.
- **Cette langue nécessite une version plus récente d’Offline Translator.** Mettez Offline Translator à jour, puis réessayez.
- **La traduction a échoué. Vérifiez les packs de langues et réessayez :** Ouvrez Offline Translator et vérifiez que les packs dont vous avez besoin sont installés.
- **Traduction indisponible. Appuyez sur Traduire pour réessayer :** Touchez de nouveau **Traduire**.
- **Aucune app n’a pu ouvrir Offline Translator ni sa page de téléchargement :** Installez un navigateur web, puis réessayez.
- **La langue cible enregistrée n’est pas disponible dans Offline Translator.** Choisissez une autre **Langue cible**.

## Paramètres globaux

<figure><a href="/docs/android/translation-settings.svg"><img src="/docs/android/translation-settings.svg" alt="Paramètres de traduction avec l’avis Offline Translator, Traduire automatiquement les messages désactivé, Langue cible et Installer depuis GitHub." loading="lazy" width="360" height="440" /></a><figcaption class="type-small">Capture de la version 2026.11.17 (où le bouton d’installation affichait Installer depuis GitHub ; la version 2026.12.18 affiche Installer Offline Translator). Sélectionnez l’image pour l’agrandir.</figcaption></figure>

Ouvrez **Paramètres > Voix et langue > Traduire**. L’écran répète l’avis de confidentialité ci-dessus. Ces réglages s’appliquent à l’appareil. Chaque profil peut les modifier dans **Paramètres > Profil > Valeurs par défaut des discussions**, et chaque discussion dans ses **Paramètres de la discussion**.

| Commande | Effet |
|---|---|
| Traduire automatiquement les messages | Active ou désactive la traduction automatique pour les discussions qui n’ont pas leur propre réglage. Elle est désactivée au départ. |
| Langue cible | Langue vers laquelle les messages sont traduits. Par défaut, il s’agit de la langue de l’appareil si Offline Translator la prend en charge, ou de l’anglais. Choisir une langue dans la liste n’installe pas son pack. Ajoutez-le dans Offline Translator. |
| Ouvrir Offline Translator | Ouvre Offline Translator, où vous installez et gérez les packs de langues. S’il n’est pas installé, cette commande affiche **Installer Offline Translator**. |

**Traduire** sur un message fonctionne toujours, quel que soit ce réglage. La traduction automatique ne s’exécute que là où le réglage effectif de la discussion est activé.

## Une discussion

Ouvrez les détails d’une discussion, puis **Paramètres de la discussion**, et touchez **Traduire automatiquement les messages** ou **Langue cible** pour régler la discussion. Le choix est enregistré séparément pour chaque profil. Les modifications s’appliquent immédiatement.

- **Par défaut** suit les **Valeurs par défaut des discussions** du profil, qui suivent à leur tour le réglage de l’appareil. La valeur qui serait utilisée est indiquée à côté.
- **Activé**, **Désactivé** ou une langue sélectionnée s’applique uniquement à cette discussion.
- **Ouvrir Offline Translator** se trouve sous ces lignes, ou **Installer Offline Translator** si l’application est absente.

Changer le mode ne change pas la langue cible. Ces paramètres ne mémorisent que vos choix. Le texte des messages et les traductions n’y sont pas conservés.

[Paramètres Android](/docs/settings/android)
