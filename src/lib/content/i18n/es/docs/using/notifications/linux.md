# Notificaciones

Controla los avisos del escritorio, los sonidos y las vistas previas de mensajes en White Noise para Windows y Linux.

El texto sigue la versión `v2026.11.27-build.2` (consulta [Compatibilidad](/docs/compatibility#linux-and-windows)) y se aplica a Windows y Linux salvo que se indique lo contrario. Las capturas muestran la aplicación de Linux en la versión `v2026.10.6-build.1` con datos ficticios y sin conexión. No se han verificado el intercambio de mensajes entre clientes ni la recuperación completa.

## Elige qué aparece en tu escritorio

> Las notificaciones de escritorio se muestran fuera de la conversación cifrada. El centro de notificaciones o la pantalla de bloqueo de tu escritorio pueden dejarlas a la vista. Desactivar las vistas previas de mensajes oculta el texto del cuerpo, no el título de la notificación.

1. Abre **Settings > Notifications**.
2. En **Desktop alerts**, usa **Desktop notifications** para activar o desactivar los avisos de mensajes.
3. Usa **Desktop alert sound** para ajustar el sonido de las notificaciones.
4. Desactiva **Message previews** para que se muestre **New message** en lugar del texto del mensaje.
5. Elige **Send test** junto a **Send a test notification** para comprobar el sonido y la vista previa.

Los controles de sonido, vista previa y prueba solo funcionan con **Desktop notifications** activado. En una instalación nueva están activados los avisos del escritorio, el sonido y la vista previa. Revísalos antes de usar White Noise en una pantalla compartida.

**Message tones**, en **In-app sounds**, controla por separado los tonos breves que suenan al enviar o recibir mensajes o cuando falla un envío. Desactívalo si quieres silenciar también esos tonos.

En Windows, los avisos aparecen como notificaciones de un icono temporal de White Noise en el área de notificación. Suena el sonido del sistema Asterisco. En Linux, los avisos llegan al servicio de notificaciones del escritorio.

<figure><a href="/docs/linux/notifications.svg"><img src="/docs/linux/notifications.svg" alt="Controles de avisos del escritorio, sonido y vistas previas, con el botón Send test, en una versión anterior." loading="lazy" width="1110" height="442" /></a><figcaption class="type-small">Configuración de notificaciones en una versión anterior. La versión actual agrupa los controles en Desktop alerts e In-app sounds. Selecciona la imagen para ampliarla.</figcaption></figure>

## Silencia una conversación

1. Haz clic con el botón derecho en la fila de la conversación en la lista de chats.
2. Elige **Mute**.
3. Para restaurar las alertas más tarde, haz clic con el botón derecho en la fila y elige **Unmute**.

Silenciar cambia tu preferencia local, no la pertenencia al grupo ni los ajustes de otras personas. Es independiente de desactivar las notificaciones de escritorio para toda la aplicación.

La campana del encabezado de una conversación abre la bandeja **Mentions**. Para silenciar o volver a activar los avisos, usa **Mute** o **Unmute** en el menú de la lista de chats.

## Entiende cuándo se envía una alerta

Un mensaje entrante puede generar un aviso cuando miras otro chat o cuando la aplicación está en segundo plano. Si la ventana de White Noise está activa y ya estás viendo esa conversación, el aviso se omite.

Las conversaciones silenciadas, tus propios mensajes y los de las personas bloqueadas no generan avisos. Las ediciones, reacciones, eliminaciones y mensajes del sistema tampoco generan avisos de mensajes nuevos. Las cuentas conectadas pueden recibir mensajes en segundo plano mientras consultas otra cuenta.

Para recibir avisos, White Noise debe seguir en ejecución y la cuenta debe estar conectada. **Lock now** cierra las conexiones de mensajería hasta que vuelvas a introducir la contraseña de la bóveda. No hay ningún servicio push que te avise mientras la aplicación está cerrada.

## Si faltan alertas o sonidos

1. Comprueba que **Desktop notifications** está activado y elige **Send test**. En Linux, la aplicación indica si el servicio de notificaciones aceptó la prueba. En Windows, te pide que compruebes si aparece el aviso.
2. Revisa la configuración de notificaciones del sistema, el modo No molestar o Concentración y la salida de audio. Pueden ocultar o silenciar un aviso aunque White Noise lo solicite.
3. Comprueba si la conversación está silenciada.
4. Para una comprobación con un mensaje real, sal de la conversación o mueve el foco a otra ventana. Un mensaje que llega a la conversación abierta y con el foco es silencioso a propósito.
5. Si el mensaje no ha llegado, comprueba también la conexión y el estado del firmante.

Si el problema sigue, consulta [Registros locales y diagnósticos](/docs/settings/linux/diagnostics). Antes de compartir registros, quita el contenido de mensajes y los datos de cuentas que quieras mantener privados.

## Relacionado

- [Configuración de Linux y Windows](/docs/settings/linux)
- [Grupos](/docs/using/groups/linux)
- [Controles de privacidad](/docs/using/privacy/linux)
