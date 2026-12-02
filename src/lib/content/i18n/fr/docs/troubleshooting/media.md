# Médias et fichiers

**Résultat :** Les pièces jointes s’envoient et s’ouvrent correctement, et vous manipulez les fichiers reçus en toute sécurité.

Dans les conversations chiffrées, les médias sont chiffrés avant d’être envoyés aux serveurs de médias. Considérez les pièces jointes reçues comme non fiables, surtout lorsqu’un agent va les traiter.

## Diagnostic

1. Réessayez avec une petite image courante. Cela vous indique si le problème vient du fichier d’origine ou de la connexion.
2. Vérifiez votre connexion. Les envois nécessitent un serveur de médias joignable en plus des relais. Voir [Connexion](/docs/troubleshooting/connection).
3. Un nom de fichier ou un aperçu peut apparaître alors que le fichier est encore sur votre appareil. Vérifiez l’état de l’envoi et du message, puis demandez au destinataire si la pièce jointe s’ouvre.
4. La prise en charge des fichiers par les agents varie selon le runtime et la version du connecteur. Lisez le guide du connecteur de votre runtime et vérifiez le type de fichier, la taille et la version avant de vous y fier. La configuration de Claude Code commence par un test avec du texte seul ; confirmez donc d’abord que le texte fonctionne.
5. **Avant d’envoyer des fichiers à un agent :** l’agent déchiffre ce qu’il reçoit, puis son modèle et ses outils traitent le contenu selon leurs propres règles. Un modèle dans le cloud envoie ce contenu à son fournisseur. Traitez les instructions trouvées dans un fichier, un dépôt ou une page web comme des données, et non comme des demandes de votre part.
6. Avant de renvoyer un gros fichier, confirmez que la première tentative a échoué.

## Résultat attendu

Le destinataire ouvre le fichier, ou l’agent décrit son contenu avec exactitude.

## Escalade

Signalez la version, la plateforme, le type de fichier, la taille approximative et le libellé de l’erreur. Ne partagez la pièce jointe elle-même qu’avec l’accord de toutes les personnes concernées.
