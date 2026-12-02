# Créer avec Marmot

## Premiers pas

Marmot est le protocole. Une bibliothèque Marmot est votre point de départ, et votre application fournit l’interface pour les comptes, les conversations et les messages.

Le Marmot Development Kit (MDK) est la bibliothèque Rust que White Noise utilise. L’essentiel de la recherche et du développement de Marmot porte sur MDK.

Des bibliothèques Marmot existent aussi dans d’autres langages :

- TypeScript : [marmot-ts](https://github.com/marmot-protocol/marmot-ts)
- Kotlin : [marmot-kmp](https://github.com/vitorpamplona/marmot-kmp), extraite d’Amethyst
- C# : [Scramble.Marmot](https://github.com/DavidGershony/Scramble/tree/master/src/Scramble.Marmot.Engine), le moteur de Scramble
- Odin : [mdk-odin](https://gitworkshop.dev/cyberguy.fyi/relay.ngit.dev/mdk-odin)
- Common Lisp : [cl-marmot](https://github.com/modus-lisp/cl-marmot)

Les dépôts ci-dessous contiennent des bibliothèques et des applications existantes dont vous pouvez vous inspirer.

## Choisir Marmot

Marmot convient aux applications dans lesquelles des personnes ou des agents échangent dans des groupes chiffrés de bout en bout, s’identifient avec des clés Nostr et s’envoient des messages par des relais que n’importe qui peut faire fonctionner.

Ce que vous obtenez :

- Un moteur Rust que White Noise utilise sur Android et iOS, avec des liaisons Swift et Kotlin (MarmotKit) et une interface C.
- Un chiffrement de groupe fondé sur Messaging Layer Security (MLS), qui permet d’ajouter et de retirer des membres.
- Une identité de compte issue de clés Nostr, sans numéro de téléphone ni adresse e-mail.
- Un code source sous licence MIT.

Ce dont votre application est responsable :

- Protéger la clé privée de chaque compte et sa base de données locale. Perdre l’une ou l’autre peut signifier perdre le compte ou son historique de conversations sur cet appareil.
- Choisir les relais. Chaque participant doit pouvoir joindre les relais où les autres publient les invitations et les messages.
- Dire aux utilisateurs ce que les relais peuvent voir : les messages chiffrés, le moment des échanges et les informations de connexion.

Une autre approche conviendra peut-être mieux si vous avez besoin qu’un serveur lise, recherche ou modère le contenu des messages, ou de la découverte de contacts par numéro de téléphone.

Si votre application propose déjà des messages directs, conservez ce fonctionnement pendant la phase pilote et essayez Marmot en parallèle pour les groupes.

[Créez une discussion à deux](/docs/build/first-chat) pour voir un compte accepter une invitation et recevoir un message chiffré par l’intermédiaire d’un relais Nostr local temporaire. Le tutoriel vérifie aussi que le groupe et le message sont toujours là après un redémarrage.

## MDK

Le Marmot Development Kit est un espace de travail Rust pour créer des clients de messagerie. Il comprend un environnement d’exécution d’application, la gestion des comptes et des groupes, un stockage chiffré et un transport réseau.

Pour une application, commencez par `marmot-app`. Des liaisons pour d’autres langages sont disponibles avec `marmot-uniffi`. Des bibliothèques de plus bas niveau sont là quand vous avez besoin de plus de contrôle.

Pour explorer l’espace de travail, installez la version de Rust indiquée dans son fichier de chaîne d’outils, puis exécutez :

```sh
git clone https://github.com/marmot-protocol/mdk.git
cd mdk
cargo test -p cgka-engine
```

[Documentation complète de MDK sur GitHub](https://github.com/marmot-protocol/mdk/blob/master/README.md)

## TypeScript

marmot-ts propose des interfaces de client, de groupe, de stockage et de réseau pour les projets TypeScript.

```sh
npm install @internet-privacy/marmot-ts
```

La bibliothèque est en alpha ; ses mainteneurs déconseillent de l’utiliser en production.

[Documentation complète de TypeScript sur GitHub](https://github.com/marmot-protocol/marmot-ts/blob/master/README.md)

## Flux d’un client

Un client de messagerie de base doit :

1. Créer ou charger une identité de compte.
2. Publier les éléments de clé dont les autres ont besoin pour l’inviter.
3. Créer un groupe ou accepter une invitation.
4. Envoyer et recevoir des messages chiffrés dans le groupe.
5. Stocker l’état local pour que les conversations puissent continuer après un redémarrage.

Utilisez les opérations de groupe et de message de MDK pour mettre en œuvre ce flux.

## Bases du protocole

Marmot utilise les clés publiques Nostr comme identité de compte et Messaging Layer Security (MLS) pour gérer le chiffrement au sein d’un groupe. Les clients acheminent généralement les messages chiffrés par des relais Nostr.

Les clients compatibles doivent s’accorder sur la manière de traiter les identités, les invitations et les modifications de groupe. La spécification définit ces règles ; MDK les met en œuvre pour votre application.

[Spécification complète du protocole sur GitHub](https://github.com/marmot-protocol/marmot/blob/master/README.md)
