# Contenido multimedia y descargas

Envía fotos, vídeos, archivos y mensajes de voz, mira lo que recibes y elige qué se descarga automáticamente y cuánto tiempo se conserva en este dispositivo.

## Antes de compartir

- A las fotos siempre se les quitan los datos de ubicación y del dispositivo, incluso con la calidad **Original**.
- Antes de adjuntar un video, White Noise le quita los datos privados, como la ubicación. Si no puede, no adjunta el video y muestra «No se pudieron quitar los datos privados, como la ubicación, de este vídeo, así que no se adjuntó». Lo mismo se aplica a los archivos de vídeo.
- Los demás archivos, incluido el audio importado, se envían sin cambios, junto con cualquier dato de ubicación o del dispositivo que contengan.
- **Compartir** y **Abrir en otra aplicación** entregan a esa app el contenido que elijas.
- Los GIF marcados con **via GIPHY** se cargan desde GIPHY cuando los descargas.

## Enviar adjuntos desde el cuadro de escritura

<figure><a href="/docs/android/attachment-menu.svg"><img src="/docs/android/attachment-menu.svg" alt="Menú de adjuntos con Cámara, Fotos y vídeos, Archivos, Ubicación, Contacto, Contacto del dispositivo y Crear encuesta." loading="lazy" width="208" height="390" /></a><figcaption class="type-small">Añadir adjunto abre opciones para contenido multimedia, archivos, ubicación y contactos, además de Crear encuesta. Selecciona la imagen para ampliarla.</figcaption></figure>

1. En el cuadro de escritura, toca **Añadir adjunto** y luego elige **Cámara** para tomar algo nuevo, o elige elementos existentes en **Fotos y vídeos** o **Archivos**.
2. Revisa la vista previa, donde puedes:
   - Escribir un comentario en **Añadir un comentario…** si quieres acompañar el contenido con texto.
   - Tocar **Añadir más** para elegir desde **Fototeca** o **Documento**.
   - Marcar cada elemento como **Incluido** o **Excluido**, y comprobar su **Posición de envío**.
   - Reproducir un video con **Reproducir**, **Retroceder 10 segundos**, **Avanzar 10 segundos**, **Velocidad de reproducción** y **Silenciar**.
   - Tocar **Quitar archivo** para descartar un elemento.
   - Tocar un archivo PDF, HTML, Markdown o de texto para leerlo antes de enviarlo. Esta vista previa no tiene acciones de compartir ni de guardar, y se cierra cuando quitas o envías el archivo.
3. Toca **Enviar mensaje** y observa cómo el progreso pasa de **Preparando** y **Cifrando** a **Subiendo**. Si ves **Error al subir**, toca **Reintentar**.

Un envío admite hasta 100 elementos. Los que superen los 100 se dejan fuera, y White Noise te dice cuántos no cupieron. Las selecciones grandes se envían como varios mensajes de hasta 10 elementos cada uno. Si no se puede preparar un elemento, no se envía y White Noise indica cuántos se omitieron.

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

1. Mantén pulsado **Mantén pulsado para grabar** para empezar a grabar. Si sueltas demasiado pronto, verás **Mantén más tiempo para grabar**.
2. Suelta para revisar, o desliza hacia fuera para cancelar. Mientras la grabación muestre **Bloqueado**, toca **Detener grabación** cuando termines.
3. En **Revisar mensaje de voz**, toca **Reproducir mensaje de voz** para escucharlo, y luego toca **Enviar mensaje** o **Volver a grabar**, o toca **Descartar** para eliminar la grabación.

Cuando otra app esté usando el micrófono, ciérrala allí e inténtalo de nuevo. Una interrupción que detiene la grabación aun así deja el audio capturado para que lo revises antes de enviarlo. **Grabación no disponible** significa que no se pudo restaurar la toma, así que toca **Volver a grabar**.

### Transcribir un mensaje de voz recibido

Debajo de un mensaje de voz descargado de otra persona, toca **Transcribir**, lee el aviso y toca **Transcribir** de nuevo. Offline Speech to Text procesa la grabación en tu dispositivo. Requiere Android 13 o posterior y Offline Speech to Text 0.21.0 o posterior con un modelo de voz configurado. Si no está instalado, toca **Obtener Offline Speech to Text**.

La **Transcripción de audio** lleva la etiqueta **Transcripción generada · no es el texto del remitente**. Puede ser inexacta, y se borra cuando la cierras o sales de la pantalla. White Noise no graba tu micrófono ni envía ningún mensaje.

## Ver y guardar el contenido recibido

- Toca **Toca para descargar** en el contenido que aún no se ha descargado y luego tócalo para abrirlo. El visor de pantalla completa muestra **Contenido multimedia 1 de 3** y ofrece **Guardar**, **Compartir**, **Reenviar mensaje**, **Ir al mensaje** y **Más opciones**. Los administradores del grupo también pueden ver **Establecer como foto del grupo**.
- Fotos: usa **Ampliar**, **Reducir**, **Ajustar imagen** o **Tamaño real (1:1)**. **Mostrar u ocultar controles** muestra u oculta la barra de herramientas.
- Mensajes de voz: **Reproducir mensaje de voz**, con velocidad de reproducción ajustable.
- Archivos: toca **Abrir**. Si ves **Ninguna app instalada para abrir este archivo**, guarda el archivo. Los archivos de texto se abren en un lector con **Leer en voz alta**, **Copiar texto**, **Guardar** y **Abrir en otra aplicación**.
- Los archivos PDF y HTML se abren en el lector propio de White Noise. Toca **Compartir**, o abre **Más opciones** para **Guardar** y **Abrir en otra aplicación**. Pellizca o toca dos veces una página de un PDF para ampliarla. El HTML se abre en **Vista**, sin imágenes, estilos ni contenido incrustado, y **Código fuente** muestra el código del archivo. Un enlace del archivo pide confirmación antes de abrirse. Si un archivo no se puede previsualizar, toca **Reintentar** o **Abrir en otra aplicación**.
- **Demasiado grande para la vista previa**: guarda o comparte el archivo para verlo en otra app.
- Archivos APK: instálalos solo desde una fuente de confianza. Si ves **Esta versión no puede instalar archivos APK adjuntos.**, guarda el archivo y ábrelo desde un instalador de confianza.

## Explorar el contenido compartido

Abre los detalles de una conversación y busca **Compartido en el chat**. Elige **Fotos y vídeos**, **Documentos** o **Voz**; **Enlaces** aparece cuando hay enlaces disponibles. Las fotos y los vídeos se pueden filtrar por **Todo**, **Imágenes** o **Vídeos**.

<figure><a href="/docs/android/shared-media-entry.svg"><img src="/docs/android/shared-media-entry.svg" alt="Categorías de Compartido en el chat para fotos y vídeos, enlaces, documentos y voz." loading="lazy" width="360" height="355" /></a><figcaption class="type-small">Abre una categoría de contenido compartido desde los detalles de la conversación. Los enlaces aparecen cuando están disponibles. Selecciona la imagen para ampliarla.</figcaption></figure>

Solo se muestran los mensajes que ya están cargados en este chat. Usa **Cargar más** para explorar adjuntos más antiguos cuando se ofrezca, o **Reintentar** después de un fallo de carga. Un resultado parcial o en carga significa que puede quedar más historial, y **Fin del historial local de adjuntos** significa que no hay nada más en este dispositivo. Abre un elemento para verlo o reproducirlo, o toca **Ir al mensaje** para saltar a él. Abrir un enlace externo contacta con ese sitio.

## Buscar archivos y contenido en todos los chats

<figure><a href="/docs/android/search.svg"><img src="/docs/android/search.svg" alt="Búsqueda de chats con las opciones Míos, Todo, Fotos y vídeos y Archivos resaltadas, y Audio cortado en el borde." loading="lazy" width="1080" height="290" /></a><figcaption class="type-small">Los modos de búsqueda están bajo la barra de búsqueda. Desplaza la fila hacia un lado para ver Todos los adjuntos. Selecciona la imagen para ampliarla.</figcaption></figure>

En la lista de chats, abre la búsqueda y elige un modo bajo la barra de búsqueda: **Fotos y vídeos**, **Archivos**, **Audio** o **Todos los adjuntos**. Cada resultado muestra quién lo envió y el chat del que procede. Elige **Todo** para volver a la búsqueda de mensajes. Estos modos muestran solo adjuntos, así que algunos otros filtros no se pueden combinar con ellos («Estos filtros no se pueden usar para explorar archivos y contenido multimedia»).

## Controles de descarga

Mientras una descarga está en curso, toca **Cancelar descarga**. Después de **Descarga cancelada. Toca para descargar de nuevo** o **Toca para reintentar**, vuelve a tocar el elemento. Las etiquetas **En cola para descargar** y **Descarga pausada** dependen de tus ajustes de Datos y almacenamiento, igual que **Descarga bloqueada por la política**. Tocar un elemento lo descarga aunque las descargas automáticas estén desactivadas, siempre que la copia del remitente siga disponible.

## Ajustes de Datos y almacenamiento

<figure><a href="/docs/android/data-storage.svg"><img src="/docs/android/data-storage.svg" alt="Ajustes de Datos y almacenamiento con las descargas automáticas de Fotos, Vídeos, Audio y Archivos resaltadas." loading="lazy" width="1080" height="1970" /></a><figcaption class="type-small">Elige las redes permitidas para cada tipo de contenido. Los valores mostrados son los ajustes de un perfil. Selecciona la imagen para ampliarla.</figcaption></figure>

Abre **Configuración** y luego **Datos y almacenamiento**.

- **Descargas automáticas**: para **Fotos**, **Audio**, **Vídeos** y **Archivos**, elige qué redes se permiten (**Wi-Fi**, **Datos móviles**, **Itinerancia** o **Red de uso medido**) y toca **Listo**. Una descarga empieza automáticamente solo si todas las reglas que coinciden con tu conexión lo permiten. **Restablecer ajustes de descarga** restaura el valor predeterminado de cada tipo de contenido.
- **Cola de descargas**: **Detener descargas automáticas** vacía las descargas automáticas en espera de este perfil, mientras que las descargas activas y manuales continúan. **Reanudar descargas automáticas** reanuda la cola.
- **Contenido enviado**: **Calidad del contenido** se aplica a las fotos y los mensajes de voz nuevos. Los vídeos y los archivos de audio nunca se recodifican. Los tamaños de foto son **Baja** (unos 150 KB), **Estándar** (unos 500 KB), **Alta** (unos 1,5 MB) y **Sin modificar** (resolución completa, los archivos más grandes).

## Liberar espacio en este dispositivo

<figure><a href="/docs/android/manage-storage.svg"><img src="/docs/android/manage-storage.svg" alt="Administrar almacenamiento con 2,4 GB usados, divididos en adjuntos, mensajes y datos de chat, espacio de base de datos sin usar, fotos de perfil y de grupo y archivos temporales, luego las opciones de Liberar espacio y Conservar multimedia en Siempre." loading="lazy" width="360" height="930" /></a><figcaption class="type-small">Administrar almacenamiento muestra lo que usa este perfil en este dispositivo y dónde liberar espacio. Los tamaños mostrados son ejemplos. Selecciona la imagen para ampliarla.</figcaption></figure>

Quitar adjuntos los elimina solo de este dispositivo. Los mensajes permanecen en sus chats, y puedes volver a descargar un adjunto solo mientras la copia del remitente siga disponible. Si ya no está, no se puede recuperar.

Abre **Configuración**, luego **Datos y almacenamiento** y después **Administrar almacenamiento**. Muestra lo que usa este perfil en este dispositivo, dividido en **Adjuntos**, **Mensajes y datos de chat**, **Espacio de base de datos sin usar**, **Fotos de perfil y de grupo** y **Archivos temporales**. Los archivos temporales los comparten todos los perfiles del dispositivo.

En **Liberar espacio**:

- **Adjuntos más grandes**: elige un chat, selecciona adjuntos, de mayor a menor, y toca **Eliminar**. Un adjunto compartido en más de un chat cuenta en cada uno. En un chat, **Eliminar todos los adjuntos** borra todos los adjuntos de ese chat.
- **Eliminar adjuntos antiguos**: elige **Más de 1 semana**, **1 mes**, **3 meses**, **6 meses** o **1 año**, y confirma. Esto se aplica a todos los chats.
- **Borrar fotos y archivos temporales**: libera espacio de la caché. Las fotos se vuelven a descargar cuando las necesitas.

En **Conservar multimedia**, elige **30 días**, **6 meses**, **1 año** o **Siempre**. Los adjuntos más antiguos que ese período se eliminan de este dispositivo ahora y a medida que van cumpliendo ese tiempo. Si vuelves a descargar uno, se conserva durante el período completo.

## Relacionado

- [Mensajes](/docs/using/messages/android)
- [Contenido multimedia y descargas en iOS](/docs/using/media/ios)
