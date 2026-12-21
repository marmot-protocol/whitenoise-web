# Configuración de Android

Abre **Configuración** desde la pantalla principal. Las opciones se dividen en tres grupos sin título. El primero contiene **Perfil**. El segundo contiene **Notificaciones**, **Conversaciones**, **Apariencia**, **Voz e idioma**, **Privacidad y seguridad** y **Datos y almacenamiento**. El tercero contiene **Agentes de IA** y **Ayuda y soporte**. Cada ajuste indica si se aplica al perfil activo o a todos los perfiles del dispositivo. También puedes cambiar algunos ajustes de chat por perfil en **Valores predeterminados de chats** y por chat en **Configuración del chat**.

## Estructura de la configuración

Tu perfil y tu avatar aparecen arriba, con **Editar foto de perfil** y **Abrir Compartir y conectar**. El mismo grupo contiene **Perfil** y **Añadir perfil**, que pasa a ser **Cambiar de perfil** cuando tienes dos o más perfiles. Los demás ajustes siguen en grupos, y después vienen **Cerrar sesión** y la versión de la app. La búsqueda es el icono **Buscar ajustes** de la barra de herramientas.

<figure><a href="/docs/android/settings.svg"><img src="/docs/android/settings.svg" alt="Filas de Configuración, desde Perfil y Cambiar de perfil hasta Ayuda y soporte, con Perfil resaltado." loading="lazy" width="1080" height="1600" /></a><figcaption class="type-small">Configuración se abre con Perfil en primer lugar y después una fila para cada área. Selecciona la imagen para ampliarla.</figcaption></figure>

### Buscar ajustes

<figure><a href="/docs/android/settings-search.svg"><img src="/docs/android/settings-search.svg" alt="Búsqueda en Configuración de «fuente» con los resultados Tamaño de fuente y Fuente de la aplicación, ambos en Apariencia." loading="lazy" width="360" height="235" /></a><figcaption class="type-small">Busca ajustes por su nombre. Cada resultado indica la pantalla a la que pertenece. Selecciona la imagen para ampliarla.</figcaption></figure>

Escribe en **Buscar ajustes** para encontrar un ajuste por su nombre. Al elegir un resultado se abre esa pantalla. Si nada coincide, la app muestra **No se encontraron ajustes. Prueba otra palabra.**

### Actualizaciones de la app

En las compilaciones instaladas fuera de una tienda de aplicaciones, la fila **Actualizaciones de la aplicación** muestra **Actualizada**, un aviso de que hay una versión más reciente en Zapstore o **Buscar actualizaciones**. Si falla una comprobación, la fila muestra **No se pudieron buscar actualizaciones. Toca para volver a intentarlo.** Cuando hay una versión más reciente, la fila sube y queda debajo del grupo de tu perfil. Si no, queda cerca de la versión, en la parte inferior.

### Añadir o cambiar de perfil

**Añadir perfil** inicia sesión con otro perfil en este dispositivo. Con dos o más perfiles, la fila pasa a ser **Cambiar de perfil**, que cambia el perfil activo. Consulta [Perfiles](/docs/using/profiles/android).

### Cerrar sesión

Al cerrar sesión se conservan tus grupos, tu historial de mensajes y tus borradores de texto en este dispositivo. Los mensajes de voz sin enviar se eliminan. **Cerrar sesión y borrar** es distinto. Elimina de forma permanente los mensajes y los datos de cifrado de grupo de este perfil y quita su clave de este dispositivo. También elimina de los relés sus claves de invitación. Haz antes una copia de seguridad de tu clave privada. Consulta [Identidad y claves](/docs/settings/identity).

## Perfil

<figure><a href="/docs/android/settings-account.svg"><img src="/docs/android/settings-account.svg" alt="Ajustes de Perfil con Perfil, Claves del perfil y Relés de red." loading="lazy" width="1080" height="700" /></a><figcaption class="type-small">Mostrado de la versión 2026.11.17: Perfil muestra Perfil, Claves del perfil y Relés de red; la versión 2026.12.18 añade Dispositivos y Valores predeterminados de chats. Selecciona la imagen para ampliarla.</figcaption></figure>

**Perfil** contiene **Perfil**, **Claves del perfil**, **Relés de red**, **Dispositivos** y **Valores predeterminados de chats**.

### Perfil

Edita tu nombre, tu foto y otros datos del perfil. Consulta [Perfiles](/docs/using/profiles/android).

### Compartir y conectar

**Compartir y conectar** tiene estos controles.

| Control | Efecto |
|---|---|
| Compartir URL del perfil | Abre el menú para compartir de Android con un enlace a tu perfil. |
| Compartir imagen del perfil | Comparte una tarjeta en forma de imagen que dice: ¿Estás en White Noise? Escríbeme aquí. |
| Guardar en la galería | Guarda la imagen de la tarjeta del perfil. Si falla, la app muestra: No se pudo guardar la imagen. |
| Copiar clave pública | Copia tu clave pública. |
| Perfil código QR | Otra persona puede escanear este código para conectar contigo. |
| Escanear código QR | Escanea el código de otra persona. Solo se aceptan códigos que contengan un perfil de White Noise. |

### Claves del perfil

**Claves del perfil** muestra tus claves pública y privada junto con el estado de la sesión de la cuenta. Las filas de la clave privada que aparecen debajo solo se muestran en un perfil que firma con su propia clave; al ver, copiar o exportar la clave se solicita el bloqueo de pantalla o una confirmación biométrica del dispositivo si hay uno configurado. Un perfil que inició sesión con Amber o con una aplicación de firma remota guarda su clave en esa aplicación de firma.

- **Copiar clave privada** coloca la clave en el portapapeles. Cualquier app que lea el portapapeles puede verla; la app borra el portapapeles pasados unos 60 segundos, aunque Android puede ejecutar el borrado con retraso.
- **Exportar clave privada cifrada** y **Exportar nsec** guardan una copia de seguridad. La exportación en texto sin cifrar muestra primero una advertencia, porque quien tenga la clave controla tu cuenta.
- **Cerrar sesión** y **Cerrar sesión y borrar**, descritos en [Cerrar sesión](#sign-out).

Algunas de estas acciones son permanentes, así que lee [Identidad y claves](/docs/settings/identity) antes de usarlas.

### Relés de red

Esta pantalla controla dónde publica información tu perfil y dónde recibe invitaciones. Consulta [Relés](/docs/settings/relays).

### Dispositivos

**Dispositivos** muestra los dispositivos vinculados al perfil, los inicios de sesión pendientes de revisión y el estado de sincronización de cada chat. Una insignia en la fila indica que hay un inicio de sesión pendiente de revisar o una advertencia de seguridad activa. Consulta [Dispositivos vinculados](/docs/using/devices/android).

### Ajustes predeterminados de chat

**Valores predeterminados de chats** establece los valores iniciales del perfil para **Mensajes de grupo anchos**, **Contraer mensajes largos**, **Accesos directos en la cabecera del chat**, **Traducir mensajes automáticamente**, **Idioma de destino**, **Campo de mensaje**, **Leer mensajes en voz alta** y **Colores de las burbujas**. Debajo de cada opción, un icono de teléfono junto al valor indica que sigue el ajuste del dispositivo. Un icono de persona indica que el perfil tiene su propio valor. Toca una opción y elige **Predeterminado** para volver al ajuste del dispositivo o elige un valor para este perfil. Un recuento como **Personalizado en 2 chats** indica cuántos chats tienen un valor propio en **Configuración del chat**.

## Conversaciones

**Conversaciones** contiene **Carpetas**, **Acciones al deslizar**, **Campo de mensaje**, **Accesos directos en la cabecera del chat**, **Comportamiento de la tecla Intro**, **Emoji personalizados**, **Mensajes de grupo anchos**, **Contraer mensajes largos** y **Cambio rápido de cuenta**.

| Control | Efecto |
|---|---|
| Comportamiento de la tecla Intro | **Enviar mensaje** o **Nueva línea**. En un teclado físico, Mayús+Intro siempre inserta una nueva línea. |
| **Mensajes de grupo anchos** | Oculta las fotos de los remitentes junto a los mensajes de grupo que recibes para que las burbujas tengan más espacio. Los nombres de los remitentes siguen apareciendo dentro de los mensajes. |
| **Contraer mensajes largos** | Muestra una vista previa de los mensajes largos. |
| Cambio rápido de cuenta | Muestra tus otros perfiles junto a tu avatar para que puedas cambiar con un toque. |

### Campo de mensaje

**Campo de mensaje** se describe como «Accesos directos, orden y disposición». Define qué hacen los botones que están junto al cuadro de mensaje.

- **Disposición** es **Automática** o **Siempre expandido**.
- Cada lado tiene sus propios accesos directos. Usa **Mover antes**, **Mover después**, **Añadir acceso directo** y **Quitar acceso directo** para ordenarlos.
- Los accesos directos disponibles son Emojis, Pegar, Dictado, Traducir, Nota de voz, Cámara, Galería, Archivos, Ubicación, Persona, Contacto, Encuesta y Sticker. Ubicación envía tu posición una sola vez, como un enlace de mapa.
- **Nota de voz** define dónde se coloca el control de voz.
- **Restablecer valores predeterminados** restaura la disposición.

### Accesos directos en la cabecera del chat

**Accesos directos en la cabecera del chat** añade botones junto al nombre del chat, en la parte superior de cada chat. Al principio no hay ninguno activado. Marca cualquiera de **Buscar en el chat**, **Silenciar / activar sonido**, **Leer mensajes en voz alta**, **Mensajes temporales**, **Miembros** y **Añadir miembros**. La cabecera muestra tantos como quepan junto al nombre del chat, en el orden en que los marques.

Un botón aparece solo en los chats donde se aplica. **Miembros** se muestra en los grupos, **Mensajes temporales** y **Añadir miembros** se muestran donde tienes permiso para cambiarlos, y **Leer mensajes en voz alta** necesita un motor de voz en el dispositivo. Al silenciar, la app pregunta por cuánto tiempo, mientras que al activar el sonido se aplica de inmediato. Define aquí el valor predeterminado del dispositivo, o personalízalo por perfil en **Valores predeterminados de chats** y por chat en **Configuración del chat**.

### Emoji personalizados

Las imágenes que añadas aquí se convierten en emojis :shortcode: que puedes usar en mensajes y reacciones, y se guardan en este dispositivo.

1. Abre **Configuración > Conversaciones > Emoji personalizados** y toca **Elegir fotos** o **Elegir archivos** para seleccionar la imagen que quieres añadir.
2. Escribe un código corto formado por letras, números y el símbolo _ y toca **Guardar**. Si el código corto ya está en uso, la app avisa de que la imagen nueva reemplazará a la actual. Los emojis integrados tienen prioridad en sus propios códigos cortos.

La imagen debe ser PNG, GIF, WebP o JPEG y pesar 1 MB o menos. Cuando un mensaje, una respuesta o una reacción usa un emoji personalizado, la imagen se cifra y se sube a ese chat para que sus miembros puedan verla. Una edición envía solo el código corto. Al quitar un emoji, se elimina de este dispositivo, mientras que los mensajes que ya enviaste conservan la imagen que se subió con ellos. Un emoji marcado como **Solo visible, no se puede enviar** se puede tocar para quitarlo.

Los conjuntos de emojis pueden añadir muchos emojis a la vez. Cargar la vista previa de un conjunto o instalarlo comparte tu dirección IP con los servidores que alojan las imágenes. Usa **Instalar conjunto**, **Actualizar conjunto** y **Buscar actualización** para administrarlos.

### Acciones al deslizar

Las secciones **Mensajes** y **Conversaciones** tienen cada una una fila **Deslizar a la izquierda** y una fila **Deslizar a la derecha**. Izquierda y derecha describen la dirección en que se mueve el dedo, de modo que una elección explícita no cambia al cambiar el idioma de la app. **Predeterminado** sigue la dirección de respuesta de tu idioma, y la fila muestra la acción a la que equivale en ese momento, por ejemplo Predeterminado: Responder. Los deslizamientos en los chats están desactivados de forma predeterminada.

Las opciones son Predeterminado, Desactivado, Responder, Reaccionar, Reenviar, Silenciar / activar sonido, Fijar / desfijar y Leído / no leído. Cada fila de mensaje o de chat sigue decidiendo si la acción elegida se aplica a ella. **Desliza hacia abajo para mostrar las conversaciones sin leer** está activado de forma predeterminada. Cuando está activado, al deslizar hacia abajo en la lista de chats solo se muestran los chats sin leer, y **Mostrar todas** vuelve a la lista completa. **Voltear para mostrar el código QR** te permite inclinar el borde superior del teléfono hacia delante para mostrar tu código QR de perfil sin salir de un chat. **Restablecer valores predeterminados** restaura los valores predeterminados.

### Carpetas

<figure><a href="/docs/android/chat-folders.svg"><img src="/docs/android/chat-folders.svg" alt="Pantalla Carpetas con las carpetas No leídos, Archivado, Grupos y Trabajo, controles para reordenar, menús de fila y Restaurar carpetas predeterminadas." loading="lazy" width="360" height="505" /></a><figcaption class="type-small">Reordena, edita o añade carpetas. Restaurar carpetas predeterminadas recupera las carpetas integradas que falten. Selecciona la imagen para ampliarla.</figcaption></figure>

Las carpetas organizan tu lista de chats en grupos de chats, y al eliminar una carpeta tus chats se quedan donde están.

- **Nueva carpeta** crea una carpeta.
- **Subir** y **Bajar** cambian el orden de las carpetas.
- **Restaurar carpetas predeterminadas** vuelve a añadir las carpetas predeterminadas que falten (Conversaciones, No leídos, Archivado y Grupos) y conserva los cambios que hayas hecho en las carpetas que ya tienes.

### Editar una carpeta

| Campo | Efecto |
|---|---|
| Nombre de la carpeta, Descripción | Etiquetas de la carpeta. |
| Incluir todos los chats activos | Incluye todos los chats activos. |
| **Incluir chats siempre** / **Chats incluidos** | Los chats que añadas aquí permanecen en la carpeta aunque no cumplan las reglas. |
| **Chats excluidos** | Chats que quitaste de esta carpeta. Desmarca uno para volver a incluirlo. |
| **Filtros** | Los chats que cumplen las reglas se añaden automáticamente. Consulta los detalles más abajo. |
| Mostrar cuando esté vacía | Mantiene visible la carpeta cuando ningún chat coincide. |
| Ordenar chats por | Actividad más reciente, Nombre A–Z o No leídos primero. Las invitaciones y los chats fijados aparecen siempre primero, y los chats fijados conservan el orden que definiste. |
| Vista previa | Muestra qué chats coinciden antes de guardar. |
| Eliminar carpeta | Elimina la carpeta y conserva tus chats. |

Si sales con cambios sin guardar, la app pregunta si quieres **Descartar cambios** o **Seguir editando**. Si falla el guardado, tus ediciones se quedan en pantalla para que puedas intentarlo de nuevo.

**Filtros** permite filtrar por estado de lectura, menciones sin leer, personas (cualquiera, todas o excluidas), borradores, mensajes salientes pendientes, chats silenciados, archivados o aceptados, tipo de chat, texto en el título y chats fijados. También puedes añadir claves públicas como npub o en hexadecimal. Puedes agrupar condiciones con **Cumplir todos** o **Cumplir cualquiera**. **Excluir coincidencias (NO)** descarta los chats que coincidan con una condición o grupo. Un conjunto de reglas admite hasta cuatro niveles y 64 condiciones o grupos. Los filtros predefinidos incluyen **Todo leído** y **Menciones sin leer**. El primero solo indica que todos los mensajes se han leído y no indica si un agente ya terminó su trabajo.

Algunas carpetas usan reglas guardadas antiguas. En ellas, los chats que coinciden con cualquier persona o palabra clave también deben cumplir todas las categorías seleccionadas, y un chat eliminado que sigue coincidiendo vuelve a aparecer. Si no se puede leer un conjunto de reglas, la asignación automática se desactiva hasta que reemplaces las reglas. **Reemplazar reglas** conserva el nombre de la carpeta y los chats incluidos.

## Apariencia

**Apariencia** tiene las secciones **Tema y colores** y **Texto e idioma**, con **Fecha y hora** dentro de Texto e idioma, y una vista previa de legibilidad.

| Control | Opciones | Alcance y efecto |
|---|---|---|
| Tema | Predeterminado del sistema, Claro, Oscuro, AMOLED | Predeterminado del sistema sigue tu dispositivo. AMOLED usa fondos de negro puro con contornos de burbuja personalizables. |
| Color de acción | Un acento por tema | Se aplica al perfil activo y deja como están los fondos y las superficies neutras. Se oculta en AMOLED, donde los botones de acción son siempre blancos. **Restablecer valores predeterminados** deshace tu cambio. |
| **Colores de las burbujas** | **Tus mensajes**, **Otros mensajes** | Cambia los colores de las burbujas para el tema actual en este dispositivo. En AMOLED, los colores se aplican al contorno y el interior de las burbujas sigue siendo negro puro. Cada perfil puede elegir sus propios colores en **Valores predeterminados de chats** y cada chat en **Configuración del chat**. Si guardas **Predeterminado**, se quitan de todos los temas los colores elegidos aquí. |
| Fuente de la aplicación | Fuente del sistema y otras fuentes | Define la fuente de la app. |
| Tamaño de fuente | Pequeño, Predeterminado, Grande, Muy grande | Se aplica sobre el ajuste de tamaño de fuente de tu dispositivo. |
| Fecha y hora | Automático, Fecha, Hora; 12 horas o 24 horas | **Automático sigue el idioma de la app y tu región.** |

El selector de color tiene deslizadores de Tono, Saturación y Brillo, y un campo de Color hexadecimal que admite seis dígitos hexadecimales, por ejemplo 1D4ED8 después del signo #.

La vista previa de legibilidad muestra un texto de ejemplo. Sus interruptores de diseño de derecha a izquierda y de texto más grande solo cambian la vista previa, y **Restablecer vista previa** los borra.

<figure><a href="/docs/android/appearance.svg"><img src="/docs/android/appearance.svg" alt="Ajustes de Apariencia con Tema resaltado, y después Color de acción, Colores de las burbujas, Fuente de la aplicación, Tamaño de fuente, Fecha y hora y Vista previa de legibilidad." loading="lazy" width="1080" height="1740" /></a><figcaption class="type-small">Tema abre la elección entre Predeterminado del sistema, Claro, Oscuro o AMOLED. Selecciona la imagen para ampliarla.</figcaption></figure>

## Voz e idioma

**Voz e idioma** contiene **Idioma**, **Mensajes de voz**, **Leer en voz alta**, **Dictado** y **Traducir**.

### Idioma

**Idioma** cambia el idioma de White Noise en este dispositivo, y el cambio se aplica de inmediato. **Sistema** sigue el idioma definido en los ajustes de Android.

### Notas de voz

- **Enviar mensajes de voz al soltar después de mantener pulsado** está desactivado inicialmente. Si lo activas, la nota de voz que grabas al mantener pulsado el botón se envía en cuanto lo sueltas.
- **Transcribir automáticamente los mensajes de voz recibidos** muestra transcripciones de los mensajes de voz descargados mientras ves el chat. Necesita Offline Speech to Text, que transcribe en este dispositivo.

### Leer en voz alta

> **Privacidad:** Un motor de voz independiente puede enviar a su proveedor el texto descifrado de los mensajes. Para voz en el dispositivo, la app recomienda [RHVoice](https://f-droid.org/en/packages/com.github.olga_yakovleva.rhvoice.android/) o [eSpeak NG](https://f-droid.org/packages/com.reecedunn.espeak/).

1. Abre **Configuración > Voz e idioma > Leer en voz alta** y elige un **Motor**.
2. Elige una **Voz** sin conexión que esté instalada, o usa **Voz sin conexión automática**. **Abrir los ajustes de Android** te lleva a los ajustes de voz del sistema cuando necesitas configurar el motor.
3. Vuelve a una conversación, mantén pulsado un mensaje y elige **Leer en voz alta**. Consulta los [controles de reproducción](/docs/using/messages/android#read-a-message-aloud).

<figure><a href="/docs/android/read-aloud-settings.svg"><img src="/docs/android/read-aloud-settings.svg" alt="Valores predeterminados de lectura en voz alta, Hablar sobre contenido multimedia en reproducción y volumen de voz sobre contenido multimedia." loading="lazy" width="360" height="308" /></a><figcaption class="type-small">La lectura automática y las preferencias de mezcla de audio son controles independientes. Revísalos antes de activar la lectura de forma predeterminada. Selecciona la imagen para ampliarla.</figcaption></figure>

**Leer en voz alta** tiene estos controles.

| Control | Efecto |
|---|---|
| Motor | El motor de voz instalado, con la etiqueta **Motor en el dispositivo** o **Puede usar voz en red**. |
| Voz | **Voz sin conexión automática** usa la mejor voz sin conexión instalada para el idioma del mensaje. Puedes seleccionar una voz cuando está instalada y funciona sin conexión. Si tu voz guardada no está disponible, la app te indica qué voz usa en su lugar. |
| Velocidad de voz | **Sistema** sigue el ajuste de tu dispositivo. También puedes elegir un valor predefinido o elegir **Personalizada** e introducir una velocidad de 0,1× a 10,0×. |
| Leer mensajes en voz alta por defecto | Cuando se abre un chat, los mensajes sin leer se leen en voz alta, salvo que los **Valores predeterminados de chats** de tu perfil o la **Configuración del chat** de ese chat lo sobrescriban. |
| Hablar sobre contenido multimedia en reproducción | La voz se reproduce sobre otro audio que esté sonando. |
| Volumen de voz sobre contenido multimedia | Disponible solo mientras **Hablar sobre contenido multimedia en reproducción** está activado. Bajo, Medio o Alto: 35, 60 u 85 por ciento del volumen del motor de voz. |
| Actualizar | Vuelve a buscar motores y voces. |

### Traducir

Usa [Traducir mensajes](/docs/settings/android/translation) para instalar Offline Translator, elegir idiomas y administrar la traducción automática.

### Dictado

Usa [Dictar texto](/docs/settings/android/dictation) para configurar un proveedor de voz y elegir cómo entra en tu borrador el texto reconocido.

## Notificaciones

Si el permiso de notificaciones está desactivado, toca **Permitir notificaciones**. También puedes activar las notificaciones en los ajustes de Android.

- **Entrega y batería** permite elegir entre **Notificaciones push** y **Notificaciones** (entrega local). Las notificaciones push usan los servidores de Google (Firebase Cloud Messaging) para activar brevemente White Noise, que después comprueba de forma segura si hay mensajes. La entrega local mantiene abierta una conexión persistente mientras las notificaciones están activadas. La política de batería (Optimizada, Sin restricciones, Restringida o No disponible) puede retrasar la entrega con cualquiera de las dos opciones. Las notificaciones push no están disponibles cuando la compilación no tiene servidor de push, cuando Firebase no está configurado o no puede iniciarse, y en dispositivos sin servicios de Google Play compatibles.
- **Sonidos y vibración** reproduce una vista previa de los tonos **White Noise Ding** y **White Noise Pulse** y tiene **Añadir a los sonidos de Android**. Elige el sonido de cada categoría en Android. **Silencio durante pódcasts** empieza desactivado en las instalaciones nuevas, y se conserva la elección que guardes. Cuando está activado, los mensajes llegan en silencio mientras suena un pódcast o un audiolibro. Las menciones siguen avisándote.
- **Perfiles de notificación** pausa las notificaciones según un horario o durante un tiempo, con las excepciones, chats y personas que elijas. Consulta [Notificaciones](/docs/using/notifications/android#notification-profiles).
- **Categorías de notificaciones** son mensajes directos, mensajes de grupo, menciones, reacciones, respuestas de agentes, tareas completadas por agentes, invitaciones, cambios de miembros del grupo, actualizaciones de la aplicación, inicios de sesión por revisar y seguridad de la cuenta. Android controla el sonido, la vibración y la importancia de cada categoría. **Ajustes de notificaciones de Android** abre los ajustes.

Las vistas previas de mensajes y las demás opciones de notificación se explican en [Notificaciones](/docs/using/notifications/android).

## Privacidad y seguridad

**Privacidad y seguridad** tiene estos controles.

| Control | Efecto |
|---|---|
| Seguridad de pantalla | Bloquea las capturas de pantalla y las vistas previas en Recientes. Desactívala para permitir capturas de pantalla. |
| Teclado de incógnito | Pide a tu teclado que no aprenda de lo que escribes. Algunos teclados lo ignoran, así que no se puede garantizar. |
| **Borrar al desvincular** | Si otro de tus dispositivos desvincula este, borra los chats, los archivos multimedia y las claves de ese perfil en cuanto este dispositivo recibe el aviso de desvinculación. Si está apagado o sin conexión, conserva los datos hasta la próxima vez que se conecte. |
| Requerir autenticación del dispositivo | Pide el bloqueo de pantalla de tu dispositivo cuando vuelves a White Noise. Configura antes un bloqueo de pantalla con **Abrir los ajustes de seguridad de Android**. |
| Bloqueo automático | Define cuánto tiempo puede permanecer White Noise en segundo plano antes de volver a pedir el bloqueo de pantalla, desde inmediatamente hasta 15 minutos. |
| Personas bloqueadas | Muestra las personas que bloqueaste. Allí puedes desbloquearlas. |
| Mensajes temporales predeterminados | Se aplica a los chats y grupos nuevos que inicia este perfil. Las conversaciones existentes conservan su ajuste, y puedes cambiar cada una más adelante. |
| Diagnóstico y mejoras | Uso compartido opcional de datos de uso y de registros técnicos. Consulta [Diagnósticos de Android](/docs/settings/android/diagnostics). |

**Seguridad de pantalla**, **Teclado de incógnito**, **Borrar al desvincular** y la autenticación del dispositivo se aplican al dispositivo. Consulta [Privacidad](/docs/using/privacy/android).

## Datos y almacenamiento

**Datos y almacenamiento** controla las copias del historial, las descargas, la calidad de los archivos multimedia que envías y el espacio que ocupan los archivos adjuntos en este dispositivo. También contiene **Modo de ahorro de datos** y **Borrar todos los datos de la app**.

### Copias de seguridad del historial

**Copias del historial** guarda el historial cifrado de los chats en servidores de archivos en línea (Blossom). Tus relés guardan un registro cifrado que la aplicación usa para encontrar las copias. Solo puedes recuperar mensajes en los chats en los que participa este dispositivo.

1. Abre **Configuración** > **Datos y almacenamiento** > **Copias del historial** y activa **Copias**.
2. Asegúrate de que nadie pueda ver tu pantalla, toca **Mostrar** y anota tus palabras de recuperación. Las necesitarás para restaurar una copia. Guárdalas en un lugar seguro y toca **Ya las guardé**.
3. Introduce las dos palabras que te pide la aplicación para confirmar.

El dispositivo que activó las copias guarda una aproximadamente una vez al día mientras se carga y está conectado a Wi-Fi. Para restaurar, primero incorpora el dispositivo nuevo a tus chats. Luego introduce todas tus palabras de recuperación y toca **Restaurar historial**. **Obtener nuevas palabras de recuperación** hace que las copias futuras usen palabras nuevas. Las copias anteriores siguen necesitando las palabras antiguas. **Desactivar copias** impide que se creen nuevas copias. Las que ya guardaste siguen en línea. Si la pantalla dice **Esta versión de White Noise aún no puede crear ni restaurar copias del historial.**, las copias aún no están disponibles para tu perfil.

### Administrar almacenamiento

**Administrar almacenamiento** muestra cuánto espacio usa cada tipo de datos y tiene una sección **Liberar espacio**.

- **Adjuntos más grandes** enumera los archivos más grandes para que puedas eliminarlos.
- **Eliminar adjuntos antiguos** elimina los adjuntos con más de 1 semana, 1 mes, 3 meses, 6 meses o 1 año.
- **Borrar fotos y archivos temporales** elimina las copias en caché.
- **Conservar multimedia** (en **Limpieza automática**) es **Siempre**, **1 año**, **6 meses** o **30 días**. Si eliges un periodo más corto, antes se te pide que lo confirmes.
- **Guardar documentos en** elige dónde se guardan los documentos: **Descargas**, **Elegir carpeta…** o **Preguntar cada vez**.
- Cada chat tiene **Eliminar todos los adjuntos**. Un adjunto compartido en varios chats cuenta en cada uno.

Los adjuntos eliminados siguen en sus mensajes, y puedes volver a descargarlos mientras la copia del remitente siga disponible.

### Descargas y multimedia

Las **Descargas automáticas** te permiten definir una regla distinta para cada tipo de contenido: Fotos, Audio, Vídeos y Archivos. Cada regla abarca Wi-Fi, Datos móviles, Itinerancia y Red de uso medido, o puedes elegir Nunca. Una descarga empieza solo si todas las reglas de red que se aplican la permiten, y siempre puedes descargar el contenido tú mismo.

- **Descargas automáticas de** tiene las opciones **Todos los remitentes** y **Solo personas de confianza**. Con **Solo personas de confianza**, los archivos adjuntos solo se descargan automáticamente si vienen de personas que están en **Gestionar personas de confianza**. Esa lista es privada para el perfil, se queda en el dispositivo y nunca se publica. Si está vacía, se bloquean todas las descargas automáticas. Marcar a alguien como persona de confianza permite que sus adjuntos se descarguen automáticamente y no verifica su identidad.
- **Cola de descargas**: **Detener descargas automáticas** borra las descargas automáticas en espera de este perfil, mientras que las descargas activas y las que iniciaste tú siguen adelante. **Reanudar descargas automáticas** las vuelve a activar.
- **Restablecer ajustes de descarga** restaura la regla predeterminada de cada tipo de contenido.
- **Vistas previas de imágenes en el chat** está desactivado de forma predeterminada. Cuando está activado, los enlaces JPEG directos de Blossom en un chat muestran una vista previa de la imagen. Cargar una vista previa puede revelar tu dirección IP al servidor de la imagen. Cuando está desactivado, el enlace sigue siendo un enlace normal.
- **Cargar GIFs remotos automáticamente** está desactivado inicialmente. Cargar un GIF comparte tu dirección IP y el GIF solicitado con GIPHY. Si la opción está desactivada, toca un GIF para cargarlo.
- **Calidad del contenido** del contenido enviado: Baja (unos 150 KB por foto), Estándar (unos 500 KB), Alta (unos 1,5 MB) o **Sin modificar**. La calidad se aplica a las fotos, los mensajes de voz nuevos y los videos grabados con la cámara de White Noise.

A las fotos siempre se les quitan los datos de ubicación y del dispositivo, incluso con **Sin modificar**. A los vídeos se les quitan las etiquetas del archivo, y el audio importado se envía sin cambios. Consulta [Multimedia](/docs/using/media/android).

**Modo de ahorro de datos** pausa la descarga automática de contenido multimedia, limita a **Baja** la calidad de las fotos, los mensajes de voz y los videos de la cámara que envías, impide que se carguen fotos de perfil en segundo plano y pospone las comprobaciones automáticas de actualizaciones. Al desactivarlo, se restablecen los ajustes de descarga y calidad que tenías guardados.

### Borra todos los datos de la aplicación

> **Advertencia:** esta acción elimina de forma permanente todos los perfiles de este dispositivo junto con sus chats, mensajes, archivos multimedia y claves guardadas. También elimina de los relés sus claves de invitación y borra los ajustes, borradores, notificaciones, accesos directos y contenido de los widgets de White Noise. Los archivos que guardaste en el teléfono se conservan. Haz primero una copia de seguridad de la clave privada de cada perfil y confirma un método de descifrado local que funcione para cualquier copia de seguridad cifrada `ncryptsec1`; consulta [Importar una copia de seguridad cifrada](/docs/settings/identity#encrypted-backup-import). Si el borrado no termina por completo, pueden quedar algunos datos locales en el dispositivo.

Toca **Borrar todos los datos de la app**, revisa la lista y escribe **ERASE** para confirmar. Si la autenticación del dispositivo está activada, la aplicación te pide primero que desbloquees la pantalla. White Noise se cierra al terminar y la próxima vez que lo abras mostrará la pantalla de bienvenida.

## Agentes de IA

Usa **Agentes de IA** para conectar un asistente que se ejecuta en una computadora o servidor que controlas. Cada agente tiene su propia cuenta. Puedes hablar con él como en cualquier otro chat cifrado de extremo a extremo. **Funciona con** muestra los programas de agentes compatibles con la configuración, como Claude Code, Codex, Cursor y OpenCode.

1. Toca **Copiar instrucción de configuración**. No se copia nada hasta que lo tocas.
2. Pega las instrucciones en el agente de tu computadora. Solo comparten tu clave pública y le piden al agente que explique su plan y espere tu aprobación antes de hacer cambios. Úsalas solo con un agente de confianza.
3. Cuando el agente muestre su clave pública o enlace de perfil, toca **Revisar la llave del agente**, pégalo y toca **Comprobar llave**. Compara la clave con la que muestra el agente y toca **Abrir perfil** para iniciar un chat. **Copiar clave pública** copia la tuya.

**Leer la guía de configuración** abre las instrucciones de configuración en tu navegador. Usa un grupo distinto para cada proyecto. Consulta [Chatea con agentes de IA](/docs/using/agents/android).

## Ayuda y soporte

| Fila | Efecto |
|---|---|
| **Conoce White Noise** | Un recorrido breve por la aplicación, con temas que van de cómo encontrar personas y grupos a privacidad y agentes de IA. El chat de práctica no envía nada. |
| Ayuda > Informar de un error | Abre una pantalla de revisión. No se adjunta nada, y las incidencias de GitHub son públicas, así que revisa lo que añades. Toca **Abrir GitHub** para abrir el formulario de la incidencia en tu navegador. Consulta [Informar de un problema](/docs/troubleshooting/report-problem#android-bug-report-screen). |
| Ayuda > Acerca de y licencias | Muestra la versión, la compilación y la versión de MarmotKit, las licencias de código abierto y la política de privacidad. |
| **Habla con el equipo de White Noise** | Abre **Soporte de White Noise**, donde **Iniciar chat** inicia un chat con el equipo de soporte desde tu perfil activo o abre el que ya tienes. La opción solo aparece mientras hay un perfil activo, y el perfil necesita un relé de recepción publicado. Si le falta, toca **Abrir relés**. |
| Donar | Abre la página de donaciones en tu navegador. Donar es opcional, y la app no envía ningún dato a esa página. |
| Herramientas de desarrollo | Consulta más abajo. |

## Herramientas de desarrollo

Las **Herramientas de desarrollo** son solo para desarrollo y pruebas, porque pueden exponer información técnica y cambiar el comportamiento de la app. Abre **Configuración > Ayuda y soporte > Herramientas de desarrollo**. Para mostrar la fila **Desarrollador** en **Acerca de y licencias**, toca **Versión** siete veces. La app confirma que las herramientas están desbloqueadas.

- **Modo desarrollador** es un interruptor. Al activarlo aparecen **Grupos en cuarentena**, **Streaming debug**, **Diagnóstico** y **Review environment**.
- **Gestión de paquetes de llaves** se muestra siempre. Enumera tus claves de invitación publicadas. Consulta [Identidad y claves](/docs/settings/identity).
- **Grupos en cuarentena** enumera los grupos que no se pudieron cargar de forma segura. **Reintentar recuperación** conserva tu historial y deja sin cambios tu pertenencia al grupo.
- **Streaming debug** muestra eventos de flujo de agentes y de señalización MLS dentro de las conversaciones.
- **Diagnóstico** muestra el estado de los relés y detalles internos de MLS. Consulta [Diagnósticos de Android](/docs/settings/android/diagnostics).
- **Review environment** crea un chat de prueba con un segundo perfil. Al crearlo, se añade ese perfil y se publican en tus relés eventos reales de perfil, paquete de claves, grupo y mensaje. **Clear saved demo setup** borra solo el registro guardado y conserva el perfil, el chat y los eventos publicados.
