# Connexion

**Résultat :** White Noise joint de nouveau les relais, et les messages peuvent partir et arriver.

La plupart des problèmes de connexion viennent du réseau de l’appareil, d’un VPN ou d’un proxy, ou d’un relais injoignable. Les étapes ci-dessous vérifient chacun de ces points. Le chiffrement protège vos messages sur n’importe quel réseau, mais les opérateurs de relais peuvent tout de même voir des informations de connexion comme votre adresse IP.

## Diagnostic

1. Vérifiez que l’appareil a accès à Internet en essayant une autre application.
2. Changez de réseau, par exemple du Wi-Fi aux données mobiles, pour voir si un réseau bloque les relais.
3. Si vous utilisez un VPN ou un proxy, testez avec et sans, mais seulement là où c’est sûr pour vous. Certains VPN bloquent les connexions aux relais, et certains réseaux ne fonctionnent que par l’un d’eux.
4. Consultez les [réglages des relais](/docs/settings/relays) si les invitations échouent. Les modifications de **Où je publie** et **Où je reçois** aident les autres à vous joindre, tandis que les conversations existantes gardent leurs relais actuels. Modifier uniquement la liste des relais de votre compte ne change pas les relais d’un groupe existant.
5. Faire fonctionner votre propre relais Nostr compatible vous donne le contrôle de ce serveur. Les copies conservées sur d’autres relais échappent à votre contrôle.
6. Pour un agent, vérifiez que l’ordinateur qui exécute le connecteur a accès au réseau et que le connecteur est en cours d’exécution.

## Résultat attendu

Une fois la connexion rétablie, vérifiez les messages en attente et réessayez ceux qui sont marqués comme échoués. Demandez au destinataire si le message est arrivé ; voir [Problèmes de distribution](/docs/troubleshooting/delivery).

## Escalade

Signalez la version, la plateforme, le type de réseau, si un VPN était activé et les relais concernés. Les adresses de relais peuvent révéler des informations sur vous ; ne les partagez donc que là où cela ne vous gêne pas.
