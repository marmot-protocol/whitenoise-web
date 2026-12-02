# Notificaciones

Elige qué muestran las notificaciones, cómo las recibe White Noise en segundo plano y qué sonidos usan. Abre **Configuración** y luego **Notificaciones**. La pantalla tiene una opción **Vista previa de notificaciones** y tres enlaces: **Sonidos y vibración**, **Entrega y batería** y **Ajustes de notificaciones de Android**.

## Permite las notificaciones

1. Toca **Permitir notificaciones**.
2. Acepta el aviso de permiso de Android.

Si lo rechazas, White Noise muestra **Permiso de notificación denegado**. Después la pantalla muestra **Las notificaciones están desactivadas**. Tócalo para abrir los ajustes de Android, activa las notificaciones para White Noise y vuelve.

<figure><a href="/docs/android/notifications.svg"><img src="/docs/android/notifications.svg" alt="Ajustes de notificaciones con las opciones de vista previa Nombre y mensaje, Solo el nombre y Oculto resaltadas." loading="lazy" width="1080" height="1730" /></a><figcaption class="type-small">La vista previa de notificaciones controla si las alertas incluyen nombres y texto de los mensajes. Selecciona la imagen para ampliarla.</figcaption></figure>

## Elige qué muestran las notificaciones

En **Vista previa de notificaciones**, elige una opción:

- **Nombre y mensaje** muestra quién lo envía y el texto del mensaje.
- **Solo el nombre** muestra quién lo envía y la conversación, y oculta el texto del mensaje y los emojis de reacción.
- **Oculto** muestra el nombre de White Noise y una línea genérica **Nueva notificación**.

Hasta que aceptes una invitación a un grupo, solo te notifica la invitación. Dice **Invitación a** y el nombre del grupo, o **Abre White Noise para ver la invitación** cuando el grupo no tiene nombre, y nunca indica quién te invitó. Los mensajes, las reacciones y los cambios de administración de ese grupo permanecen en silencio hasta que aceptes.

La opción de vista previa se aplica a todas las cuentas de este dispositivo. Si falla el guardado, aparece una fila **Reintentar** con la nota **Los cambios pueden perderse al reiniciar.** Toca **Reintentar** hasta que desaparezca. Mantén pulsado un ajuste de notificaciones para ver una breve explicación.

## Imágenes en las notificaciones

Con **Nombre y mensaje** o **Solo el nombre**, una notificación puede mostrar la imagen del contacto o del grupo. Si no hay ninguna, recurre a una insignia con una letra. Un mensaje con foto dice «envió una foto» en Nombre y mensaje, y **Nuevo mensaje** en Solo el nombre. Con **Oculto**, una notificación muestra solo el nombre de White Noise y **Nueva notificación**.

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

Abre **Sonidos y vibración**. Android define el sonido, la vibración y la importancia de cada categoría de notificación, así que toca una categoría para abrir sus ajustes de Android. Las categorías son Mensajes directos, Mensajes de grupo, Menciones, Reacciones, Invitaciones, Cambios en la membresía de grupos, Actividad del agente, Actualizaciones de la aplicación y Resumen de notificaciones. Android también te permite definir un sonido para una conversación o persona concreta.

En **Sonidos de White Noise**:

- **White Noise Ding** y **White Noise Pulse**: toca uno para escucharlo y vuelve a tocar para detenerlo. La reproducción de prueba sigue el volumen de notificaciones, el modo Silencio y No molestar, y no cambia ninguna alerta.
- **Añadir a los sonidos de Android** añade ambos tonos al selector de sonidos de Android. Luego abre una categoría y elige **Sonido**. Algunos dispositivos los muestran en Mis sonidos. Añadirlos no cambia ninguna alerta. Las conversaciones y personas que tienen su propio sonido lo conservan.

### Silencio durante pódcasts

**Silencio durante pódcasts** está desactivado de forma predeterminada, y White Noise conserva una elección que ya hayas hecho. Cuando lo activas, los mensajes llegan en silencio mientras se reproduce un pódcast o un audiolibro, para no interrumpirlo. Las menciones siguen avisando.

## Relacionado

- [Multimedia y descargas en Android](/docs/using/media/android)
- [Notificaciones en iOS](/docs/using/notifications/ios)
