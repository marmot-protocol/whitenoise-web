# Diagnostic Linux et journaux locaux

Linux dispose d’un commutateur de partage de diagnostic et d’un enregistreur de journaux d’audit distinct. Les deux sont désactivés tant que vous ne les activez pas. Activer l’un n’équivaut pas à activer l’autre.

Le texte suit la [source Linux examinée](/docs/compatibility#linux). Les captures d’écran montrent `v2026.10.6-build.1` avec des données synthétiques hors ligne. Les commandes peuvent différer ; la messagerie entre clients et la récupération complète n’ont pas été vérifiées. Les commandes et les informations de conservation de Linux diffèrent de celles des guides Android et iOS.

## Partager les données d’utilisation et de diagnostic

Ouvrez **Settings > Advanced > Privacy** (Paramètres > Avancé > Confidentialité), puis trouvez **Share usage and diagnostics** (partager les données d’utilisation et de diagnostic).

Lorsqu’il est activé, il partage des mesures de performance agrégées et des diagnostics de relais. L’avis détaille les données transmises :

- Un identifiant d’installation aléatoire utilisé jusqu’à ce que vous désactiviez le partage.
- Des détails sur l’application et l’appareil, dont la version de l’application et des informations sur le système d’exploitation.
- Des libellés de relais.

Le collecteur reçoit aussi votre adresse IP. Le contenu des messages et les identifiants de compte ou de groupe sont exclus de ce flux de diagnostic. L’export des événements d’utilisation n’est pas configuré dans la source examinée ; le nom du commutateur ne doit pas être lu comme une promesse que tous les types de statistiques produit sont collectés.

Le collecteur de métriques par défaut est `https://otlp.ipf.dev/v1/metrics`. Une configuration `observability.toml` personnalisée peut changer la destination. Sa politique de conservation n’est pas vérifiée par la source Linux examinée ; les durées de conservation des guides mobiles n’établissent donc pas une garantie de conservation sous Linux.

Désactivez le commutateur pour arrêter les futurs envois de diagnostic. Cette désactivation ne retire pas les données déjà envoyées. Si la modification du réglage échoue, l’application affiche **Couldn't change diagnostics sharing. Please try again.** Ne considérez pas l’échec d’une modification comme la confirmation que le partage est activé.

## Enregistrer et consulter les journaux d’audit

Ouvrez **Settings > Advanced > Audit logs** (Paramètres > Avancé > Journaux d’audit). N’activez **Audit logs** que si vous avez besoin d’enregistrer l’activité de diagnostic des groupes. La page décrit les identifiants comme hachés ; le hachage seul ne rend pas un journal sûr à publier.

Choisissez **Refresh** pour recharger **Audit log files**. Chaque ligne affiche un nom de fichier, une taille et, lorsqu’elle est disponible, l’heure de modification. Une liste vide indique **No audit log files.**

La page fournit un commutateur d’enregistrement et la suppression de fichiers, pas les commandes mobiles **Export Latest Audit Log** ni **Share group diagnostic logs**. Désactiver le partage des métriques ne désactive pas cet enregistreur.

Le client configure aussi un service de suivi d’audit à l’adresse `https://goggles.ipf.dev/api/v1/audit-logs/`, sauf modification. L’interface examinée n’établit ni le comportement d’envoi ni la politique de conservation de ce service. Ne supposez pas que la présence d’une liste de journaux locale signifie que les journaux ne peuvent jamais être transmis, et n’appliquez pas aux journaux d’audit les exclusions d’identifiants du flux de métriques.

<figure><a href="/docs/linux/audit-logs.svg"><img src="/docs/linux/audit-logs.svg" alt="Onglet Audit logs avec l’enregistrement désactivé, Refresh et une liste de fichiers de journaux vide." loading="lazy" width="1036" height="340" /></a><figcaption class="type-small">L’enregistrement d’audit est distinct du partage de diagnostic. Ce compte isolé n’a aucun fichier d’audit enregistré. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

## Supprimer un journal

> **Avant de supprimer :** La suppression retire définitivement le fichier local sélectionné. Conservez-le si l’assistance en a besoin. La suppression du fichier local ne retire aucune copie déjà partagée ailleurs.

1. Dans **Audit log files**, choisissez **Delete** à côté du fichier.
2. Vérifiez de nouveau le nom du fichier, puis choisissez **Confirm delete**.
3. Lisez l’état qui en résulte. Si le fichier était en cours d’enregistrement, White Noise démarre un nouveau fichier et l’enregistrement continue.

Désactivez aussi **Audit logs** si vous voulez que l’enregistrement s’arrête. La liste des fichiers peut ensuite être actualisée sans réactiver l’enregistrement.

## Rassembler un signalement utile

Commencez par la version de l’application indiquée dans **Settings > About**, votre format de paquet (AppImage, Flatpak ou archive), votre distribution Linux et une courte description de ce que vous avez fait. Incluez le texte de l’erreur et indiquez si le compte utilise une clé locale ou un signataire distant. Pour les problèmes de connexion, notez le nombre de relais connectés sous **Network & relays**.

**Advanced > Developer > Developer mode** ajoute les outils **Debug** et d’inspection des paquets de clés. Les écrans techniques peuvent exposer des informations de compte et de groupe. Relisez les captures d’écran et les journaux avant de les envoyer ; n’y incluez jamais de nsec, de mot de passe du coffre, de secret d’appairage de signataire ni de mot de passe de sauvegarde.

Ces guides ne contiennent aucune procédure vérifiée d’export de journaux Linux de bout en bout. Demandez à l’assistance quel fichier il lui faut et comment l’envoyer avant de copier des fichiers depuis les dossiers de l’application. Voir [Signaler un problème](/docs/troubleshooting/report-problem) et la [politique de confidentialité](/privacy).
