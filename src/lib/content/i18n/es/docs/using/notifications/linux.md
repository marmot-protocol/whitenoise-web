# Notificaciones

Controla las alertas del escritorio, los sonidos y las vistas previas de mensajes en White Noise para Linux.

El texto sigue la [fuente de Linux revisada](/docs/compatibility#linux). Las capturas muestran `v2026.10.6-build.1` con datos sintéticos sin conexión. Los controles pueden variar; no se ha verificado la mensajería entre clientes distintos ni la recuperación completa.

## Elige qué aparece en tu escritorio

> Las notificaciones de escritorio se muestran fuera de la conversación cifrada. El centro de notificaciones o la pantalla de bloqueo de tu escritorio pueden dejarlas a la vista. Desactivar las vistas previas de mensajes oculta el texto del cuerpo, no el título de la notificación.

1. Abre **Settings > Notifications**.
2. En **Incoming messages**, configura **Desktop notifications** para activar o desactivar las alertas de mensajes.
3. Configura **Play a sound** para el audio de las notificaciones.
4. Desactiva **Show message preview** si quieres que el cuerpo diga **New message** en lugar de mostrar el texto del mensaje.
5. Usa **Send test** en **Send a test notification** para comprobar las opciones actuales de sonido y vista previa.

El botón de prueba envía una alerta incluso con Desktop notifications desactivado, para que puedas inspeccionarla antes de activarlas. Las vistas previas de mensajes y los sonidos de notificación empiezan activados en una configuración nueva; revísalos antes de usar White Noise en una pantalla compartida.

**Interface sounds** es un interruptor aparte para los tonos breves cuando un mensaje sale, llega o no se puede enviar. Desactívalo también si quieres silenciar esos sonidos de la aplicación.

<figure><a href="/docs/linux/notifications.svg"><img src="/docs/linux/notifications.svg" alt="Interruptores de notificaciones de escritorio, sonido y vista previa de mensajes con el botón Send test." loading="lazy" width="1110" height="442" /></a><figcaption class="type-small">Las alertas de escritorio, los sonidos de notificación, los sonidos de la interfaz y las vistas previas de mensajes tienen interruptores independientes. Selecciona la imagen para ampliarla.</figcaption></figure>

## Silencia una conversación

1. Haz clic con el botón derecho en la fila de la conversación en la lista de chats.
2. Elige **Mute**.
3. Para restaurar las alertas más tarde, haz clic con el botón derecho en la fila y elige **Unmute**.

Silenciar cambia tu preferencia local, no la pertenencia al grupo ni los ajustes de otras personas. Es independiente de desactivar las notificaciones de escritorio para toda la aplicación.

La campana del encabezado de una conversación abre su bandeja de menciones; no es el interruptor de silencio. Usa el menú de la lista de chats para Mute y Unmute.

## Entiende cuándo se envía una alerta

Un mensaje entrante puede generar una notificación cuando estás viendo otro chat o la aplicación está en segundo plano. White Noise suprime la alerta cuando su ventana tiene el foco y ya estás viendo esa conversación.

Los chats silenciados, tus propios mensajes y los mensajes de personas que bloqueaste no generan alertas de escritorio. Las ediciones, las reacciones, las eliminaciones y las filas del sistema no son alertas de mensaje nuevo. Las cuentas conectadas pueden recibir mensajes en segundo plano sin ser la cuenta que estás viendo en ese momento.

Las alertas de escritorio requieren que la aplicación y la conexión de su cuenta estén en ejecución. Bloquear White Noise cierra su entorno de mensajería hasta que lo desbloquees; no es un servicio de notificaciones push móviles que funcione independientemente de la aplicación.

## Si faltan alertas o sonidos

1. Haz clic en **Send test**. Comprueba la visualización en el escritorio y las opciones actuales de vista previa y sonido sin necesidad de un mensaje nuevo.
2. Revisa los ajustes de notificaciones de tu escritorio, el modo No molestar y la salida de audio. La política del escritorio puede ocultar o silenciar una alerta aunque White Noise la solicite.
3. Comprueba que la conversación no esté silenciada y que Desktop notifications esté activado.
4. Para una comprobación con un mensaje real, sal de la conversación o mueve el foco a otra ventana. Un mensaje que llega a la conversación abierta y con el foco es silencioso a propósito.
5. Si el mensaje en sí no ha llegado, revisa la conexión y el estado del firmante en lugar de solo los interruptores de notificaciones.

Si el problema continúa, usa [Diagnósticos y registros locales de Linux](/docs/settings/linux/diagnostics). Quita el contenido de los mensajes y los datos de la cuenta que no quieras revelar antes de compartir los registros.

## Relacionado

- [Configuración de Linux](/docs/settings/linux)
- [Grupos](/docs/using/groups/linux)
- [Controles de privacidad](/docs/using/privacy/linux)
