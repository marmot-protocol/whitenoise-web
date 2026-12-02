# Politique de confidentialité

**Dernière mise à jour : 13 octobre 2026**

---

## 1. Présentation

La présente Politique de confidentialité explique comment l’Internet Privacy Foundation (« IPF », « nous » ou « notre ») collecte, utilise et divulgue des informations dans le cadre de White Noise (le « Service »).

White Noise sert d’interface au protocole Marmot, un protocole de messagerie privée chiffrée de bout en bout, construit sur Nostr. Contrairement aux clients Nostr généralistes, White Noise est conçu spécifiquement pour la messagerie de groupe privée et chiffrée. Les messages envoyés via le Service sont chiffrés au moyen du protocole Messaging Layer Security (MLS) et ne sont lisibles ni par IPF ni par les opérateurs de relais.

La présente Politique de confidentialité s’applique uniquement aux informations traitées par l’infrastructure contrôlée par IPF. Au sens de la législation applicable en matière de protection des données, l’Internet Privacy Foundation agit en qualité de responsable du traitement pour les informations traitées par l’infrastructure contrôlée par IPF, sauf indication contraire. IPF est une société à but non lucratif du Wyoming.

---

## 2. Définitions

**« Chiffrement de bout en bout »** désigne le procédé cryptographique par lequel les messages sont chiffrés sur l’appareil de l’expéditeur et ne peuvent être déchiffrés que par les destinataires prévus. IPF ne peut pas lire le contenu des messages chiffrés transmis via le Service.

**« Contenu hébergé en externe »** désigne tout média référencé dans un événement Nostr et stocké sur une infrastructure tierce.

**« Infrastructure contrôlée par IPF »** désigne les applications, sites web, API, relais, espaces de stockage de médias et autres systèmes White Noise détenus ou contrôlés par IPF.

**« Protocole Marmot »** désigne le protocole de messagerie de groupe chiffrée fondé sur MLS et construit sur Nostr, utilisé par le Service pour les communications privées.

**« MLS »** désigne le protocole Messaging Layer Security (RFC 9420), une norme de l’IETF pour la messagerie de groupe chiffrée de bout en bout. MLS assure la confidentialité persistante (forward secrecy) et la sécurité après compromission, ce qui signifie que la compromission des clés actuelles n’expose pas les messages passés et limite l’exposition des messages futurs.

**« Nostr »** désigne le protocole décentralisé connu sous le nom de « Notes and Other Stuff Transmitted by Relays », qui permet aux utilisateurs de publier, de récupérer et de vérifier du contenu au moyen de paires de clés cryptographiques et de messages signés.

**« Événement Nostr »** désigne un objet de données signé cryptographiquement et publié au moyen du protocole Nostr. Un événement Nostr peut comprendre une clé publique, un horodatage, un type d’événement, un contenu, des balises, des métadonnées et une signature numérique. Une fois diffusés, les événements Nostr peuvent être stockés ou répliqués sur plusieurs relais indépendants, y compris des relais qu’IPF ne détient ni ne contrôle.

**« Paire de clés Nostr »** désigne la paire de clés cryptographiques publique/privée servant à créer, signer et authentifier les événements Nostr. La clé publique fait office d’identifiant d’utilisateur sur l’ensemble du protocole Nostr, et la clé privée est nécessaire pour signer les événements et prouver la paternité.

**« Relais »** désigne un serveur mettant en œuvre le protocole Nostr pour recevoir, stocker, indexer ou redistribuer des événements Nostr. Certains relais sont exploités par IPF ; d’autres sont exploités par des tiers indépendants.

**« Contenu d’utilisateur »** désigne tout événement Nostr, message chiffré, média, métadonnée, information de profil ou autre élément soumis, publié ou autrement mis à disposition par un utilisateur via le Service.

**« Données d’utilisation et de télémétrie »** désigne le partage facultatif d’analyses de produit et de télémétrie décrit à la section 6. Il est désactivé par défaut et se contrôle par un choix unique dans l’app.

**« Journal de diagnostic de groupe »** désigne un fichier de diagnostic local facultatif consignant les opérations de groupe et de message au niveau du protocole, utilisé pour étudier des problèmes de livraison ou d’état de groupe. La journalisation de diagnostic de groupe est désactivée par défaut, fait l’objet d’un consentement distinct et est décrite à la section 7.

---

## 3. Conception non dépositaire

White Noise est conçu comme une application non dépositaire. IPF ne conserve pas votre clé privée Nostr et ne tient pas de compte classique en votre nom. Vos interactions avec le Service sont associées à votre clé publique et aux événements Nostr que vous publiez ou récupérez.

Votre clé privée Nostr est générée et stockée localement sur votre appareil. Vous êtes responsable de la sauvegarder et de la protéger. Si vous perdez l’accès à votre clé privée, IPF ne peut pas la récupérer.

Tous les messages de groupe sont chiffrés de bout en bout au moyen du protocole Marmot. IPF ne peut pas lire le contenu de vos messages.

---

## 4. Fonctionnement de l’app

White Noise s’exécute localement sur votre appareil. Vos clés privées ne le quittent jamais, et les messages sont toujours chiffrés et déchiffrés sur l’appareil. L’app communique avec les systèmes externes suivants :

**Relais Nostr.** L’app est livrée avec un ensemble de relais par défaut, mais vous pouvez les ajouter, les supprimer ou les remplacer à tout moment. Les relais stockent et transmettent les événements Nostr. IPF exploite des relais qui n’acceptent que les types d’événements nécessaires au fonctionnement de White Noise. Les autres relais sont exploités par des tiers indépendants. Les événements publics publiés sur les relais exploités par IPF sont accessibles publiquement ; les communications privées sont stockées et transmises sous forme d’événements chiffrés. Lorsque vous vous connectez à un relais, son opérateur, y compris IPF pour les relais qu’elle exploite, peut observer votre adresse IP, les informations de connexion, les métadonnées d’événements, ainsi que les événements publics ou chiffrés que vous publiez ou récupérez. Le contenu des messages est chiffré de bout en bout et illisible par les opérateurs de relais. En outre, les événements de messages de groupe sont publiés au moyen de paires de clés Nostr éphémères plutôt que de la paire de clés de votre identité, ce qui réduit le lien direct avec la clé publique de votre identité, mais n’élimine pas les informations disponibles à partir des métadonnées de connexion.

**Serveurs Blossom.** L’app utilise des serveurs Blossom pour héberger les fichiers multimédias (tels que les images et les pièces jointes). Vous pouvez configurer votre propre serveur Blossom ou en utiliser un accessible publiquement. IPF n’exploite aucun serveur Blossom. Lorsque vous téléversez ou récupérez des médias, l’opérateur du serveur Blossom peut observer votre adresse IP.

Les fichiers multimédias relèvent de deux catégories en matière de confidentialité. Les photos de profil et les autres médias de profil publics sont téléversés sans chiffrement, car ils sont destinés à être visibles publiquement sur le réseau Nostr. Les médias partagés dans des conversations de groupe chiffrées sont chiffrés de bout en bout avant le téléversement : les opérateurs de serveurs Blossom qui stockent ces fichiers ne voient que des données chiffrées et ne peuvent pas accéder au contenu de ces fichiers.

**Transponder (notifications push).** Si vous activez les notifications push, l’app se connecte à Transponder, un service de relais de notifications exploité par IPF. Transponder achemine des événements de notification chiffrés vers votre appareil. Les demandes de notification sont envoyées au moyen de paires de clés Nostr éphémères, ce qui signifie qu’IPF ne peut pas relier une demande de notification à la clé publique de votre identité. IPF peut déchiffrer les jetons de notification pour obtenir le jeton push Apple ou Google sous-jacent nécessaire à la livraison, mais n’a aucun moyen d’associer ce jeton à votre identité Nostr. Le contenu des notifications est chiffré et illisible par IPF.

**Données d’utilisation et de télémétrie (avec votre consentement uniquement).** Le partage des données d’utilisation et de télémétrie est désactivé par défaut et nécessite un choix explicite et positif dans l’app. Si vous l’activez, l’app envoie deux flux indépendants à des serveurs qu’IPF exploite : des analyses de produit vers une instance Aptabase hébergée par IPF (`aptabase.ipf.dev`), et de la télémétrie vers un collecteur OpenTelemetry hébergé par IPF (`otlp.ipf.dev`). IPF n’utilise aucun service tiers d’analyse, d’attribution ou de publicité à cette fin, et l’app ne contient aucun identifiant publicitaire ni aucun SDK de rapport de plantage. Les analyses de produit utilisent des événements prédéfinis et des valeurs regroupées par tranches. La télémétrie rapporte des mesures de performance agrégées et comprend un identifiant d’installation réinitialisable, des informations sur l’app et l’appareil, ainsi que des adresses de relais. Aucun des deux flux n’inclut de contenu de messages, de contacts, d’identifiants de compte ou de groupe, de clés publiques, de noms de fichiers ni de termes de recherche. Vous pouvez désactiver le partage à tout moment dans les paramètres de l’app. La section 6 décrit précisément ce qui est collecté, ce que nos serveurs observent et la durée de conservation.

**Journaux de diagnostic de groupe (avec votre consentement uniquement).** La journalisation de diagnostic de groupe est désactivée par défaut et constitue un choix distinct des données d’utilisation et de télémétrie. Sur iOS, **Partager les journaux de diagnostic des groupes** enregistre et envoie automatiquement les journaux de chaque profil présent sur l’appareil, y compris les journaux éligibles déjà stockés localement. Sur Android, **Partager les journaux de diagnostic des groupes** enregistre des fichiers de diagnostic localement et envoie automatiquement les fichiers éligibles, avec une confirmation supplémentaire avant l’activation du partage. Les deux envoient les journaux au service Goggles d’IPF ; le partage automatique ne demande pas d’approbation pour chaque fichier. D’autres clients peuvent proposer un enregistrement local et une exportation manuelle distincte ; suivez les commandes et les informations affichées dans votre client. Les journaux de diagnostic de groupe sont plus sensibles que les données d’utilisation et de télémétrie : ils consignent les identifiants de groupes et de messages ainsi que les adresses des relais concernés, mais jamais le contenu des messages ni le matériel de clés. La section 7 décrit cela en détail.

**Blocage.** White Noise masque les messages et les invitations des utilisateurs que vous bloquez, et l’utilisateur bloqué n’en est pas informé. Vos blocages sont stockés sous forme d’entrées chiffrées dans votre liste de sourdine Nostr et publiés sur vos relais ; les relais et les autres utilisateurs peuvent donc voir que vous avez une liste de sourdine, mais pas qui y figure. Les entrées ajoutées publiquement par d’autres apps Nostr restent publiques. Le blocage n’empêche pas ces utilisateurs de publier des événements sur les relais ni de vous contacter via une autre identité ou une autre application. Le blocage seul n’envoie rien à IPF.

**Modération de groupe.** Les signalements de messages au sein d’un groupe, y compris leurs motifs et leurs identifiants, restent dans le groupe chiffré et sont visibles par tous les membres du groupe. Seuls les administrateurs du groupe peuvent donner suite à ces signalements au moyen des outils de modération de groupe. IPF ne peut lire ni les signalements au sein des groupes ni le contenu des messages signalés. La suppression par un administrateur masque un message dans les clients coopératifs ; elle ne retire pas l’événement chiffré des relais et ne garantit pas l’effacement des copies conservées par les destinataires.

**Signalements à White Noise.** Lorsque vous choisissez Signaler dans une discussion directe, laissez « Envoyer à White Noise » activé lors d’un signalement dans un groupe, ou choisissez Bloquer et signaler, White Noise envoie un signalement de modération à IPF. Il est chiffré de bout en bout pour IPF et publié sur les relais exploités par IPF via une connexion sans authentification à votre compte. La section 5 énumère le contenu d’un signalement. IPF n’utilise les signalements que pour examiner les abus et faire respecter les Conditions d’utilisation.

**Dictée et lecture à voix haute sur Android.** La dictée est facultative. Le service de reconnaissance vocale Android que vous avez sélectionné reçoit l’audio du microphone et peut l’envoyer à son fournisseur pour transcription, conformément à la politique de ce fournisseur. White Noise affiche une information avant l’activation de la reconnaissance externe et insère le texte renvoyé dans votre brouillon ; l’envoi automatique est une option explicite distincte. La lecture à voix haute sur Android utilise les voix hors ligne installées et ne sélectionne pas les voix signalées comme nécessitant une connexion réseau. Ces fonctionnalités facultatives sont distinctes des analyses d’utilisation et du partage des journaux de diagnostic.

**Agents d’IA que vous connectez (facultatif).** White Noise n’inclut, n’exploite ni ne fournit aucun modèle d’intelligence artificielle (IA), aucun agent d’IA ni aucune fonctionnalité d’IA, et IPF n’envoie vos messages ni aucun autre contenu à aucun service d’IA. White Noise peut proposer des instructions de configuration ou une invite que vous pouvez copier pour connecter un agent ou un environnement d’agent que vous utilisez déjà, par exemple un agent exécuté sur votre propre ordinateur. La seule information personnelle figurant dans l’invite copiée est votre clé publique (npub). White Noise n’envoie lui-même aucune donnée à l’agent ni à un fournisseur d’IA. Un agent connecté participe à une conversation comme tout autre membre : les messages des conversations qui incluent l’agent sont déchiffrés par le connecteur que vous installez et transmis à cet agent ou à cet environnement, qui peut à son tour les envoyer au fournisseur d’IA qu’il utilise. Ces agents, environnements et fournisseurs d’IA ne sont pas exploités par IPF et traitent vos informations selon leurs propres conditions et politiques de confidentialité. IPF ne reçoit, n’examine ni ne stocke rien de ce que vous échangez avec eux. Si un autre membre ajoute un agent à un groupe dont vous faites partie, les messages de ce groupe sont partagés avec cet agent de la même manière.

**Giphy (recherche de GIF, selon disponibilité).** Si vous utilisez le sélecteur de GIF, l’app interroge Giphy, un service tiers qu’IPF n’exploite pas. Vos termes de recherche et votre adresse IP sont visibles par Giphy et traités conformément à la politique de confidentialité propre à Giphy. Un GIF que vous envoyez est transmis dans votre conversation chiffrée comme n’importe quel autre média.

**Recherche d’images sur le web sous iOS.** Lorsque vous utilisez la recherche d’images sur le web pour une photo de profil ou de groupe, vos termes de recherche sont envoyés à DuckDuckGo. Dans le sélecteur de photo de profil, les recherches s’exécutent pendant la saisie après une courte pause ; le sélecteur de photo de groupe lance la recherche lorsque vous validez une requête. Le chargement des miniatures de résultats, des aperçus ou d’une image sélectionnée contacte également les fournisseurs qui hébergent ces images. DuckDuckGo et les fournisseurs d’images contactés peuvent voir votre adresse IP et traitent les requêtes conformément à leurs propres politiques de confidentialité. Le chargement d’une URL d’image directe contacte aussi son hébergeur. Ces requêtes sont distinctes du consentement aux données d’utilisation et de télémétrie et du partage des journaux de diagnostic.

**Dons par Apple Pay sous iOS.** Si vous choisissez de faire un don dans l’app iOS, Apple Pay présente le paiement pour votre autorisation et Stripe le traite pour IPF. Ce parcours de don est facultatif et distinct de l’utilisation de White Noise pour la messagerie. La section 5 décrit les informations de donateur concernées.

IPF ne peut pas lire vos messages. Si vous partagez des journaux de diagnostic de groupe, IPF peut voir les métadonnées limitées de groupes et de messages décrites à la section 7, mais ni le contenu de vos messages ni la composition des groupes par nom ou par clé publique. Notez que votre liste de contacts Nostr est un événement public sur le réseau Nostr et peut être visible par tous, y compris les opérateurs de relais : il s’agit d’une propriété du protocole Nostr, non propre à White Noise. IPF n’a en outre aucune visibilité sur votre activité sur les relais ou les serveurs Blossom qu’elle n’exploite pas, hormis les informations que vous choisissez de partager : la qualité de connexion agrégée, étiquetée par adresse de relais, à la section 6, et les métadonnées de diagnostic de groupe plus détaillées à la section 7.

---

## 5. Informations que nous collectons

IPF peut collecter et traiter des catégories limitées d’informations dans le cadre du Service.

**Informations que vous fournissez directement :** les événements publics que vous publiez sur les relais exploités par IPF, y compris les métadonnées de profil Nostr (comme le nom d’affichage, la photo de profil et la bio), ainsi que les communications ou signalements d’assistance que vous envoyez directement à IPF. Les signalements de modération que vous envoyez à IPF sont décrits ci-dessous. Les signalements de messages au sein d’un groupe sont différents : leurs motifs et leurs identifiants restent à l’intérieur du groupe chiffré et ne sont pas transmis à IPF.

**Signalements de modération :** si vous signalez un utilisateur à IPF, IPF reçoit la clé publique de l’utilisateur signalé, le motif que vous avez choisi, toute explication que vous ajoutez (jusqu’à 1 000 caractères), si vous avez aussi bloqué cet utilisateur, votre clé publique en tant que signalant, et l’heure d’arrivée du signalement. Le relais qui le reçoit peut voir votre adresse IP, comme pour toute connexion à un relais. Un signalement ne comprend jamais de contenu de message, d’identifiants de message ou de conversation, ni d’informations sur les autres membres du groupe. Un signalement qui ne peut pas être envoyé immédiatement reste sur votre appareil et fait l’objet de nouvelles tentatives pendant sept jours au plus.

**Informations collectées automatiquement :** IPF ne collecte que le minimum d’informations nécessaire au fonctionnement du Service. Lorsque vous vous connectez à l’infrastructure contrôlée par IPF (comme des relais ou des API), nous collectons l’adresse IP et les journaux de connexion nécessaires à l’exploitation de ces systèmes. Hormis les analyses du site web décrites immédiatement ci-dessous, ces informations ne sont pas utilisées à des fins de suivi ou d’analyse au-delà de ce qui est nécessaire pour maintenir la fiabilité et la sécurité du service.

**Analyses du site web :** le site web de White Noise utilise un service d’analyse auto-hébergé, sans cookies, qu’IPF exploite (`analytics.ipf.dev`), pour comptabiliser les pages vues. Il enregistre la page visitée, la page de provenance, le navigateur et le système d’exploitation, la taille de l’écran et un pays approximatif déduit de votre adresse IP. Il ne dépose aucun cookie ni aucun identifiant de suivi intersites, et regroupe les visites répétées au moyen d’une valeur tournante dérivée de votre adresse IP et de votre navigateur plutôt que d’un identifiant persistant. Les analyses du site web sont distinctes des données d’utilisation et de télémétrie de l’app décrites à la section 6 et ne sont pas liées à votre utilisation de l’app.

Si vous activez les données d’utilisation et de télémétrie, nous collectons en outre les mesures d’utilisation des fonctionnalités et de fiabilité, regroupées par tranches, décrites à la section 6, ainsi que les informations sur l’app et l’appareil, les identifiants de session temporaires et l’identifiant d’installation aléatoire qui y sont décrits. Notre serveur d’analyse déduit également une valeur quotidienne de regroupement des appareils et un pays ou une région approximatifs à partir de l’adresse IP de la requête. Ces informations ne contiennent aucun contenu de message, aucune clé privée et aucun identifiant qui les relie à votre identité Nostr, à votre compte ou à vos groupes.

**Jetons de notification push :** si vous activez les notifications push, le Service peut transmettre un jeton de notification à l’infrastructure contrôlée par IPF (le service Transponder) pour livrer les notifications. Transponder utilise le jeton push sous-jacent de la plateforme pour acheminer les notifications vers votre appareil. Les demandes de notification utilisent des clés de protocole éphémères plutôt que la clé publique d’une identité, comme décrit à la section 4. Le contenu des notifications est chiffré et illisible par IPF.

**Données d’utilisation et de télémétrie (avec votre consentement) :** si vous activez les données d’utilisation et de télémétrie, le Service collecte les informations d’utilisation et de fiabilité regroupées par tranches décrites à la section 6. Le Service ne collecte pas de rapports de plantage et ne contient aucun SDK de rapport de plantage.

**Données des journaux de diagnostic de groupe (avec votre consentement) :** si vous activez le partage automatique des journaux de diagnostic de groupe sous iOS ou le partage des journaux techniques sous Android, ou si vous envoyez manuellement un journal à IPF depuis un client qui prend en charge l’exportation, le Service transmet les informations de diagnostic au niveau du protocole décrites à la section 7. Le partage automatique des journaux techniques est un choix distinct des données d’utilisation et de télémétrie.

**Informations de don par Apple Pay (iOS uniquement) :** si vous autorisez un don dans l’app iOS, IPF collecte le nom et l’adresse e-mail que vous fournissez pour ce don. IPF reçoit également un enregistrement du don, comprenant son montant, sa devise, sa date, son statut et sa référence de transaction. Stripe, notre prestataire de paiement, reçoit les informations de paiement et de transaction nécessaires au traitement du don. Cela peut comprendre votre nom et votre adresse e-mail, selon les informations de paiement fournies dans le parcours de don. Stripe traite les informations de paiement conformément à sa [Politique de confidentialité](https://stripe.com/privacy).

Nous utilisons les informations des donateurs pour traiter et accuser réception des dons, fournir des reçus, répondre aux questions relatives aux dons ou aux paiements, gérer les remboursements ou les litiges, et respecter les obligations comptables et légales. Un nom et une adresse e-mail ne sont pas nécessaires pour utiliser White Noise pour la messagerie, et faire un don ne crée pas de compte de messagerie ni n’ouvre l’accès à des fonctionnalités payantes. Ce parcours de don ne dépend pas des choix distincts de partager les données d’utilisation, la télémétrie ou les journaux de diagnostic de groupe.

La fourniture de certaines informations peut être nécessaire pour utiliser des fonctionnalités précises du Service. Si vous choisissez de ne pas fournir ces informations, certaines fonctionnalités peuvent ne pas fonctionner comme prévu.

---

## 6. Données d’utilisation et de télémétrie (avec votre consentement)

White Noise peut, de façon facultative, partager des informations sur la manière dont l’app est utilisée et sur sa fiabilité. La présente section décrit ce partage en détail.

**Il est désactivé par défaut.** Rien de ce qui est décrit dans la présente section n’est collecté ni transmis, sauf si vous faites le choix explicite et positif d’activer les données d’utilisation et de télémétrie dans l’app. Refuser ne vous fait perdre aucune fonctionnalité. Si l’étendue de ce qui serait partagé change de manière importante, l’app vous le redemande au lieu de reconduire un choix antérieur.

**Un seul choix, deux flux.** Un réglage unique dans l’app contrôle deux flux indépendants, tous deux envoyés à des serveurs qu’IPF exploite. Sous iOS, il s’agit de **Partager les données d’utilisation et de télémétrie**, qui s’applique à tous les profils présents sur l’appareil :

- Les **analyses de produit,** envoyées à une instance Aptabase hébergée par IPF (`aptabase.ipf.dev`), enregistrent les fonctionnalités utilisées et si elles réussissent.
- La **télémétrie,** envoyée à un collecteur OpenTelemetry hébergé par IPF (`otlp.ipf.dev`), enregistre des mesures agrégées de performance et de fiabilité.

IPF n’utilise aucun service tiers d’analyse, d’attribution ou de publicité à cette fin. L’app ne contient aucun identifiant publicitaire ni aucun SDK de rapport de plantage, et n’envoie aucun rapport de plantage.

**Ce que contiennent les analyses de produit.** Les analyses de produit se limitent à un catalogue fixe de noms d’événements et de valeurs de propriétés. Les événements ne peuvent pas contenir de texte libre : chaque propriété est une valeur choisie dans une liste prédéfinie, un indicateur vrai ou faux, une tranche de nombre (par exemple `1`, `2`, `3–5`, `11–20`, `1001+`) ou une tranche de durée (par exemple « jusqu’à 250 ms » ou « jusqu’à 5 secondes »). Les nombres exacts, les durées exactes et le texte brut des erreurs ne sont pas transmis. Un événement transmis comprend :

- Le nom de l’événement et ses valeurs de propriétés prédéfinies, par exemple qu’un écran de conversation a été ouvert, qu’une étape d’accueil s’est terminée avec succès, qu’un téléversement de média a échoué ou que l’envoi d’un message a pris moins d’une seconde
- La version de l’app, le nom du système d’exploitation et sa version majeure, une classe d’appareil (« téléphone » ou « tablette »), la partie de l’app utilisée et l’indication qu’il s’agit ou non d’une version de développement
- La version du kit de développement Marmot sous-jacent
- Un identifiant de session temporaire aléatoire, qui expire après 30 minutes d’inactivité et au plus tard au bout d’une heure
- Pour les mesures agrégées, un nouvel identifiant aléatoire pour chaque fenêtre de 15 minutes

**Les analyses de produit ne contiennent jamais** de contenu de message ni aucune partie de celui-ci ; votre clé publique ou privée Nostr ; d’identifiants de compte, de groupe, de message ou d’événement ; de listes de contacts ni de composition de groupes ; d’adresses de relais, de serveurs ou de médias ; de noms de fichiers multimédias ni de tailles exactes de fichiers ; de termes de recherche ; de choix d’émojis ou de réactions ; de jetons de notification push ; ni de texte brut d’erreur.

**Ce que contient la télémétrie.** La télémétrie se compose de compteurs agrégés et d’histogrammes à tranches fixes accumulés sur votre appareil pendant un intervalle de rapport, par exemple le nombre de publications de messages réussies, ou la répartition du délai entre la livraison d’un message par un relais et la livraison du même message par un autre relais. Elle ne contient aucun enregistrement par message ou par événement. Elle est transmise avec :

- Un identifiant d’installation aléatoire, créé lorsque vous activez le partage. Il n’est dérivé ni de votre identité Nostr, ni de votre compte, ni de votre appareil, et il est supprimé et remplacé si vous désactivez le partage puis le réactivez plus tard.
- Le type et la version du système d’exploitation, ainsi que l’identifiant du modèle d’appareil (par exemple le modèle matériel de votre téléphone)
- La version de l’app et l’environnement de déploiement

La télémétrie comprend aussi des **adresses de relais,** ce qui permet à IPF de recevoir des informations agrégées de performance sur les relais que vous utilisez, y compris les relais tiers. Cela est distinct des informations de connexion et des événements qu’IPF observe lorsque vous utilisez ses propres relais. Pour choisir de bons relais par défaut et détecter ceux qui défaillent, les mesures de performance des relais sont étiquetées avec le relais qu’elles décrivent. Pour une installation dont le partage est activé, cela signifie qu’IPF peut voir la qualité de connexion agrégée des relais que cette installation utilise, mais pas quels comptes, groupes ou messages sont concernés, ni le contenu de ce qui transite par eux. La télémétrie ne comporte aucun identifiant de compte, de membre, de groupe, d’abonnement ou de message, aucune clé publique et aucun champ dérivé de l’IP.

**Ce que nos serveurs observent.** Ces flux étant des requêtes réseau ordinaires, nos serveurs reçoivent votre adresse IP en transit, comme tout serveur auquel vous vous connectez.

Notre serveur d’analyse exécute Aptabase dans sa configuration standard, ce qui implique deux choses en plus du contenu des événements décrit ci-dessus. Il déduit une valeur quotidienne de regroupement à partir de l’adresse IP et de l’agent utilisateur de la requête, afin que des sessions distinctes d’un même appareil le même jour puissent être comptées comme un seul appareil actif. Il ajoute également un pays et une région approximatifs déduits de l’adresse IP. L’adresse IP elle-même n’est pas stockée comme champ des événements ; comme pour tout serveur, l’infrastructure d’ingestion peut enregistrer des journaux de connexion, qu’IPF réduit au minimum et conserve pendant une durée limitée.

L’effet pratique est que notre serveur d’analyse peut regrouper l’activité d’une journée provenant d’un appareil et peut dire de quel pays ou de quelle région elle provient. Il ne peut pas relier cette activité à votre clé publique Nostr, à votre compte, à vos groupes, à vos contacts ni à un message, car aucun identifiant de ce type n’est jamais transmis. Ces regroupements sont des mesures approximatives de l’activité, et non des personnes vérifiées. IPF ne cherche pas à reconstituer des identités d’une session à l’autre et ne combine ces informations avec aucun autre jeu de données.

Nous sommes aussi délibérément clairs sur les limites de l’anonymisation : les identifiants temporaires réduisent, sans l’éliminer, la possibilité qu’un événement rare, un schéma temporel inhabituel ou des journaux au niveau de l’infrastructure permettent de distinguer un appareil d’un autre.

**Retrait et conservation.** Vous pouvez désactiver les données d’utilisation et de télémétrie à tout moment dans les paramètres de l’app. Cela arrête les deux flux, supprime tout ce qui est en file d’attente sur votre appareil et n’a pas encore été envoyé, et renouvelle l’identifiant d’installation de la télémétrie. La désactivation du partage ne supprime pas les données déjà reçues par nos serveurs.

Les enregistrements d’analyses d’utilisation sont programmés pour être supprimés automatiquement 180 jours après leur collecte. La télémétrie est conservée pendant 90 jours.

IPF traite ces informations sur la base de votre consentement. Ces enregistrements ne contenant aucun identifiant qu’IPF puisse relier à vous, IPF ne peut généralement pas retrouver vos enregistrements individuels en réponse à une demande d’accès, de rectification ou de suppression ; la désactivation du partage est le moyen efficace d’en garder le contrôle. Les questions peuvent être adressées à privacy@ipf.dev.

---

## 7. Journaux de diagnostic de groupe (avec votre consentement)

Indépendamment des données d’utilisation et de télémétrie, White Noise peut enregistrer un journal de diagnostic de groupe détaillé pour aider à étudier des problèmes de protocole difficiles : des messages qui n’arrivent pas, ou un groupe dont l’état cryptographique a divergé entre des appareils.

**La journalisation de diagnostic de groupe est désactivée par défaut et fait l’objet d’un consentement distinct.** Activer les données d’utilisation et de télémétrie n’active pas la journalisation de diagnostic de groupe, et activer la journalisation de diagnostic de groupe n’active pas les données d’utilisation et de télémétrie.

**Partage automatique des journaux de diagnostic de groupe sous iOS.** Activer **Partager les journaux de diagnostic des groupes** permet l’enregistrement local et les envois automatiques au service Goggles d’IPF pour chaque profil présent sur l’appareil. Cela peut envoyer des journaux éligibles déjà stockés localement. Vous n’approuvez pas chaque fichier séparément. Désactiver le partage arrête les nouveaux enregistrements et empêche les nouveaux lots d’envoi automatique ; un lot déjà en cours peut se terminer. Cela ne supprime pas les journaux locaux ou déjà envoyés existants.

**Partage automatique des journaux techniques sous Android.** La commande **Partager les journaux de diagnostic des groupes** d’Android consigne les opérations dans un fichier local où seules de nouvelles entrées sont ajoutées et envoie automatiquement les fichiers de journaux de diagnostic de groupe éligibles à Goggles, exploité par IPF. Elle couvre chaque profil de cette installation et peut inclure des fichiers enregistrés avant la dernière activation du partage. Une confirmation indique le destinataire et les données sensibles avant l’activation du partage. Les versions mises à jour d’Android exigent une nouvelle confirmation au lieu de considérer un ancien choix d’enregistrement local comme une autorisation d’envois automatiques. Annuler laisse le partage désactivé. Désactiver le partage arrête les nouveaux enregistrements et empêche les nouveaux lots d’envoi. Un lot déjà en cours peut terminer l’envoi de ses fichiers. Désactiver le partage ne supprime pas les fichiers déjà stockés localement ou envoyés.

**Exportation manuelle et autres clients.** Un client peut aussi vous permettre de créer une copie des journaux de diagnostic de groupe locaux et de choisir son destinataire via les commandes de partage du système d’exploitation. Une telle exportation est une action distincte. Dans les clients qui proposent un enregistrement uniquement local, les fichiers restent sur l’appareil jusqu’à ce que vous les exportiez explicitement.

**Les journaux de diagnostic de groupe sont plus sensibles que les informations décrites à la section 6, et ils ne sont pas anonymisés.** Pour chaque opération de protocole, un journal peut consigner l’opération et son résultat, des horodatages, des identifiants de groupes, des identifiants de messages et d’événements, des numéros d’époque de groupe, les adresses de relais et les abonnements concernés, un identifiant de l’installation de l’app, ainsi qu’une référence hachée dérivée de l’identifiant de votre compte plutôt que l’identifiant du compte lui-même. Les journaux peuvent aussi décrire des changements de composition au moyen de références hachées. Les envois depuis iOS incluent le modèle matériel, la plateforme et la version de l’app.

**Les journaux de diagnostic de groupe ne contiennent pas** le contenu déchiffré d’un message, de valeurs d’état de groupe en clair, votre clé privée ni aucun autre matériel de clés, ni l’intégralité de l’identité de votre compte.

Lorsqu’un journal de diagnostic de groupe parvient à IPF par partage automatique ou exportation manuelle, IPF peut voir des métadonnées sur vos groupes : que certains groupes et messages existent, quand des opérations les ont concernés et quels relais étaient impliqués. IPF ne peut toujours pas voir ce que quiconque a dit, et le journal n’identifie pas les membres du groupe par leur nom ou leur clé publique. Les journaux de diagnostic de groupe envoyés sont traités comme sensibles, l’accès est restreint au personnel qui étudie le problème signalé, et ils sont supprimés de nos serveurs après 30 jours.

**Effacement des journaux et demande de suppression.** Sous iOS, **Effacer les journaux de diagnostic** supprime les fichiers de diagnostic locaux de tous les profils présents sur l’appareil. Cela ne supprime pas les copies envoyées et ne désactive pas l’enregistrement ni les envois automatiques. Pour demander la suppression des journaux envoyés et détenus par IPF, écrivez à [privacy@ipf.dev](mailto:privacy@ipf.dev) avec l’objet « White Noise data deletion », comme décrit à la [section 14](#section-14). L’effacement local, la désactivation du partage et la demande de suppression côté serveur sont des actions distinctes.

---

## 8. Données publiques, contrôlées par IPF et tierces

Le Service fonctionnant sur Nostr, il est important de comprendre comment les différentes catégories de données sont traitées.

**Données Nostr publiques :** les métadonnées de profil Nostr et certains événements au niveau du protocole (comme les paquets de clés utilisés pour la création de groupes MLS) sont publiés sur des relais Nostr et sont généralement publics. Une fois publiées, ces données peuvent être stockées ou répliquées sur des relais indépendants échappant au contrôle d’IPF.

**Données de messages chiffrés :** le contenu des messages transmis via le Service est chiffré de bout en bout. Les textes chiffrés peuvent être stockés sur des relais Nostr, mais leur contenu ne peut être lu ni par les opérateurs de relais ni par IPF.

**Données contrôlées par IPF :** les informations traitées ou stockées sur l’infrastructure contrôlée par IPF, telles que les journaux, les jetons de notification et les données de relais, sont soumises à la présente Politique.

**Données tierces :** le Service peut afficher ou lier du contenu hébergé en externe, stocké sur des serveurs, relais ou fournisseurs de stockage tiers. IPF ne détient ni ne contrôle ces systèmes et n’est pas responsable de leurs pratiques de traitement des données. Par exemple, les résultats de recherche de GIF sont fournis par Giphy, qui reçoit vos termes de recherche et votre adresse IP lorsque vous utilisez cette fonctionnalité. De même, si vous connectez un agent d’IA ou un environnement d’agent, les messages qu’il reçoit sont traités par cet agent et par tout fournisseur d’IA qu’il utilise, et non par IPF, comme décrit à la section 4.

---

## 9. Utilisation des informations

IPF traite les informations dans la mesure raisonnablement nécessaire pour exploiter, sécuriser, maintenir et améliorer le Service. Cela comprend :

- La transmission et l’acheminement des événements Nostr
- L’envoi de notifications push à votre appareil
- Le maintien de la fiabilité, des performances et de la sécurité de l’infrastructure contrôlée par IPF
- La détection et la prévention des abus, des fraudes ou des activités illégales
- L’examen des signalements de modération et l’application de nos Conditions d’utilisation, y compris la suppression de contenu de l’infrastructure contrôlée par IPF et la restriction de l’accès à celle-ci
- La réponse aux demandes d’assistance
- La compréhension des fonctionnalités utilisées et des endroits où l’app échoue ou fonctionne mal, lorsque vous avez activé les données d’utilisation et de télémétrie
- L’étude des problèmes de livraison ou d’état de groupe à partir des journaux de diagnostic de groupe que vous acceptez explicitement de partager
- Le traitement des dons facultatifs et la fourniture de reçus et d’une assistance aux donateurs
- Le respect de la loi applicable

Les informations d’utilisation et de télémétrie sont utilisées uniquement pour comprendre et améliorer le fonctionnement du Service. Elles ne sont jamais utilisées à des fins publicitaires, jamais vendues ni partagées à des fins de publicité comportementale intercontextuelle, et jamais utilisées pour établir le profil d’un utilisateur donné.

IPF n’a jamais accès au contenu des messages. Tous les messages étant chiffrés de bout en bout sur votre appareil avant la transmission, IPF ne peut lire, utiliser ni traiter le contenu des messages à aucune fin.

---

## 10. Bases juridiques du traitement

Lorsque la législation sur la protection des données s’applique, IPF traite les données personnelles sur les bases juridiques suivantes :

- **Pour exploiter et fournir le Service,** y compris la transmission des événements Nostr et l’envoi des notifications : intérêts légitimes
- **Pour maintenir la sécurité et prévenir les abus :** intérêts légitimes et obligations légales
- **Pour examiner les signalements de modération et faire respecter nos Conditions d’utilisation :** intérêts légitimes (assurer la sécurité des utilisateurs et préserver l’infrastructure contrôlée par IPF des abus) et, le cas échéant, obligations légales
- **Pour traiter un don facultatif que vous demandez et fournir un reçu :** exécution de l’opération de don
- **Pour respecter la loi applicable,** y compris répondre aux demandes légales : obligations légales
- **Lorsque cela est requis, sur la base du consentement de l’utilisateur** (par exemple, activer les données d’utilisation et de télémétrie, activer le partage automatique des journaux techniques ou envoyer manuellement un journal de diagnostic de groupe à IPF) : consentement

Lorsque IPF s’appuie sur les intérêts légitimes, elle le fait après avoir examiné l’incidence potentielle sur les utilisateurs et leurs droits. Le contenu des messages étant chiffré de bout en bout au moyen de MLS, IPF ne peut, en aucune circonstance, déchiffrer les messages ni en fournir le contenu en clair, y compris en réponse à des demandes légales.

---

## 11. Divulgation des informations

IPF peut divulguer des informations à des prestataires de services qui traitent des données pour notre compte et selon nos instructions afin de soutenir l’exploitation de l’infrastructure contrôlée par IPF, pour respecter des obligations légales ou des demandes légales, ou pour protéger les droits, la sécurité et l’intégrité du Service et de ses utilisateurs.

IPF peut communiquer un signalement de modération, et les clés publiques qu’il contient, aux autorités chargées de l’application de la loi ou au National Center for Missing & Exploited Children (NCMEC) lorsque la loi l’exige. IPF ne communique pas autrement les signalements de modération et n’indique pas aux utilisateurs signalés qui les a signalés.

Pour les dons par Apple Pay dans l’app iOS, Stripe traite les paiements pour IPF. Stripe reçoit les informations de paiement et de transaction comme décrit à la section 5. Stripe peut aussi utiliser ces informations pour ses propres besoins de sécurité, de prévention de la fraude, de conformité et de gestion des litiges, comme décrit dans [la Politique de confidentialité de Stripe](https://stripe.com/privacy).

Le contenu des messages étant chiffré de bout en bout au moyen de MLS, IPF ne peut, en aucune circonstance, déchiffrer les messages ni en fournir le contenu en clair à un tiers, y compris en réponse à une procédure judiciaire.

Le Service interagissant avec des systèmes décentralisés, les informations contenues dans les événements Nostr, y compris les textes chiffrés de messages et les événements publics de paquets de clés, peuvent être accessibles à des relais indépendants et à des systèmes tiers échappant au contrôle d’IPF.

IPF ne vend pas d’informations personnelles.

---

## 12. Transferts internationaux de données

IPF opère à l’échelle mondiale, et les informations peuvent être traitées dans des juridictions situées hors de votre pays de résidence, y compris aux États-Unis. Lorsque cela est requis, IPF s’appuie sur des garanties appropriées pour les transferts internationaux de données, telles que des clauses contractuelles types ou d’autres mécanismes licites.

---

## 13. Conservation des données

IPF conserve les informations aussi longtemps que cela est raisonnablement nécessaire pour exploiter le Service, respecter les obligations légales et prévenir les abus.

Les jetons de notification ne sont conservés que le temps nécessaire à la livraison. Désactiver les notifications ou supprimer une installation déclenche leur suppression lorsque cela est pris en charge ; la seule désinstallation de l’app ne garantit pas la suppression immédiate des enregistrements côté serveur. Les jetons peuvent aussi expirer ou être invalidés par le fournisseur de la plateforme. Les journaux de serveur et les autres données de diagnostic opérationnelles sont conservés pendant une durée limitée à des fins de sécurité et d’exploitation.

Les enregistrements d’analyses d’utilisation sont programmés pour être supprimés automatiquement 180 jours après leur collecte. La télémétrie est conservée pendant 90 jours. Les journaux de diagnostic de groupe envoyés sont supprimés de nos serveurs après 30 jours. Effacer les journaux locaux ou retirer un profil de votre appareil ne supprime pas ces enregistrements côté serveur ; vous pouvez en demander la suppression comme décrit à la [section 14](#section-14).

Les signalements de modération sont supprimés 60 jours après leur réception par IPF, sauf si la loi oblige IPF à conserver un signalement plus longtemps. Si IPF restreint un utilisateur à la suite d’un signalement, IPF conserve la clé publique de cet utilisateur et une trace de la mesure aussi longtemps que la restriction reste en vigueur, sans la clé publique ni l’explication du signalant.

Les enregistrements de dons, y compris les coordonnées des donateurs, sont conservés aussi longtemps que nécessaire pour fournir des reçus, gérer les remboursements et les litiges, tenir les registres financiers et respecter les obligations comptables et légales applicables. Supprimer l’app ou un profil local ne supprime pas les enregistrements de dons. Vous pouvez en demander la suppression comme décrit à la [section 14](#section-14), même si nous pouvons devoir conserver les enregistrements exigés par la loi ou nécessaires pour résoudre un litige de paiement. Les pratiques de conservation et de suppression de Stripe sont décrites dans sa [Politique de confidentialité](https://stripe.com/privacy).

IPF n’a aucune obligation de conserver le contenu d’utilisateur et peut supprimer du contenu ou cesser de le stocker à sa discrétion, sous réserve de la loi applicable.

---

## 14. Vos droits et la suppression des données

### Demander la suppression de données ou retirer un profil

Pour demander la suppression de données White Noise détenues par l’Internet Privacy Foundation, écrivez à [privacy@ipf.dev](mailto:privacy@ipf.dev) avec l’objet « White Noise data deletion ». Décrivez les données, le don ou l’échange avec l’assistance dont vous demandez la suppression. Si votre demande concerne un don, indiquez l’adresse e-mail utilisée pour celui-ci afin que nous puissions retrouver l’enregistrement ; n’envoyez pas de coordonnées de carte bancaire. Vous pouvez faire cette demande sans réinstaller l’app. N’envoyez jamais votre clé privée, votre secret de récupération ni le contenu de vos messages. Nous vous indiquerons les informations nécessaires pour retrouver les enregistrements et les enregistrements qui doivent être conservés pour des raisons de sécurité ou des raisons légales.

Pour retirer une identité de l’app Android, ouvrez les paramètres de son compte et choisissez **Se déconnecter & effacer**, puis suivez la confirmation. Cela supprime de cette installation la base de données locale des messages, l’état cryptographique des groupes et la clé stockée de cette identité, et tente de supprimer ses paquets de clés publiés. Enregistrez toute sauvegarde que vous souhaitez conserver avant l’effacement. Se reconnecter ne restaure pas l’historique local supprimé.

Pour retirer une identité de l’app iOS, ouvrez **Paramètres → Se déconnecter**, laissez **Effacer les données de cet appareil** activé, saisissez exactement le nom de profil affiché et confirmez **Se déconnecter**. Cela supprime définitivement ce profil et ses données locales de l’appareil ; les discussions précédentes ne reviendront pas lorsque vous vous reconnecterez. Enregistrez d’abord toute sauvegarde que vous souhaitez conserver. Se déconnecter avec l’option d’effacement désactivée conserve le profil et ses données locales sur l’appareil. La suppression locale ne demande pas la suppression des données déjà envoyées à IPF ; utilisez pour cela la procédure par e-mail ci-dessus.

Une identité Nostr est une paire de clés cryptographiques qui peut aussi être utilisée dans d’autres apps. La retirer de White Noise ne détruit pas les copies de la clé sur d’autres appareils et n’efface pas les événements ni les médias chiffrés détenus par des relais, des serveurs ou des destinataires indépendants. IPF ne peut pas garantir la suppression sur ces systèmes indépendants. Nous pouvons traiter les demandes portant sur des enregistrements identifiables sur l’infrastructure que nous contrôlons, y compris la correspondance avec l’assistance, les journaux de diagnostic de groupe envoyés et les signalements de modération. Vous pouvez demander à IPF de supprimer un signalement de modération que vous avez envoyé. IPF peut le conserver jusqu’à la fin de sa période de conservation de 60 jours s’il est encore nécessaire pour examiner le signalement ou faire respecter nos Conditions d’utilisation. Les analyses d’utilisation expirent après 180 jours ; leurs enregistrements n’étant pas liés à votre identité Nostr, nous ne pouvons généralement pas identifier d’enregistrements individuels à supprimer. Désactiver le partage des données d’utilisation arrête la collecte future. Les autres limites de conservation sont décrites aux sections 6, 7 et 13.

Selon votre juridiction, vous pouvez avoir le droit de :

- Accéder aux données personnelles détenues à votre sujet
- Demander la rectification de données inexactes ou incomplètes
- Demander la suppression de données personnelles
- Demander la limitation du traitement
- Vous opposer au traitement fondé sur les intérêts légitimes
- Demander la portabilité des données
- Retirer votre consentement lorsque le traitement repose sur le consentement

Ces droits peuvent être limités en cas d’obligations légales ou en raison de la nature décentralisée du Service. Le contenu des messages étant chiffré de bout en bout, IPF ne peut pas accéder au contenu des messages, le rectifier ni le supprimer en votre nom.

Les enregistrements d’utilisation et de télémétrie sont soumis à une limite similaire. Ils ne contiennent aucun identifiant qu’IPF puisse relier à vous ; IPF ne peut donc généralement pas retrouver « vos » enregistrements pour vous y donner accès, les rectifier ou les supprimer individuellement. La caractéristique qui protège votre vie privée nous empêche aussi d’identifier vos données. Vous pouvez retirer votre consentement à tout moment dans les paramètres de l’app, ce qui arrête la collecte future des données d’utilisation et de télémétrie. Le partage des journaux de diagnostic de groupe dispose de sa propre commande et de son propre fonctionnement de retrait, décrits à la section 7.

Vous avez également le droit d’introduire une réclamation auprès d’une autorité de contrôle de votre juridiction si vous estimez que vos données ont été traitées en violation de la loi applicable.

Les demandes peuvent être adressées à : privacy@ipf.dev

---

## 15. Prise de décision automatisée

IPF ne procède à aucune prise de décision automatisée ni à aucun profilage produisant des effets juridiques ou des effets significatifs similaires sur les utilisateurs, au sens de la législation applicable en matière de protection des données.

---

## 16. Sécurité

IPF met en œuvre des mesures techniques et organisationnelles raisonnables pour protéger les informations traitées sur l’infrastructure contrôlée par IPF. Tout le contenu des messages est protégé par un chiffrement de bout en bout au moyen du protocole MLS (RFC 9420), qui assure la confidentialité persistante et la sécurité après compromission. IPF n’a aucune capacité de lire le contenu des messages.

Toutefois, aucun système n’est totalement sûr, et IPF ne garantit pas que les informations au niveau de l’infrastructure (telles que les journaux ou les jetons de notification) seront exemptes d’accès non autorisé, de perte ou d’altération.

---

## 17. Enfants

Vous devez avoir au moins 13 ans pour utiliser White Noise. Les utilisateurs de 13 à 15 ans ne peuvent utiliser le Service qu’avec la participation et le consentement d’un parent ou d’un tuteur légal. Tous les utilisateurs doivent également satisfaire à toute exigence supplémentaire prévue par la loi applicable.

La capacité d’IPF à faire respecter ces restrictions est limitée par l’architecture décentralisée et non dépositaire du Service. IPF n’émet pas de comptes classiques et ne vérifie pas l’âge des utilisateurs. IPF peut restreindre l’accès à l’infrastructure qu’elle exploite, y compris ses relais, lorsque cela est techniquement possible, mais ne peut pas imposer d’interdiction à l’échelle du réseau ni supprimer des données détenues sur une infrastructure qu’elle n’exploite pas.

Lorsque IPF a connaissance de l’utilisation par une personne de moins de 13 ans, ou par une personne de 13 à 15 ans sans l’implication et le consentement d’un parent, IPF peut prendre des mesures dans le périmètre de l’infrastructure qu’elle contrôle, y compris restreindre l’accès aux services exploités par IPF lorsque cela est techniquement possible.

Les utilisateurs et les parents doivent savoir que la nature décentralisée du Service signifie que les événements Nostr publiés via l’app peuvent subsister sur des relais indépendants échappant au contrôle d’IPF et ne peuvent pas être supprimés par IPF. Cette propriété architecturale s’applique de la même manière à tous les utilisateurs et constitue une protection délibérée de la vie privée, et non une limitation propre aux mineurs.

---

## 18. Avis sur le système décentralisé

Le Service interagissant avec des réseaux décentralisés, certaines données, y compris les métadonnées de profil Nostr et les événements de paquets de clés au niveau du protocole, peuvent subsister sur des relais indépendants, des archives ou des systèmes tiers même après leur suppression de l’infrastructure contrôlée par IPF. IPF ne peut pas garantir la suppression ni le contrôle de ce contenu.

Les messages chiffrés stockés sur des relais Nostr restent chiffrés quel que soit leur lieu de stockage et ne peuvent pas être lus sans les clés de groupe MLS appropriées détenues par les membres du groupe.

---

## 19. Modifications de la présente Politique

IPF peut mettre à jour la présente Politique de confidentialité de temps à autre. Les versions mises à jour seront publiées avec une date de « Dernière mise à jour » révisée. En cas de modifications importantes, IPF en informera les utilisateurs via le Service ou par d’autres moyens appropriés. Les mises à jour de la présente Politique ne remplacent aucun consentement distinct requis pour les données d’utilisation et de télémétrie facultatives ou pour le partage des journaux de diagnostic de groupe.

---

## 20. Droits des résidents de Californie

Si vous résidez en Californie, vous pouvez disposer de certains droits en vertu du California Consumer Privacy Act (CCPA), tel que modifié par le California Privacy Rights Act (CPRA), sous réserve des seuils et limitations applicables.

Ces droits peuvent comprendre la possibilité de demander l’accès aux catégories et aux éléments précis d’informations personnelles que nous avons collectés à votre sujet, de demander la suppression d’informations personnelles sous réserve de certaines exceptions, de demander la rectification d’informations personnelles inexactes et de refuser la vente ou le partage d’informations personnelles lorsque cela est applicable.

IPF ne vend pas d’informations personnelles et ne partage pas d’informations personnelles à des fins de publicité comportementale intercontextuelle.

Vous pouvez soumettre des demandes relatives à vos informations personnelles en contactant privacy@ipf.dev. IPF répondra conformément à la loi applicable.

Le Service interagissant avec des systèmes décentralisés, certaines informations peuvent échapper au contrôle d’IPF et ne pas pouvoir être supprimées ou modifiées par IPF.

---

## 21. Contact

Pour toute question sur la présente Politique de confidentialité, contactez :

Internet Privacy Foundation\
30 N Gould St #57037\
Sheridan, WY 82801\
privacy@ipf.dev\
https://ipf.dev
