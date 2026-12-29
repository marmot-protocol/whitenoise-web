# Envoyer un message

Vous et votre ami avez tous les deux besoin de White Noise, ou d’un autre client Marmot compatible, configuré et connecté. Une clé publique Nostr (une adresse commençant par `npub`) l’identifie. Son application doit aussi publier des clés d’invitation pour que vous puissiez démarrer une discussion. Si cela échoue, consultez [Problèmes d’invitation](/docs/troubleshooting/invitations).

Retrouvez votre ami grâce à sa clé publique Nostr ou au QR code de son profil, puis démarrez une discussion directe.

<figure><a href="/docs/android/chats.svg"><img src="/docs/android/chats.svg" alt="L’écran Discussions liste des conversations avec la famille, des amis et un agent IA, et une flèche dessinée pointe vers le bouton crayon aux coins arrondis en bas à droite." loading="lazy" width="1080" height="2340" /></a><figcaption class="type-small">Sur l’écran Discussions, touchez le bouton crayon en bas à droite pour écrire un nouveau message. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

## Trouver votre ami

1. Dans **Discussions**, touchez le bouton crayon intitulé **Nouveau message** pour ouvrir la recherche de destinataire.
2. Dans **Nom ou npub**, saisissez un nom ou une adresse Nostr, ou touchez **Coller** pour insérer un npub ou un lien de profil copié. Pour scanner un code de profil à la place, touchez **Se connecter avec un QR**.
3. Choisissez votre ami dans les résultats. Les résultats sont regroupés sous **Personnes dans les discussions**, **Abonnements**, **Résultats du réseau** et **Sur cet appareil**, et les personnes que vous suivez portent la mention **Vous suivez**.

Le même écran propose aussi les lignes **Inviter un ami** et **Parler à votre agent**, ainsi qu’une ligne **Nouveau groupe** pour les discussions de groupe.

<figure><a href="/docs/android/new-message.svg"><img src="/docs/android/new-message.svg" alt="Écran Nouveau message avec Nom ou npub entouré au-dessus de Nouveau groupe, Se connecter avec un QR, Inviter un ami et Parler à votre agent." loading="lazy" width="1080" height="980" /></a><figcaption class="type-small">Cherchez dans Nom ou npub, ou créez un groupe, connectez-vous avec un QR, invitez un ami ou parlez à votre agent. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

Si White Noise signale une adresse comme non vérifiée, touchez **Réessayer** ou vérifiez l’adresse avec votre ami avant de lui écrire. Si la recherche sur le réseau échoue ou semble incomplète, vérifiez votre connexion et touchez **Réessayer** ; coller directement son npub fonctionne aussi.

## Envoyer votre premier message

1. Ouvrez la discussion et patientez pendant que White Noise met en place le chiffrement et affiche une conversation vide.
2. Saisissez votre message dans la zone de saisie et envoyez-le.

Un message peut contenir jusqu’à 8 000 caractères. Un message plus long n’est pas envoyé, et White Noise affiche **Message trop long. Raccourcissez votre message, puis renvoyez-le.**

**Résultat attendu :** votre texte apparaît dans la discussion. Pour le vérifier, sélectionnez le message et touchez **Informations** pour ouvrir **Détails du message**, où **Statut** indique **Envoi…**, **Envoyé** ou **Échec**. La liste des personnes en dessous répète ce même statut pour chaque membre, et non des accusés de réception individuels. **Envoyé** ne vous dit pas que quelqu’un a reçu ou lu le message, et la personne peut être hors ligne. **Reçu** n’apparaît que sur les messages qui vous sont envoyés.

<figure><a href="/docs/android/conversation.svg"><img src="/docs/android/conversation.svg" alt="Zone de saisie contenant le brouillon : Les écureuils ont mangé l’ordre du jour de la réunion." loading="lazy" width="1080" height="260" /></a><figcaption class="type-small">Écrivez dans Message, puis touchez Envoyer. Le brouillon est une donnée de test fictive. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

Si le démarrage de la discussion échoue, vérifiez votre connexion et touchez **Réessayer**. Si White Noise affiche **Discussion créée** avec **Ouvrir la discussion**, la discussion existe et n’a pas encore atteint votre liste : patientez un instant et touchez **Ouvrir la discussion**. Si l’un de vos messages échoue, White Noise affiche **Échec de l’envoi**. Vérifiez votre connexion, puis choisissez **Réessayer** sur le message, ou **Supprimer le message échoué** pour le retirer de votre discussion. Pour certains envois échoués, vous pouvez seulement supprimer le message. Consultez [Problèmes de livraison](/docs/troubleshooting/delivery).

## Laisser les autres vous écrire

Dans **Paramètres**, touchez votre carte de profil (**Partager et connecter**) pour afficher votre QR code ou copier votre npub et le donner aux autres.

## Inviter une nouvelle personne

Touchez **Inviter un ami** pour ouvrir les options de partage de votre appareil avec un lien de téléchargement de White Noise.

## Accepter ou refuser une invitation

Lorsque quelqu’un démarre une discussion ou un groupe avec vous, cela apparaît comme une invitation dans votre liste de discussions. Ouvrez-la et touchez **Accepter** pour rejoindre ou **Refuser** pour décliner. Si l’invitation est encore en cours de vérification, attendez la fin ; si la vérification échoue, touchez **Réessayer**. Consultez [Problèmes d’invitation](/docs/troubleshooting/invitations) pour plus d’aide.
