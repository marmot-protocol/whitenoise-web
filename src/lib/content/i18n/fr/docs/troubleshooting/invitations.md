# Invitations

**Résultat :** Les deux personnes voient la conversation et peuvent échanger des messages.

**Prérequis :** White Noise installé chez les deux personnes. Vous avez aussi besoin de la clé publique de l’autre personne ou du lien de son profil ; son code QR convient également.

Votre clé publique peut être partagée sans risque. Gardez votre clé privée secrète, y compris dans les conversations de dépannage.

## Diagnostic

1. Confirmez l’identité. Comparez le `npub` que vous avez saisi avec celui affiché dans le profil de l’autre personne, par un canal de confiance. Un seul caractère changé indique un autre compte. Sur iOS, **This invitation is paused until you confirm.** (Cette invitation est suspendue jusqu’à votre confirmation.) ou **Inviting this contact is paused until you confirm.** (L’invitation de ce contact est suspendue jusqu’à votre confirmation.) signifie que la clé de sécurité résistante au quantique du contact est manquante ou a changé. Vérifiez auprès de cette personne avant de confirmer ; voir [Avertissements sur les clés de sécurité](/docs/using/groups/ios#security-key-warnings).
2. Demandez au destinataire d’ouvrir White Noise et de rester connecté quelques minutes. Le compte doit d’abord publier les clés nécessaires pour que d’autres personnes puissent l’inviter.
3. Vérifiez les relais. Toutes les personnes d’une conversation ont besoin d’un moyen commun d’échanger des messages. Si l’un des deux utilise une liste de relais personnalisée, vérifiez que les deux appareils peuvent joindre au moins un relais commun.
4. Vérifiez les listes d’invitations des deux personnes avant de démarrer une autre conversation. Si White Noise vous propose de réessayer, utilisez cette option. Sur Android, une invitation reçue affiche **Accepter** et **Refuser**, ou **Invitation en attente**. Si elle indique **Impossible de vérifier l’invitation**, touchez **Réessayer**. Recommencer peut créer une conversation en double.
5. Pour un agent, ajoutez la clé publique de l’agent dans Nouveau message. Envoyez un court message de test depuis le compte que vous avez autorisé pendant la configuration. Si l’agent reste silencieux, vérifiez que le connecteur est en cours d’exécution et que votre compte figure dans sa liste d’expéditeurs autorisés.
6. Dans les groupes de 1 000 membres ou plus, Android prévient que les invitations supplémentaires risquent de ne pas être remises. Vérifiez que le nouveau membre voit la discussion avant de compter sur sa présence.
7. Si vous avez été retiré d’un groupe, demandez à un administrateur de vous ajouter de nouveau. Vous ne pourrez pas lire les messages envoyés pendant votre absence.

## Résultat attendu

La conversation apparaît pour les deux personnes et un message de test arrive.

## Escalade

Notez la version de l’application et la plateforme. Ajoutez l’heure de l’invitation et tout libellé d’erreur. Masquez les clés et les noms des contacts, puis suivez [Signaler un problème](/docs/troubleshooting/report-problem).
