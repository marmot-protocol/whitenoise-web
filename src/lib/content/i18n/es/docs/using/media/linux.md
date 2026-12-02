# Fotos, archivos y mensajes de voz

Adjunta archivos, graba audio y abre el contenido multimedia recibido en White Noise para Linux.

El texto sigue el [código fuente de Linux revisado](/docs/compatibility#linux). Las capturas muestran `v2026.10.6-build.1` con datos sintéticos sin conexión. Los controles pueden variar; no se han verificado la mensajería entre clientes distintos ni la recuperación completa.

## Enviar fotos o archivos

1. Abre la conversación y haz clic en el clip del cuadro de escritura.
2. Elige uno o varios archivos en el selector de archivos.
3. Revisa los adjuntos preparados sobre el cuadro de escritura. Haz clic en el control de quitar de un adjunto si elegiste el archivo equivocado.
4. Pulsa Intro para enviar. Puedes enviar adjuntos sin añadir texto.

También puedes pegar en el cuadro de escritura una imagen o archivos copiados con Ctrl+V. Una imagen o un archivo compatible del portapapeles se convierte en un adjunto preparado en lugar de texto pegado.

Los adjuntos del chat usan la vía cifrada de Marmot para contenido multimedia. Las fotos de perfil son distintas: se publican de forma pública. Consulta [Tu perfil](/docs/using/profiles/linux).

<figure><a href="/docs/linux/composer.svg"><img src="/docs/linux/composer.svg" alt="Cuadro de escritura con el borrador ficticio The squirrels borrowed the meeting agenda, con controles de adjunto y de micrófono." loading="lazy" width="692" height="107" /></a><figcaption class="type-small">Un borrador ficticio en el cuadro de escritura real. El clip añade adjuntos; el micrófono inicia la grabación. No se envió nada. Selecciona la imagen para ampliarla.</figcaption></figure>

## Grabar un mensaje de voz

El botón del micrófono inicia la grabación con el dispositivo de entrada predeterminado de tu sistema. A diferencia de los controles móviles de mantener pulsado para grabar, en Linux se empieza con un clic.

1. Haz clic en el micrófono del cuadro de escritura.
2. Observa el temporizador **Recording** (Grabando) y el medidor de nivel de entrada mientras hablas.
3. Haz clic en **Send** (Enviar) o pulsa Intro para detener la grabación y enviarla como un adjunto WAV.
4. Para descartarla, haz clic en **Cancel** (Cancelar) o pulsa Esc.

**Send** envía la grabación; no coloca una vista previa en tu borrador para revisarla. Si White Noise no puede abrir el micrófono, revisa el dispositivo de entrada y el acceso al micrófono en los ajustes de tu escritorio, y vuelve a intentarlo.

## Reproducir y previsualizar adjuntos

Las imágenes pueden aparecer como álbumes, mientras que el video y el audio tienen controles de reproducción en la conversación. Abre un adjunto para usar su vista previa. Entre las vistas previas compatibles hay PDF, archivos comprimidos, archivos de código fuente con resaltado de sintaxis y modelos STL, OBJ, FBX y GLB.

Las miniaturas y vistas previas de PDF ofrecen **Fullscreen** (Pantalla completa). Llena la ventana de la app, no el escritorio. Usa los controles de página para moverte por el documento; **Exit fullscreen** (Salir de pantalla completa) vuelve a la vista previa, y Esc la cierra.

Las vistas previas de GLB son escenas estáticas con órbita, zoom y un inspector. No se admiten las animaciones ni algunas funciones de modelos comprimidos o avanzados, y el visor no obtiene los recursos externos de un modelo. Que un archivo se abra sin esas funciones no significa que el archivo original no las tenga.

Un tipo de archivo no compatible aún se puede guardar. Una vista previa no garantiza que un archivo sea seguro para ejecutarlo en otro programa.

## Guardar un archivo fuera de White Noise

> Un adjunto guardado es una copia legible fuera del almacenamiento cifrado del chat. Otros programas y cualquiera con acceso al destino podrían leerla. Los mensajes temporales y la eliminación posterior no eliminan esa copia.

Haz clic en **Save** (Guardar) en la vista previa de un adjunto, o haz clic derecho en el mensaje y elige **Save** seguido del nombre de archivo del adjunto. Elige un destino en el cuadro de diálogo de guardado.

El control **Files** (Archivos) del encabezado del chat abre el explorador de archivos de la conversación. Group settings (Configuración del grupo) también muestra el contenido compartido. Estas vistas ayudan a encontrar un adjunto sin revisar la conversación a mano.

## Transcribir audio o dictar un borrador

1. Abre Settings (Configuración) y busca **Speech to text** (Voz a texto).
2. Actívalo y selecciona un **Transcription model** (Modelo de transcripción) para descargar. Espera a que esté disponible.
3. En un adjunto de audio, usa **Transcribe** (Transcribir) para convertir la voz en texto de forma local.

Los adjuntos M4A usan la tarjeta de audio y su control Transcribe, incluidos los archivos que otro cliente etiqueta como `video/mp4`. La descarga de modelos requiere una conexión de red; el reconocimiento de voz en sí se ejecuta en tu dispositivo.

Cuando la función de voz a texto está activada, **Dictate** (Dictar) aparece en el cuadro de escritura. Produce texto de borrador en lugar de enviar una grabación de voz. Revisa ese texto antes de enviarlo. Para enviar tu voz en sí, usa los pasos de grabación con el micrófono descritos arriba.

## Enlaces de imágenes y privacidad

> Las vistas previas automáticas de enlaces contactan con servidores externos, que pueden ver tu dirección IP. Un enlace a una imagen no es lo mismo que un adjunto cifrado enviado a través del chat.

Los enlaces directos JPG, PNG, GIF y WebP pueden mostrar tarjetas de imagen en línea. Para detener las nuevas solicitudes automáticas de vista previa, desactiva **Link previews** (Vistas previas de enlaces) en **Settings > Advanced > Privacy** (Configuración > Avanzado > Privacidad). Esto no detiene las descargas de adjuntos del chat.

Los enlaces de mapas también pueden mostrar tarjetas de ubicación. La primera tarjeta pide permiso antes de cargar los datos del mapa; revisa ese aviso antes de permitir solicitudes externas. Recibir una tarjeta de mapa no hace que la app de Linux comparta tu propia ubicación. Consulta [Controles de privacidad](/docs/using/privacy/linux).

## Si un archivo no llega o no se abre

Haz clic en un banner de reintento de una imagen o un contenido multimedia fallido para intentar la descarga de nuevo. Si un mensaje saliente muestra **failed · tap to retry** (error · toca para reintentar), haz clic en él para reintentar el envío. Revisa la conexión y lee el mensaje de estado antes de enviar otra copia.

Si las descargas fallan repetidamente, consulta [Diagnósticos y registros locales de Linux](/docs/settings/linux/diagnostics). Evita incluir adjuntos privados o texto descifrado de mensajes en un informe de error público.

## Relacionado

- [Mensajes](/docs/using/messages/linux)
- [Controles de privacidad](/docs/using/privacy/linux)
- [Configuración de Linux](/docs/settings/linux)
