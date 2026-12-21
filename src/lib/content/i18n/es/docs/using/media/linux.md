# Fotos, archivos y mensajes de voz

Envía y abre adjuntos y mensajes de voz en White Noise para Windows y Linux.

El texto sigue la versión `v2026.11.27-build.2` (consulta [Compatibilidad](/docs/compatibility#linux-and-windows)) y se aplica a Windows y Linux salvo que se indique lo contrario. Las capturas muestran la aplicación de Linux en la versión `v2026.10.6-build.1` con datos ficticios y sin conexión. No se han verificado el intercambio de mensajes entre clientes ni la recuperación completa.

## Enviar fotos o archivos

1. Abre la conversación y haz clic en el clip del cuadro de redacción.
2. Elige uno o varios archivos en el selector de archivos.
3. Revisa los adjuntos preparados sobre el cuadro de redacción. Haz clic en el control de quitar de un adjunto si elegiste el archivo equivocado.
4. Pulsa Enter para enviar. Puedes enviar adjuntos sin añadir texto.

También puedes pegar una imagen o archivos copiados en el cuadro de redacción con Ctrl+V. Si el tipo de archivo o la imagen del portapapeles es compatible, queda listo como adjunto.

Los adjuntos del chat usan la vía cifrada de Marmot para contenido multimedia. Las fotos de perfil son distintas: se publican y cualquiera puede verlas. Consulta [Tu perfil](/docs/using/profiles/linux).

<figure><a href="/docs/linux/composer.svg"><img src="/docs/linux/composer.svg" alt="Cuadro de redacción con el borrador ficticio The squirrels borrowed the meeting agenda y los controles para adjuntar archivos y grabar audio." loading="lazy" width="692" height="107" /></a><figcaption class="type-small">Un borrador ficticio en el cuadro de redacción de una versión anterior. El clip añade adjuntos y el micrófono inicia la grabación. No se envió ningún mensaje. Selecciona la imagen para ampliarla.</figcaption></figure>

## Grabar un mensaje de voz

El botón de micrófono empieza a grabar con el dispositivo de entrada predeterminado del sistema. En el escritorio basta con un clic. En el teléfono tienes que mantener pulsado el control.

1. Haz clic en el micrófono del cuadro de redacción.
2. Espera a que **Starting microphone…** dé paso al temporizador **Recording**. Mientras hablas, comprueba el tiempo y el medidor del nivel de entrada.
3. Haz clic en **Send** (Enviar) o pulsa Enter para detener la grabación y enviarla como un adjunto WAV.
4. Para descartarla, haz clic en **Cancel** (Cancelar) o pulsa Esc.

**Send** envía la grabación directamente, sin vista previa en el borrador. Si White Noise no puede abrir el micrófono, revisa el dispositivo de entrada y sus permisos en la configuración del sistema y vuelve a intentarlo. En Windows, comprueba que esté activado **Permitir que las aplicaciones de escritorio accedan al micrófono** en Configuración de Windows, en **Privacidad y seguridad > Micrófono** (**Privacidad > Micrófono** en Windows 10).

## Reproducir y previsualizar adjuntos

Las imágenes pueden aparecer como álbumes, mientras que el video y el audio tienen controles de reproducción en la conversación. Abre un adjunto para usar su vista previa. Entre las vistas previas compatibles hay PDF, archivos comprimidos, archivos de código fuente con resaltado de sintaxis y modelos STL, OBJ, FBX y GLB.

Las miniaturas y vistas previas de PDF ofrecen **Fullscreen** (Pantalla completa). Llena la ventana de la app, no el escritorio. Usa los controles de página para moverte por el documento; **Exit fullscreen** (Salir de pantalla completa) vuelve a la vista previa, y Esc la cierra.

Las vistas previas GLB muestran escenas estáticas que puedes girar, ampliar e inspeccionar. El visor no carga recursos externos del modelo y omite las animaciones y algunas funciones avanzadas o de compresión, aunque estén presentes en el archivo original.

Los tipos de archivo no compatibles también se pueden guardar. Una vista previa no garantiza que un archivo sea seguro para ejecutarlo en otro programa.

En Linux, las aplicaciones webxdc (`.xdc`) se ejecutan en un visor aparte. En Windows aparecen como tarjetas y no se pueden ejecutar. El resto de los adjuntos funciona igual que en Linux.

## Guardar un archivo fuera de White Noise

> Un adjunto guardado es una copia legible fuera del almacenamiento cifrado del chat. Otros programas y cualquiera con acceso al destino podrían leerla. Los mensajes temporales y la eliminación posterior no eliminan esa copia.

Haz clic en **Save** (Guardar) en la vista previa de un adjunto, o haz clic derecho en el mensaje y elige **Save** seguido del nombre de archivo del adjunto. Elige un destino en el cuadro de diálogo de guardado.

El control **Files** (Archivos) del encabezado del chat abre el explorador de archivos de la conversación. Group settings (Configuración del grupo) también muestra el contenido compartido. Estas vistas ayudan a encontrar un adjunto sin revisar la conversación a mano.

## Transcribir audio o dictar un borrador

1. Abre **Settings > Language & speech** y busca **Speech to text**.
2. Actívalo y selecciona un **Transcription model** (Modelo de transcripción) para descargar. Espera a que esté disponible.
3. En un adjunto de audio, usa **Transcribe** (Transcribir) para convertir la voz en texto de forma local.

Los adjuntos M4A usan la tarjeta de audio y su control Transcribe, incluidos los archivos que otro cliente etiqueta como `video/mp4`. La descarga de modelos requiere una conexión de red; el reconocimiento de voz en sí se ejecuta en tu dispositivo.

Al activar la conversión de voz a texto, aparece **Dictate** en el cuadro de redacción. Convierte lo que dices en un borrador de texto sin enviarlo automáticamente. Revisa el borrador antes de enviarlo. Si quieres enviar la grabación, sigue los pasos del micrófono que se indican arriba.

## Enlaces de imágenes y privacidad

> Las vistas previas automáticas de enlaces contactan con servidores externos, que pueden ver tu dirección IP. Un enlace a una imagen no es lo mismo que un adjunto cifrado enviado a través del chat.

Los enlaces directos a archivos JPG, PNG, GIF y WebP pueden mostrar una tarjeta con la imagen. Para detener las nuevas solicitudes automáticas de vistas previas, desactiva **Link previews** en **Settings > Connection**. Los adjuntos del chat se siguen descargando.

Los enlaces de mapas también pueden mostrar tarjetas de ubicación. La primera te pregunta si quieres cargar los datos del mapa. Lee ese aviso antes de permitir conexiones con terceros. Recibir una tarjeta de mapa no comparte tu propia ubicación. Para enviar una ubicación, usa **Send location** en **More tools** del cuadro de redacción. Consulta [Controles de privacidad](/docs/using/privacy/linux#locations).

## Si un archivo no llega o no se abre

Haz clic en el aviso de reintento de un adjunto con error para volver a intentar la descarga. Si un envío está marcado como **Failed**, elige **Retry**. Comprueba la conexión y lee el mensaje de estado antes de enviar otra copia.

Si la descarga falla repetidamente, consulta [Registros locales y diagnósticos](/docs/settings/linux/diagnostics). Excluye los archivos adjuntos privados y el texto de mensajes descifrados de los informes de errores públicos.

## Relacionado

- [Mensajes](/docs/using/messages/linux)
- [Controles de privacidad](/docs/using/privacy/linux)
- [Configuración de Linux y Windows](/docs/settings/linux)
