# Mensajes

Escribe mensajes, encuentra el historial local y guarda transcripciones de conversaciones en White Noise para Linux.

El texto sigue el [código fuente de Linux revisado](/docs/compatibility#linux). Las capturas muestran `v2026.10.6-build.1` con datos sintéticos sin conexión. Los controles pueden variar; no se han verificado la mensajería entre clientes distintos ni la recuperación completa.

## Escribir y enviar

Abre una conversación, escribe en el cuadro de escritura y pulsa Intro para enviar. Mayús+Intro inserta una nueva línea. Se admite el formato Markdown, incluidos enlaces y bloques de matemáticas con `$$`. Usa **Read more** (Leer más) para expandir un mensaje largo contraído.

Para una conversación nueva, consulta [Enviar un mensaje](/docs/get-started/first-message/linux). Para los adjuntos y la grabación, consulta [Fotos, archivos y mensajes de voz](/docs/using/media/linux).

Cuando un fallo de transporte deja un mensaje en cola, puede reintentarse cuando vuelva la conexión. Una fila en cola o en envío no es una confirmación de entrega. Si una fila muestra **failed · tap to retry** (error · toca para reintentar), haz clic en ella para reintentar. El control de eliminar de una fila pendiente te permite descartarla cuando está disponible.

<figure><a href="/docs/linux/composer.svg"><img src="/docs/linux/composer.svg" alt="Cuadro de escritura con el borrador ficticio The squirrels borrowed the meeting agenda, con controles de adjunto y de micrófono." loading="lazy" width="692" height="107" /></a><figcaption class="type-small">Un borrador ficticio en el cuadro de escritura real. El clip añade adjuntos; el micrófono inicia la grabación. No se envió nada. Selecciona la imagen para ampliarla.</figcaption></figure>

## Responder y reaccionar

Haz clic derecho en un mensaje para abrir sus acciones.

- Elige **Reply** (Responder) para citarlo en tu siguiente mensaje. Comprueba el banner de respuesta sobre el cuadro de escritura y luego envía. **Cancel** (Cancelar) quita el mensaje al que respondes.
- Elige **Reply in thread** (Responder en un hilo) para abrir un hilo aparte para el mensaje.
- Elige un emoji de la tira de reacciones, o abre el selector de emojis para otra reacción.
- Elige **Copy text** (Copiar texto) para poner el cuerpo del mensaje en el portapapeles.

El menú depende del mensaje. Los emoji personalizados, los adjuntos y tus propios mensajes pueden ofrecer acciones distintas.

## Editar un mensaje

1. Haz clic derecho en un mensaje que enviaste y elige **Edit message** (Editar mensaje).
2. Cambia su texto en el cuadro de escritura. El banner **Editing message** (Editando mensaje) confirma que estás editando en lugar de escribir un mensaje nuevo.
3. Pulsa Intro para enviarlo, o usa **Cancel** para dejar el mensaje sin cambios.

Haz clic en la marca de editado del mensaje para abrir **Edit history** (Historial de ediciones). Muestra el texto **Original**, las ediciones intermedias cuando están disponibles y el texto **Current** (Actual). Editar no es una forma de borrar información que alguien ya leyó o guardó.

## Reenviar un mensaje

> Reenviar envía una copia a otra conversación. Comprueba el destino y si los participantes de la conversación original esperarían que ese contenido se compartiera allí.

1. Haz clic derecho en el mensaje y elige **Forward** (Reenviar).
2. En **Forward to** (Reenviar a), usa **Filter chats** (Filtrar chats) si hace falta.
3. Haz clic en el chat de destino para reenviar el mensaje.

Los adjuntos se descargan y se preparan en segundo plano. Una franja de estado nombra el destino y sigue visible si cambias de chat. Si el reenvío falla, abre el chat de destino y reintenta su fila fallida.

## Buscar mensajes

Para la conversación abierta, haz clic en **Search** (Buscar) en su encabezado, escribe en **Search messages** (Buscar mensajes) y pulsa Intro. Esc vuelve a la cronología normal.

Para buscar en varias conversaciones:

1. Pulsa Ctrl+K para abrir **Search all chats** (Buscar en todos los chats).
2. Escribe texto literal de mensajes. Es una búsqueda de texto, no una búsqueda con expresiones regulares.
3. Opcionalmente, filtra por chat, tipo de adjunto o remitente. Puedes escribir el nombre de un remitente o una clave pública hexadecimal, o usar **Known senders** (Remitentes conocidos).
4. Para las fechas, escribe `YYYY-MM-DD` en **Start day (UTC)** (día de inicio) y **End day (UTC, inclusive)** (día final, incluido). Estas fechas usan UTC, no la zona horaria local de tu escritorio.
5. Haz clic en un resultado para abrir la conversación en ese mensaje. Usa **More results** (Más resultados) para ver otra página de coincidencias.

La búsqueda en todos los chats incluye los chats archivados, pero solo busca en el historial almacenado localmente. No puede encontrar mensajes que no se hayan sincronizado con este dispositivo. Abrir un resultado antiguo carga el historial según sea necesario; abrir un resultado archivado no lo desarchiva.

Al cerrar la búsqueda se conservan su consulta y sus resultados para la cuenta actual. Cambiar de cuenta los borra. **Search again** (Buscar de nuevo) reintenta una búsqueda fallida.

## Exportar una conversación

> White Noise no cifra los archivos HTML y Markdown exportados. Exponen el texto de la conversación y los identificadores, y el HTML puede incrustar imágenes. Cualquiera que pueda abrir el archivo puede leerlo. Elige con cuidado el destino y los destinatarios.

1. Abre la conversación y carga la parte del historial que necesites.
2. Abre **Group settings** (Configuración del grupo) desde el nombre de la conversación o el control Settings del encabezado.
3. En **Export chat** (Exportar chat), elige **HTML** o **Markdown**. También puedes hacer clic derecho en la fila de la lista de chats y elegir **Export as HTML** o **Export as Markdown**.
4. Espera a que se prepare y luego elige un destino en el cuadro de diálogo de guardado.

Las exportaciones cubren la ventana de chat cargada, no necesariamente todo el historial. El HTML prepara las imágenes incrustadas en segundo plano y muestra el progreso de las imágenes. Una imagen que no se puede obtener se registra como una nota de imagen no disponible. Salir del chat o cambiar de cuenta descarta una exportación sin terminar.

Una transcripción sirve para leer, no para restaurar las claves de la cuenta ni el estado de cifrado del grupo. Consulta [Copia de seguridad y recuperación de tu cuenta](/docs/using/recovery/linux) para ver los controles de recuperación independientes y sus límites.

## Eliminar un mensaje

> Eliminar no puede quitar capturas de pantalla, exportaciones, mensajes reenviados ni copias conservadas por otro cliente. No lo uses como promesa de que todas las copias han desaparecido.

Haz clic derecho en un mensaje y elige **Delete for me** (Eliminar para mí) para ocultarlo en este dispositivo y dejarlo para todos los demás. En tus propios mensajes, también está disponible **Delete for everyone** (Eliminar para todos). Revisa la confirmación antes de eliminar; eliminar para todos no se puede deshacer con este control.

## Relacionado

- [Fotos, archivos y mensajes de voz](/docs/using/media/linux)
- [Grupos](/docs/using/groups/linux)
- [Controles de privacidad](/docs/using/privacy/linux)
