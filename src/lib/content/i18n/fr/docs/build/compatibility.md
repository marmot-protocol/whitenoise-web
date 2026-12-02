# Compatibilité des clients

Deux clients Marmot peuvent fonctionner ensemble lorsqu’ils traitent de la même façon les identités, les invitations et les modifications de groupe. La spécification définit ces règles et les bibliothèques les mettent en œuvre. Chaque version d’une bibliothèque ou d’une application peut couvrir une partie différente de la spécification.

## Avant d’affirmer la compatibilité

1. Notez les commits ou versions exacts de la spécification, de la bibliothèque et de l’application que vous testez.
2. Vérifiez l’identité. Les comptes utilisent des clés publiques Nostr, et chaque client doit vérifier que le compte a autorisé la clé d’appartenance MLS de chaque appareil.
3. Vérifiez les invitations. Depuis chaque client, publiez des éléments de clé, envoyez une invitation et acceptez-en une.
4. Vérifiez les modifications de groupe. Ajoutez et retirez des membres, et traitez les mises à jour qui arrivent dans le désordre.
5. Vérifiez l’acheminement par plus d’un relais. Le transport de Marmot ne doit pas dépendre d’un seul serveur.
6. Envoyez un message de test sans conséquence depuis chaque côté. Jugez chaque étape d’après ce que voit le destinataire, pas d’après l’état d’envoi local.

## Résultat attendu

Vous obtenez une trace écrite des flux qui ont fonctionné entre telles et telles versions. N’affirmez la compatibilité que pour ces flux et ces versions.

## Limites connues

- La prise en charge des appareils liés est encore en développement. Importer la même identité sur un autre appareil ne synchronise ni l’historique ni l’état du chiffrement.

## Faire remonter le problème

Si deux clients ne s’accordent pas sur l’état d’un groupe, enregistrez les versions et les erreurs des deux clients. Signalez ensuite le problème dans le dépôt de la spécification ou de la bibliothèque, avec les étapes pour le reproduire.
