# Paramètres de confidentialité et de sécurité

Ces réglages limitent ce que les autres personnes et applications peuvent voir sur votre téléphone. Ouvrez Paramètres, puis **Confidentialité et sécurité**.

## Protection de l’appareil

<figure><a href="/docs/android/privacy.svg"><img src="/docs/android/privacy.svg" alt="Paramètres de confidentialité et de sécurité avec la protection de l’appareil, les personnes bloquées et les messages éphémères par défaut." loading="lazy" width="1080" height="1870" /></a><figcaption class="type-small">Capture de la version 2026.11.17 : la protection de l’appareil couvre la sécurité de l’écran, le clavier incognito et l’authentification de l’appareil ; la version 2026.12.18 ajoute Effacer en cas de dissociation et masque Personnes bloquées lorsque la liste est vide. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

- **Sécurité de l'écran** bloque les captures d’écran et masque White Noise dans l’aperçu de la liste des applications récentes d’Android. Désactivez-la si vous voulez autoriser les captures d’écran. Il s’agit d’un réglage de l’appareil.
- **Clavier incognito** demande à votre clavier de ne pas apprendre à partir de ce que vous saisissez dans White Noise. Le clavier peut ignorer cette demande. Ce réglage s’applique à l’appareil.
- **Effacer en cas de dissociation** est désactivé par défaut. Si l’option est active et qu’un autre de vos appareils dissocie celui-ci, White Noise efface les discussions, les médias et les clés du compte sur cet appareil dès qu’il apprend la dissociation. Un téléphone éteint ou hors ligne les conserve jusqu’à sa prochaine connexion. Les comptes dissociés avant l’activation restent tels quels. Si l’effacement ne se termine pas, le compte reste affiché pour que vous puissiez le supprimer. Ce réglage s’applique à l’appareil.
- **Exiger l’authentification de l’appareil** vous demande de vous authentifier avec le mécanisme de verrouillage de votre appareil si vous revenez dans White Noise après le délai de **Verrouillage automatique**.
- **Verrouillage automatique** définit combien de temps White Noise peut rester en arrière-plan avant de demander à nouveau : **Immédiatement**, **Après 1 minute**, **Après 5 minutes** ou **Après 15 minutes** ; l’option apparaît une fois l’authentification de l’appareil activée.

### Activer l’authentification de l’appareil

1. Sous **Protection de l’appareil**, repérez **Exiger l’authentification de l’appareil**.
2. Si elle indique **Configurez d’abord un verrouillage d’écran**, touchez **Ouvrir les paramètres de sécurité Android**, définissez un verrouillage d’écran, puis revenez dans White Noise.
3. Activez le réglage, puis choisissez une durée de **Verrouillage automatique** qui vous convient.

Résultat attendu : une fois que vous êtes resté absent plus longtemps que la durée de verrouillage automatique, White Noise vous demande de vous authentifier à votre retour. Un changement rapide d’application dans cette durée peut rouvrir l’application sans invite.

Pour désactiver l’authentification de l’appareil ou choisir une durée plus longue sous **Verrouillage automatique**, vous devez d’abord vous authentifier avec le verrouillage de l’écran. Après le redémarrage du téléphone, White Noise demande le déverrouillage quelle que soit la durée définie sous **Verrouillage automatique**. Tant que l’authentification de l’appareil est active, l’aperçu de White Noise est masqué dans les applications récentes, même lorsque **Sécurité de l'écran** est désactivée. Si vous supprimez le verrouillage de l’écran du téléphone, White Noise s’ouvre sans le demander jusqu’à ce que vous en configuriez un nouveau.

## Personnes bloquées

Bloquer empêche une personne de vous écrire directement. Les groupes partagés continuent de fonctionner, et l’historique des groupes reste sur cet appareil.

Pour bloquer une personne, ouvrez son profil. La ligne **Personnes bloquées** apparaît dès que vous avez bloqué quelqu’un et indique le nombre de personnes bloquées.

1. Sous **Personnes bloquées**, touchez **Personnes bloquées**.
2. Touchez **Débloquer** à côté de la personne.

Parfois, White Noise enregistre votre demande avant de pouvoir la confirmer ; répéter la même action la termine. Lorsque la liste de blocage est indisponible, réessayez plus tard. Une modification échouée peut être retentée.

## Personnes de confiance

Pour limiter les téléchargements automatiques de médias aux personnes que vous choisissez, ouvrez **Paramètres > Données et stockage**, réglez **Téléchargements automatiques depuis** sur **Personnes de confiance uniquement** et ajoutez des personnes sous **Gérer les personnes de confiance**. La liste est privée pour ce profil, reste sur cet appareil et n’est jamais publiée. Si elle est vide, aucun téléchargement automatique ne se fait. Ajouter une personne ne vérifie pas son identité. Consultez [Téléchargements et médias](/docs/settings/android#downloads-and-media).

## Messages éphémères par défaut

Sous **Confidentialité des messages**, **Messages éphémères par défaut** définit combien de temps les messages restent dans les discussions et les groupes que ce profil démarre. Cela ne s’applique qu’aux nouvelles conversations, et vous pouvez modifier chaque conversation plus tard.

> **Avertissement :** les messages éphémères limitent la durée pendant laquelle les messages restent dans White Noise. Les destinataires peuvent toujours conserver des copies, par exemple avec des captures d’écran ou un autre appareil photo, et l’expiration ne touche pas à ce qui a déjà été enregistré.

## Diagnostic

Le partage est désactivé tant que vous ne le choisissez pas. Ouvrez **Confidentialité et sécurité** et, sous la rubrique **Diagnostic**, touchez **Diagnostic et améliorations**. Le résumé de la ligne indique Activé, Utilisation, Journaux ou Désactivé. Les deux interrupteurs couvrent tous les profils de cet appareil.

- **Partager les données d’utilisation et de télémétrie** partage l’utilisation des fonctionnalités et les performances de l’application, avec un identifiant de session temporaire et un identifiant d’installation que vous pouvez réinitialiser. Il n’inclut jamais d’identifiants de compte ou de groupe.
- **Partager les journaux de diagnostic des groupes** envoie des journaux techniques sur les groupes au collecteur d’audit de White Noise, géré par l’Internet Privacy Foundation. L’activer peut aussi envoyer des journaux déjà stockés sur cet appareil. Les journaux peuvent inclure des identifiants de groupe et de message, des adresses de relais, des horodatages, des références de compte pseudonymes, un identifiant d’installation, le modèle de l’appareil et la version de l’application. Ils n’incluent jamais le contenu des messages ni les clés privées.

Les serveurs suppriment les journaux de groupe après 30 jours, la télémétrie après 90 jours et les données d’analyse après 180 jours.

Désactiver un interrupteur arrête les nouveaux enregistrements et envois, bien qu’un envoi déjà en cours puisse se terminer. Cela ne supprime pas les journaux déjà présents sur cet appareil ou sur les serveurs. Pour supprimer les copies de cet appareil, touchez **Effacer les journaux de diagnostic** sous **Journaux de diagnostic stockés**, puis confirmez avec **Effacer les journaux**. Cela supprime définitivement de l’appareil les journaux de diagnostic de tous les profils et laisse vos choix de partage inchangés.

Après une nouvelle installation, White Noise conserve les journaux de diagnostic sur cet appareil sans les envoyer jusqu’à ce que vous répondiez à **Aidez-nous à corriger les bugs plus vite** dans la liste des discussions, pendant un jour au maximum. Consultez [Quand White Noise pose la question pour la première fois](/docs/settings/android/diagnostics#when-white-noise-first-asks).

## Voir aussi

- [Sauvegarder et récupérer votre compte](/docs/using/recovery/android)
