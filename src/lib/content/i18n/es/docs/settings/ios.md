# Configuración de iOS

## Estructura de la configuración

La parte superior de Configuración muestra tu perfil y hasta otros tres perfiles con la sesión iniciada, con una insignia +número cuando tienes más. Aquí también están **Cambiar perfil** y **Agregar perfil**. En la parte inferior de la pantalla están **Eliminar perfil** y **Cerrar sesión**, y allí también aparece la versión de la app (White Noise · versión).

<figure><a href="/docs/ios/settings.svg"><img src="/docs/ios/settings.svg" alt="Configuración de iOS con el perfil sintético y los principales apartados de configuración." loading="lazy" width="1206" height="2240" /></a><figcaption class="type-small">Tu perfil y Agregar perfil aparecen encima de los ajustes principales. Este ejemplo tiene un perfil con la sesión iniciada. Selecciona la imagen para ampliarla.</figcaption></figure>

## Perfiles

- **Cambiar perfil** te permite elegir un perfil con la sesión iniciada o añadir uno nuevo.
- **Perfil** muestra tu Nombre y el texto de Acerca de, además de una Dirección de Nostr verificada (una dirección como name@example.com). Toca **Editar** para cambiarlos y después **Listo** para guardar. Toca **Reintentar** si falla el guardado. Consulta [Perfiles](/docs/using/profiles/ios).
- Toca la **tarjeta de tu perfil en la parte superior de Configuración** para abrir **Compartir y conectar**. **Compartir** muestra tu código QR y las acciones para compartir; **Conectar** escanea el código QR del perfil de otra persona. No es una fila independiente de Configuración.
- **Llaves del perfil** muestra tu `npub` público y los controles de copia de seguridad de la llave privada: **Crear copia con contraseña** o **Crear copia sin contraseña**. Mostrar o copiar la clave privada requiere confirmación. Consulta [Identidad y claves](/docs/settings/identity).
- **Relés** tiene Retransmisiones de cuentas y Relés de bandeja de entrada. Consulta [Relés](/docs/settings/relays).

## Apariencia

| Control | Efecto |
|---|---|
| Tema | Sigue la apariencia de tu dispositivo, o usa siempre un tema claro u oscuro. |
| Densidad | Elige un espaciado **Compacta**, **Estándar** o **Amplia**. |
| Idioma | **Sistema** sigue el idioma de tu dispositivo. Las demás opciones actualizan White Noise de inmediato. |
| Mostrar vistas previas de enlaces | Muestra el título y la imagen de los enlaces en los chats. Cargar una vista previa revela tu dirección IP al sitio web enlazado y al sitio que aloja su imagen. |
| Mantener para dictar | En iOS 26 o posterior, mantén pulsado el campo de mensaje con el teclado oculto y suelta para enviar el texto reconocido. Está activado de forma predeterminada; la sección **Dictado** también muestra el estado de **Modelo de voz** y **Descargar modelo de voz** cuando hace falta. |

Intro añade una nueva línea; en esta compilación no hay un interruptor **Return Key Sends**. El dictado transcribe la voz en este dispositivo sin guardar ni enviar su audio, pero iOS puede descargar un modelo de voz de Apple. Consulta [Mantener para dictar](/docs/using/messages/ios#hold-to-dictate) para ver la cancelación, el bloqueo, los idiomas compatibles y el comportamiento de soltar para enviar.

<figure><a href="/docs/ios/appearance.svg"><img src="/docs/ios/appearance.svg" alt="Ajustes de Apariencia con el tema Sistema, la densidad Estándar, Idioma y Mostrar vistas previas de enlaces desactivado." loading="lazy" width="1206" height="2280" /></a><figcaption class="type-small">Elige aquí el tema, la densidad y el idioma. Las vistas previas de enlaces están desactivadas; la sección Dictado va a continuación. Selecciona la imagen para ampliarla.</figcaption></figure>

<figure><a href="/docs/ios/dictation.svg"><img src="/docs/ios/dictation.svg" alt="Ajustes de Dictado con Mantener para dictar activado, Modelo de voz Listo e instrucciones para soltar y enviar, deslizar hacia arriba para bloquear o hacia la izquierda para cancelar." loading="lazy" width="1206" height="780" /></a><figcaption class="type-small">Apariencia incluye Mantener para dictar y Modelo de voz en iOS 26 o posterior. Listo es el estado del modelo que informa el simulador, no una transcripción de voz verificada. Selecciona la imagen para ampliarla.</figcaption></figure>

## Notificaciones

| Control | Efecto |
|---|---|
| Notificaciones locales | En **Perfil actual**, crea notificaciones de mensajes en este iPhone para este perfil. Sin Native Push, puede que solo lleguen cuando White Noise está activo. |
| Native Push | En **Perfil actual**, usa una señal de activación genérica para comprobar si hay mensajes nuevos en segundo plano. Los detalles de los mensajes se quedan en este iPhone. |
| Menciones en chats silenciados | Las menciones a ti siguen generando notificaciones en los chats silenciados, incluidos los chats configurados en Nada. Se aplica a todos los perfiles de este dispositivo. |
| Vista previa de notificaciones | En **Todos los perfiles de este dispositivo**, controla cuánta información del mensaje muestra una notificación. Consulta los modos más abajo. |

| Modo de vista previa | Ejemplo para un mensaje de chat de grupo |
|---|---|
| Remitente y mensaje | Captain Acorn: Bring emergency snacks. |
| Solo el remitente | Captain Acorn sent a message |
| Genérico | Texto general que omite el remitente y el mensaje |

Si las notificaciones están desactivadas, toca **Permitir notificaciones** o **Abrir Configuración**, según lo que se ofrezca, y permítelas en los Ajustes de iOS. Los controles de vista previa y de menciones necesitan que las Notificaciones locales estén activadas y autorizadas. **Reintentar**, en Native Push, reintenta una configuración de push incompleta. Con Herramientas de desarrollo activadas aparece una sección Desarrollador. Consulta [Notificaciones](/docs/using/notifications/ios).

## Uso de datos

- **Descarga automática**: Define Fotos, Audio, Videos y Archivos en **Nunca**, **Solo Wi-Fi** o **Wi-Fi y datos móviles**. Solo Wi-Fi excluye los puntos de acceso personales y el modo de datos reducidos. **Restablecer los ajustes de descarga automática** aparece después de cambiar los valores predeterminados.
- **Cargar GIFs remotos automáticamente**: Si está activado, abrir una conversación puede informar a GIPHY de tu dirección IP y de qué GIF se pidió. Si está desactivado, los GIF recibidos se cargan solo cuando los tocas.
- **Calidad del multimedia enviado**: Elige **Estándar** o **Alta** para **Fotos y notas de voz**. Los metadatos de las fotos que permiten identificarte se eliminan en ambos niveles. Los videos se envían sin cambios; comprueba tú mismo si tienen detalles identificativos.

La compilación revisada ya no ofrece la antigua pantalla de ajustes **Almacenamiento de descargas**.

## Gestionar almacenamiento

**Gestionar almacenamiento** muestra lo que este perfil guarda en este dispositivo en **Almacenamiento usado**. Los demás perfiles se cuentan por separado.

- **Conservar archivos multimedia**: Conserva los adjuntos **Siempre**, o durante **1 año**, **6 meses** o **30 días**. Un periodo más corto elimina ahora los adjuntos más antiguos y los va eliminando a medida que envejecen.
- **Caché**: **Borrar caché** elimina las fotos de perfil y de grupo descargadas. Se descargan de nuevo cuando las necesitas.
- **Liberar espacio**: **Archivos adjuntos más grandes** enumera los adjuntos por tamaño, y **Eliminar archivos adjuntos antiguos** elimina los adjuntos más antiguos que la antigüedad que elijas. Abre un chat en **Chats** para tocar **Eliminar todos los archivos adjuntos** o eliminar solo los más antiguos de ese chat. Desliza un adjunto hacia la izquierda para eliminarlo.

Los adjuntos eliminados siguen en sus mensajes, y puedes volver a descargarlos mientras sigan disponibles.

Consulta [Multimedia](/docs/using/media/ios).

## Privacidad y seguridad

| Control | Efecto |
|---|---|
| Ocultar contenido sensible | Oculta el contenido de la app en el selector de apps y mientras iOS detecta que se graba o comparte la pantalla. Las capturas de pantalla normales siguen funcionando. |
| Requerir Face ID / Touch ID / Optic ID / código | Bloquea White Noise cuando sales. La etiqueta del interruptor nombra el método disponible, y el código de tu dispositivo funciona cuando la autenticación biométrica no está disponible. Configura antes un código en el dispositivo. |
| Bloqueo automático | Aparece mientras el bloqueo está activado. Elige Inmediatamente, Después de 1 minuto, Después de 5 minutos o Después de 15 minutos. |
| Diagnóstico y mejoras | Muestra un resumen de lo que elegiste sobre el uso compartido y abre los controles de diagnóstico. Consulta [Diagnósticos de iOS](/docs/settings/ios/diagnostics). |
| Usuarios bloqueados | Enumera las personas que has bloqueado. Consulta más abajo. |
| Borrar datos de la app | Cierra la sesión de todos los perfiles y elimina de este iPhone todos los datos de White Noise. |
| Política de privacidad | Abre la política de privacidad de White Noise. |

> **Advertencia:** Borrar datos de la app es permanente. Elimina de este iPhone todos los perfiles y todos los chats, archivos multimedia, borradores, claves y ajustes locales. Para continuar, debes introducir exactamente tres palabras de confirmación. Haz antes una copia de seguridad de la clave privada de cada perfil. Antes de borrar, sigue [Importar una copia de seguridad cifrada](/docs/settings/identity#encrypted-backup-import) y confirma que puedes recuperar cada clave. Si el borrado se interrumpe a medias, anota el error. Usa una acción de reintento o de recuperación solo si la app la ofrece; si no, contacta con el soporte antes de eliminar la app o de volver a intentarlo.

**Usuarios bloqueados**: Bloquear oculta los mensajes de la persona y te impide enviarle mensajes en los chats directos, y se conserva el historial existente. Si desbloqueas a alguien, sus mensajes vuelven a aparecer y puedes enviarle mensajes. Cuando bloqueas a alguien desde su perfil, **Bloquear y reportar** también avisa al equipo de White Noise. Consulta [Privacidad](/docs/using/privacy/ios).

## Agentes de IA

Tu agente se ejecuta en tu propia máquina o servidor como una cuenta de Marmot independiente, y chateas con él aquí como con cualquier contacto. La pantalla tiene una lista de **Conectores** y **Configuración manual**. Aquí también está la **Documentación del conector de agentes**. Cada indicación incluye tu npub, que es tu clave pública, y tu clave privada no aparece en ninguna indicación. El agente debe explicar el conector y pedir tu aprobación antes de instalar nada. Usa solo un agente que ejecutes tú y en el que confíes.

## Soporte y donaciones

- **Chatear con soporte** abre tu chat con el soporte de White Noise. Si falla, toca **Reintentar**.
- **Donar** apoya a la Internet Privacy Foundation (IPF). Puedes donar **Una vez** o **Mensual**. La pantalla puede mostrar la actividad de facturación reciente, todos los Pagos, las facturas y **Gestionar donación mensual**, y te avisa cuando Apple Pay no está disponible. Si el acceso al historial de donaciones ya no está disponible en este dispositivo, una nueva donación no restaurará los pagos anteriores.

## Herramientas de desarrollo

Las **Herramientas de desarrollo** son solo para desarrollo y pruebas. El interruptor **Herramientas de desarrollo** activa herramientas técnicas para este perfil.

- **Demo para la revisión de la app** crea a Johnny Appleseed como segundo perfil y publica a través de tus relays eventos reales de perfil, KeyPackage, grupo y mensaje. **Borrar la configuración guardada de la demo** deja los perfiles y los eventos ya publicados donde están.
- **Modo de depuración del chat** añade detalles técnicos a las conversaciones. Aquí también están **Debug Events** (eventos de depuración) y **Diagnóstico de inicio**.
- Aquí también están **Paquetes de llaves** y **Grupos en cuarentena**. En Grupos en cuarentena, **Reintentar recuperación** conserva tu historial y la validación, y tu pertenencia al grupo no cambia.
- **Registros de diagnóstico** te permite exportar los registros de auditoría. Consulta [Diagnósticos de iOS](/docs/settings/ios/diagnostics).

## Cerrar sesión y eliminar el perfil

Ambas acciones están al final de la pantalla principal de Configuración y se aplican al perfil activo.

- **Cerrar sesión** abre una hoja. Con **Borrar datos locales** desactivado, tu perfil y tus chats permanecen en este dispositivo; toca **Cerrar sesión**. Con él activado, los chats, los archivos multimedia y la clave secreta de este perfil se borran de este dispositivo y abandonas tus grupos. Escribe el nombre del perfil en **Nombre del perfil** y toca **Cerrar sesión y eliminar datos**. Si falla el cierre de sesión, la hoja dice No se pudo cerrar sesión. Inténtalo de nuevo.
- **Eliminar perfil** cierra tu sesión y elimina de forma permanente de este dispositivo los chats, los archivos multimedia, los borradores, la clave secreta y los ajustes locales de este perfil. Abandonas tus grupos, y tus otros perfiles no se ven afectados. Escribe el nombre del perfil en **Nombre del perfil** para activar el botón. Si falla, la pantalla dice No se pudo borrar el perfil.

Pueden quedar copias de mensajes y de información del perfil en poder de otras personas o de relays independientes. La limpieza puede tardar hasta un minuto: mantén White Noise abierto hasta que termine. Revisa **Detalles de la limpieza** si parte de la limpieza no pudo terminar. Si hay otros perfiles con la sesión iniciada, elige uno para continuar; si no, usa **Iniciar sesión**. Un perfil guardado en **Listo para iniciar sesión** sigue necesitando su clave privada.

Lee [Identidad y claves](/docs/settings/identity) antes de usar cualquiera de las dos.

## En qué se diferencia iOS de Android

| Aspecto | iOS | Android |
|---|---|---|
| Tema | Dispositivo, claro u oscuro | Añade AMOLED, color de acción y colores de las burbujas del chat |
| Tecla Intro | Intro añade una nueva línea | Opción de comportamiento de la tecla Intro, y Mayús+Intro siempre añade una nueva línea |
| Dictado | Mantén pulsado el campo de mensaje en iOS 26+; interruptor y estado del modelo en Apariencia | Ajustes de dictado independientes |
| Emoji personalizados y stickers | Menú **+** del campo de mensaje, con conjuntos de emojis y paquetes de stickers | Controles y ajustes independientes |
| Carpetas, lectura en voz alta y traducción | No hay ajustes correspondientes en iOS | Pantallas de ajustes independientes |
| Privacidad de la pantalla | Ocultar contenido sensible, y las capturas de pantalla siguen funcionando | Seguridad de pantalla bloquea las capturas de pantalla |
| Bloqueo de la app | Face ID/Touch ID/código, con retraso de Bloqueo automático | Bloqueo de pantalla del dispositivo, con Bloqueo automático |
| Eliminación de datos | Cerrar sesión (con Borrar datos locales opcional) y Eliminar perfil en Configuración, Borrar datos de la app en Privacidad y seguridad | Cerrar sesión y Cerrar sesión y borrar en Claves del perfil |
| Informes de errores | Chatear con soporte | Informar de un error (GitHub público) y Chatear con soporte |
| Donaciones | Dentro de la app, una vez o mensuales | Abre una página de donaciones |
