# Paramètres macOS

Ouvrez **White Noise > Paramètres…** ou appuyez sur Commande + virgule. Les Paramètres s’ouvrent dans la fenêtre principale, avec leurs pages dans la barre latérale. Saisissez du texte dans **Rechercher** en haut de la barre latérale pour trouver un paramètre par son nom.

Ce guide s’appuie sur le [code source macOS examiné](/docs/compatibility#macos).

Le premier groupe de pages concerne votre compte : **Profil**, **Clés du profil**, **Appareils**, **Notifications**, **Apparence**, **Confidentialité et sécurité**, **Utilisation des données**, **Relais** et **Agents IA**. Le second concerne l’application : **Préférences**, **Assistance**, **Faire un don** et **Outils de développement**. **Appareils** n’apparaît que lorsque l’association d’appareils est disponible. **Supprimer le profil** et **Se déconnecter…** se trouvent en bas de la barre latérale, au-dessus de la version et du numéro de compilation.

## Pages du compte

- **Profil** et **Clés du profil** : votre profil public, votre npub et la sauvegarde de votre clé privée. Voir [Votre profil](/docs/using/profiles/macos) et [Sauvegarder et récupérer votre compte](/docs/using/recovery/macos).
- **Appareils** : associez ce Mac à vos autres appareils et vérifiez les connexions. Voir [Associer ce Mac à un autre appareil](/docs/using/recovery/macos#link-this-mac-to-another-device).
- **Notifications** : voir [Notifications](/docs/using/notifications/macos).
- **Confidentialité et sécurité** : contenu distant, utilisateurs bloqués, diagnostic et effacement des données de l’app. Voir [Paramètres de confidentialité et de sécurité](/docs/using/privacy/macos) et [Diagnostic macOS et journaux locaux](/docs/settings/macos/diagnostics).
- **Utilisation des données** : dossier de téléchargement, limites de stockage et cache des médias. Voir [Médias et téléchargements](/docs/using/media/macos#download-location-and-storage).

## Apparence

- **Apparence** : **Système**, **Clair** ou **Sombre**.
- **Langue** : **Système** suit la langue de votre Mac. Les autres choix modifient White Noise immédiatement.
- **Réaction au double-clic** : l’emoji ajouté lorsque vous double-cliquez sur un message.

<figure><a href="/docs/macos/appearance.svg"><img src="/docs/macos/appearance.svg" alt="Paramètres Apparence dans White Noise pour macOS affichant le thème Apparence, Langue et Réaction au double-clic." loading="lazy" width="760" height="672" /></a><figcaption class="type-small">Apparence contrôle le thème, la langue de l’application et la réaction au double-clic. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

## Préférences

**Démarrage**

- **Lancer White Noise à l’ouverture de session** ouvre la fenêtre de White Noise lorsque vous ouvrez une session sur votre Mac. Si macOS demande une autorisation, cliquez sur **Ouvrir les réglages des ouvertures de session** et autorisez White Noise à cet endroit.
- **Restaurer la dernière discussion sélectionnée** revient à la dernière conversation que vous aviez ouverte, au lancement et lorsque vous changez de profil.

**Réactions rapides** définit les emojis affichés dans les actions des messages. Cliquez sur une réaction pour la remplacer, ou cliquez dessus en maintenant la touche Contrôle enfoncée pour la déplacer. **Rétablir les valeurs par défaut** remet l’ensemble d’origine.

<figure><a href="/docs/macos/preferences.svg"><img src="/docs/macos/preferences.svg" alt="Paramètres Préférences dans White Noise pour macOS affichant Démarrage, Réactions rapides, Traduction et Dictée." loading="lazy" width="760" height="672" /></a><figcaption class="type-small">Préférences regroupe Démarrage, Réactions rapides, Traduction et Dictée. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

### Traduction

Sous **Préférences > Traduction**, choisissez une langue dans **Traduire en**. **Comme la langue de l’app** utilise l’option que vous avez choisie sous **Langue**.

Pour traduire un message reçu, choisissez **Traduire** dans son menu. Apple Translation traduit sur ce Mac et télécharge une langue la première fois qu’elle est nécessaire. Si la traduction n’est pas disponible sur votre Mac, cette section l’indique.

### Dictée

Sous macOS 26 ou version ultérieure, **Préférences** contient aussi **Dictée**. Activez **Dicter des messages**, puis cliquez sur le bouton en forme d’onde dans le champ de message et parlez. Vos mots apparaissent dans le champ pour que vous les vérifiiez avant d’envoyer. macOS transforme votre voix en texte sur ce Mac et télécharge son modèle vocal depuis Apple ; l’audio n’est ni enregistré ni envoyé. Si **Modèle vocal** affiche **Télécharger**, cliquez d’abord dessus.

## Relais

Les relais permettent à ce compte de publier son profil et de recevoir des invitations à de nouvelles discussions. Ouvrez **Relais** pour voir les **Relais du compte** et l’état de chacun.

- **Ajouter un relais…** : saisissez une **URL du relais** qui commence par `wss://`, puis cliquez sur **Ajouter**. Les adresses `ws://` non chiffrées ne sont autorisées que pour des relais situés sur ce Mac.
- Cliquez sur un relais pour voir son **URL** et son **État**. Les commutateurs sous **Utiliser pour** prennent effet immédiatement. **Profil** publie le profil et la liste de relais de ce compte ; **Boîte de réception** reçoit les invitations à de nouvelles discussions et à des groupes.
- **Supprimer le relais…** fait cesser l’utilisation du relais par ce compte. Vous ne pouvez pas supprimer le seul relais d’un rôle ; ajoutez-en d’abord un autre.

**Avant de rétablir les valeurs par défaut :** **Rétablir les valeurs par défaut…** remplace les deux listes de relais de ce compte par les valeurs par défaut, et les relais que vous avez ajoutés sont supprimés.

Voir [Relais](/docs/settings/relays) pour comprendre le fonctionnement des relais.

<figure><a href="/docs/macos/relays.svg"><img src="/docs/macos/relays.svg" alt="Paramètres Relais dans White Noise pour macOS affichant Relais du compte, l’état de connexion, Rétablir les valeurs par défaut et Ajouter un relais." loading="lazy" width="760" height="672" /></a><figcaption class="type-small">Relais affiche Relais du compte, l’état de connexion, Rétablir les valeurs par défaut et Ajouter un relais. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

## Agents IA

Un agent s’exécute sur votre propre machine ou serveur en tant que compte distinct, et vous discutez avec lui comme avec n’importe quel contact. N’utilisez qu’un agent auquel vous faites confiance.

Sous **Connecteurs**, cliquez sur **Aperçu de l’invite** pour lire une invite de configuration, puis sur **Copier l’invite**, et collez-la dans votre agent. L’invite contient votre npub, une clé publique, mais jamais votre clé privée. **Configuration manuelle** propose **Copier la clé publique** et un lien vers la **Documentation du connecteur d'agent**.

## Assistance et dons

- **Assistance** : pour demander de l’aide ou faire une suggestion, cliquez sur **Démarrer la discussion** sous **Assistance White Noise**. Si vous avez déjà une discussion avec l’assistance, le bouton indique **Ouvrir la discussion**. **Autres moyens d’obtenir de l’aide** renvoie vers **Site web** et **Écrire à l’assistance**. Voir [Signaler un problème](/docs/troubleshooting/report-problem).
- **Faire un don** : choisissez un **Mode de don** pour voir son adresse et son code QR, ou cliquez sur **Faire un don par carte bancaire**.

## Outils de développement

Activez le **Mode développeur** pour accéder aux outils de dépannage, notamment l’export des journaux d’audit et les pages **Paquets de clés** et **Groupes en quarantaine**. Voir [Diagnostic macOS et journaux locaux](/docs/settings/macos/diagnostics#other-tools).

## Trouver votre version et les mises à jour

En bas de la barre latérale des paramètres, **White Noise ·** est suivi du numéro de version et du numéro de compilation entre parenthèses. Indiquez les deux lorsque vous signalez un problème.

Les versions DMG directes recherchent automatiquement les mises à jour via Sparkle 2 et incluent **White Noise > Rechercher des mises à jour…** dans le menu de l’application. Les versions compilées depuis les sources ne proposent pas cet élément de menu.
