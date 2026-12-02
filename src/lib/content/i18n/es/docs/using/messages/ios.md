# Mensajes

Inicia chats y envía texto, emoji personalizados, stickers, mensajes de voz y encuestas.

## Iniciar un chat

1. En la lista de chats, toca **Nuevo mensaje** para abrir la pantalla de nuevo chat.
2. Busca a una persona o toca **Escanear código QR**, y ten en cuenta que una dirección confirmada muestra **Verificado**.
3. Elige a la persona y, si ya tienes chats con ella, elige uno para continuar o toca **Iniciar nueva conversación**.

Un chat nuevo muestra **Envía el primer mensaje para comenzar.** En un grupo que muestra **Solo tú estás aquí**, toca **Agregar miembros**. Si alguien aún no está en White Noise, toca **Invitar a White Noise** y luego **Compartir invitación**.

## Escribir y enviar

Toca el campo de mensaje para escribir y luego toca **Enviar**. Intro añade una nueva línea. Para responder, elige **Responder** en las acciones del mensaje; aparece una vista previa de la respuesta sobre el campo de mensaje, y **Cancelar respuesta** la quita. Para fotos, video, GIF y archivos, consulta [Contenido multimedia y descargas](/docs/using/media/ios).

### Mantener pulsado para dictar

En **iOS 26 o posterior**, puedes convertir tu voz en un mensaje de texto sin abrir el teclado. Esto es distinto de enviar una grabación de tu voz.

> **Al soltar se envía:** al soltar se envía el texto reconocido, incluido cualquier texto, adjunto o respuesta que ya esté en el campo de mensaje. Si quieres revisarlo antes de enviarlo, toca el campo para escribir. Desliza hacia la izquierda mientras mantienes pulsado para cancelar.

1. Con el teclado oculto, mantén pulsado el campo con la etiqueta **Toca para escribir, mantén para dictar**. Permite el acceso al micrófono si se te pide.
2. Habla mientras mantienes pulsado. Desliza hacia arriba para bloquear el dictado si quieres seguir escuchando sin mantener pulsada la pantalla.
3. Suelta para enviar o, tras bloquear, toca **Enviar**. **Cancelar dictado** descarta el dictado. Cada pulsación prolongada escucha hasta dos minutos.

<figure><a href="/docs/ios/composer.svg"><img src="/docs/ios/composer.svg" alt="Campo de mensaje de iOS con el signo más, Toca para escribir, mantén para dictar y la forma de onda del mensaje de voz." loading="lazy" width="1206" height="220" /></a><figcaption class="type-small">Toca el campo de mensaje para escribir, o mantenlo pulsado con el teclado oculto para dictar. Al soltar un dictado completado, se envía. Esta imagen muestra el control en reposo, no una transcripción. Selecciona la imagen para ampliarla.</figcaption></figure>

Si el reconocimiento se detiene antes de tiempo, estás editando un mensaje o el campo de mensaje cambia durante la pulsación, el texto reconocido permanece en el borrador para que lo revises y lo envíes o lo guardes tú. **El dictado se detuvo antes de tiempo** te pide que revises el mensaje antes de enviarlo.

En **Configuración > Apariencia > Dictado**, **Mantener para dictar** está activado de forma predeterminada. **Modelo de voz** muestra si el modelo está listo; usa **Descargar modelo de voz** si se ofrece. Es posible que iOS tenga que descargar primero un modelo de Apple. Espera a que termine y vuelve a intentarlo. No todos los idiomas son compatibles; la función no se ofrece en versiones anteriores de iOS.

La voz se transcribe en este dispositivo. El audio del dictado no se guarda ni se envía; el texto resultante se envía como tu mensaje. La descarga de un modelo de voz sí contacta con Apple. Si se deniega el acceso al micrófono, permítelo para White Noise en Configuración de iOS.

<figure><a href="/docs/ios/dictation.svg"><img src="/docs/ios/dictation.svg" alt="Ajustes de Dictado con Mantener para dictar activado, Modelo de voz Listo e instrucciones para soltar y enviar, deslizar hacia arriba para bloquear o hacia la izquierda para cancelar." loading="lazy" width="1206" height="780" /></a><figcaption class="type-small">Apariencia incluye Mantener para dictar y Modelo de voz en iOS 26 o posterior. Listo es el estado del modelo que informa el simulador, no una transcripción de voz verificada. Selecciona la imagen para ampliarla.</figcaption></figure>

## Emoji personalizados

1. Toca **+** junto al campo de mensaje y luego **Emojis personalizados**.
2. Elige una imagen en **Personalizado**, como la marmota integrada o el logotipo de White Noise. Inserta un `:shortcode:` en tu borrador. También puedes escribir el código corto de un emoji disponible.
3. Añade texto si quieres y toca **Enviar**. Los emoji personalizados aparecen en línea con el texto; un mensaje que contiene un solo emoji personalizado lo muestra más grande.

<figure><a href="/docs/ios/custom-emoji.svg"><img src="/docs/ios/custom-emoji.svg" alt="Selector de emoji personalizados con marmotas integradas, el logotipo de White Noise, búsqueda y el botón Conjuntos de emojis." loading="lazy" width="1206" height="550" /></a><figcaption class="type-small">Emojis personalizados abre este selector. Al elegir un emoji, se inserta su código corto en tu borrador; el botón de cuadrícula junto a la búsqueda abre Conjuntos de emojis. Selecciona la imagen para ampliarla.</figcaption></figure>

El selector incluye emoji integrados, conjuntos de emoji instalados y emoji personalizados utilizables que ya se recibieron en este chat. Un código corto desconocido puede quedar como texto sin formato. Envía los emoji personalizados por separado de las fotos y los archivos: la app conserva el borrador y te pide que los separes si los combinas.

### Añadir un conjunto de emoji

> Los conjuntos de emoji son públicos y White Noise no los revisa. Abrir o instalar un conjunto descarga imágenes de servidores elegidos por su autor. Esos servidores pueden ver tu dirección IP. Instalar un conjunto no cambia tu lista pública de emoji.

Abre **Conjuntos de emojis** junto al campo de búsqueda del selector. Explora **Descubrir**, busca un conjunto o pega el `npub` de un autor. **Añadir con enlace** acepta el `naddr` o la dirección de un conjunto de emoji; toca **Abrir enlace**. **De tu lista de emojis** muestra sugerencias cuando las hay.

Abre un conjunto y toca **Instalar**. Sus emoji quedan disponibles en el selector después de la instalación. Puedes **Cancelar** una instalación, **Actualizar** un conjunto cuando se ofrezca una actualización, o **Eliminar** el conjunto. Si una vista previa de imagen falla, toca **Reintentar**.

## Stickers

Toca **+**, luego **Stickers**, y elige un paquete instalado. **Al tocar un sticker se envía de inmediato**, en lugar de añadirse a un borrador. Los stickers no se ofrecen mientras editas un mensaje.

Los paquetes predeterminados pueden llegar tras la primera sincronización con los relés de White Noise. Si el selector muestra **No hay stickers**, toca **Explorar paquetes de stickers**; de lo contrario, usa **Paquetes de stickers** en la barra de herramientas del selector. Explora **Descubrir**, busca, o usa **Añadir con enlace > Abrir enlace** con un enlace de paquete de stickers de Sonar o un `naddr`. Abre un paquete y toca **Añadir**. Desliza un paquete instalado para eliminarlo, o usa **Eliminar** en sus detalles.

> Los stickers se cargan desde los servidores que eligió el autor de cada paquete. Esos servidores pueden ver tu dirección IP. Explorar nombres y recuentos no carga imágenes, pero abrir la vista previa de un paquete o cargar un sticker sí.

<figure><a href="/docs/ios/stickers.svg"><img src="/docs/ios/stickers.svg" alt="Selector de stickers de iOS con el paquete Marmot, Cancelar, el botón de añadir paquete y el aviso de privacidad del servidor de imágenes." loading="lazy" width="1206" height="1350" /></a><figcaption class="type-small">El paquete de stickers Marmot instalado. Al tocar un sticker se envía de inmediato; el signo más abre Paquetes de stickers. No se envió ningún sticker en esta captura. Selecciona la imagen para ampliarla.</figcaption></figure>

Los stickers recibidos pueden mostrar **Toca para cargar el sticker** o **Toca para reintentar**. La carga automática depende de que el paquete esté instalado y de tus ajustes de descarga automática de fotos; consulta [Contenido multimedia y descargas](/docs/using/media/ios#data-usage-settings).

## Grabar un mensaje de voz

> **Al soltar se envía:** un mensaje de voz envía audio grabado, no texto dictado. Al soltar se envía la grabación junto con todo lo que ya esté en el campo de mensaje.

1. Mantén pulsado **Mensaje de voz**, el botón con la forma de onda a la derecha del campo de mensaje. La grabación empieza tras una pulsación corta; un toque rápido no inicia la grabación.
2. Suelta para enviar. Para una grabación más larga, desliza hacia arriba para bloquearla y luego toca **Enviar**, la flecha hacia arriba.
3. Desliza hacia la izquierda para cancelar mientras mantienes pulsado, o toca **Cancelar grabación** después de bloquearla.

Si estás editando o el campo de mensaje cambia durante la grabación, la grabación permanece en el borrador. Revísala antes de enviarla, o toca **Quitar archivo adjunto** para descartarla.

## Acciones del mensaje

Mantén pulsado un mensaje para abrir sus acciones. La lista depende del mensaje y de su estado, además de tu rol, así que solo ves las acciones que se aplican. Pueden incluir:

- **Reaccionar**: toca una de tus reacciones rápidas, o toca **Más reacciones** para elegir otro emoji, incluidos los emoji personalizados disponibles. En **Personalizar reacciones**, toca una reacción para reemplazarla; estas seis aparecen primero en las acciones del mensaje. **Reiniciar** restaura los valores predeterminados, y **Listo** guarda tus elecciones.
- **Responder** añade una vista previa de la respuesta al campo de mensaje, y **Copiar** copia el texto del mensaje.
- **Editar**: cambia el texto y toca **Guardar**; después, el mensaje conserva un **Historial de edición** con las versiones **Original** y **Actual**.
- **Reenviar**: elige un chat al que enviar una copia, y toca **Reintentar** si los chats no se cargan.
- **Información del mensaje**: muestra **Estado**, **Enviado**, **Recibido** y **Caduca**, junto con las **Reacciones** del mensaje.

Con varios mensajes seleccionados, están disponibles **Eliminar mensajes seleccionados** y **Copiar mensajes seleccionados**, y **Reenviar mensajes seleccionados** los envía a otro chat.

Tocar un enlace de un mensaje abre una hoja de opciones, así que comprueba adónde lleva el enlace antes de abrirlo; **Cancelar** cierra la hoja.

## Crear una encuesta

> **Antes de enviar o votar:** los votos no son anónimos, y todos los miembros del grupo pueden ver quién votó por cada opción.

1. Abre **Nueva encuesta** desde el campo de mensaje para iniciar una encuesta en este chat.
2. Escribe una **Pregunta** y luego toca **Añadir opción** una vez por cada alternativa que quieras ofrecer.
3. Ajusta **Permitir varias respuestas** y **Termina** según la encuesta, y luego toca **Enviar**.

**Votos** enumera quién eligió cada opción. Muestra **Aún no hay votos** hasta que alguien vota, y **Encuesta no disponible** si la encuesta se eliminó.

## Denunciar un mensaje

Elige **Reportar** en las acciones del mensaje. Selecciona un **Motivo** y añade una **Explicación (opcional)**, y luego revisa el aviso sobre el destino antes de tocar **Reportar mensaje**.

> En un grupo, los miembros pueden leer tu denuncia y tu explicación. Cuando **Enviar a White Noise** está disponible, empieza activado: desactívalo si quieres omitir la copia para el equipo. Una denuncia al equipo incluye tu denuncia y la clave pública del remitente; el mensaje en sí no se comparte con el equipo, y el remitente no recibe ninguna notificación.

Los destinos disponibles dependen de la conversación y de tu rol. En un chat directo, una denuncia puede ir al equipo de White Noise sin una copia para el grupo. Lee el aviso del formulario. **Guardado y esperando para enviarse.** o **Guardado; la confirmación de entrega está pendiente.** significa que la entrega no ha terminado; sigue las instrucciones de la pantalla antes de volver a enviar.

Los administradores del grupo revisan las denuncias del grupo en [Moderación](/docs/using/groups/ios#review-group-reports). La sección **Denuncias** de un mensaje muestra las denuncias que puedes leer; **Reintentar** la recarga y **Cargar más** muestra más entradas.

## Eliminar un mensaje

> **Antes de eliminar:** quitar un mensaje para todos no puede borrar las copias que otros ya hayan guardado, reenviado o capturado. **Los clientes antiguos pueden conservar este mensaje.** Los mensajes que caducan tienen los mismos límites.

El aviso de eliminación pregunta si quieres quitar el mensaje solo de este dispositivo o para todos. Algunos mensajes solo se pueden quitar de este dispositivo, mientras que los administradores del grupo pueden quitar un mensaje para todos.

## Cuando algo sale mal

- **No entregado. Toca para ver opciones.**: toca el mensaje y luego **Reintentar**; **Eliminar** descarta el mensaje no enviado.
- Conflicto de borrador: el borrador guardado cambió mientras escribías, y tu texto se conserva. Elige **Conservar mi borrador**, o toca **Usar borrador guardado** para reemplazar tu texto.
- **Has bloqueado a este usuario. Desbloquéalo para enviar mensajes.**: toca **Desbloquear**, o toca **Ver perfil**.
- **No se pudo cargar la conversación**: toca **Reintentar**.
- **No se pudieron cargar las reacciones** o **No se pudieron cargar los votos**: toca **Reintentar** para cargarlos de nuevo.

## Relacionado

- [Contenido multimedia y descargas](/docs/using/media/ios)
- [Grupos](/docs/using/groups/ios)
- [Mensajes en Android](/docs/using/messages/android)
