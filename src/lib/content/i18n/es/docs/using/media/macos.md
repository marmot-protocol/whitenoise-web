# Contenido multimedia y descargas

Envía archivos, fotos, mensajes de voz, GIF y stickers, y elige dónde se guardan las descargas en tu Mac.

Esta guía se basa en el [código fuente de macOS revisado](/docs/compatibility#macos).

## Envía archivos y fotos

En una conversación abierta puedes usar cualquiera de estas opciones.

- Haz clic en **Añadir adjunto**, luego en **Archivos…** y elige los archivos.
- Arrastra los archivos a la conversación.
- Pega una imagen en el campo **Mensaje**.

Puedes adjuntar hasta 10 archivos en un mensaje. Si un archivo es demasiado grande, White Noise te avisa y muestra el límite. Pulsa Retorno para enviar.

## Abre y guarda los archivos que recibes

White Noise puede descargar automáticamente el contenido multimedia que recibes, hasta el **Tamaño máximo de descarga automática** que indiques en **Uso de datos**. En el contenido que aún no se haya descargado aparece **Descargar**. Haz clic ahí para obtener el archivo. Si falla la descarga, haz clic en **Reintentar descarga**.

**Antes de abrir un archivo**, ten en cuenta que las apps, los scripts y los instaladores pueden ejecutar programas o cambiar los ajustes de tu Mac. Con estos archivos, White Noise te pregunta si quieres abrirlos y ofrece **Abrir de todos modos**. Abre un archivo solo si confías en quien te lo envió y contabas con recibirlo.

- Haz clic en una foto para verla. Usa **Imagen anterior** e **Imagen siguiente** para recorrer las fotos de la conversación y **Guardar como…** para conservar una copia.
- Haz clic en un archivo para abrirlo. Cuando termina una descarga, aparece un aviso con la opción **Mostrar en el Finder**.

Para ver todo lo compartido en un chat, abre su información con Control + Comando + I y haz clic en **Ver contenido compartido**. Tiene las pestañas **Multimedia** y **Archivos**.

## Mensajes de voz

Para grabar, haz clic en **Mensaje de voz** junto al campo **Mensaje**. Haz clic en **Finalizar grabación**, escúchala si quieres y haz clic en **Enviar**. **Eliminar grabación** la descarta.

Cuando recibas un mensaje de voz, usa **Velocidad de reproducción** para escucharlo más rápido. Cuando termina un mensaje de voz, White Noise reproduce automáticamente el siguiente mensaje de voz consecutivo de la conversación. Haz clic en **Transcribir** para convertirlo en texto en este Mac. La primera vez quizá tengas que hacer clic en **Descargar modelo de voz**. **Mostrar transcripción** y **Ocultar transcripción** controlan si se ve el texto.

## GIFs

Las versiones directas en DMG incluyen búsqueda de GIF. Si compilas la app desde el código fuente, la búsqueda de GIF requiere una clave de API de GIPHY del paso de configuración opcional en las [instrucciones de compilación para Mac](https://github.com/marmot-protocol/whitenoise-mac/blob/master/README.md#building-and-running).

**Antes de buscar**, ten en cuenta que tu búsqueda y tu dirección IP se envían a GIPHY. Al abrir un GIF recibido, también se contacta con GIPHY.

Elige **Añadir adjunto > GIFs**, usa **Buscar en GIPHY** y haz clic en un GIF para enviarlo. Los GIF que recibes muestran **Cargar GIF** hasta que haces clic en ellos, a menos que actives la carga automática en [Ajustes de privacidad y seguridad](/docs/using/privacy/macos#remote-content).

## Stickers

**Antes de añadir un paquete**, ten en cuenta que los paquetes de stickers son públicos, White Noise no los revisa y la lista de los que instalas se publica en tus relés. Los stickers se cargan desde los servidores elegidos por la persona que creó cada paquete. Esos servidores pueden ver tu dirección IP.

1. Elige **Añadir adjunto > Stickers**. Si no tienes ningún paquete, haz clic en **Explorar paquetes de stickers**.
2. En **Paquetes de stickers**, elige un paquete en **Descubrir** y haz clic en **Añadir**. También puedes pegar un enlace de Sonar a un paquete de stickers o un naddr en **Añadir con enlace** y hacer clic en **Abrir enlace**.
3. Haz clic en un sticker para enviarlo.

Los paquetes instalados aparecen en **Instalados**. Allí, **Eliminar** desinstala un paquete y **Copiar enlace** copia un enlace que otras personas pueden usar para añadirlo. En los stickers que recibes de paquetes que aún no has instalado, aparece **Haz clic para cargar el sticker**, salvo que la carga automática esté activada.

## Emojis personalizados

Elige **Añadir adjunto > Emojis personalizados** para usar conjuntos de emojis. En **Conjuntos de emojis**, instala un conjunto desde **Descubrir**, en **De tu lista de emojis** o pegando su dirección en **Añadir con enlace**. **Eliminar** quita los emojis de ese conjunto del selector. Los mensajes que ya enviaste los conservan.

## Ubicación de las descargas y almacenamiento

Estos ajustes se aplican al perfil actual. Abre Configuración y luego **Uso de datos**.

- **Guardar descargas en** muestra la carpeta. Haz clic en **Cambiar carpeta…** para elegir otra o activa **Preguntar siempre dónde guardar**.
- **Límite de almacenamiento de descargas**, **Mantener espacio libre** y **Tamaño máximo de descarga automática** controlan cuánto guarda White Noise. Cuando se llena el almacenamiento, las descargas se detienen y se conservan los archivos existentes.
- **Gestionar almacenamiento** muestra los **Archivos adjuntos más grandes** y ofrece **Eliminar archivos adjuntos antiguos** y, en cada chat, **Eliminar todos los archivos adjuntos…**. Los mensajes conservan sus adjuntos. Puedes volver a descargarlos mientras sigan disponibles.
- **Almacenamiento multimedia** contiene copias cifradas de archivos adjuntos en este Mac. **Borrar caché…** elimina esas copias sin borrar las cuentas, los mensajes, los borradores ni los ajustes. Las cachés de contenido multimedia compartido y de vistas previas de enlaces cifradas también se borran cuando cierras sesión, desvinculas o eliminas una cuenta.

<figure><a href="/docs/macos/data-usage.svg"><img src="/docs/macos/data-usage.svg" alt="Ajustes de Uso de datos en White Noise para macOS con carpeta de descargas, límites de almacenamiento, Gestionar almacenamiento y Almacenamiento multimedia." loading="lazy" width="760" height="672" /></a><figcaption class="type-small">Uso de datos controla las carpetas de descargas, los límites de almacenamiento, Gestionar almacenamiento y el Almacenamiento multimedia cifrado. Selecciona la imagen para ampliarla.</figcaption></figure>

## Más información

- [Mensajes](/docs/using/messages/macos)
- [Ajustes de privacidad y seguridad](/docs/using/privacy/macos)
- [Configuración en macOS](/docs/settings/macos)
