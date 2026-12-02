# Démarrage rapide

Ce démarrage rapide vous donne une copie figée du Marmot Development Kit (MDK) et exécute un petit groupe de test local. Il confirme que votre chaîne d’outils peut compiler et tester une partie du moteur avant de commencer à développer un client.

## Prérequis

- git
- Rust 1.97.1, la version définie dans le fichier de chaîne d’outils au commit figé

## Étapes

1. Clonez MDK et placez-vous sur le commit indiqué :

```sh
git clone https://github.com/marmot-protocol/mdk.git
cd mdk
git checkout d20329e9ac6337294a9b4414a55f97bc76b6581d
```

2. Exécutez les tests de stockage ciblés :

```sh
cargo test --locked -p cgka-engine --lib message_processor::store::tests
```

L’option `--locked` indique à Cargo d’utiliser les versions des dépendances inscrites dans le fichier de verrouillage versionné.

## Résultat attendu

À ce commit, la commande a exécuté 3 tests et aucun n’a échoué. Ce résultat couvre un petit groupe de tests de stockage du moteur, et rien de plus. Il ne couvre ni l’ensemble des tests, ni l’acheminement sur le réseau, ni les essais sur appareil.

## En cas d’échec

1. Exécutez `git rev-parse HEAD` et vérifiez qu’elle affiche l’identifiant complet du commit indiqué plus haut.
2. Exécutez `rustc --version` et comparez le résultat avec 1.97.1.
3. Enregistrez la sortie complète de la commande, sans la modifier.
4. Ouvrez un ticket dans le dépôt MDK. Indiquez le commit, votre version de Rust, votre système d’exploitation et la sortie. La page Contribuer liste ce qu’il faut retirer avant de publier.

## Étapes suivantes

Pour une application, commencez par `marmot-app`. Les liaisons pour d’autres langages se trouvent dans `marmot-uniffi`. Lisez le flux d’un client sur la page Créer, puis suivez Créer une discussion à deux pour envoyer un premier message chiffré.
