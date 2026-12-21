# Relais

Les relais permettent à votre profil de publier des informations, de recevoir des invitations à des discussions et de distribuer des messages. Chaque profil a ses propres réglages de relais. Les applications des autres personnes lisent vos listes de relais publiées pour trouver où vous joindre ; si ces listes sont absentes, il se peut que l’on ne puisse pas vous inviter.

## Rôles des relais

| Rôle | Libellé Android | Libellé iOS | Fonction |
|---|---|---|---|
| Publication | Où je publie (Profil) | Relais de compte | Publie votre profil et vos informations de connexion. Les modifications sont publiées sous forme de votre liste de relais NIP-65. |
| Réception | Où je reçois (Boîte de réception) | Relais de boîte de réception | L’endroit où l’on vous envoie des invitations à des discussions et à des groupes. Les modifications sont publiées sous forme de votre liste de relais de réception. |

Les commandes de relais Android et iOS ci-dessous exigent des URL wss://. Pour les commandes de relais Windows et Linux, voir [Paramètres sous Linux et Windows](/docs/settings/linux). Pour macOS, voir [Paramètres macOS](/docs/settings/macos#relays).

## Android

<figure><a href="/docs/android/relays.svg"><img src="/docs/android/relays.svg" alt="Écran Relais réseau avec les listes publiées Où je publie et Où je reçois entourées, cinq relais du profil et Ajouter un relais." loading="lazy" width="1080" height="2160" /></a><figcaption class="type-small">Listes de relais indique si Où je publie et Où je reçois sont publiées. Relais du profil liste chaque relais que ce profil utilise. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

Ouvrez **Paramètres > Profil > Relais réseau**. **Listes de relais** indique si vos listes sont publiées, et **Relais du profil** liste chaque relais que ce profil utilise. Touchez un relais pour ouvrir **Relais**, qui affiche son adresse et ses rôles sous **Utiliser pour**.

### Ajouter un relais

1. Touchez **Ajouter un relais**.
2. Saisissez une URL unique qui commence par wss://.
3. Sous **Utiliser pour**, choisissez au moins un rôle, puis enregistrez.

### Supprimer un relais

Ouvrez le relais et touchez **Supprimer le relais**, puis confirmez. Ce profil cesse d’utiliser le relais, et les discussions existantes gardent leurs relais. S’il s’agit du seul relais pour un rôle, **Supprimer le relais** n’est pas disponible et l’écran vous demande d’abord d’ajouter un autre relais pour ce rôle.

### Listes de relais

L’état affiché est « Publiée », « Manquante » ou « État indisponible ». **Actualiser les listes publiées** vérifie de nouveau l’état. **Publier les listes manquantes** publie les listes manquantes pour que les autres sachent où vous joindre. En cas d’échec de la publication, vos réglages de relais sont conservés.

Un relais marqué **Action requise** a été importé avec une adresse qui n’est pas une adresse wss:// sécurisée, ou qui ne peut pas être utilisée. Ses affectations de rôles ont été conservées lors de l’importation. Ajoutez un relais sécurisé pour le remplacer ou supprimez le relais importé.

Un relais .onion importé est marqué **Nécessite Tor**. White Noise ne se connecte pas via Tor et ignore donc ce relais. Si vous modifiez les listes ici, elles sont republiées sans ce relais.

### Remise des invitations

**Remise des invitations** vérifie les relais de votre liste **Où je reçois**. **Vérifier les relais de réception** demande à chaque relais vos invitations, comme le ferait la personne qui vous en envoie une. Cette action ne change rien. Chaque relais affiche ensuite **Boîte vérifiée**, **Boîte non vérifiée** ou **A refusé votre boîte**.

Si des invitations risquent de ne pas vous parvenir, un avertissement s’affiche, par exemple **Un seul relais de réception** ou **Certains relais de réception ont refusé votre boîte**. **Ajouter un relais de réception de secours**, **Ajouter un relais de réception** et **Retirer de la liste de réception** vous permettent de corriger votre liste de réception. Rien n’est publié avant que vous confirmiez. Si un relais retiré de la liste de réception figure aussi sous **Où je publie**, il y reste.

### Rétablir les valeurs par défaut

> **Avertissement :** **Rétablir les relais par défaut** remplace la liste de relais et les affectations de rôles de ce profil par les valeurs par défaut, et vos relais personnalisés sont supprimés.

### Contacter l’assistance

**Discutez avec l’équipe de White Noise** (dans **Paramètres > Aide et assistance**) nécessite un relais de réception publié sur le profil. Si l’écran d’assistance affiche **Les relais du profil nécessitent votre attention**, touchez **Ouvrir les relais**.

## iOS

L’image montre une version locale antérieure sur le simulateur iOS, et non un binaire de l’App Store. Voir les [détails des captures iPhone](/docs/compatibility#iphone).

<figure><a href="/docs/ios/relays.svg"><img src="/docs/ios/relays.svg" alt="Écran Relais iOS montrant Relais de compte et Relais de boîte de réception avec les commandes Ajouter un relais." loading="lazy" width="1206" height="2120" /></a><figcaption class="type-small">Relais de compte et Relais de boîte de réception ont des listes distinctes. Ce sont les adresses d’exemple de ce profil synthétique, et non des valeurs par défaut garanties. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

Ouvrez **Paramètres > Relais**. Une liste vide affiche Aucun relais publié.

1. Dans **Relais de compte** ou **Relais de boîte de réception**, touchez **Ajouter un relais**.
2. Saisissez une URL de relais qui commence par wss://, puis touchez **Ajouter**.

Pour supprimer un relais, balayez-le vers la gauche et supprimez-le, ou touchez **Modifier** et utilisez les commandes de suppression. Chaque liste doit garder au moins un relais ; White Noise affiche donc **Gardez au moins un relais.** si vous essayez de supprimer le dernier.

**Listes de relais publiées** comporte des lignes dépliables **NIP-65** et **Boîte de réception** avec les relais publiés dans chaque liste et un compteur. Le pied de page indique **Toutes les listes de relais sont publiées.**, ou nomme les listes manquantes et vous demande d’ajouter un relais pour les publier. Si l’écran ne se charge pas, touchez **Réessayer**.

Lors de la connexion, White Noise vérifie les listes de relais de ce profil et peut proposer des modifications avant que vous ne continuiez. Un relais dont la suppression est proposée peut indiquer une raison telle que « Ce relais est payant. », « Ce relais demande une connexion que White Noise ne peut pas lui fournir. » ou « Ce relais n’est plus en service. » Lorsque la vérification est incomplète, l’enregistrement de la proposition demande **Enregistrer sans vérification complète ?**. **Enregistrer quand même** publie la modification, et des relais défaillants qu’elle contient pourraient empêcher d’autres personnes de vous trouver ou d’atteindre votre boîte de réception. Si un relais limite la vérification, patientez un instant et réessayez.

## Clés d’invitation

Les clés d’invitation, aussi appelées paquets de clés, sont publiées sur des relais pour que d’autres personnes puissent vous ajouter à des groupes. Voir [Identité et clés](/docs/settings/identity) et Groupes pour [Android](/docs/using/groups/android), [iOS](/docs/using/groups/ios), [macOS](/docs/using/groups/macos) ou [Windows et Linux](/docs/using/groups/linux).
