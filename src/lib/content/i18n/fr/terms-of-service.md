# Conditions d’utilisation

**Dernière mise à jour : 13 octobre 2026**

**Date d’entrée en vigueur : 13 octobre 2026**

---

## 1. Aperçu

Les présentes Conditions d’utilisation (les « Conditions ») régissent votre accès à White Noise (le « Service ») et votre utilisation de celui-ci. Le Service est exploité par l’Internet Privacy Foundation, société à but non lucratif du Wyoming (« IPF », « nous » ou « notre »). En téléchargeant, en installant, en consultant ou en utilisant le Service, vous acceptez ces Conditions.

White Noise est une application de messagerie privée non dépositaire, construite sur Nostr et le protocole Marmot. Elle est conçue pour la messagerie de groupe chiffrée de bout en bout. White Noise est un logiciel, et non une plateforme de communication dépositaire. IPF ne crée pas de compte traditionnel pour vous, ne détient pas vos clés privées et ne peut pas lire le contenu des messages chiffrés de bout en bout.

Ces Conditions s’appliquent uniquement aux applications, sites web, API, relais Nostr et services associés de White Noise qu’IPF possède ou contrôle réellement. Elles ne s’appliquent pas aux relais Nostr tiers, aux serveurs Blossom, aux boutiques d’applications, aux sites web ni aux autres infrastructures qu’IPF ne possède pas et ne contrôle pas.

Si vous n’acceptez pas ces Conditions, n’accédez pas aux services exploités par IPF au titre de celles-ci. Vos droits au titre des licences open source applicables restent inchangés.

---

## 2. Définitions

**« Serveur Blossom »** désigne un serveur utilisé pour stocker ou récupérer des fichiers multimédias référencés par des événements Nostr.

**« Chiffrement de bout en bout »** désigne le procédé cryptographique par lequel les messages sont chiffrés sur l’appareil de l’expéditeur et ne peuvent être déchiffrés que par les destinataires prévus.

**« Infrastructure contrôlée par IPF »** désigne les applications White Noise, les sites web, les API, les relais Nostr, les services de notification, les services d’analyse et de télémétrie, les services de journaux de diagnostic et les autres systèmes que possède ou contrôle IPF.

**« Protocole Marmot »** désigne le protocole de messagerie de groupe chiffrée fondé sur MLS, construit sur Nostr et utilisé par White Noise pour les communications privées.

**« MLS »** désigne le protocole Messaging Layer Security (RFC 9420), une norme de l’IETF pour la messagerie de groupe chiffrée de bout en bout.

**« Nostr »** désigne le protocole décentralisé appelé « Notes and Other Stuff Transmitted by Relays », qui permet aux utilisateurs de publier, de récupérer et de vérifier du contenu au moyen de paires de clés cryptographiques et d’événements signés.

**« Événement Nostr »** désigne un objet de données signé cryptographiquement et publié à l’aide du protocole Nostr.

**« Paire de clés Nostr »** désigne la paire de clés cryptographiques publique et privée utilisée pour créer, signer et authentifier des événements Nostr.

**« Relais »** désigne un serveur qui met en œuvre le protocole Nostr pour recevoir, stocker, indexer ou redistribuer des événements Nostr.

**« Transponder »** désigne le service facultatif de relais de notifications push exploité par IPF pour White Noise.

**« Contenu utilisateur »** désigne tout message, média, événement Nostr, information de profil, métadonnée, demande d’assistance, signalement ou autre élément que vous soumettez, publiez, transmettez ou mettez à disposition par l’intermédiaire du Service.

---

## 3. Éligibilité et acceptation

Vous ne pouvez utiliser le Service que si vous pouvez conclure un accord contraignant au regard du droit applicable, ou si un parent ou un tuteur légal accepte ces Conditions en votre nom lorsque cela est exigé.

Vous devez avoir au moins 13 ans pour utiliser White Noise. Si vous avez entre 13 et 15 ans, vous devez obtenir le consentement d’un parent ou d’un tuteur légal et celui-ci doit participer à votre utilisation du Service. Vous devez également satisfaire à toute exigence supplémentaire prévue par le droit applicable.

Si vous utilisez le Service pour le compte d’une organisation, vous déclarez être autorisé à engager cette organisation au titre de ces Conditions.

White Noise vous demande de confirmer que vous acceptez ces Conditions, y compris les règles d’utilisation acceptable de la section 7, avant de vous connecter ou de créer un profil.

---

## 4. Portée du Service

White Noise est un logiciel qui vous aide à créer, envoyer, recevoir et gérer des communications chiffrées sur une infrastructure décentralisée.

IPF fournit le logiciel White Noise et exploite des relais Nostr ainsi que certains services de soutien facultatifs. Les relais exploités par IPF n’acceptent que les types d’événements dont White Noise a besoin pour fonctionner. IPF n’exploite ni le réseau Nostr dans son ensemble ni aucun serveur Blossom. Lorsque White Noise interagit avec des relais tiers, des hébergeurs de médias, des boutiques d’applications ou d’autres services externes, ces systèmes sont régis par leurs propres conditions et pratiques de confidentialité.

White Noise est gratuit et le restera. Les dons sont volontaires et ne donnent ni ne créent aucun droit à des fonctionnalités payantes, à du stockage, à de l’assistance, à un accès prioritaire, ni à un quelconque niveau de service ou de disponibilité.

L’utilisation du réseau Nostr au sens large, des relais tiers et des serveurs Blossom tiers est en dehors du champ de ces Conditions, sauf dans la mesure où votre utilisation implique aussi une infrastructure contrôlée par IPF.

---

## 5. Conception non dépositaire et responsabilité des clés

White Noise est conçu pour être non dépositaire. Votre clé privée Nostr est générée et stockée localement sur votre appareil, sauf si vous choisissez de l’exporter ou de la sauvegarder ailleurs.

Vous êtes responsable de :

- la sécurisation de votre appareil ;
- la protection de votre clé privée, de tout élément de récupération et de vos sauvegardes ;
- le choix des relais et des serveurs Blossom à utiliser ; et
- la vérification de l’identité de vos interlocuteurs.

IPF ne stocke pas votre clé privée et ne peut pas la récupérer pour vous. Récupérer ou importer votre clé d’identité Nostr ne restaure pas, à lui seul, l’historique des messages ni l’état des groupes MLS. Supprimer les données locales de l’application peut effacer définitivement ces enregistrements, même si vous conservez votre clé d’identité.

---

## 6. Infrastructure facultative et tierce

White Noise peut interagir à la fois avec des services facultatifs exploités par IPF et avec une infrastructure tierce.

**Relais exploités par IPF.** Les événements publics publiés sur ces relais sont accessibles publiquement. Les communications privées sont stockées et transmises sous forme d’événements chiffrés qu’IPF ne peut pas déchiffrer. IPF peut observer les informations de connexion et les métadonnées des événements, comme décrit dans la [Politique de confidentialité](/privacy). L’exploitation d’un relais ne donne pas à IPF accès aux conversations de groupe chiffrées.

**Transponder.** Si vous activez les notifications push, White Noise peut utiliser Transponder, un relais de notifications facultatif exploité par IPF. Transponder aide à acheminer vers votre appareil des événements de notification chiffrés. Il n’est pas nécessaire pour utiliser la messagerie de White Noise elle-même.

**Utilisation, télémétrie et diagnostics facultatifs.** White Noise propose le partage facultatif de données d’utilisation et de télémétrie, ainsi que le partage distinct de journaux de diagnostic de groupe, avec des services exploités par IPF, notamment Goggles. Ces choix sont désactivés par défaut et régis par des commandes et des informations distinctes dans l’application. Accepter ces Conditions ne les active pas. Les détails, notamment les envois automatiques lorsqu’ils sont activés, le retrait du consentement et la conservation, figurent dans la [Politique de confidentialité](/privacy).

**Autres fonctionnalités tierces.** Des fonctionnalités telles que la recherche de GIF, la recherche d’images sur le web et la reconnaissance vocale peuvent contacter des fournisseurs tiers lorsqu’elles sont utilisées. La disponibilité varie selon le client. La Politique de confidentialité décrit ces interactions ; les fournisseurs ont leurs propres conditions et pratiques de confidentialité.

**Agents IA que vous connectez.** White Noise n’inclut ni n’exploite aucun modèle d’IA, aucun agent d’IA ni aucune fonctionnalité d’IA. L’écran Agents IA affiche des instructions de configuration que vous pouvez copier dans un agent que vous faites déjà fonctionner, par exemple sur votre propre ordinateur. Les seules informations personnelles contenues dans le texte copié sont votre clé publique (npub), et White Noise n’envoie rien à l’agent lui-même. Un agent connecté rejoint les conversations en tant que membre distinct, et les messages de ces conversations lui sont transmis et peuvent être envoyés au fournisseur d’IA qu’il utilise, selon les conditions de ce fournisseur. IPF n’exploite ni ces agents ni ces fournisseurs et n’en est pas responsable. Vous êtes responsable des agents que vous connectez, et leurs messages constituent votre contenu utilisateur au sens de la section 7.

**Relais et serveurs Blossom tiers.** White Noise est conçu pour fonctionner avec des relais et des hébergeurs de médias exploités de façon indépendante. Ces opérateurs peuvent fixer leurs propres règles, durées de conservation, limites techniques et conditions d’utilisation. IPF n’est pas responsable de leur disponibilité, de leurs pratiques de sécurité, de leurs décisions de modération ni de leur conservation des données.

IPF n’est pas responsable des interruptions, des pertes de contenu, des retards de messages, des stockages en double ni des suppressions causés par une infrastructure tierce.

---

## 7. Utilisation acceptable

White Noise applique une tolérance zéro à l’égard des contenus répréhensibles et des comportements abusifs. Vous ne devez pas utiliser le Service pour harceler, intimider, menacer, exploiter ou agresser sexuellement d’autres personnes, diffuser du matériel d’abus sexuels sur des enfants, inciter à la violence, ni diffuser d’autres contenus illicites ou abusifs. Ces règles s’appliquent de la même manière aux comptes automatisés et aux agents d’IA. IPF donne suite aux violations signalées comme décrit à la section 8.

Vous acceptez d’utiliser le Service de façon licite et sans perturber l’infrastructure contrôlée par IPF ni les autres utilisateurs.

Vous ne pouvez pas :

- utiliser l’infrastructure contrôlée par IPF en violation du droit applicable ;
- tenter d’obtenir un accès non autorisé au Service ou aux systèmes associés ;
- entraver, perturber, dégrader, surcharger ou attaquer l’infrastructure contrôlée par IPF ;
- diffuser des logiciels malveillants, du code malveillant ou d’autres éléments nuisibles par l’intermédiaire de l’infrastructure contrôlée par IPF ;
- utiliser l’infrastructure contrôlée par IPF pour du spam, des attaques par déni de service, de l’automatisation abusive ou de la fraude ;
- porter atteinte aux droits de propriété intellectuelle, au droit à la vie privée, au droit à l’image ou à d’autres droits de tiers au moyen d’éléments que vous soumettez intentionnellement aux espaces publics contrôlés par IPF, aux canaux d’assistance ou à d’autres services exploités par IPF ; ou
- contourner les restrictions techniques ou les contrôles de sécurité de l’infrastructure contrôlée par IPF.

Comme White Noise est chiffré de bout en bout et décentralisé, IPF ne revendique aucun pouvoir général de surveillance de vos messages privés. Ces Conditions ne sont appliquées que dans la mesure raisonnablement possible sur l’infrastructure qu’IPF contrôle réellement.

---

## 8. Blocage, signalement et modération de groupe

**Blocage.** Vous pouvez bloquer un autre utilisateur depuis un message, son profil ou une conversation. Le blocage prend effet immédiatement : White Noise vous masque les messages et les invitations de cet utilisateur, et l’utilisateur bloqué n’en est pas informé. Dans les groupes que vous partagez avec lui, ses messages ne sont masqués que pour vous. White Noise stocke vos blocages sous forme d’entrées chiffrées dans votre liste de sourdine Nostr : les relais et les autres utilisateurs peuvent voir que vous avez une liste de sourdine, mais pas qui s’y trouve. Les entrées ajoutées publiquement par d’autres applications Nostr restent publiques. Le blocage est un outil de filtrage personnel, et non une interdiction à l’échelle du réseau : il n’empêche pas l’utilisateur bloqué de publier sur le réseau Nostr, d’utiliser d’autres applications ou de vous contacter sous une autre identité. Le blocage seul n’avertit pas IPF. Choisissez Bloquer et signaler pour envoyer aussi un signalement à IPF.

**Signalement dans le groupe.** Vous pouvez signaler un message au sein de son groupe chiffré en indiquant un motif précis. Le signalement dans le groupe, y compris son motif et l’identifiant du message, reste dans ce groupe chiffré et est visible de tous ses membres. IPF ne peut lire ni les signalements dans le groupe ni la conversation du groupe. Lorsque vous signalez dans un groupe, vous pouvez aussi envoyer un signalement distinct à IPF, comme décrit ci-dessous. Cette option est activée par défaut et peut être désactivée pour chaque signalement.

**Signalement à White Noise.** Vous pouvez signaler un autre utilisateur à IPF depuis une discussion directe, depuis un groupe ou en choisissant Bloquer et signaler. Un signalement n’est envoyé que si vous choisissez de l’envoyer. Il est chiffré de bout en bout à destination d’IPF et contient la clé publique de l’utilisateur signalé, le motif que vous avez choisi, toute explication que vous ajoutez et le fait que vous avez aussi bloqué cet utilisateur ou non. IPF peut voir votre clé publique en tant qu’auteur du signalement. Un signalement ne comprend ni le contenu des messages, ni les identifiants de messages ou de conversations, ni d’informations sur les autres membres du groupe. Si votre appareil ne peut pas envoyer un signalement immédiatement, White Noise le conserve sur votre appareil et réessaie pendant sept jours au maximum.

**Comment IPF donne suite aux signalements.** IPF examine les signalements dans les 24 heures suivant leur réception et utilise chaque signalement comme élément de preuve dans son enquête. Si IPF conclut qu’un utilisateur a enfreint la section 7, IPF supprime des relais qu’elle exploite les événements publiés sous la clé publique de cet utilisateur et bloque cette clé sur l’infrastructure contrôlée par IPF, sans préavis. IPF peut aussi transmettre un signalement aux autorités répressives ou au National Center for Missing & Exploited Children (NCMEC) lorsque la loi l’exige. Comme les messages sont chiffrés de bout en bout, IPF ne peut pas lire les messages signalés, et elle ne peut pas supprimer de contenu des relais qu’elle n’exploite pas ni des appareils d’autres utilisateurs. Les administrateurs de groupe peuvent retirer un utilisateur de leurs propres groupes.

**Modération par les administrateurs.** Seuls les administrateurs de groupe peuvent donner suite aux signalements au moyen des commandes de modération du groupe et décider de la mesure à prendre concernant un message signalé ou la participation d’un utilisateur au groupe. La suppression par un administrateur masque un message dans les clients coopérants. Elle ne retire pas l’événement chiffré des relais, n’efface pas les copies conservées par les destinataires et ne garantit pas que les autres clients respecteront la suppression. Un signalement dans le groupe n’indique pas à IPF l’événement de relais correspondant à supprimer.

**Rôle d’IPF.** IPF n’examine ni ne modère le contenu des conversations chiffrées, et les signalements ne donnent pas à IPF accès aux messages déchiffrés. IPF fait respecter ces Conditions sur l’infrastructure qu’elle exploite, comme décrit ci-dessus. Cela ne lui donne aucun contrôle sur les autres relais ni sur les appareils des destinataires.

---

## 9. Contenu utilisateur et vos droits

Vous conservez la propriété de votre contenu utilisateur.

Ces Conditions ne transfèrent pas à IPF la propriété de vos messages, médias, données de profil ou autres contenus.

Si vous choisissez de transmettre, d’envoyer ou de soumettre du contenu utilisateur par l’intermédiaire de l’infrastructure contrôlée par IPF, vous accordez à IPF une licence limitée, non exclusive, mondiale et gratuite pour héberger, mettre en cache, transmettre et traiter ce contenu, uniquement dans la mesure raisonnablement nécessaire pour exploiter le service précis contrôlé par IPF que vous utilisez, maintenir la sécurité, respecter la loi et faire appliquer ces Conditions.

Cette licence est limitée à l’exploitation du Service. Elle ne donne pas à IPF le droit de vendre votre contenu, de l’utiliser à des fins publicitaires ni d’en revendiquer la propriété.

Cette licence n’étend pas la capacité d’IPF à accéder au contenu des messages chiffrés de bout en bout.

IPF peut utiliser les idées et suggestions que vous fournissez volontairement pour améliorer le Service, sans obligation de vous rémunérer. Les informations personnelles, les demandes d’assistance et les journaux de diagnostic restent soumis à la Politique de confidentialité ; cette autorisation n’autorise pas l’utilisation ni la divulgation sans restriction de ces enregistrements.

Vous êtes responsable du contenu que vous créez, envoyez, publiez ou soumettez au moyen du Service, et de vous assurer que vous disposez des droits nécessaires pour le faire.

---

## 10. Licence du logiciel et composants open source

Dans la mesure où White Noise ou l’un de ses composants est fourni sous une licence open source applicable, cette licence régit vos droits sur ce code.

Ces Conditions ne limitent pas les droits accordés par les licences open source applicables. Accepter, refuser ou résilier ces Conditions ne révoque pas ces droits.

Sous réserve de ces Conditions, vous pouvez accéder aux services exploités par IPF pour leur usage prévu. Cette autorisation ne confère pas la propriété des marques d’IPF ni des éléments qui ne sont pas open source, ni le droit d’utiliser ces éléments au-delà des autorisations expressément accordées par IPF ou par le droit applicable.

---

## 11. Confidentialité

Veuillez lire la [Politique de confidentialité de White Noise](/privacy) pour comprendre comment IPF traite les informations traitées par l’intermédiaire de l’infrastructure contrôlée par IPF.

La Politique de confidentialité explique comment IPF traite les informations ; elle ne remplace aucun consentement exigé par le droit applicable. Accepter ces Conditions ne vaut pas consentement au partage facultatif de données d’utilisation et de télémétrie ni de journaux de diagnostic de groupe, et ne l’active pas. Ces fonctionnalités exigent leurs propres choix explicites, comme décrit dans la Politique de confidentialité.

---

## 12. Disponibilité du Service, modifications et assistance

White Noise et les services associés contrôlés par IPF peuvent évoluer avec le temps. IPF peut ajouter, modifier, suspendre ou supprimer des fonctionnalités lorsque cela est raisonnablement nécessaire pour des raisons de maintenance, de sécurité, de conformité légale ou techniques.

Lorsque c’est possible, IPF donnera un préavis raisonnable des modifications importantes apportées aux services contrôlés par IPF. Toutes les modifications ne seront pas annoncées à l’avance.

IPF ne garantit pas que le Service, ou une partie de celui-ci, sera toujours disponible, ininterrompu ou compatible avec tous les appareils, systèmes d’exploitation, relais ou services tiers.

Toute assistance fournie par IPF l’est au mieux de ses moyens, sauf indication expresse contraire d’IPF.

---

## 13. Pas de services d’urgence

White Noise ne remplace pas les services d’urgence et ne donne pas accès aux secours, aux centres de réception des appels d’urgence, aux hôpitaux, à la police ni aux pompiers.

Ne comptez pas sur White Noise pour contacter les services d’urgence ni pour transmettre des messages d’urgence qui doivent parvenir rapidement.

---

## 14. Exclusions de garantie

Le Service est fourni « en l’état » et « selon disponibilité », dans toute la mesure permise par le droit applicable.

IPF exclut toute garantie, expresse, implicite ou légale, y compris les garanties implicites de qualité marchande, d’adéquation à un usage particulier, de propriété et d’absence d’atteinte aux droits de tiers, ainsi que toute garantie que le Service sera ininterrompu, exempt d’erreurs ou exempt de pertes.

IPF ne garantit pas que :

- les messages ou les médias seront toujours distribués, stockés ou récupérables ;
- les relais ou serveurs Blossom tiers resteront disponibles ;
- les communications chiffrées resteront accessibles si vous perdez l’accès à votre appareil, perdez vos clés, exposez des éléments de récupération ou vous appuyez sur une infrastructure malveillante ou compromise ; ou
- le Service répondra à vos besoins particuliers.

La cryptographie peut réduire les risques. Elle ne peut pas éliminer la compromission d’un appareil, les destinataires malveillants, les erreurs de l’utilisateur, la défaillance d’un relais ni celle d’un service tiers.

---

## 15. Limitation de responsabilité

Dans toute la mesure permise par le droit applicable, IPF et ses administrateurs, dirigeants, employés, sous-traitants et agents ne seront pas responsables des dommages indirects, accessoires, spéciaux, consécutifs, exemplaires ou punitifs, ni de toute perte de bénéfices, de revenus, de valeur commerciale liée à la réputation et à la clientèle, d’usage, de messages, de contenus ou de données, découlant du Service ou de ces Conditions, ou s’y rapportant.

Dans toute la mesure permise par le droit applicable, la responsabilité totale cumulée d’IPF pour toutes les réclamations découlant du Service ou de ces Conditions, ou s’y rapportant, ne dépassera pas le plus élevé des montants suivants :

- 100 USD ; ou
- le montant que vous avez éventuellement payé directement à IPF pour des services liés à White Noise au cours des 12 mois précédant le fait générateur de la réclamation.

Rien dans ces Conditions ne limite une responsabilité qui ne peut pas être limitée en vertu du droit applicable, y compris la responsabilité en cas de fraude, de faute intentionnelle, de négligence grave, ou de décès ou de dommage corporel causé par négligence lorsque de telles limites sont interdites.

Certaines juridictions n’autorisent pas certaines exclusions de garantie ou limitations de responsabilité. Dans ces juridictions, ces limitations ne s’appliquent que dans la mesure permise par la loi.

---

## 16. Suspension et résiliation

Vous pouvez cesser d’utiliser le Service à tout moment. Cesser de l’utiliser, désactiver le partage facultatif, supprimer des profils ou des données locales et demander la suppression des enregistrements détenus par IPF sont des actions distinctes. Consultez la [Politique de confidentialité](/privacy#section-14) pour les instructions de suppression et les limites de la suppression sur une infrastructure décentralisée.

IPF peut suspendre ou restreindre l’accès à l’infrastructure contrôlée par IPF si cela est raisonnablement nécessaire pour :

- remédier à des violations de ces Conditions ;
- protéger la sécurité, l’intégrité ou la disponibilité du Service ;
- respecter la loi ou une demande légale ; ou
- prévenir un préjudice important pour IPF, les utilisateurs ou des tiers.

Lorsque c’est raisonnable, IPF donnera un préavis et la possibilité de remédier au problème avant la suspension ou la restriction. IPF peut agir sans préavis si une action immédiate est raisonnablement nécessaire, et agit toujours sans préavis lorsqu’elle conclut, après examen d’un signalement, qu’un utilisateur a enfreint la section 7.

IPF peut également cesser de fournir tout ou partie des services contrôlés par IPF à tout moment. Dans ce cas, IPF s’efforcera de donner un préavis raisonnable lorsque c’est possible.

La suspension, la restriction ou l’arrêt de l’infrastructure contrôlée par IPF n’empêche pas, en soi, d’utiliser le logiciel déjà installé sur votre appareil ni d’interagir avec des relais ou des serveurs Blossom tiers lorsque c’est techniquement possible.

La suspension ou la résiliation par IPF au titre de ces Conditions ne s’applique qu’à l’infrastructure contrôlée par IPF. Elle ne donne pas à IPF le contrôle des relais tiers, des serveurs Blossom ni du réseau Nostr.

Les dispositions dont la nature le justifie restent en vigueur après la résiliation, notamment les exclusions de garantie, la limitation de responsabilité, le droit applicable, les litiges et les dispositions générales. La licence opérationnelle sur le contenu utilisateur ne survit que dans la mesure et pour la durée nécessaires aux opérations de service restantes, à la sécurité ou aux obligations légales, sous réserve de la Politique de confidentialité et des limites de conservation applicables.

---

## 17. Droit applicable et litiges

Ces Conditions sont régies par les lois de l’État du Wyoming, à l’exclusion de ses règles de conflit de lois, sauf dans la mesure où s’appliquent les lois impératives de protection des consommateurs de votre lieu de résidence.

Avant d’engager une action en justice, vous et IPF convenez d’essayer de bonne foi de résoudre le litige à l’amiable par notification écrite. La partie qui la reçoit disposera de 30 jours pour répondre.

Si un litige ne peut pas être résolu à l’amiable, l’une ou l’autre partie peut saisir tout tribunal compétent. L’une ou l’autre partie peut également demander réparation devant une juridiction compétente pour les demandes de faible montant, lorsque cette voie de recours existe et que le litige s’y prête.

Aucune disposition de ces Conditions n’impose l’arbitrage, n’emporte renonciation par défaut au droit à une action collective ni ne limite les droits auxquels il est impossible de renoncer en vertu du droit applicable.

---

## 18. Modifications de ces Conditions

IPF peut mettre à jour ces Conditions de temps à autre.

Nous publierons les mises à jour de ces Conditions sur ce site web avec une date de « dernière mise à jour » révisée et une date d’entrée en vigueur. Pour les utilisateurs existants, les modifications importantes prendront effet au plus tôt 14 jours après leur publication. Nous pouvons aussi donner un avis dans White Noise lorsque c’est possible. Comme White Noise n’exige ni adresse e-mail ni compte traditionnel, nous ne pouvons généralement pas avertir les utilisateurs individuellement.

Lorsque le droit applicable exige un avis supplémentaire, un préavis plus long ou un accord explicite, nous nous conformerons à ces exigences. Les modifications raisonnablement nécessaires pour respecter la loi ou répondre à un risque de sécurité urgent peuvent prendre effet plus tôt, avec une explication. Les modifications ne s’appliqueront pas rétroactivement.

Si vous continuez à utiliser le Service après l’entrée en vigueur des Conditions mises à jour, vous acceptez les Conditions mises à jour. Si vous ne les acceptez pas, vous devez cesser d’accéder aux services exploités par IPF au titre de ces Conditions. Vos droits au titre des licences open source applicables restent inchangés. Les modifications de ces Conditions ne remplacent pas le consentement distinct exigé pour le partage facultatif de données.

---

## 19. Dispositions générales

Si une disposition de ces Conditions est jugée inapplicable, les autres dispositions restent en vigueur.

Le fait qu’IPF n’applique pas une disposition de ces Conditions ne vaut pas renonciation à son droit de le faire ultérieurement.

Ces Conditions, avec toute condition supplémentaire qui s’applique expressément à une fonctionnalité précise exploitée par IPF, constituent l’intégralité de l’accord entre vous et IPF concernant le Service.

Vous ne pouvez pas céder ni transférer ces Conditions sans le consentement d’IPF. IPF peut céder ces Conditions dans le cadre d’une réorganisation, d’une fusion, d’un transfert d’actifs ou d’un changement de l’exploitant du Service.

---

## 20. Contact

Pour toute question sur ces Conditions, contactez :

Internet Privacy Foundation\
30 N Gould St #57037\
Sheridan, WY 82801\
privacy@ipf.dev\
https://ipf.dev
