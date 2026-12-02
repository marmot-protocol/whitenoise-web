# Configuración de Linux

Abre **Settings** (Configuración) desde la barra de navegación. La página de inicio ofrece tareas y categorías; una categoría puede tener varias páginas. Las rutas que aparecen abajo usan las etiquetas en inglés.

El texto sigue el [código fuente de Linux revisado](/docs/compatibility#linux). Las capturas de pantalla muestran `v2026.10.6-build.1` con datos sintéticos sin conexión. Los controles pueden ser distintos; no se han verificado la mensajería entre clientes ni la recuperación completa.

<figure><a href="/docs/linux/settings-overview.svg"><img src="/docs/linux/settings-overview.svg" alt="Categorías de configuración de Linux, entre ellas Appearance, General, Notifications, Keys and identity, Storage y Advanced." loading="lazy" width="1036" height="580" /></a><figcaption class="type-small">Elige una categoría de configuración y después una tarea o una página. Selecciona la imagen para ampliarla.</figcaption></figure>

## General y apariencia

### General > Startup

Elige **Launch at login**, **Start minimized to tray**, **Close to tray** y **Restore last selected chat on launch**. Iniciar minimizada surte efecto en el siguiente inicio. Cerrar a la bandeja oculta la ventana en lugar de salir.

### General > Language

Define **Interface language**, **Time format** y **Date format**. Están disponibles inglés, italiano, alemán y japonés.

### General > Messaging

Configura **One-tap reactions** y **Custom emoji**, incluida la importación de conjuntos de emojis de Nostr. Previsualizar e importar conjuntos contacta con los servidores que alojan sus imágenes.

### Appearance > Theme

Explora los temas **Dark** y **Light**. Al pasar el cursor se previsualiza un tema; al apartarlo o pulsar Escape se restaura tu elección guardada. Haz clic para conservar un tema.

### Appearance > Interface

Ajusta los controles de lectura y de conversación:

- **Interface zoom** y **Message text size**.
- **Emoji style** y **Scroll speed**.
- **Reduce motion** y **Centred conversation**.
- **Message line limit**. Un límite de líneas de 0 mantiene los mensajes expandidos.

### Appearance > Avatars

Cambia el aspecto de los avatares.

**Folders** organiza los chats y sus reglas automáticas de archivado. Consulta [Mensajes](/docs/using/messages/linux) para ver los controles cotidianos del chat. Intro envía los mensajes y Mayús+Intro inserta una nueva línea; estas guías no dan por hecho que en Linux exista la preferencia de la tecla Intro de los móviles.

## Notificaciones

Abre **Settings > Notifications**:

- **Desktop notifications** te avisa de los mensajes nuevos fuera de la conversación que estás viendo en ese momento.
- **Play a sound** controla el sonido de las notificaciones.
- **Interface sounds** reproduce tonos breves cuando un mensaje sale, llega o no se puede enviar.
- **Show message preview** controla el cuerpo de la notificación. Si está desactivado, se sustituye por **New message**; no quita el título de la notificación.
- **Send test** envía una prueba con las opciones de sonido y de vista previa actuales, aunque Desktop notifications esté desactivado.

La app debe seguir en ejecución y desbloqueada para recibir mensajes. **Close to tray** la mantiene en ejecución; al bloquear se cierran las conexiones hasta que la desbloqueas. Que se muestren las notificaciones de escritorio también depende de tu servicio de notificaciones de Linux. Consulta [Notificaciones](/docs/using/notifications/linux).

## Voz

**Speech > Dictation** contiene los controles de voz a texto, y **Speech > Read aloud** contiene los controles de lectura. La voz a texto procesa el audio de forma local después de que la actives; puede que haya que descargar los modelos de voz necesarios. Consulta [Fotos, archivos y mensajes de voz](/docs/using/media/linux).

## Red e identidad

**Network & relays > Relays** muestra la conectividad y tus listas publicadas de salida y de entrada. **Linked events** define los relays de obtención de eventos y el cliente web que se usa para abrir eventos de Nostr. Son listas distintas: los relays de obtención de eventos no son los ajustes de relays de tu chat. Consulta [Relés](/docs/settings/relays).

Los controles de **SOCKS5 proxy** requieren pulsar **Save** y reiniciar la app. Usa una dirección IP numérica y un puerto, no una URL ni un nombre de host. Las credenciales, cuando están activadas, se guardan en la bóveda. El proxy resuelve los nombres de los relays, pero las comprobaciones de los servidores de medios siguen usando el DNS local, y los navegadores externos y otras apps no usan este ajuste.

**Keys & identity** tiene tres páginas:

- **Identity**: consulta y copia tu **Public key (npub)**.
- **Key packages**: publica (**Publish**), actualiza (**Refresh**) y rota (**Rotate**) las claves de invitación. La rotación invalida el paquete actual; no es una copia de seguridad de la cuenta.
- **Security**: **Change vault password**, además de **Export encrypted key (ncryptsec)** y **Reveal private key (nsec)** para cuentas con clave local. Las claves privadas de los firmantes remotos no se pueden revelar ni exportar aquí.

Lee [Copia de seguridad y recuperación de tu cuenta](/docs/using/recovery/linux) antes de cambiar contraseñas o eliminar cuentas. El cambio de cuenta y **Sign out** están en las pantallas de cuenta y de perfil, en lugar de en una página de claves del perfil como en el móvil.

## Almacenamiento

**Settings > Storage** muestra **Cached attachments** y una acción **Clear cache**, además de **Location**, **Create backup...**, **Import...** y **Last backup**.

> **Antes de borrar o importar:** Borrar la caché elimina los adjuntos guardados en caché local. Importar una copia de seguridad reemplaza los ajustes guardados y otros archivos incluidos. La copia de seguridad de Storage no contiene claves de cuenta, el estado de cifrado de los grupos ni el historial de mensajes, a pesar de la etiqueta **Back up everything** de la fila. Conserva una copia de seguridad de identidad aparte y lee antes la [guía de recuperación](/docs/using/recovery/linux).

Usa **Location > Copy** o **Open folder** para encontrar el directorio de datos de la app. El directorio de configuración es distinto, así que esta ubicación no es un inventario completo de los archivos de la app.

## Avanzado, agentes de IA y Acerca de

**Advanced > Privacy** contiene **Link previews**, **Location maps**, **Open locations in**, **Share usage and diagnostics** y **Trusted link sites**. **Advanced > Audit logs** administra los archivos de registro grabados. Tanto el uso compartido de diagnósticos como el registro de auditoría empiezan desactivados. Consulta [Controles de privacidad](/docs/using/privacy/linux) y [Diagnósticos y registros locales de Linux](/docs/settings/linux/diagnostics).

**Advanced > Developer > Developer mode** muestra **Debug** y herramientas técnicas de paquetes de claves. No es necesario para la mensajería normal.

**AI agents** ofrece indicaciones de configuración para conectores. Revisa cada indicación antes de copiarla en un agente que ejecutes tú y en el que confíes. Incluye el npub público de la cuenta activa, no su clave privada; White Noise no instala el conector por ti.

**About** muestra la versión de la app y la información de la sesión. No des por hecho que los controles de actualización automática de Windows estén disponibles en Linux; usa las instrucciones de versiones y paquetes de Linux para tu instalación.
