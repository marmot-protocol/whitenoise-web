# Mensajes

Inicia chats y envía texto, emoji personalizados, stickers, mensajes de voz, perfiles y encuestas.

## Iniciar un chat

1. En la lista de chats, toca **Nuevo mensaje** para abrir la pantalla de nuevo chat.
2. Busca a una persona o toca **Escanear código QR**, y ten en cuenta que una dirección confirmada muestra **Verificado**.
3. Elige a la persona y, si ya tienes chats con ella, elige uno para continuar o toca **Iniciar nueva conversación**.

Un chat nuevo muestra **Envía el primer mensaje para comenzar.** En un grupo que muestra **Solo tú estás aquí**, toca **Agregar miembros**. Si alguien aún no está en White Noise, toca **Invitar a White Noise** y luego **Compartir invitación**.

## Escribir y enviar

Toca el campo de mensaje para escribir y luego toca **Enviar**. Intro añade una nueva línea. Para responder, elige **Responder** en las acciones del mensaje; aparece una vista previa de la respuesta sobre el campo de mensaje, y **Cancelar respuesta** la quita. Para fotos, video, GIF y archivos, consulta [Contenido multimedia y descargas](/docs/using/media/ios).

Si el texto es demasiado largo para enviarlo, el campo de mensaje indica cuántos caracteres debes quitar, por ejemplo **12 caracteres de más**. Acorta el mensaje y envíalo.

Los mensajes pueden incluir formato Markdown. En un bloque de código, toca **Copiar** para copiar el código.

### Mantener pulsado para dictar

En **iOS 26 o posterior**, puedes convertir tu voz en un mensaje de texto sin abrir el teclado. Esto es distinto de enviar una grabación de tu voz.

> **Al soltar se envía:** al soltar se envía el texto reconocido, incluido cualquier texto, adjunto o respuesta que ya esté en el campo de mensaje. Si quieres revisarlo antes de enviarlo, toca el campo para escribir. Desliza hacia la izquierda mientras mantienes pulsado para cancelar.

1. Con el teclado oculto, mantén pulsado el campo con la etiqueta **Toca para escribir, mantén para dictar** y permite el acceso al micrófono si se te pide.
2. Habla mientras mantienes pulsado el campo. Para seguir escuchando sin mantener pulsada la pantalla, desliza hacia arriba para bloquear el dictado.
3. Suelta para enviar o, tras bloquear, toca **Enviar**. **Cancelar dictado** descarta el dictado. Cada pulsación prolongada escucha hasta dos minutos.

<figure><a href="/docs/ios/composer.svg"><img src="/docs/ios/composer.svg" alt="Campo de mensaje de iOS con el signo más, Toca para escribir, mantén para dictar y la forma de onda del mensaje de voz." loading="lazy" width="1206" height="220" /></a><figcaption class="type-small">Toca el campo de mensaje para escribir, o mantenlo pulsado con el teclado oculto para dictar. Al soltar un dictado completado, se envía. Esta imagen muestra el control en reposo, no una transcripción. Selecciona la imagen para ampliarla.</figcaption></figure>

El texto reconocido espera en el borrador cuando el reconocimiento se detiene antes de tiempo, cuando estás editando un mensaje o cuando el campo de mensaje cambia durante la pulsación. Revísalo y luego envíalo o guárdalo tú. **El dictado se detuvo antes de tiempo** te pide que revises el mensaje antes de enviarlo. Si los adjuntos del borrador aún se están preparando cuando sueltas, aparece **Mensaje aún no enviado**; envía el mensaje cuando terminen.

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

Abre un conjunto y toca **Instalar**. Sus emoji quedan disponibles en el selector después de la instalación. Puedes **Cancelar** una instalación y **Eliminar** un conjunto. **Actualizar** aparece cuando hay una versión más reciente del conjunto. Si una vista previa de imagen falla, toca **Reintentar**.

## Stickers

Toca **+** y luego **Stickers**. Elige un paquete instalado. **Al tocar un sticker se envía de inmediato**; no espera en tu borrador. Los stickers no se ofrecen mientras editas un mensaje.

Los paquetes predeterminados pueden llegar tras la primera sincronización con los relés de White Noise. Si el selector muestra **No hay stickers**, toca **Explorar paquetes de stickers**; de lo contrario, usa **Paquetes de stickers** en la barra de herramientas del selector. Explora **Descubrir** o busca un paquete. Para añadir uno desde un enlace, usa **Añadir con enlace > Abrir enlace** con un enlace de paquete de stickers de Sonar o un `naddr`. Abre un paquete y toca **Añadir**. Desliza un paquete instalado para eliminarlo, o usa **Eliminar** en sus detalles.

> Los stickers se cargan desde los servidores que eligió el autor de cada paquete. Esos servidores pueden ver tu dirección IP. Explorar nombres y recuentos no carga imágenes, pero abrir la vista previa de un paquete o cargar un sticker sí.

<figure><a href="/docs/ios/stickers.svg"><img src="/docs/ios/stickers.svg" alt="Selector de stickers de iOS con el paquete Marmot, Cancelar, el botón de añadir paquete y el aviso de privacidad del servidor de imágenes." loading="lazy" width="1206" height="1350" /></a><figcaption class="type-small">El paquete de stickers Marmot instalado. Al tocar un sticker se envía de inmediato; el signo más abre Paquetes de stickers. No se envió ningún sticker en esta captura. Selecciona la imagen para ampliarla.</figcaption></figure>

Los stickers recibidos pueden mostrar **Toca para cargar el sticker** o **Toca para reintentar**. La carga automática depende de que el paquete esté instalado y de tus ajustes de descarga automática de fotos y de adjuntos del chat; consulta [Contenido multimedia y descargas](/docs/using/media/ios#data-usage-settings).

## Compartir un perfil

**Al seleccionar a una persona, su tarjeta de perfil se envía de inmediato.** Toca **+** y luego **User** (usuario). Elige a alguien en **Personas**, o busca con **Name, npub, or NIP-05** (nombre, npub o NIP-05). La tarjeta contiene el nombre de su perfil público y su `npub`; los apodos que hayas puesto en privado no se incluyen. Toca una tarjeta de perfil en un chat para abrir ese perfil.

Una tarjeta de contacto (vCard) que alguien envía muestra el nombre y los datos del contacto en el mensaje. Tócala para ver los números de teléfono y las direcciones de correo que contiene. Para compartir un contacto de tu teléfono, toca **+**, luego **Contacto**, y elige el contacto. Su tarjeta se añade a tu borrador hasta que la envíes.

## Grabar un mensaje de voz

> **Al soltar se envía:** un mensaje de voz envía audio grabado, no texto dictado. Al soltar se envía la grabación junto con todo lo que ya esté en el campo de mensaje.

1. Mantén pulsado **Mensaje de voz**, el botón con la forma de onda a la derecha del campo de mensaje. La grabación empieza tras una pulsación corta; un toque rápido no inicia la grabación.
2. Suelta para enviar. Para una grabación más larga, desliza hacia arriba para bloquearla. Toca **Enviar**, la flecha hacia arriba, para enviarla. Para escucharla primero, toca **Detener**; la grabación pasa a tu borrador.
3. Desliza hacia la izquierda para cancelar mientras mantienes pulsado, o toca **Cancelar grabación** después de bloquearla.

Una grabación puede durar hasta 10 minutos. Al llegar a ese límite, la grabación se detiene y espera en el borrador. Si estás editando o el campo de mensaje cambia durante la grabación, la grabación también permanece en el borrador. Escúchala y luego envíala, o toca **Quitar archivo adjunto** para descartarla.

### Escuchar mensajes de voz

Toca un mensaje de voz para reproducirlo. Cuando termina, también se reproduce el siguiente mensaje de voz que esté justo debajo, si esa grabación ya se descargó o tus ajustes de descarga lo permiten. La reproducción se detiene en el primer mensaje que no sea un mensaje de voz.

En **iOS 26 o posterior**, puedes convertir en texto un mensaje de voz que te haya enviado alguien. Mantenlo pulsado y elige **Transcribir**. La transcripción aparece debajo de la grabación, marcada como **Transcripción**. Usa **Ocultar transcripción**, **Mostrar transcripción** o **Copiar transcripción** desde las mismas acciones.

- La transcripción se hace en este dispositivo y necesita que ya esté instalado un modelo de voz para el idioma de la grabación. Si no lo hay, la app muestra **No hay ningún modelo de reconocimiento de voz disponible en el dispositivo para este idioma.**
- Descarga primero la grabación. **Descarga la grabación antes de transcribirla.** significa que todavía no está en este dispositivo.
- Las transcripciones no se envían ni se guardan. Se borran cuando sales del chat o cuando White Noise pasa a segundo plano.

## Acciones del mensaje

Mantén pulsado un mensaje para abrir sus acciones. La lista depende del mensaje y de su estado, además de tu rol, así que solo ves las acciones que se aplican. Pueden incluir:

- **Reaccionar**: toca una de tus reacciones rápidas, o toca **Más reacciones** para elegir otro emoji, incluidos los emoji personalizados disponibles. En **Personalizar reacciones**, toca una reacción para reemplazarla; estas seis aparecen primero en las acciones del mensaje. **Reiniciar** restaura los valores predeterminados, y **Listo** guarda tus elecciones.
- **Responder** añade una vista previa de la respuesta al campo de mensaje, y **Copiar** copia el texto del mensaje.
- **Editar**: cambia el texto y toca **Guardar**; después, el mensaje conserva un **Historial de edición** con las versiones **Original** y **Actual**.
- **Reenviar**: elige un chat al que enviar una copia, y toca **Reintentar** si los chats no se cargan.
- **Información del mensaje**: muestra **Estado**, **Enviado**, **Recibido** y **Caduca**, junto con las **Reacciones** del mensaje.
- **Leer en voz alta**: en un mensaje de texto que te haya enviado alguien, el dispositivo lo lee en voz alta. **Detener lectura** lo detiene.
- **Transcribir**: en un mensaje de voz que te haya enviado alguien, lo convierte en texto en este dispositivo. Consulta [Escuchar mensajes de voz](#listen-to-voice-messages).

Con varios mensajes seleccionados, están disponibles **Eliminar mensajes seleccionados** y **Copiar mensajes seleccionados**, y **Reenviar mensajes seleccionados** los envía a otro chat.

Tocar un enlace de un mensaje abre una hoja de opciones, así que comprueba adónde lleva el enlace antes de abrirlo; **Cancelar** cierra la hoja.

## Reacciones

Toca dos veces un mensaje para reaccionar con tu reacción predeterminada, 👍 salvo que la cambies. Vuelve a tocar dos veces para quitarla. Si también has añadido otras reacciones a ese mensaje, el segundo doble toque abre los detalles de las reacciones. Para elegir otro emoji predeterminado, abre **Configuración > Apariencia > Reacción al tocar dos veces**; consulta [Configuración](/docs/settings/ios).

Las reacciones aparecen como pequeños botones debajo del mensaje. Toca uno para ver quién reaccionó. Mantenlo pulsado para abrir el selector de reacciones. En los detalles de las reacciones, **Eliminar todas mis reacciones** quita todas las reacciones que añadiste a ese mensaje.

## Mensajes no leídos y menciones

Cuando un chat tiene mensajes no leídos que te mencionan, aparece un botón **@** con el número de menciones encima del botón para desplazarte al final. Tócalo para saltar a la mención no leída más antigua; vuelve a tocarlo para ir a la siguiente.

Para volver a un chat más tarde, deslízalo en la lista de chats y toca **Marcar como no leído**. El chat sigue marcado hasta que lo abras.

## Crear una encuesta

> **Antes de enviar o votar:** los votos no son anónimos, y todos los miembros del grupo pueden ver quién votó por cada opción.

1. Toca **+** junto al campo de mensaje y luego **Encuesta**. Se abre la pantalla **Nueva encuesta**.
2. Escribe una **Pregunta** y luego toca **Añadir opción** una vez por cada alternativa que quieras ofrecer.
3. Ajusta **Permitir varias respuestas** y **Termina** según la encuesta, y luego toca **Enviar**.

<figure><a href="/docs/ios/poll-composer.svg"><img src="/docs/ios/poll-composer.svg" alt="Hoja Nueva encuesta con Pregunta, Opción 1, Opción 2, Añadir opción, Permitir varias respuestas y Termina." loading="lazy" width="1206" height="1640" /></a><figcaption class="type-small">La hoja Nueva encuesta con Pregunta, opciones, el interruptor para varias respuestas y el selector de vencimiento. No se envió ninguna encuesta durante la captura. Selecciona la imagen para ampliarla.</figcaption></figure>

**Termina** ofrece **Nunca**, **1 hora**, **1 día**, **1 semana** y **Tiempo personalizado**. Con **Tiempo personalizado**, introduce una **Duración** y elige una unidad; una encuesta puede durar de 1 segundo a 30 días.

Debajo de una encuesta, el pie muestra el número de votos, **Elige una** o **Elige una o más**, y cuándo termina la encuesta. Una encuesta cerrada muestra **Encuesta cerrada**. **Votos** enumera quién eligió cada opción. Muestra **Aún no hay votos** hasta que alguien vota, y **Encuesta no disponible** si la encuesta se eliminó.

## Denunciar un mensaje

Elige **Reportar** en las acciones del mensaje. Selecciona un **Motivo** y añade una **Explicación (opcional)**, y luego revisa el aviso sobre el destino antes de tocar **Reportar mensaje**.

> En un grupo, los miembros pueden leer tu denuncia y tu explicación. Cuando **Enviar a White Noise** está disponible, empieza activado: desactívalo si quieres omitir la copia para el equipo. Una denuncia al equipo incluye tu denuncia y la clave pública del remitente; el mensaje en sí no se comparte con el equipo, y el remitente no recibe ninguna notificación.

Los destinos disponibles dependen de la conversación y de tu rol. En un chat directo, una denuncia puede ir al equipo de White Noise sin una copia para el grupo. Lee el aviso del formulario. **Guardado y esperando para enviarse.** o **Guardado; la confirmación de entrega está pendiente.** significa que la entrega no ha terminado; sigue las instrucciones de la pantalla antes de volver a enviar.

Los administradores del grupo revisan las denuncias del grupo en [Moderación](/docs/using/groups/ios#review-group-reports). La sección **Denuncias** de un mensaje muestra las denuncias que puedes leer; **Reintentar** la recarga y **Cargar más** muestra más entradas.

## Eliminar un mensaje

> **Antes de eliminar:** quitar un mensaje para todos no puede borrar las copias que otros ya hayan guardado, reenviado o capturado. **Los clientes antiguos pueden conservar este mensaje.** Los mensajes que caducan tienen los mismos límites.

El aviso de eliminación pregunta si quieres quitar el mensaje solo de este dispositivo o para todos. Algunos mensajes solo se pueden quitar de este dispositivo, mientras que los administradores del grupo pueden quitar un mensaje para todos.

## Chatear con un agente

Un agente de IA puede unirse a un chat cuando configures uno; consulta [Agentes de IA](/docs/settings/ios#ai-agents). Escríbele como a cualquier otro miembro del chat. Sus pasos, planes y resultados aparecen en el chat.

- **Comandos con barra:** escribe `/` en el campo de mensaje para ver los comandos del agente y toca uno para insertarlo.
- **Controles del agente:** cuando el agente inicia una sesión, toca el botón de controles deslizantes de la esquina superior derecha del chat para abrir **Sesión del agente**. Enumera la **Configuración** y los **Comandos con barra** del agente. **Nueva sesión** empieza de nuevo. En **Permisos**, **Quién puede consultar** y **Quién puede aprobar** definen qué miembros pueden darle trabajo al agente y aprobar sus acciones. Solo el **Propietario** de la sesión puede cambiarlos.
- **Barra de actividad:** mientras el agente trabaja, una barra encima del campo de mensaje muestra su estado. Toca **Detener** para terminar el turno actual.
- **Aprobaciones y preguntas:** un elemento marcado como **Requiere tu atención** espera tu respuesta. Toca una de las opciones que ofrece, o escribe en **Escribe tu respuesta…** y toca **Enviar respuesta**. Una pregunta secreta muestra **Escribe una respuesta secreta…** en un chat en el que solo participan tú y el agente. La respuesta no se muestra en el chat. En un grupo, la app muestra en su lugar **Respóndelo en la terminal**.
- **Subagentes:** cuando el agente pasa trabajo a un subagente, toca **Abrir hilo** para seguir sus pasos. Los mensajes que envías desde un hilo van al chat principal. Toca **Volver al chat principal** para regresar.

## Usar White Noise en iPad

En iPad, la lista de chats permanece junto al chat abierto. **Selecciona un chat** aparece hasta que eliges uno. Con un teclado físico, Comando-N inicia un mensaje nuevo, Comando-F busca en los chats, Opción-Flecha arriba y Opción-Flecha abajo pasan al chat anterior o siguiente, y Comando-W cierra el chat.

## Cuando algo sale mal

- **No entregado. Toca para ver opciones.**: toca el mensaje y luego **Reintentar**; **Eliminar** descarta el mensaje no enviado.
- **No se puede usar ninguno de los relays de este chat, así que no se envió nada.**: vuelve a intentarlo más tarde. Tu mensaje no se envió a nadie.
- **Este chat se actualizó a cifrado resistente a la computación cuántica. Los mensajes nuevos están desactivados aquí.**: es la copia antigua de un chat actualizado. Continúa en el chat actualizado. Consulta [Cifrado resistente a la computación cuántica](/docs/using/groups/ios#quantum-safe-encryption).
- Conflicto de borrador: el borrador guardado cambió mientras escribías, y tu texto se conserva. Elige **Conservar mi borrador**, o toca **Usar borrador guardado** para reemplazar tu texto.
- **Has bloqueado a este usuario. Desbloquéalo para enviar mensajes.**: toca **Desbloquear**, o toca **Ver perfil**.
- **No se pudo cargar la conversación**: toca **Reintentar**.
- **No se pudieron cargar las reacciones** o **No se pudieron cargar los votos**: toca **Reintentar** para cargarlos de nuevo.

## Relacionado

- [Contenido multimedia y descargas](/docs/using/media/ios)
- [Grupos](/docs/using/groups/ios)
- [Mensajes en Android](/docs/using/messages/android)
