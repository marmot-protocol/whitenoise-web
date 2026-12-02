# Contribuer

Le travail sur Marmot est réparti entre plusieurs dépôts publics. Choisissez celui qui correspond à votre modification et lisez d’abord son README pour les notes de compilation et de contribution.

| Domaine | Dépôt |
|---|---|
| Spécification du protocole | [marmot-protocol/marmot](https://github.com/marmot-protocol/marmot) |
| MDK en Rust et intégrations d’agents | [marmot-protocol/mdk](https://github.com/marmot-protocol/mdk) |
| Bibliothèque TypeScript | [marmot-protocol/marmot-ts](https://github.com/marmot-protocol/marmot-ts) |
| Contenu du site web | [marmot-protocol/whitenoise-web](https://github.com/marmot-protocol/whitenoise-web) |

Si vous rencontrez un problème en utilisant l’application, commencez par [Signaler un problème](/docs/troubleshooting/report-problem).

## Avant de partager quoi que ce soit

Les tickets sont publics. Retirez ces informations avant de publier :

- Les clés privées et les jetons
- Les clés publiques de vos interlocuteurs
- Les identifiants de groupes et de messages, ainsi que le texte des messages
- Les captures d’écran qui montrent les conversations d’autres personnes

Si vous pensez avoir trouvé une faille de sécurité, cherchez une politique de sécurité dans le dépôt avant de publier le moindre détail.

## Rédiger un rapport utile

1. Nommez le dépôt et donnez le SHA complet du commit.
2. Indiquez la version de votre chaîne d’outils et votre système d’exploitation, ainsi que la commande exacte que vous avez exécutée et sa sortie complète.
3. Décrivez ce que vous attendiez, puis ce qui s’est produit à la place.
4. Signalez tout effet externe, comme des messages qui ont peut-être déjà été envoyés.

## Modifier le code ou la documentation

- Concentrez chaque modification sur un seul problème.
- Ne rapportez que les résultats que vous avez vus vous-même. Indiquez qu’un groupe de tests ciblé est ciblé, et présentez-le séparément des résultats de la suite complète ou des appareils.
- Dans la documentation, renvoyez à la source publique de chaque affirmation et précisez ce qui n’a pas encore été testé.

## Résultat attendu

Les mainteneurs peuvent reproduire le problème en s’appuyant uniquement sur les informations publiques de votre rapport.
