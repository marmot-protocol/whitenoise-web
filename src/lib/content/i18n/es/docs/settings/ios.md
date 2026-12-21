# Configuración de iOS

## Estructura de la configuración

La tarjeta de tu perfil está en la parte superior de Configuración. Toca la tarjeta o el icono de código QR que hay a su lado para abrir **Compartir y conectar**. Junto a la tarjeta aparece una insignia de candado cuando este dispositivo está listo para chats con cifrado resistente a la computación cuántica. Toca la insignia para ver una nota breve que lo indica. Consulta [Cifrado resistente a la computación cuántica](/docs/using/groups/ios#quantum-safe-encryption).

Debajo de la tarjeta aparece **Agregar perfil** cuando solo hay un perfil con la sesión iniciada. Con más perfiles, **Cambiar perfil** muestra hasta tres de tus otros perfiles, con una insignia +número cuando tienes más.

Las demás filas se reparten en cuatro grupos:

1. **Perfil**, **Llaves del perfil** y **Dispositivos**
2. **Notificaciones** y **Apariencia**
3. **Privacidad y seguridad**, **Data & Storage** (Datos y almacenamiento), **Relés** y **Agentes de IA**
4. **Chatear con soporte**, **Donar** y **Herramientas de desarrollo**

**Eliminar perfil** y **Cerrar sesión** están al final, seguidos de la versión de la app (White Noise · versión). En iPad, Configuración se abre en la barra lateral, y **Compartir y conectar** y **Dispositivos** se abren en el área principal.

<figure><a href="/docs/ios/settings.svg"><img src="/docs/ios/settings.svg" alt="Configuración de iOS con el perfil sintético con la insignia Resistente a la computación cuántica y los ajustes agrupados, incluidos Dispositivos, Data &amp; Storage y Agentes de IA." loading="lazy" width="1206" height="2420" /></a><figcaption class="type-small">Configuración agrupada por controles de cuenta y de la app, con la insignia Resistente a la computación cuántica junto al perfil sintético. Selecciona la imagen para ampliarla.</figcaption></figure>

## Perfiles

- **Cambiar perfil** te permite elegir un perfil con la sesión iniciada o añadir uno nuevo.
- **Perfil** muestra tu Nombre y el texto de Acerca de, además de una Dirección de Nostr verificada (una dirección como name@example.com). Toca **Editar** para cambiarlos y después **Listo** para guardar. Toca **Reintentar** si falla el guardado. Consulta [Perfiles](/docs/using/profiles/ios).
- Toca la **tarjeta de tu perfil en la parte superior de Configuración**, o el icono de código QR que hay a su lado, para abrir **Compartir y conectar**. **Compartir** muestra tu código QR y las acciones para compartir; **Conectar** escanea el código QR del perfil de otra persona. No es una fila independiente de Configuración.
- **Llaves del perfil** muestra tu `npub` público y los controles de copia de seguridad de la llave privada: **Crear copia con contraseña** o **Crear copia sin contraseña**. Mostrar o copiar la clave privada requiere confirmación. Consulta [Identidad y claves](/docs/settings/identity).
- **Dispositivos** enumera los dispositivos vinculados a este perfil y vincula otros nuevos. Consulta [Dispositivos](#devices).
- **Relés** tiene Retransmisiones de cuentas y Relés de bandeja de entrada. Consulta [Relés](/docs/settings/relays).

## Dispositivos

Un dispositivo vinculado recibe tus chats y puede leer y enviar mensajes en tu nombre. Vincula solo un dispositivo que estés configurando tú y que tengas delante. White Noise nunca se pone en contacto contigo para pedirte que vincules un dispositivo o que compares emojis, así que, si alguien te pide cualquiera de las dos cosas, es una estafa.

Abre **Configuración > Dispositivos**. **Este dispositivo** aparece primero y después **Tus otros dispositivos**. Cada fila muestra el nombre del dispositivo, la app, cuándo estuvo activo por última vez y cualquier estado, como **Inactivo** o **Sin actividad desde hace 30 días**. Si este dispositivo aún no está vinculado, la pantalla dice **Este dispositivo no está vinculado a ningún otro dispositivo.**

<figure><a href="/docs/ios/devices.svg"><img src="/docs/ios/devices.svg" alt="Ajustes de Dispositivos con Añadir un dispositivo nuevo, Vincular a otro dispositivo, Inicios de sesión por revisar y Device Group Repair." loading="lazy" width="1206" height="2200" /></a><figcaption class="type-small">Dispositivos muestra las acciones de vinculación, Inicios de sesión por revisar y Device Group Repair. No había ningún dispositivo vinculado durante la captura. Selecciona la imagen para ampliarla.</figcaption></figure>

### Vincula un dispositivo nuevo

Ambos dispositivos necesitan una versión actualizada de White Noise y deben estar en línea. El dispositivo que ya tiene tus chats necesita un código de acceso, o no puede mostrar los emojis. Un perfil puede tener hasta 20 dispositivos.

1. En el dispositivo nuevo, instala White Noise e inicia sesión con la llave privada de este perfil. Si el dispositivo nuevo todavía está en la configuración inicial, ofrece vincularlo de inmediato; consulta [Vincula este iPhone](/docs/get-started/install/ios#link-this-iphone) y continúa en el paso 3.
2. En el dispositivo nuevo, abre **Configuración > Dispositivos**, toca **Vincular a otro dispositivo** y luego **Empezar a vincular**. La solicitud caduca después de 10 minutos.
3. En el dispositivo que tiene tus chats, toca el aviso **Un dispositivo quiere vincularse** en la lista de chats, o la solicitud en **Solicitudes de vinculación** de **Configuración > Dispositivos**.
4. **¿Iniciaste esto tú?** te pide que confirmes que iniciaste la vinculación y que tienes delante el dispositivo nuevo. Si ambas cosas son ciertas, toca **Tengo el dispositivo nuevo conmigo**. Este botón se activa al cabo de unos segundos, o tras una espera más larga si estás en una llamada.
5. Toca el botón para mostrar los emojis y autentícate con Face ID, Touch ID o tu código de acceso.
6. Comprueba que ambos dispositivos muestran los mismos emojis, en el mismo orden. En el dispositivo nuevo, toca **Coinciden**.
7. En el dispositivo que tiene tus chats, puedes cambiar el nombre del dispositivo nuevo y los interruptores **Añadir a todos mis chats** y **Traer historial de chats**. Ambos están activados de forma predeterminada. Después confirma que los emojis coinciden para vincular el dispositivo.

El dispositivo nuevo muestra entonces **Dispositivo vinculado**, y puedes ponerle nombre allí con **Guardar nombre**. Los chats aparecen en él a medida que tu otro dispositivo lo añade. Los chats que requieren una actualización se activan cuando todos sus participantes actualizan White Noise. Consulta [Dispositivos vinculados en un chat](/docs/using/groups/ios#linked-devices-in-a-chat).

En el dispositivo que ya tiene tus chats, toca **Añadir un dispositivo nuevo** en **Configuración > Dispositivos** para ver estos pasos y esperar la solicitud. Si ese dispositivo ya está vinculado a otros, al vincularlo a otro dispositivo pasa a la lista de este último.

Si los emojis son distintos, toca **No coinciden**. Los dispositivos no se vinculan. Si no esperabas emojis distintos, puede que otra persona tenga tu llave privada.

Si no iniciaste una solicitud, o alguien te pidió que la aprobaras, toca **No inicié esto** o **Alguien me pidió que hiciera esto**. White Noise detiene la vinculación y marca ese inicio de sesión como no tuyo.

Si varios dispositivos piden vincularse a la vez, no se puede vincular ninguno. Cancela en el dispositivo nuevo y vuelve a intentarlo.

### Cambia un dispositivo vinculado

Toca un dispositivo en **Configuración > Dispositivos** para abrir sus detalles.

- **Nombre**: tus dispositivos ven este nombre. Edítalo y toca **Guardar**.
- **Añadir a todos mis chats**: permite que tus dispositivos añadan este a los chats en los que aún no está. Desactivarlo no lo quita de ningún chat.
- **Traer historial de chats**: le envía los mensajes anteriores cuando se añade a un chat.
- **Conservar aunque esté inactivo**: evita que tus dispositivos lo quiten tras mucho tiempo sin actividad. Este interruptor no aparece para el dispositivo que estás usando.

Tus dispositivos marcan un dispositivo como **Inactivo** cuando no tienen noticias de él durante aproximadamente un mes. Salvo que toques **Conservar este dispositivo**, se quita al cabo de unos tres meses.

### Quita un dispositivo

Quitar un dispositivo lo saca de tu lista de dispositivos y de todos los chats de los que se pueda quitar, y deja de recibir mensajes en esos chats. Un administrador del chat puede quitarlo de cualquier chat que todavía lo incluya. Para volver a usar ese dispositivo, hay que iniciar sesión en él y vincularlo de nuevo.

Abre **Configuración > Dispositivos**, toca el dispositivo, toca **Eliminar dispositivo** y confirma con **Eliminar**.

Para el dispositivo que estás usando, cierra sesión con **Borrar datos locales** activado. Consulta [Cerrar sesión y eliminar el perfil](#sign-out-and-delete-profile).

Si otro de tus dispositivos quita este, aparece **Dispositivo desvinculado**, y este dispositivo deja de recibir los mensajes de ese perfil. Toca **Quitar de este dispositivo** para eliminar aquí los datos de este perfil, o **Más tarde**.

### Revisa los inicios de sesión

**Inicios de sesión por revisar** enumera los inicios de sesión en este perfil que este dispositivo no reconoce. Toca **Comprobar ahora** para volver a buscar.

- Si un inicio de sesión es tuyo, tócalo o elige en su menú de acciones la opción para confirmarlo y vincular el dispositivo. Después sigue los pasos en ese dispositivo.
- **Ahora no** lo deja para más tarde.
- **No fui yo** pregunta **¿Marcar el inicio de sesión como no tuyo?**. Tus dispositivos se negarán entonces a vincular ese inicio de sesión y te avisarán de él. Es difícil de deshacer, así que úsalo solo si no iniciaste sesión allí.
- **No, empezar de cero** deja de preguntar por inicios de sesión anteriores. Después de eso, en este dispositivo solo aparecen los chats a los que te inviten a partir de entonces. Aún puedes vincularlo más tarde a uno de tus otros dispositivos.

Si aparece **Puede que otra persona tenga tu clave privada**, White Noise detectó actividad de tu perfil que no pudo atribuir a tus dispositivos. Quien tenga tu clave privada puede usar tu perfil. Consulta [Identidad y claves](/docs/settings/identity).

### Soluciona problemas de vinculación

- **Este dispositivo no está sincronizado** significa que este dispositivo ya no puede ponerse al día con tus otros dispositivos. Toca **Restablecer y volver a vincular** y después vincúlalo de nuevo a otro dispositivo.
- En **Device Group Repair** (reparación del grupo de dispositivos), **Reset Device Group** (restablecer el grupo de dispositivos) descarta solo la copia de este dispositivo del grupo oculto que conecta tus dispositivos. No cierra tu sesión, no elimina chats ni quita tus llaves. Después, vuelve a vincular tus dispositivos.

## Apariencia

| Control | Efecto |
|---|---|
| Tema | Sigue la apariencia de tu dispositivo, o usa siempre un tema claro u oscuro. |
| Densidad | Elige un espaciado **Compacta**, **Estándar** o **Amplia**. |
| Idioma | **Sistema** sigue el idioma de tu dispositivo. Las demás opciones actualizan White Noise de inmediato. |
| Reacción al tocar dos veces | Elige el emoji que se envía cuando tocas dos veces un mensaje. El predeterminado es 👍. |
| Mantener para dictar | En iOS 26 o posterior, mantén pulsado el campo de mensaje con el teclado oculto y suelta para enviar el texto reconocido. Está activado de forma predeterminada; la sección **Dictado** también muestra el estado de **Modelo de voz** y **Descargar modelo de voz** cuando hace falta. |

Intro añade una nueva línea; en esta compilación no hay un interruptor **Return Key Sends**. Las vistas previas de enlaces se movieron a **Privacidad y seguridad**; consulta [Privacidad y seguridad](#privacy--security). El dictado transcribe la voz en este dispositivo sin guardar ni enviar su audio, pero iOS puede descargar un modelo de voz de Apple. Consulta [Mantener para dictar](/docs/using/messages/ios#hold-to-dictate) para ver la cancelación, el bloqueo, los idiomas compatibles y el comportamiento de soltar para enviar.

<figure><a href="/docs/ios/appearance.svg"><img src="/docs/ios/appearance.svg" alt="Ajustes de Apariencia con Tema, Densidad, Idioma, Reacción al tocar dos veces y Dictado." loading="lazy" width="1206" height="2280" /></a><figcaption class="type-small">Apariencia controla Tema, Densidad, Idioma, Reacción al tocar dos veces y Dictado. Selecciona la imagen para ampliarla.</figcaption></figure>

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

Abre **Configuración > Data & Storage** (Datos y almacenamiento). Sustituye a las filas separadas Uso de datos y Gestionar almacenamiento.

- **Chat Attachments** (adjuntos del chat): elige de quién se descargan automáticamente las fotos, el audio, los videos y los archivos: **Desactivado**, **Contacts** (contactos: las personas a las que sigues y los chats 1 a 1 aceptados) o **Accepted Chats** (chats aceptados: los contactos, más todos los chats y grupos aceptados). El valor predeterminado es **Accepted Chats**, o **Desactivado** mientras el modo de aislamiento (Lockdown Mode) de iOS está activado. Siempre puedes tocar un archivo multimedia para descargarlo. El mismo ajuste aparece en **Privacidad y seguridad**.
- **Descarga automática**: define Fotos, Audio, Videos y Archivos en **Nunca**, **Solo Wi-Fi** o **Wi-Fi y datos móviles**. Solo Wi-Fi excluye los puntos de acceso personales y el modo de datos reducidos. Estas filas muestran Desactivado y no se pueden cambiar mientras **Chat Attachments** está en **Desactivado**. **Restablecer los ajustes de descarga automática** aparece después de cambiar los valores predeterminados.
- **Calidad del multimedia enviado**: en **Multimedia enviado**, elige **Estándar** o **Alta** para **Fotos y notas de voz**. Los metadatos de las fotos que permiten identificarte, incluida la ubicación, se eliminan en ambos niveles. Los videos conservan su calidad original, pero se les eliminan los metadatos de ubicación, dispositivo y fecha antes de enviarlos, aunque esta pantalla diga que los videos se envían sin cambios.
- **Gestionar almacenamiento**: en **Storage** (almacenamiento). Consulta [Gestionar almacenamiento](#manage-storage).

La carga automática de GIFs remotos se configura ahora en **Privacidad y seguridad**; consulta [Privacidad y seguridad](#privacy--security). La compilación revisada ya no ofrece la antigua pantalla de ajustes **Almacenamiento de descargas**.

## Gestionar almacenamiento

Abre **Configuración > Data & Storage** (Datos y almacenamiento) y toca **Gestionar almacenamiento** en **Storage** (almacenamiento). Muestra lo que este perfil guarda en este dispositivo en **Almacenamiento usado**. Los demás perfiles se cuentan por separado.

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
| Chat Avatars (avatares del chat) | En **Media & External Content** (multimedia y contenido externo), elige de quién se descargan automáticamente las fotos de perfil y cuándo aparecen las fotos de perfil y de grupo sin tocarlas. Los perfiles bloqueados y las invitaciones no aceptadas siguen ocultos. |
| Chat Attachments (adjuntos del chat) | Elige de quién se descargan las fotos, el audio, los videos y los archivos según tus ajustes de Descarga automática en **Data & Storage** (Datos y almacenamiento). |
| Link Previews (vistas previas de enlaces) | Elige de quién se cargan automáticamente las vistas previas de enlaces en los chats. Cargar una vista previa comparte tu dirección IP con el sitio web enlazado y con el que aloja la imagen. |
| Remote GIFs (GIFs remotos) | Elige de quién se cargan automáticamente los GIFs. Cargar un GIF comparte tu dirección IP y el GIF solicitado con GIPHY. Si está desactivado, toca un GIF para cargarlo. |
| Usuarios bloqueados | Enumera las personas que has bloqueado. Consulta más abajo. |
| Política de privacidad | Abre la política de privacidad de White Noise. |
| Diagnóstico y mejoras | Muestra un resumen de lo que elegiste sobre el uso compartido y abre los controles de diagnóstico. Consulta [Diagnósticos de iOS](/docs/settings/ios/diagnostics). |
| Borrar datos de la app | En **Datos del dispositivo**, cierra la sesión de todos los perfiles y elimina de este iPhone todos los datos de White Noise. |

Cada fila de **Media & External Content** ofrece **Desactivado**, **Contacts** (contactos) o **Accepted Chats** (chats aceptados). Los contactos son las personas a las que sigues y los chats 1 a 1 aceptados. Las invitaciones pendientes siempre esperan a que toques. Las cuatro filas tienen como valor predeterminado **Accepted Chats**, o **Desactivado** mientras el modo de aislamiento (Lockdown Mode) de iOS está activado. Una elección que hagas se mantiene tanto si el modo de aislamiento está activado como si no. **Reset to Defaults** (restablecer valores predeterminados) aparece después de cambiar una. Consulta [Modo de aislamiento](/docs/using/privacy/ios#lockdown-mode).

> **Advertencia:** Borrar datos de la app es permanente. Elimina de este iPhone todos los perfiles y todos los chats, archivos multimedia, borradores, claves y ajustes locales. Para continuar, debes introducir exactamente tres palabras de confirmación. Haz antes una copia de seguridad de la clave privada de cada perfil. Antes de borrar, sigue [Importar una copia de seguridad cifrada](/docs/settings/identity#encrypted-backup-import) y confirma que puedes recuperar cada clave. Si el borrado se interrumpe a medias, anota el error. Usa una acción de reintento o de recuperación solo si la app la ofrece; si no, contacta con el soporte antes de eliminar la app o de volver a intentarlo.

**Usuarios bloqueados**: Bloquear oculta los mensajes de la persona y te impide enviarle mensajes en los chats directos, y se conserva el historial existente. La lista solo muestra iniciales y no carga las fotos de perfil. Si desbloqueas a alguien, sus mensajes vuelven a aparecer y puedes enviarle mensajes. Cuando bloqueas a alguien desde su perfil, **Bloquear y reportar** también avisa al equipo de White Noise. Consulta [Privacidad](/docs/using/privacy/ios).

## Agentes de IA

Tu agente se ejecuta en tu propia máquina o servidor como una cuenta de Marmot independiente, y chateas con él aquí como con cualquier contacto. Usa solo un agente que ejecutes tú y en el que confíes.

1. En **Prompt de configuración**, toca **Prompt de configuración del agente** para mostrar el prompt, o toca el botón de copiar para copiarlo.
2. Pega el prompt en tu agente. Incluye tu npub, que es tu clave pública. Tu clave privada no aparece en el prompt.
3. El agente explica cómo funciona y pide tu aprobación antes de cambiar nada.
4. Cuando el agente comparta su npub, añádelo como contacto desde **Nuevo chat** y empieza a chatear.

**Agentes compatibles** enumera los agentes con los que funciona el prompt. **Configuración manual** muestra tu npub con un botón de copiar y enlaza a la **Documentación del conector de agentes**.

<figure><a href="/docs/ios/ai-agents.svg"><img src="/docs/ios/ai-agents.svg" alt="Ajustes de Agentes de IA con Acerca de los agentes de IA, el Prompt de configuración del agente y Agentes compatibles." loading="lazy" width="1206" height="2380" /></a><figcaption class="type-small">Agentes de IA reúne el Prompt de configuración del agente y la lista de Agentes compatibles. Selecciona la imagen para ampliarla.</figcaption></figure>

## Soporte y donaciones

- **Chatear con soporte** abre tu chat con el soporte de White Noise. Si falla, toca **Reintentar**.
- **Donar** apoya a la Internet Privacy Foundation (IPF). Puedes donar **Una vez** o **Mensual**. La pantalla puede mostrar la actividad de facturación reciente, todos los Pagos, las facturas y **Gestionar donación mensual**, y te avisa cuando Apple Pay no está disponible. Si el acceso al historial de donaciones ya no está disponible en este dispositivo, una nueva donación no restaurará los pagos anteriores.

## Herramientas de desarrollo

Las **Herramientas de desarrollo** son solo para desarrollo y pruebas. El interruptor **Herramientas de desarrollo** activa herramientas técnicas para este perfil.

- **Demo para la revisión de la app** crea a Johnny Appleseed como segundo perfil y publica a través de tus relays eventos reales de perfil, KeyPackage, grupo y mensaje. **Borrar la configuración guardada de la demo** deja los perfiles y los eventos ya publicados donde están.
- **Modo de depuración del chat** añade detalles técnicos a las conversaciones. **Simulate Lockdown Mode** (simular el modo de aislamiento) aplica en este dispositivo, para pruebas, los valores predeterminados del modo de aislamiento para multimedia, avatares, vistas previas de enlaces y GIFs.
- **Paquetes de llaves** marca cada llave publicada como **Resistente a la computación cuántica** o **Clásico**. Aquí también están **Diagnóstico de inicio** y **Grupos en cuarentena**. En Grupos en cuarentena, **Reintentar recuperación** conserva tu historial y la validación, y tu pertenencia al grupo no cambia.
- **Registros de diagnóstico** te permite exportar los registros de auditoría. Consulta [Diagnósticos de iOS](/docs/settings/ios/diagnostics).

## Cerrar sesión y eliminar el perfil

Ambas acciones están al final de la pantalla principal de Configuración y se aplican al perfil activo.

- **Cerrar sesión** abre una hoja. Con **Borrar datos locales** desactivado, tu perfil y tus chats permanecen en este dispositivo; toca **Cerrar sesión**. Con él activado, los chats, los archivos multimedia y la clave secreta de este perfil se borran de este dispositivo. Si tienes dispositivos vinculados, estos conservan los chats en los que están y terminan de quitar este dispositivo de ellos, y abandonas los demás chats. Sin dispositivos vinculados, abandonas tus grupos. Escribe el nombre del perfil en **Nombre del perfil** y toca **Cerrar sesión y eliminar datos**. Si falla el cierre de sesión, la hoja dice No se pudo cerrar sesión. Inténtalo de nuevo.
- **Eliminar perfil** cierra tu sesión y elimina de forma permanente de este dispositivo los chats, los archivos multimedia, los borradores, la clave secreta y los ajustes locales de este perfil. Si tienes dispositivos vinculados, estos conservan los chats en los que están y terminan de quitar este dispositivo de ellos, y abandonas los demás chats. Sin dispositivos vinculados, abandonas tus grupos. Tus otros perfiles no se ven afectados. Escribe el nombre del perfil en **Nombre del perfil** para activar el botón. Si falla, la pantalla dice No se pudo borrar el perfil.

Pueden quedar copias de mensajes y de información del perfil en poder de otras personas o de relays independientes. Mantén White Noise abierto hasta que termine la limpieza. Abandonar los chats puede tardar hasta un minuto; con dispositivos vinculados, tus otros dispositivos terminan de quitar este en unos 30 segundos. Revisa **Detalles de la limpieza** si parte de la limpieza no pudo terminar. También puede indicar que no se pudo contactar con tus otros dispositivos; en ese caso, puede que sigan mostrando este dispositivo hasta que lo quites desde uno de ellos. Si hay otros perfiles con la sesión iniciada, elige uno para continuar; si no, usa **Iniciar sesión**. Un perfil guardado en **Listo para iniciar sesión** sigue necesitando su clave privada.

Lee [Identidad y claves](/docs/settings/identity) antes de usar cualquiera de las dos.

## En qué se diferencia iOS de Android

| Aspecto | iOS | Android |
|---|---|---|
| Tema | Dispositivo, claro u oscuro | Añade AMOLED, color de acción y colores de las burbujas del chat |
| Tecla Intro | Intro añade una nueva línea | Opción de comportamiento de la tecla Intro, y Mayús+Intro siempre añade una nueva línea |
| Dictado | Mantén pulsado el campo de mensaje en iOS 26+; interruptor y estado del modelo en Apariencia | Ajustes de dictado independientes |
| Emoji personalizados y stickers | Menú **+** del campo de mensaje, con conjuntos de emojis y paquetes de stickers | Controles y ajustes independientes |
| Carpetas, lectura en voz alta y traducción | **Leer en voz alta** está en las acciones del mensaje (sin pantalla de ajustes independiente); no hay ajustes de carpetas ni de traducción | Pantallas de ajustes independientes |
| Privacidad de la pantalla | Ocultar contenido sensible, y las capturas de pantalla siguen funcionando | Seguridad de pantalla bloquea las capturas de pantalla |
| Bloqueo de la app | Face ID/Touch ID/código, con retraso de Bloqueo automático | Bloqueo de pantalla del dispositivo, con Bloqueo automático |
| Eliminación de datos | Cerrar sesión (con Borrar datos locales opcional) y Eliminar perfil en Configuración, Borrar datos de la app en Privacidad y seguridad | Cerrar sesión y Cerrar sesión y borrar en Claves del perfil |
| Informes de errores | Chatear con soporte | Informar de un error (GitHub público) y Chatear con soporte |
| Donaciones | Dentro de la app, una vez o mensuales | Abre una página de donaciones |
