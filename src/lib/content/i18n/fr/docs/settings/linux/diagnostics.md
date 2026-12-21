# Diagnostic et journaux locaux sous Linux et Windows

<a id="linux-diagnostics-and-local-logs"></a>

Sous Linux et Windows, White Noise permet de partager des données de diagnostic et d’enregistrer séparément les journaux d’audit. Les deux options sont désactivées par défaut et s’activent indépendamment.

Les instructions correspondent à la version `v2026.11.27-build.2` (voir [Compatibilité](/docs/compatibility#linux-and-windows)) et s’appliquent à Windows et à Linux. Les captures montrent la version Linux `v2026.10.6-build.1` avec des données fictives hors ligne. La messagerie entre clients et la récupération complète n’ont pas été vérifiées. Ces réglages et ces informations sur la conservation diffèrent de ceux des guides Android et iOS.

## Partager les données d’utilisation et de diagnostic

Ouvrez **Settings > Privacy & storage** et repérez **Share usage and diagnostics** sous **Usage reporting**.

Lorsque le partage est activé, l’application envoie des mesures de performance agrégées et des données de diagnostic sur les relais. L’avis détaille les données transmises :

- Un identifiant d’installation aléatoire utilisé jusqu’à ce que vous désactiviez le partage.
- Des détails sur l’application et l’appareil, dont la version de l’application et des informations sur le système d’exploitation.
- Des libellés de relais.

Le collecteur reçoit aussi votre adresse IP. Le contenu des messages et les identifiants des comptes et des groupes sont exclus de ce flux de diagnostic. L’export des événements d’utilisation n’est pas configuré dans cette version. Le nom de l’option ne garantit pas la collecte de tous les types de données d’utilisation.

Le collecteur de métriques par défaut est `https://otlp.ipf.dev/v1/metrics`. Un fichier de configuration `observability.toml` personnalisé peut modifier la destination. L’application signale que la politique de conservation n’a pas été vérifiée. Les durées de conservation indiquées dans les guides mobiles ne constituent donc pas une garantie pour l’application de bureau.

Désactivez le commutateur pour arrêter les futurs envois de diagnostic. Cette désactivation ne retire pas les données déjà envoyées. Si la modification du réglage échoue, l’application affiche **Couldn't change diagnostics sharing. Please try again.** Ne considérez pas l’échec d’une modification comme la confirmation que le partage est activé.

## Enregistrer et consulter les journaux d’audit

Ouvrez **Settings > Advanced** et repérez **Audit logs**. Activez **Audit logs** uniquement si vous avez besoin d’enregistrer l’activité de diagnostic des groupes. La page indique que les identifiants sont hachés. Le hachage à lui seul ne rend pas un journal publiable sans risque.

Choisissez **Refresh** pour recharger **Audit log files**. Chaque ligne affiche un nom de fichier, une taille et, lorsqu’elle est disponible, l’heure de modification. Une liste vide indique **No audit log files.**

La page fournit un commutateur d’enregistrement et la suppression de fichiers, pas les commandes mobiles **Export Latest Audit Log** ni **Share group diagnostic logs**. Désactiver le partage des métriques ne désactive pas cet enregistreur.

Le client configure aussi un collecteur de journaux d’audit à l’adresse `https://otlp.whitenoise.chat/v1/logs`, sauf si la configuration définit une autre adresse. Les écrans de l’application ne permettent d’établir ni comment les données sont envoyées à ce service, ni quelle est sa politique de conservation. Une liste de journaux locaux n’exclut pas leur transmission. Les exclusions d’identifiants qui s’appliquent au flux de métriques ne s’étendent pas nécessairement aux journaux d’audit.

<figure><a href="/docs/linux/audit-logs.svg"><img src="/docs/linux/audit-logs.svg" alt="Réglages des journaux d’audit dans une version antérieure, avec l’enregistrement désactivé, le bouton Refresh et une liste de journaux vide." loading="lazy" width="1036" height="340" /></a><figcaption class="type-small">Capture d’une version antérieure (v2026.10.6-build.1), dans laquelle Advanced utilisait des onglets. La version actuelle place Audit logs directement sous Settings > Advanced. L’enregistrement des journaux d’audit et le partage des diagnostics sont indépendants, et aucun journal d’audit n’a été enregistré pour ce compte isolé. Sélectionnez l’image pour l’agrandir.</figcaption></figure>

## Supprimer un journal

> **Avant de supprimer :** la suppression retire définitivement le fichier local sélectionné. Conservez-le si l’assistance en a besoin. La suppression du fichier local ne retire aucune copie déjà partagée ailleurs.

1. Dans **Audit log files**, choisissez **Delete** à côté du fichier.
2. Vérifiez de nouveau le nom du fichier, puis choisissez **Confirm delete**.
3. Lisez le message d’état. Si le fichier était en cours d’enregistrement, White Noise démarre un nouveau fichier et l’enregistrement continue.

Désactivez aussi **Audit logs** si vous voulez que l’enregistrement s’arrête. La liste des fichiers peut ensuite être actualisée sans réactiver l’enregistrement.

## Rassembler un signalement utile

Indiquez d’abord la version de l’application affichée dans **Settings > Help & about**, le paquet utilisé (programme d’installation Windows, archive ZIP portable, AppImage, Flatpak ou archive tar), votre version de Windows ou votre distribution Linux et une courte description de ce que vous avez fait. Ajoutez le texte de l’erreur et précisez si le compte utilise une clé locale ou un signataire distant. En cas de problème de connexion, relevez le nombre de relais connectés dans **Settings > Connection > Relay status**.

**Settings > Advanced > Developer mode** ajoute **Debug** et le **KP inspector**. Les écrans techniques peuvent dévoiler des informations sur les comptes et les groupes. Relisez les captures et les journaux avant de les envoyer. N’y incluez jamais de nsec, de mot de passe de coffre ou de sauvegarde, ni de secret d’association de signataire.

Ces guides ne décrivent aucune procédure d’export des journaux vérifiée. Demandez à l’assistance quel fichier lui est nécessaire et comment l’envoyer avant de copier des fichiers depuis les dossiers de l’application. Consultez [Signaler un problème](/docs/troubleshooting/report-problem) et la [politique de confidentialité](/privacy).
