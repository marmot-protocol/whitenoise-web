# Contenido multimedia y descargas

Envía fotos, vídeos, archivos y mensajes de voz, mira lo que recibes y elige qué se descarga automáticamente y cuánto tiempo se conserva en este dispositivo.

## Antes de compartir

- A las fotos siempre se les quitan los datos de ubicación y del dispositivo, incluso con la calidad **Sin modificar**.
- Antes de adjuntar un video, White Noise le quita los datos privados, como la ubicación. Si no puede, no adjunta el video y muestra «No se pudieron quitar los datos privados, como la ubicación, de este vídeo, así que no se adjuntó». Lo mismo se aplica a los archivos de vídeo.
- Las fotos y los videos de tu galería se envían con nombres de archivo aleatorios. Los que seleccionas en **Archivos** conservan su nombre.
- Antes de enviar un PDF, White Noise elimina metadatos como el autor, las fechas y las aplicaciones que crearon el archivo. Si el PDF está firmado, protegido con contraseña o White Noise no puede eliminar los metadatos de forma segura, el archivo conserva los metadatos y White Noise te pregunta antes de enviarlo. Consulta [Metadatos de PDF](#pdf-metadata).
- Los demás archivos, incluido el audio importado, se envían sin cambios, junto con cualquier dato de ubicación o del dispositivo que contengan.
- **Compartir** y **Abrir en otra aplicación** entregan a esa app el contenido que elijas.
- Los GIF marcados **via GIPHY** se cargan desde GIPHY, que ve tu dirección IP. Se cargan cuando los tocas o automáticamente si **Cargar GIFs remotos automáticamente** está activado.
- **Buscar GIF** envía tu búsqueda, el idioma que tienes configurado y tu dirección IP a GIPHY. Los teléfonos de quienes reciben el GIF pueden cargarlo automáticamente desde GIPHY y compartir su dirección IP.

## Enviar adjuntos desde el cuadro de escritura

<figure><a href="/docs/android/attachment-menu.svg"><img src="/docs/android/attachment-menu.svg" alt="Menú de adjuntos con Cámara, Fotos y vídeos, Archivos, Ubicación, Contacto, Contacto del dispositivo y Crear encuesta." loading="lazy" width="208" height="390" /></a><figcaption class="type-small">Añadir adjunto abre opciones para contenido multimedia, archivos, ubicación y contactos, además de Crear encuesta. Selecciona la imagen para ampliarla.</figcaption></figure>

1. En el cuadro de mensaje, toca **Añadir adjunto**. Elige **Cámara** para tomar una foto o grabar un video, o selecciona contenido existente de **Fotos y vídeos** o **Archivos**. En la cámara, elige **Foto** o **Vídeo**, y luego toca **Hacer foto** o **Empezar a grabar**. Si el acceso al micrófono está desactivado, los videos se graban sin sonido.
2. Revisa la vista previa, donde puedes:
   - Escribir un comentario en **Añadir un comentario…** si quieres acompañar el contenido con texto.
   - Tocar **Añadir más** para elegir desde **Fototeca** o **Documento**.
   - Marcar cada elemento como **Incluido** o **Excluido**, y comprobar su **Posición de envío**.
   - Reproducir un video con **Reproducir**, **Retroceder 10 segundos**, **Avanzar 10 segundos**, **Velocidad de reproducción** y **Silenciar**.
   - Toca **Listo** para conservar los elementos en el cuadro de mensaje sin enviarlos. Cada elemento tiene su propio botón para quitarlo.
   - Tocar un archivo PDF, HTML, Markdown o de texto para leerlo antes de enviarlo. Esta vista previa no tiene acciones de compartir ni de guardar, y se cierra cuando quitas o envías el archivo.
3. Toca **Enviar mensaje** y observa cómo el progreso pasa de **Preparando** y **Cifrando** a **Subiendo**. Si ves **Error al subir**, toca **Reintentar**.

Un envío admite hasta 100 elementos. Los que superen los 100 se dejan fuera, y White Noise te dice cuántos no cupieron. Las selecciones grandes se envían como varios mensajes de hasta 10 elementos cada uno. Si no se puede preparar un elemento, no se envía y White Noise indica cuántos se omitieron.

### Metadatos de PDF

Cuando adjuntas un PDF, el cuadro de mensaje muestra la primera página, el número de páginas y qué pasa con los metadatos.

- **Metadatos eliminados** o **Metadatos eliminados al enviar**: se eliminan antes de enviarlo.
- **Se envía con metadatos**: elegiste conservarlos.
- **Firmado: conserva metadatos**, **Protegido: conserva metadatos** o **No se pueden quitar metadatos**: White Noise no puede eliminarlos.

Si un PDF conserva sus metadatos, cualquier persona en el chat puede ver datos como el autor, las aplicaciones que lo crearon y cuándo se creó o modificó. Para conservarlos, abre **Opciones de metadatos del PDF** en la tarjeta y elige **Conservar metadatos**. Cuando envías un PDF cuyos metadatos no se pueden eliminar, White Noise pregunta **¿Enviar con metadatos?**. Toca **Enviar tal cual** o **Cancelar** para mantener el PDF en el cuadro de mensaje.

Si reenvías un PDF o lo compartes con White Noise, no se envía cuando no se pueden eliminar los metadatos. Para decidir si quieres enviarlo tal como está, usa el cuadro de mensaje.

### Envía un GIF

Las búsquedas de GIF pasan por GIPHY. Revisa primero las indicaciones sobre GIPHY en [Antes de compartir](#before-you-share). Luego elige **Buscar GIF** en **Añadir adjunto** o en la barra del cuadro de mensaje, y selecciona un GIF para enviarlo.

### Edición de fotos

En la vista previa, toca **Editar foto** para abrir el editor:

- **Recortar**: arrastra los tiradores, o elige **Libre**, **Original**, **1:1**, **4:3**, **3:4**, **16:9** o **9:16**. **Ajustar el recorte** define los bordes con precisión.
- **Girar 90 grados a la derecha**.
- **Dibujar**: elige un color y un tamaño. **Borrar** elimina solo los trazos de dibujo. Los dibujos tienen un límite («Se alcanzó el límite de dibujo. Deshaz o restablece para continuar.»), y un trazo largo puede simplificarse.
- **Deshacer** y **Rehacer** recorren tus ediciones, mientras que **Restablecer** empieza de nuevo.
- **Calidad de salida**: **Baja**, **Estándar**, **Alta** u **Original**. Una foto editada con la calidad **Original** se envía con **Alta**. La imagen original se conserva para que puedas volver a editarla.

Toca **Guardar** cuando termines. Si cierras el editor con cambios sin guardar, se te pregunta **¿Descartar los cambios?**, y **Seguir editando** te permite continuar. Si falla el guardado, el adjunto anterior queda sin cambios. Si ves **Esta imagen no se puede editar de forma segura.**, envía la foto sin editarla.

## Mensajes de voz

<figure><a href="/docs/android/composer-voice.svg"><img src="/docs/android/composer-voice.svg" alt="Cuadro de escritura con un campo Mensaje, un micrófono para dictar y un control de forma de onda aparte para mensajes de voz." loading="lazy" width="320" height="60" /></a><figcaption class="type-small">Toca el micrófono para dictar texto; mantén pulsado el control de forma de onda para grabar un mensaje de voz. Selecciona la imagen para ampliarla.</figcaption></figure>

Los mensajes de voz envían audio, mientras que **Dictar texto** envía texto (consulta [Mensajes](/docs/using/messages/android)). Una grabación se detiene a los cinco minutos, y White Noise te avisa 30 segundos antes.

1. Mantén pulsado **Mantén pulsado para grabar** para empezar a grabar. Si la grabación es demasiado corta para conservarla, White Noise muestra **Mantén más tiempo para grabar**.
2. Suelta el botón para revisar, desliza el dedo fuera del botón para cancelar o deslízalo hacia arriba para bloquear la grabación y continuar sin mantenerlo pulsado. Un toque rápido o la opción **Nota de voz** en el menú **Añadir adjunto** también inicia una grabación bloqueada. Cuando veas **Bloqueado**, puedes usar **Pausar grabación** y **Reanudar**. Cuando termines, toca **Detener grabación**.
3. En **Revisar mensaje de voz**, toca **Reproducir mensaje de voz** para escucharlo, y luego toca **Enviar mensaje** o **Volver a grabar**, o toca **Descartar** para eliminar la grabación.

**Descartar** elimina la grabación. White Noise pregunta primero **¿Descartar mensaje de voz?**. Para enviar una grabación en cuanto sueltes el botón, consulta [Notas de voz](/docs/settings/android#voice-notes).

La grabación continúa si sales del chat y los controles permanecen en la pantalla. La lista de chats marca los chats con una grabación en curso o un mensaje de voz sin enviar. Solo puedes grabar uno a la vez.

Cuando otra app esté usando el micrófono, ciérrala allí e inténtalo de nuevo. Una interrupción que detiene la grabación aun así deja el audio capturado para que lo revises antes de enviarlo. **Grabación no disponible** significa que no se pudo restaurar la toma, así que toca **Volver a grabar**.

### Transcribir un mensaje de voz recibido

Toca **Transcribir** junto a un mensaje de voz descargado de otra persona o elige esa opción en las acciones del mensaje. Offline Speech to Text procesa la grabación en tu dispositivo. Necesita Android 13 o posterior y Offline Speech to Text 0.21.0 o posterior con un modelo de voz configurado. Si la aplicación no está instalada, toca **Obtener Offline Speech to Text**.

La transcripción aparece debajo del mensaje de voz con la etiqueta **Transcripción generada · no es el texto del remitente**. Puede contener errores. Toca **Transcribir** de nuevo para ocultarla. Se borra al salir de White Noise y no se guarda con el mensaje. White Noise no graba desde el micrófono ni envía un mensaje. Para transcribir automáticamente todos los mensajes de voz descargados, consulta [Notas de voz](/docs/settings/android#voice-notes).

## Ver y guardar el contenido recibido

- Toca **Toca para descargar** en el contenido que aún no se ha descargado y luego tócalo para abrirlo. El visor de pantalla completa muestra **Contenido multimedia 1 de 3** y ofrece **Guardar**, **Compartir**, **Reenviar mensaje**, **Ir al mensaje** y **Más opciones**. Los administradores del grupo también pueden ver **Establecer como foto del grupo**.
- Fotos: usa **Ampliar**, **Reducir**, **Ajustar imagen** o **Tamaño real (1:1)**. **Mostrar u ocultar controles** muestra u oculta la barra de herramientas.
- Mensajes de voz: **Reproducir mensaje de voz**, con velocidad de reproducción ajustable.
- Archivos: toca **Abrir**. White Noise no puede comprobar qué hace otra aplicación con un archivo, por lo que pregunta **¿Abrir en otra aplicación?** y muestra el tipo de archivo. Toca **Abrir** solo si confías en el archivo. Si ves **Ninguna app instalada para abrir este archivo**, guarda el archivo. Los archivos de texto se abren en un lector con **Leer en voz alta**, **Copiar texto**, **Guardar** y **Abrir en otra aplicación**.
- Los archivos PDF y HTML se abren en el lector propio de White Noise. Toca **Compartir**, o abre **Más opciones** para **Guardar** y **Abrir en otra aplicación**. Pellizca o toca dos veces una página de un PDF para ampliarla. El HTML se abre en **Vista**, sin imágenes, estilos ni contenido incrustado, y **Código fuente** muestra el código del archivo. Un enlace del archivo pide confirmación antes de abrirse. Si un archivo no se puede previsualizar, toca **Reintentar** o **Abrir en otra aplicación**.
- **Demasiado grande para la vista previa**: guarda o comparte el archivo para verlo en otra app.
- Las fotos y videos que guardas van a tu galería. Los documentos se guardan en **Download/White Noise**, a menos que cambies **Guardar documentos en** en **Configuración** > **Datos y almacenamiento** > **Administrar almacenamiento** a **Descargas**, **Elegir carpeta…** o **Preguntar cada vez**.
- Archivos APK: instálalos solo si proceden de una fuente de confianza. Una aplicación instalada puede acceder al dispositivo y a tus datos, así que al tocar un APK aparece **¿Instalar una app de este chat?**. Toca **Continuar** para seguir. Si ves **Esta versión no puede instalar archivos APK adjuntos.**, guarda el archivo y ábrelo con un instalador de confianza.

## Explorar el contenido compartido

Abre los detalles de un chat y busca **Compartido en el chat**. Solo aparecen las categorías que se compartieron en ese chat: **Fotos y vídeos**, **Enlaces**, **Documentos** y **Voz**. Para filtrar las fotos y videos, elige **Todos**, **Imágenes** o **Vídeos**.

<figure><a href="/docs/android/shared-media-entry.svg"><img src="/docs/android/shared-media-entry.svg" alt="Categorías de Compartido en el chat para fotos y vídeos, enlaces, documentos y voz." loading="lazy" width="360" height="355" /></a><figcaption class="type-small">Abre una categoría de contenido compartido desde los detalles de la conversación. Solo aparecen las categorías que se compartieron en este chat. Selecciona la imagen para ampliarla.</figcaption></figure>

Solo se muestran los mensajes que ya están cargados en este chat. Usa **Cargar más** para explorar adjuntos más antiguos cuando se ofrezca, o **Reintentar** después de un fallo de carga. Un resultado parcial o en carga significa que puede quedar más historial, y **Fin del historial local de adjuntos** significa que no hay nada más en este dispositivo. Abre un elemento para verlo o reproducirlo, o toca **Ir al mensaje** para saltar a él. Abrir un enlace externo contacta con ese sitio.

En **Fotos y vídeos**, toca **Ir a una fecha** para ir a un día con contenido multimedia. Para compartir varias fotos, mantén pulsada una para empezar a seleccionar, toca las demás y luego toca **Compartir fotos seleccionadas**. No puedes seleccionar videos.

## Buscar archivos y contenido en todos los chats

<figure><a href="/docs/android/search.svg"><img src="/docs/android/search.svg" alt="Búsqueda de chats con las opciones Míos, Todo, Fotos y vídeos y Archivos resaltadas, y Audio cortado en el borde." loading="lazy" width="1080" height="290" /></a><figcaption class="type-small">Los modos de búsqueda están bajo la barra de búsqueda. Desplaza la fila hacia un lado para ver Todos los adjuntos. Selecciona la imagen para ampliarla.</figcaption></figure>

En la lista de chats, abre la búsqueda y elige un modo bajo la barra de búsqueda: **Fotos y vídeos**, **Archivos**, **Audio** o **Todos los adjuntos**. Cada resultado muestra quién lo envió y el chat del que procede. Elige **Todo** para volver a la búsqueda de mensajes. Estos modos muestran solo adjuntos, así que algunos otros filtros no se pueden combinar con ellos («Estos filtros no se pueden usar para explorar archivos y contenido multimedia»).

## Controles de descarga

Mientras una descarga está en curso, toca **Cancelar descarga**. Después de **Descarga cancelada. Toca para descargar de nuevo** o **Toca para reintentar**, vuelve a tocar el elemento. Las etiquetas **En cola para descargar** y **Descarga pausada** dependen de tus ajustes de Datos y almacenamiento, igual que **Descarga bloqueada por la política**. Tocar un elemento lo descarga aunque las descargas automáticas estén desactivadas, siempre que la copia del remitente siga disponible.

Las tarjetas de archivos usan etiquetas cortas, como **En cola**, **En pausa**, **Reintentando**, **Eliminado** o **No disponible**. **El remitente no está en personas de confianza. Descargar una vez.** significa que las descargas automáticas están limitadas a personas de confianza. Toca **Descargar una vez** para obtener ese archivo adjunto. Las descargas automáticas también esperan si la batería tiene poca carga o está activo el ahorro de batería. En una conexión de uso medido, esperan si está activado el ahorro de datos.

## Ajustes de Datos y almacenamiento

<figure><a href="/docs/android/data-storage.svg"><img src="/docs/android/data-storage.svg" alt="Ajustes de Datos y almacenamiento con las descargas automáticas de Fotos, Vídeos, Audio y Archivos resaltadas." loading="lazy" width="1080" height="1970" /></a><figcaption class="type-small">Elige las redes permitidas para cada tipo de contenido. Los valores mostrados son los ajustes de un perfil. Selecciona la imagen para ampliarla.</figcaption></figure>

Abre **Configuración** y luego **Datos y almacenamiento**.

- **Descargas automáticas**: para **Fotos**, **Audio**, **Vídeos** y **Archivos**, elige qué redes se permiten (**Wi-Fi**, **Datos móviles**, **Itinerancia** o **Red de uso medido**) y toca **Listo**. Una descarga empieza automáticamente solo si todas las reglas que coinciden con tu conexión lo permiten. **Restablecer ajustes de descarga** restaura el valor predeterminado de cada tipo de contenido.
- **Cola de descargas**: **Detener descargas automáticas** vacía las descargas automáticas en espera de este perfil, mientras que las descargas activas y manuales continúan. **Reanudar descargas automáticas** reanuda la cola.
- **Descargas automáticas de**: **Todos los remitentes** o **Solo personas de confianza**. Consulta [Descargas y multimedia](/docs/settings/android#downloads-and-media).
- **Contenido enviado**: **Calidad del contenido** se aplica a las fotos y los mensajes de voz nuevos y a los videos grabados con la cámara de White Noise. Los demás videos y archivos de audio nunca se vuelven a codificar. Los tamaños de foto son **Baja** (unos 150 KB), **Estándar** (unos 500 KB), **Alta** (unos 1,5 MB) y **Sin modificar** (resolución completa, archivos más grandes).
- **Vistas previas de imágenes en el chat** y **Cargar GIFs remotos automáticamente** están desactivados inicialmente. Al activarlas, el servidor de imágenes o GIPHY pueden ver tu dirección IP.
- **Modo de ahorro de datos** pausa las descargas automáticas, envía archivos más pequeños y omite la carga anticipada en segundo plano.

## Liberar espacio en este dispositivo

<figure><a href="/docs/android/manage-storage.svg"><img src="/docs/android/manage-storage.svg" alt="Administrar almacenamiento con 2,4 GB usados, divididos en adjuntos, mensajes y datos de chat, espacio de base de datos sin usar, fotos de perfil y de grupo y archivos temporales, luego las opciones de Liberar espacio y Conservar multimedia en Siempre." loading="lazy" width="360" height="930" /></a><figcaption class="type-small">Administrar almacenamiento muestra lo que usa este perfil en este dispositivo y dónde liberar espacio. Los tamaños mostrados son ejemplos. Selecciona la imagen para ampliarla.</figcaption></figure>

Quitar adjuntos los elimina solo de este dispositivo. Los mensajes permanecen en sus chats, y puedes volver a descargar un adjunto solo mientras la copia del remitente siga disponible. Si ya no está, no se puede recuperar.

Abre **Configuración**, luego **Datos y almacenamiento** y **Administrar almacenamiento**. Verás cuánto espacio usa el perfil en el dispositivo, dividido en **Adjuntos**, **Mensajes y datos de chat**, **Espacio de base de datos sin usar**, **Fotos de perfil y de grupo** y **Archivos temporales**. Todos los perfiles del dispositivo comparten los archivos temporales. Toca un segmento de la barra de uso o una categoría para ver su tamaño y qué proporción del total ocupa.

En **Liberar espacio**:

- **Adjuntos más grandes**: elige un chat, selecciona los archivos adjuntos en orden de mayor a menor y toca **Eliminar**. Toca un archivo para abrirlo y revisarlo primero. Para seleccionarlo, toca su casilla o mantenlo pulsado. Un archivo adjunto compartido en varios chats cuenta en cada uno. En un chat, **Eliminar todos los adjuntos** elimina todos los archivos adjuntos de ese chat.
- **Eliminar adjuntos antiguos**: elige **Más de 1 semana**, **1 mes**, **3 meses**, **6 meses** o **1 año**, y confirma. Esto se aplica a todos los chats.
- **Borrar fotos y archivos temporales**: libera espacio de la caché. Las fotos se vuelven a descargar cuando las necesitas.

En **Limpieza automática**, toca **Conservar multimedia** y elige **30 días**, **6 meses**, **1 año** o **Siempre**. Los archivos adjuntos se quitan de este dispositivo si ya superaron ese plazo o cuando lo superen. Si vuelves a descargar uno, se conserva durante el plazo completo.

## Relacionado

- [Mensajes](/docs/using/messages/android)
- [Contenido multimedia y descargas en iOS](/docs/using/media/ios)
