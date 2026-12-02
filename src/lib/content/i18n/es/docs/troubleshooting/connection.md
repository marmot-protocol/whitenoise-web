# Conexión

**Resultado:** White Noise vuelve a conectarse con los relés, de modo que los mensajes pueden enviarse y llegar.

La mayoría de los problemas de conexión vienen de la red del dispositivo, de una VPN o un proxy, o de un relé inaccesible. Los pasos siguientes comprueban cada uno. El cifrado protege tus mensajes en cualquier red, pero los operadores de los relés pueden seguir viendo datos de conexión como tu dirección IP.

## Diagnosticar

1. Comprueba que el dispositivo tiene acceso a internet probando con otra app.
2. Cambia de red, por ejemplo de Wi-Fi a datos móviles, para ver si una red bloquea los relés.
3. Si usas una VPN o un proxy, prueba con ella activada y desactivada, pero solo cuando eso sea seguro para ti. Algunas VPN bloquean las conexiones con relés, y algunas redes solo funcionan a través de una.
4. Revisa los [ajustes de relés](/docs/settings/relays) si fallan las invitaciones. Los cambios en **Dónde publico** y **Dónde recibo** ayudan a que las personas lleguen a ti, mientras que las conversaciones existentes conservan sus relés actuales. Cambiar solo la lista de tu cuenta no redirige un grupo existente.
5. Ejecutar tu propio relé de Nostr compatible te da el control de ese servidor. Las copias que guardan otros relés quedan fuera de tu control.
6. Si se trata de un agente, asegúrate de que la computadora que ejecuta el conector tiene acceso a la red y de que el conector está en ejecución.

## Resultado esperado

Cuando la conexión se recupere, revisa los mensajes pendientes y reintenta los que estén marcados como fallidos. Confirma la entrega con el destinatario; consulta [Problemas de entrega](/docs/troubleshooting/delivery).

## Escalado

Informa de la versión, la plataforma, el tipo de red, si había una VPN activada y los relés implicados. Las direcciones de los relés pueden revelar información sobre ti, así que compártelas solo donde no te importe hacerlo.
