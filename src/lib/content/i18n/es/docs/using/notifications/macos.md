# Notificaciones

White Noise para macOS genera notificaciones de mensajes en el Mac mientras la app está en ejecución. La app para Mac no tiene un ajuste de notificaciones push, así que dejas de recibirlas cuando cierras White Noise. Abre Configuración y luego **Notificaciones**.

Esta guía se basa en el [código fuente de macOS revisado](/docs/compatibility#macos).

## Permite las notificaciones

Si macOS aún no te ha pedido permiso, la página muestra **Las notificaciones aún no están permitidas** y el botón **Permitir notificaciones**.

1. Haz clic en **Permitir notificaciones**.
2. En el aviso de macOS, concede permiso para que la app envíe notificaciones.

Si la página muestra **Las notificaciones están desactivadas**, haz clic en **Abrir Ajustes del Sistema**. Permite allí las notificaciones de White Noise y vuelve a la app.

## Activa las notificaciones de mensajes

Cada perfil tiene su propio ajuste. Activa **Notificaciones locales** para recibir en este Mac las notificaciones de ese perfil mientras White Noise está en ejecución.

Para seguir recibiendo notificaciones después de reiniciar el Mac, activa **Abrir White Noise al iniciar sesión** en [Preferencias](/docs/settings/macos#preferences).

## Elige qué muestran las notificaciones

**Antes de elegir**, ten en cuenta que macOS muestra el texto de las notificaciones en los avisos emergentes, lo conserva en el centro de notificaciones y puede mostrarlo en la pantalla bloqueada.

En **Vista previa**, elige una de estas opciones.

- **Mostrar vista previa del mensaje** muestra quién lo envió, el nombre del grupo y el texto del mensaje.
- **Solo el remitente** muestra quién lo envió y oculta el texto.
- **Ocultar todo** muestra un aviso genérico sin remitente ni texto.

<figure><a href="/docs/macos/notifications.svg"><img src="/docs/macos/notifications.svg" alt="Ajustes de Notificaciones en White Noise para macOS con Permitir notificaciones, Notificaciones locales y las opciones de Vista previa." loading="lazy" width="760" height="672" /></a><figcaption class="type-small">Los ajustes de Notificaciones muestran el estado de los permisos, Notificaciones locales y las opciones de Vista previa. Selecciona la imagen para ampliarla.</figcaption></figure>

## Actúa desde una notificación

Las notificaciones de mensajes incluyen **Responder** (escribe el texto en **Mensaje** y haz clic en **Enviar**) y **Marcar como leído** para que puedas responder sin traer White Noise al frente. Ambas acciones requieren desbloquear el Mac antes de ejecutarse.

## Qué queda fuera de las notificaciones

- Los mensajes del chat que tienes abierto y a la vista.
- Los chats silenciados. Para silenciar un chat, haz clic secundario en él en la lista de chats y elige **Silenciar**. También puedes usar **Silenciar** en su panel de información.
- Los chats archivados.
- Los mensajes de una invitación que aún no hayas aceptado. La invitación en sí genera una notificación.

Si las notificaciones están permitidas, el icono de White Noise en el Dock muestra cuántos mensajes tienes sin leer.

## Si faltan notificaciones

1. Comprueba en Ajustes del Sistema que White Noise tenga permiso para enviar notificaciones.
2. Comprueba que la opción **Notificaciones locales** esté activada para el perfil actual.
3. Comprueba que el chat no esté silenciado ni archivado.
4. Mantén White Noise abierto. La app comprueba si hay mensajes cuando la abres.

## Más información

- [Mensajes](/docs/using/messages/macos)
- [Configuración en macOS](/docs/settings/macos)
- [Problemas con las notificaciones](/docs/troubleshooting/notifications)
