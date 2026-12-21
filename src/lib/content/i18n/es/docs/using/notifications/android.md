# Notificaciones

Elige qué muestran las notificaciones, cómo las recibe White Noise en segundo plano y qué sonidos usan. Abre **Configuración** y luego **Notificaciones**. La pantalla tiene la opción **Vista previa de notificaciones** y cuatro enlaces: **Perfiles de notificación**, **Sonidos y vibración**, **Entrega y batería** y **Ajustes de notificaciones de Android**.

## Permite las notificaciones

1. Toca **Permitir notificaciones**.
2. Acepta el aviso de permiso de Android.

White Noise puede mostrar primero **Entérate cuando alguien responda**, por ejemplo, después de que abras un chat. Toca **Activar notificaciones** para ver el aviso de Android. Si tocas **Ahora no**, White Noise no vuelve a preguntarte por su cuenta. Puedes tocar **Permitir notificaciones** más adelante.

Si lo rechazas, White Noise muestra **Permiso de notificación denegado**. Después la pantalla muestra **Las notificaciones están desactivadas**. Tócalo para abrir los ajustes de Android, activa las notificaciones para White Noise y vuelve.

<figure><a href="/docs/android/notifications.svg"><img src="/docs/android/notifications.svg" alt="Ajustes de notificaciones con las opciones de vista previa Nombre y mensaje, Solo el nombre y Oculto resaltadas." loading="lazy" width="1080" height="1730" /></a><figcaption class="type-small">Mostrado de la versión 2026.11.17 (antes de añadir Perfiles de notificación): la vista previa de notificaciones controla si las alertas incluyen nombres y texto de los mensajes. Selecciona la imagen para ampliarla.</figcaption></figure>

## Elige qué muestran las notificaciones

En **Vista previa de notificaciones**, elige una opción:

- **Nombre y mensaje** muestra quién lo envía y el texto del mensaje.
- **Solo el nombre** muestra quién lo envía y la conversación, y oculta el texto del mensaje y los emojis de reacción.
- **Oculto** muestra el nombre de White Noise y una línea genérica **Nueva notificación**.

Hasta que aceptes una invitación a un grupo, solo te notifica la invitación. Dice **Invitación a** y el nombre del grupo, o **Abre White Noise para ver la invitación** cuando el grupo no tiene nombre, y nunca indica quién te invitó. Los mensajes, las reacciones y los cambios de administración de ese grupo permanecen en silencio hasta que aceptes.

Cuando Android oculta el contenido sensible de las notificaciones en la pantalla de bloqueo, las notificaciones de White Noise solo muestran el nombre de White Noise y **Nueva notificación**.

La opción de vista previa se aplica a todas las cuentas de este dispositivo. Si falla el guardado, aparece una fila **Reintentar** con la nota **Los cambios pueden perderse al reiniciar.** Toca **Reintentar** hasta que desaparezca. Mantén pulsado un ajuste de notificaciones para ver una breve explicación.

## Imágenes en las notificaciones

Con **Nombre y mensaje** o **Solo el nombre**, una notificación puede mostrar la imagen del contacto o del grupo. Si no hay ninguna, recurre a una insignia con una letra. Un mensaje con foto dice «envió una foto» en Nombre y mensaje, y **Nuevo mensaje** en Solo el nombre. Con **Oculto**, una notificación muestra solo el nombre de White Noise y **Nueva notificación**.

## Perfiles de notificaciones

Un perfil de notificaciones pausa las notificaciones según un horario o durante un tiempo. Mientras esté activo, solo recibirás notificaciones en este dispositivo de los chats, las personas y las excepciones que elijas. Los mensajes siguen llegando y aparecen como no leídos. Los chats silenciados siguen en silencio. Los perfiles se aplican a todas las cuentas de este dispositivo.

Abre **Configuración** > **Notificaciones** > **Perfiles de notificación**. White Noise incluye los perfiles **Dormir**, **Trabajo** y **Concentración**. Los horarios de Dormir y Trabajo están desactivados hasta que los actives. Toca un perfil para cambiarlo o toca **Crear perfil** para añadir uno. Puedes tener hasta 10.

En el perfil puedes configurar lo siguiente.

- Indica un **Nombre del perfil** y elige un emoji con **Elegir emoji**.
- En **Horario**, activa **Activar automáticamente** y configura **Empieza**, **Termina** y **Días**. Si la hora de fin es anterior a la de inicio, el horario termina al día siguiente.
- En **Notificaciones permitidas**, selecciona **Chats permitidos** y **Personas permitidas**. Las personas permitidas pueden generar notificaciones en cualquier chat. La selección de chats y personas se aplica a la cuenta con la que iniciaste sesión. Cambia de cuenta si quieres elegirlos para otra cuenta.
- **Permitir todos los mensajes directos**, **Notificar menciones**, **Dejar pasar mensajes repetidos** y **Permitir invitaciones y cambios de grupo** añaden excepciones. Con **Dejar pasar mensajes repetidos**, recibes una notificación si la misma persona te envía un segundo mensaje en un plazo de tres minutos.

Toca **Guardar** para guardar los cambios. **Eliminar perfil** elimina el perfil, su horario y los chats permitidos.

### Activa o desactiva un perfil

En la pantalla **Perfiles de notificación**, toca el botón **Perfiles de notificación** en la parte superior. Elige un perfil y durante cuánto tiempo estará activo: **Durante 1 hora**, **Hasta que lo desactive** o hasta que termine el horario, si tiene uno. Mientras esté activo, la misma pantalla ofrece **Desactivar** seguido del nombre del perfil.

En **Acceso rápido** tienes estas opciones.

- **Mostrar en la lista de chats** añade un botón a la lista de chats que abre el mismo menú.
- **Añadir a Ajustes rápidos** añade el botón **Perfil de notificaciones** al panel de ajustes rápidos de Android. El botón activa un perfil hasta que lo desactives. Si la opción no aparece, añade el botón desde la pantalla de edición de los ajustes rápidos.

Mientras un perfil esté activo, la lista de chats muestra el aviso «Solo te notifican los chats permitidos.». Tócalo para cambiar o desactivar el perfil. Un perfil activado manualmente tiene prioridad sobre los horarios. Si desactivas un perfil durante su horario, se mantiene desactivado hasta que ese horario termine.

## Responde desde una notificación

Las notificaciones de mensajes ofrecen **Responder** y **Marcar como leído**. **Responder** también puede mostrar tus reacciones rápidas. Si el teléfono o White Noise están bloqueados, White Noise te pide que lo intentes de nuevo cuando puedas abrir la aplicación. Las respuestas que contienen una clave privada no se envían. Abre el chat para revisarlas.

## Elige un método de entrega

Abre **Entrega y batería**. En **Entrega**, elige uno:

- **Notificaciones push** usa servidores de Google (Firebase Cloud Messaging) para despertar brevemente White Noise, que luego comprueba de forma segura si hay mensajes.
- **Notificaciones** (entrega local) mantiene una conexión persistente mientras las notificaciones están activadas y las crea en este dispositivo.

El push puede no estar disponible. Entonces la pantalla muestra el motivo: **No disponible: esta versión no tiene servidor push configurado.**, **Requiere servicios de Google Play compatibles.** o **No disponible: Firebase no está configurado o no pudo iniciarse.** En esos casos, usa **Notificaciones** (entrega local). La fila **Entrega y batería** de la pantalla principal muestra el método activo como **Push** o **Local**.

## Revisa los controles de Android

En **Controles de Android**, **Entrega y batería** muestra:

- **Permiso de notificaciones**: **Permitido** o **Bloqueado**. Las alertas aparecen solo mientras esté permitido.
- **Política de batería**: **Optimizada**, **Sin restricciones**, **Restringida** o **No disponible**. La política de batería puede retrasar la entrega en cualquiera de los dos modos.

Toca un elemento para abrir los ajustes de Android correspondientes. Si White Noise informa de **No se pudieron abrir los ajustes de notificaciones**, abre los ajustes de Android y busca White Noise tú mismo. Los valores se actualizan cuando vuelves.

## Sonidos y vibración

Abre **Sonidos y vibración**. Android configura el sonido, la vibración y la importancia de cada categoría de notificación. Toca una categoría para abrir sus ajustes de Android. Las categorías son mensajes directos, mensajes de grupo, menciones, reacciones, respuestas de agentes, tareas completadas por agentes, invitaciones, cambios de miembros del grupo, actualizaciones de la aplicación, inicios de sesión por revisar y seguridad de la cuenta. Android también te permite elegir un sonido para una conversación o persona.

En **Sonidos de White Noise**:

- **White Noise Ding** y **White Noise Pulse**: toca uno para escucharlo y vuelve a tocar para detenerlo. La reproducción de prueba sigue el volumen de notificaciones, el modo Silencio y No molestar, y no cambia ninguna alerta.
- **Añadir a los sonidos de Android** añade ambos tonos al selector de sonidos de Android. Luego abre una categoría y elige **Sonido**. Algunos dispositivos los muestran en Mis sonidos. Añadirlos no cambia ninguna alerta. Las conversaciones y personas que tienen su propio sonido lo conservan.

### Silencio durante pódcasts

**Silencio durante pódcasts** está desactivado de forma predeterminada, y White Noise conserva una elección que ya hayas hecho. Cuando lo activas, los mensajes llegan en silencio mientras se reproduce un pódcast o un audiolibro, para no interrumpirlo. Las menciones siguen avisando.

## Relacionado

- [Multimedia y descargas en Android](/docs/using/media/android)
- [Notificaciones en iOS](/docs/using/notifications/ios)
