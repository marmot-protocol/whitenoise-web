# Notificaciones

Permite las alertas, elige cómo comprueba White Noise si hay mensajes y decide qué aparece en las notificaciones. Abre **Configuración** y luego **Notificaciones**.

## Permite las notificaciones

Si iOS aún no te lo ha preguntado, la pantalla muestra **Permite las notificaciones para usar estas opciones** con un botón **Permitir notificaciones**.

1. Toca **Permitir notificaciones**.
2. Acepta el aviso de permiso de iOS.

Resultado esperado: las opciones de notificación pasan a estar disponibles.

Si la pantalla muestra **Las notificaciones están desactivadas**, toca **Abrir Configuración**, activa las notificaciones para White Noise en los ajustes de iOS y vuelve.

<figure><a href="/docs/ios/notifications.svg"><img src="/docs/ios/notifications.svg" alt="Las notificaciones están desactivadas, con Abrir Configuración y las opciones de Vista previa de notificaciones atenuadas." loading="lazy" width="1206" height="2340" /></a><figcaption class="type-small">Cuando las notificaciones de iOS están desactivadas, usa Abrir Configuración para permitirlas. Las opciones de vista previa siguen sin estar disponibles hasta que se puedan entregar notificaciones locales. Esta imagen no demuestra la entrega push. Selecciona la imagen para ampliarla.</figcaption></figure>

## Elige cómo llegan los mensajes

En **Perfil actual**, cada perfil tiene sus propias opciones:

- **Notificaciones locales** muestra las notificaciones de mensajes en este iPhone. Con Native Push desactivado, la entrega puede esperar hasta que White Noise esté activo.
- **Native Push** usa una señal de activación genérica para que White Noise pueda comprobar si hay mensajes nuevos en segundo plano, y ayuda a que las notificaciones lleguen cuando White Noise está cerrado. Los detalles de los mensajes se quedan en este iPhone.

Para recibir alertas mientras White Noise está en segundo plano, activa los dos interruptores. Si aparece **La configuración de las notificaciones push nativas está incompleta**, toca **Reintentar** debajo.

## Menciones en chats silenciados

Con **Menciones en chats silenciados** activado, las menciones que te hagan siguen generando notificaciones en los chats silenciados, incluidos los chats configurados en **Nada**. El ajuste se aplica a todos los perfiles de este dispositivo. Desactívalo para mantener los chats silenciados en completo silencio.

## Vistas previas en la pantalla de bloqueo

En **Todos los perfiles de este dispositivo**, **Vista previa de notificaciones** se aplica a todos los perfiles. Elige **Remitente y mensaje**, **Solo el remitente** o **Genérico**; la línea de ejemplo muestra lo que presenta cada modo. Si otras personas pueden ver tu teléfono, elige una vista previa que muestre menos información. Cuando aparece una mención en la vista previa, se muestra el nombre de la persona o su npub abreviado si no se conoce su nombre.

Cuando este iPhone se desvincula de un perfil, White Noise quita de este iPhone las notificaciones de ese perfil. Las notificaciones de tus otros perfiles se mantienen.

Las opciones de vista previa y de menciones siguen sin estar disponibles hasta que **Notificaciones locales** esté activado y las notificaciones de iOS estén permitidas.

## Herramientas de desarrollo

Después de activar **Herramientas de desarrollo** en **Configuración > Herramientas de desarrollo**, la pantalla de notificaciones también muestra una sección **Desarrollador**. Informa del token APNS y del estado del servidor push, con **Solicitar token APNS**, **Actualizar token APNS** y **Sincronizar registro nativo** para diagnosticar el registro de push. La configuración normal de las notificaciones solo necesita las opciones anteriores.

## Si las notificaciones llegan tarde o no llegan

1. Confirma que las notificaciones están permitidas para White Noise en los ajustes de iOS.
2. Comprueba que **Notificaciones locales** está activado para el perfil actual.
3. Activa **Native Push** para que las comprobaciones puedan ejecutarse en segundo plano.
4. Abre White Noise. Los mensajes que estaban esperando llegan mientras la aplicación está activa.

## Relacionado

- [Multimedia y descargas en iOS](/docs/using/media/ios)
- [Notificaciones en Android](/docs/using/notifications/android)
