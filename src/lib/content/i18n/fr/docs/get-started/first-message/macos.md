# Envoyer un message

Vous et votre ami avez tous les deux besoin de White Noise, ou d’un autre client Marmot compatible, configuré et connecté. Une clé publique Nostr (une adresse qui commence par `npub`) l’identifie. Son application doit aussi publier des clés d’invitation pour que vous puissiez démarrer une discussion. En cas d’échec, voir [Problèmes d’invitation](/docs/troubleshooting/invitations).

Ce guide s’appuie sur le [code source macOS examiné](/docs/compatibility#macos).

## Démarrer une discussion

1. Choisissez **Fichier > Nouvelle discussion…** ou appuyez sur Commande + N. Vous pouvez aussi cliquer sur le bouton **Nouvelle discussion** au-dessus de la liste des discussions.
2. Dans **Nom ou npub**, saisissez un nom, ou collez une adresse Nostr (comme name@example.com), un npub ou un lien de profil.
3. Choisissez votre ami. Les personnes que vous suivez apparaissent sous **Contacts** ; les autres personnes que White Noise trouve apparaissent sous **Personnes**.

Pendant que White Noise recherche votre ami, le volet affiche **Recherche dans votre réseau...**. S’il affiche **Aucun résultat**, vérifiez l’adresse avec lui. S’il affiche **La recherche n'a pas pu être effectuée.**, vérifiez votre connexion et cliquez sur **Réessayer**.

Si vous avez déjà une discussion avec lui, White Noise affiche **Conversations avec** suivi de son nom. Choisissez une conversation pour la poursuivre, ou cliquez sur **Démarrer une nouvelle conversation**.

<figure><a href="/docs/macos/new-chat.svg"><img src="/docs/macos/new-chat.svg" alt="Volet de recherche Nouvelle discussion dans White Noise pour macOS affichant un résultat de recherche de contact pour un profil synthétique." loading="lazy" width="1040" height="700" /></a><figcaption class="type-small">Collez un npub ou saisissez un nom dans Nouvelle discussion pour trouver quelqu’un. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

## Envoyer votre premier message

1. Saisissez votre texte dans le champ **Message** en bas de la conversation.
2. Appuyez sur Retour pour envoyer. Pour insérer un saut de ligne, appuyez sur Maj + Retour.

**Résultat attendu :** votre texte apparaît dans la discussion. Son état indique seulement la progression sur ce Mac. Le destinataire peut être hors ligne ou ne pas avoir lu le message.

<figure><a href="/docs/macos/conversation.svg"><img src="/docs/macos/conversation.svg" alt="White Noise pour macOS affichant une conversation de groupe synthétique avec des messages fictifs et la zone de saisie." loading="lazy" width="1040" height="700" /></a><figcaption class="type-small">Une conversation de groupe synthétique montrant des messages envoyés et la barre de saisie. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

Si un message affiche **Non livré**, cliquez sur **Réessayer**. Voir [Distribution des messages](/docs/troubleshooting/delivery) si les envois échouent encore.

Si la conversation affiche **Vous avez bloqué cet utilisateur**, vous ne pouvez pas y envoyer de messages tant que vous ne l’avez pas débloqué. Voir [Contacts](/docs/using/contacts/macos#block-someone).

## Inviter une nouvelle personne

Si vous sélectionnez quelqu’un qui n’est pas encore sur White Noise, un message vous le signale et propose **Inviter**. Cliquez dessus et choisissez comment partager une invitation à télécharger l’application.

## Accepter ou refuser une invitation

Lorsque quelqu’un vous invite, la discussion apparaît dans votre liste avec la mention **Invitation en attente**, et la conversation indique **Quelqu’un vous a invité à une discussion sécurisée.** Cliquez sur **Accepter** pour rejoindre la discussion, ou sur **Refuser** pour la décliner. Si vous refusez, la discussion est retirée de votre liste de discussions. Pour ne voir que les invitations, choisissez **Invitations** dans le filtre de la liste des discussions.

Voir [Problèmes d’invitation](/docs/troubleshooting/invitations) pour plus d’aide.
