# Protocolo Marmot

## Primeros pasos

White Noise usa Marmot para la mensajería de grupo con cifrado de extremo a extremo. Los clientes identifican las cuentas con claves públicas de Nostr, gestionan el cifrado de grupo con Messaging Layer Security (MLS) y, por ahora, entregan los mensajes a través de relés de Nostr.

La especificación define los formatos, las reglas de validación y el comportamiento que deben seguir los clientes.

[Lee la especificación completa en GitHub](https://github.com/marmot-protocol/marmot/blob/master/README.md)

## Identidad

Marmot usa claves públicas de Nostr para identificar las cuentas. Un grupo también lleva el registro de los dispositivos que participan en él, con claves distintas para su membresía MLS.

Esta distinción permite que el protocolo asocie un dispositivo con una cuenta y, a la vez, valide su papel en un grupo concreto. Los clientes comprueban que la cuenta haya autorizado la clave de membresía del dispositivo.

[Especificación de identidad en GitHub](https://github.com/marmot-protocol/marmot/blob/master/foundation/identity.md)

## Grupos y cifrado

Messaging Layer Security (MLS) gestiona el estado de cifrado del grupo. Unirse, salir y enviar mensajes siguen reglas acordadas para que los miembros puedan procesar los cambios de forma coherente.

Marmot define los pasos que rodean a MLS: crear un grupo, invitar a miembros, procesar los mensajes entrantes y aplicar los cambios de membresía. Estas reglas ayudan a que clientes distintos coincidan en el estado del grupo, incluso cuando las actualizaciones llegan en otro orden.

[Flujos de grupo y cifrado en GitHub](https://github.com/marmot-protocol/marmot/blob/master/protocol-core/README.md)

## Entrega de mensajes

Por ahora, los clientes usan relés de Nostr para transportar los mensajes cifrados. Marmot exige que el transporte admita la entrega a través de varios puntos finales, en lugar de depender de un solo servidor.

La capa de entrega define dónde publican los mensajes los clientes y cómo los obtienen los destinatarios. Transporta los datos cifrados; la membresía del grupo y el cifrado los gestiona el protocolo que está por encima. Mantener separadas estas responsabilidades permite definir otros transportes sin cambiar las identidades de las cuentas.

[Especificaciones de transporte de mensajes en GitHub](https://github.com/marmot-protocol/marmot/blob/master/transports/README.md)
