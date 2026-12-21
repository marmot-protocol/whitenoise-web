# Configuración de Linux y Windows

Abre **Settings** desde la barra de navegación. La configuración se organiza en categorías. Usa **Search settings** para buscar un control por su nombre. Las rutas de esta guía usan las etiquetas en inglés.

El texto sigue la versión `v2026.11.27-build.2` (consulta [Compatibilidad](/docs/compatibility#linux-and-windows)) y se aplica a Windows y Linux salvo que se indique lo contrario. Las capturas muestran la aplicación de Linux en la versión `v2026.10.6-build.1` con datos ficticios y sin conexión. No se han verificado el intercambio de mensajes entre clientes ni la recuperación completa.

<figure><a href="/docs/linux/settings-overview.svg"><img src="/docs/linux/settings-overview.svg" alt="Categorías de configuración de una versión anterior, entre ellas Appearance, General, Notifications, Keys and identity, Storage y Advanced." loading="lazy" width="1036" height="580" /></a><figcaption class="type-small">Configuración en una versión anterior. Las categorías de la versión actual se llaman Account &amp; devices, Appearance, Notifications, Chats, Language &amp; speech, Privacy &amp; storage, Connection, Advanced y Help &amp; about. Selecciona la imagen para ampliarla.</figcaption></figure>

<a id="linux-settings"></a>
<a id="network-and-identity"></a>

## Cuenta y dispositivos

- En **Profile & devices** tienes **Edit profile** y **Linked devices**. Consulta [Tu perfil](/docs/using/profiles/linux).
- En **Keys & identity** puedes copiar o mostrar tu clave pública (**Public key (npub)**).
- En **Device vault** puedes usar **Change vault password** y, si usas una cuenta con clave local, **Export encrypted key (ncryptsec)**.
- En **Key packages**, usa **Publish** y **Refresh** para publicar o renovar las claves de invitación que permiten que otras personas te añadan a sus chats.
- En **Security actions**, **Rotate key package now** invalida el paquete actual y sube uno nuevo. No es una copia de seguridad de la cuenta. **Reveal secret key (nsec)** muestra la clave secreta de una cuenta local.

Desde aquí no puedes mostrar ni exportar las claves secretas de un firmante remoto. Lee [Copia de seguridad y recuperación de tu cuenta](/docs/using/recovery/linux) antes de cambiar contraseñas, vincular dispositivos o quitar cuentas. Puedes cambiar de cuenta y usar **Sign out** o **Sign out and wipe** desde tu perfil.

<a id="general-and-appearance"></a>
<a id="appearance--theme"></a>
<a id="appearance--interface"></a>
<a id="appearance--avatars"></a>

## Apariencia

- En **Theme**, elige **System**, **Light**, **Dark** o **Browse themes**. Pasa el puntero sobre un tema para verlo. Si apartas el puntero o pulsas Esc, vuelve el tema guardado.
- En **Text & size** están **Message text size** e **Interface zoom**.
- **Accent color** cambia el color de énfasis.
- En **Interface** están **Hand-drawn filter**, **Theme font**, **Emoji style** y **Scroll speed**.
- En **Layout**, ajusta **Center the conversation**, **Message line limit** y la forma de los avatares. Elige **Never** para mantener los mensajes desplegados.
- En **Sharing**, **Share this theme** permite enviar un tema personalizado a un chat.
- En **Accessibility** están **Reduce motion** e **Increase contrast**.

## Notificaciones

En **Desktop alerts** están **Desktop notifications**, **Desktop alert sound**, **Message previews** y **Send a test notification**. Para ajustar el sonido o la vista previa, o para enviar una prueba, activa **Desktop notifications**. En **In-app sounds** está **Message tones**. Consulta [Notificaciones](/docs/using/notifications/linux).

<a id="general--messaging"></a>

## Chats

- Con **Customize composer** eliges los accesos directos que aparecen al lado del borrador.
- En **Quick reactions** puedes configurar hasta 16 reacciones de un toque (**One-tap reactions**).
- En **Custom emoji** puedes gestionar los emojis que has subido y usar **Browse emoji sets**. Al previsualizar o importar un conjunto, la aplicación se conecta a los servidores de sus imágenes.
- En **GM button** eliges lo que envía el botón GM.
- En **Folders** organizas los chats y configuras las reglas para moverlos automáticamente. Consulta [Mensajes](/docs/using/messages/linux).

Enter envía el mensaje y Shift+Enter inserta una línea nueva.

<a id="general--language"></a>
<a id="speech"></a>

## Idioma y voz

- En **Language and formats** están **Interface language**, **Time format** y **Date format**. La interfaz está disponible en inglés, italiano, alemán, japonés y coreano.
- **Message translation** traduce los mensajes recibidos en tu dispositivo tras descargar unos 2,5 GB. Al activar **Enable local translation**, aceptas los términos y la política de usos prohibidos de Gemma. Solo se ofrece en compilaciones nativas de Linux, como AppImage y Flatpak. En Windows y en los archivos tar portátiles, aparece **Message translation is available in native Linux builds.**
- En **On this device** están **Speech to text** y **Read aloud**. Al activar **Speech to text** se añade **Transcription model**, y al activar **Read aloud** se añade **Speech model**. Cada función se ejecuta en tu dispositivo una vez que descargas allí su modelo. Consulta [Fotos, archivos y mensajes de voz](/docs/using/media/linux).

<a id="storage"></a>

## Privacidad y almacenamiento

- En **Disappearing messages**, **Default disappearing messages** fija el temporizador para los chats nuevos que crees con la cuenta actual. Los chats existentes conservan sus temporizadores.
- En **Usage reporting**, **Share usage and diagnostics** empieza desactivado. Consulta [Diagnóstico](/docs/settings/linux/diagnostics).
- En **Media cache**, **Cached attachments** muestra los adjuntos en caché y **Clear cache** los borra.
- En **Data folder**, **Location** muestra la ubicación de los datos y ofrece **Copy** y **Open folder**. En Windows la ubicación es `%LOCALAPPDATA%\whitenoise`.
- En **Encrypted backups** están **Back up local data**, **Import a backup** y **Last backup**.

> **Antes de borrar la caché o importar una copia:** Al borrar la caché se eliminan los adjuntos almacenados en ella. Importar una copia sustituye la configuración, los borradores, los emojis personalizados y los temas de este dispositivo. Las copias no contienen claves de cuentas, estados de cifrado de grupos ni historiales de mensajes. Guarda una copia independiente de la identidad y lee primero la [guía de recuperación](/docs/using/recovery/linux).

En Linux, algunos archivos de la aplicación pueden estar fuera de la carpeta de datos. La configuración puede estar en una carpeta aparte.

## Conexión

**Relay status** muestra el estado de la conexión. **Published outbox relays** y **Published inbox relays** son tus listas de relés publicadas, y **Republish relay lists** permite volver a publicarlas. **Event fetch relays** se usan para abrir los eventos de Nostr enlazados. No son los relés de tus chats. Consulta [Relés](/docs/settings/relays).

Aquí también están **Link previews**, **Trusted link sites**, **Location maps**, **Open locations in**, **Open events in** y **Open git patches in**. Consulta [Controles de privacidad](/docs/using/privacy/linux).

En **SOCKS5 proxy**, activa **Use a SOCKS5 proxy**, escribe la dirección IP numérica y el puerto, elige **Save** y reinicia White Noise. **Use username and password** guarda las credenciales en tu bóveda. El proxy resuelve los nombres de los relés, mientras que las comprobaciones de servidores multimedia siguen usando el DNS local. Los navegadores externos y otras aplicaciones no usan este ajuste. En Windows, tampoco lo usan las comprobaciones de actualizaciones. En Linux, las comprobaciones de actualizaciones del AppImage se desactivan mientras haya un proxy configurado.

<a id="general--startup"></a>
<a id="advanced-ai-agents-and-about"></a>

## Opciones avanzadas

- **Audit logs** guarda archivos de auditoría de grupos en este dispositivo. Empieza desactivado. Consulta [Diagnóstico](/docs/settings/linux/diagnostics).
- En **Graphics** está **Renderer**. Si la ventana no se dibuja bien, prueba OpenGL o CPU y reinicia White Noise.
- En **Startup** están **Launch at login**, **Start minimized to tray**, **Close to tray** y **Restore last selected chat on launch**. Si eliges iniciar minimizado, el cambio se aplica la próxima vez que abras la aplicación. Con **Close to tray**, White Noise sigue ejecutándose en el área de notificación cuando cierras la ventana.
- **AI agents** ofrece instrucciones de configuración para conectores de agentes. Revisa las instrucciones antes de pegarlas en un agente que ejecutes y en el que confíes. Incluyen el npub público de la cuenta activa y excluyen la clave secreta. La instalación del conector corre por tu cuenta.
- En **Developer**, **Developer mode** añade **Debug** y **KP inspector**. Puedes usar los chats sin activar este modo.

En Windows, **Launch at login** añade una entrada `WhiteNoise` a los programas de inicio de tu usuario. Si mueves la carpeta portátil, desactiva y activa el ajuste para que apunte a la nueva ubicación.

## Ayuda e información de la aplicación

- En **Support**, **Reach out to support** abre un chat privado con el equipo de soporte de White Noise. **Keyboard shortcuts** muestra los atajos de teclado.
- **Troubleshooting** enlaza a la ayuda para problemas habituales.
- La versión de la aplicación y **Updates**. En Windows y en el AppImage, **Updates** muestra el estado de las actualizaciones y ofrece **Check now**. El AppImage también tiene **Automatically download updates**. Los demás paquetes de Linux no muestran controles de actualización. Consulta [Mantener White Noise al día](/docs/get-started/install/linux#keep-white-noise-up-to-date).
