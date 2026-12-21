# Controles de privacidad

Los controles de privacidad de White Noise para Windows y Linux abarcan la bóveda del dispositivo, las notificaciones, las solicitudes de red y el bloqueo local de contactos. Los chats cifrados protegen el contenido de los mensajes. Tu perfil público, los archivos descargados y algunos ajustes de la aplicación quedan fuera de ese cifrado.

El texto sigue la versión `v2026.11.27-build.2` (consulta [Compatibilidad](/docs/compatibility#linux-and-windows)) y se aplica a Windows y Linux salvo que se indique lo contrario. Las capturas muestran la aplicación de Linux en la versión `v2026.10.6-build.1` con datos ficticios y sin conexión. No se han verificado el intercambio de mensajes entre clientes ni la recuperación completa.

## Bloquea la bóveda del dispositivo

Elige **Lock now** en la barra de estado o en el menú de la lista de chats, o pulsa **Ctrl+P** y búscalo en la lista de comandos. Al bloquear se cierran las conexiones de la aplicación y se borran la clave de la bóveda y el estado de sesión. La ventana queda abierta en la pantalla de contraseña. Introduce la contraseña de la bóveda para reconectar.

Si usas un firmante remoto, la cuenta se desconecta cuando bloqueas o reinicias White Noise. Su clave privada de identidad permanece en el firmante. En la bóveda se guardan las claves de sesión del cliente y las claves locales del dispositivo.

**Close to tray** solo oculta la ventana y deja abierta la bóveda. Estas guías no cubren el bloqueo automático por inactividad, el inicio de sesión con datos biométricos ni el bloqueo de capturas. Bloquea también la pantalla del equipo cuando te alejes.

Guarda bien la contraseña de la bóveda. Si la olvidas, tendrás que borrar la bóveda y sus secretos cifrados para seguir usando White Noise en el equipo. Lee [Copia de seguridad y recuperación de tu cuenta](/docs/using/recovery/linux) antes de cambiar de dispositivo o de borrar los datos.

## Entiende qué se guarda localmente

La bóveda protege los secretos de las cuentas y una clave que se usa para cifrar datos locales como los envíos en cola y la caché multimedia. Cifra esos datos, no toda la carpeta. White Noise guarda la configuración, como los borradores, los apodos privados y el estado de bloqueo, en otro archivo, y guarda por separado los identificadores de mensajes ocultos. La contraseña de la bóveda no protege esos archivos.

Los archivos que guardas o exportas quedan fuera de esa protección. Protege tu cuenta del equipo y su almacenamiento, y revisa las copias de seguridad antes de compartirlas. **Settings > Privacy & storage > Data folder** indica dónde están los datos de la aplicación. En Linux, algunos archivos de configuración pueden estar en otras carpetas.

En Windows, tanto el instalador como el ZIP portátil guardan los datos en `%LOCALAPPDATA%\whitenoise`. Al desinstalar White Noise o volver a ejecutar el instalador, se borra el contenido de esa carpeta. Lee primero el aviso de [Instala y configura White Noise](/docs/get-started/install/linux#windows).

## Limita las solicitudes automáticas de enlaces

Abre **Settings > Connection** y desactiva **Link previews** si no quieres que se carguen automáticamente los enlaces de los mensajes. Esta opción está activada de forma predeterminada. Los servidores de las vistas previas pueden conocer tu dirección IP. Desactivar la opción detiene las nuevas vistas previas automáticas. Las descargas de adjuntos y las solicitudes anteriores no se ven afectadas.

Al abrir un enlace de un mensaje puede aparecer **Open this link?** con su sitio y su URL completa antes de pasarlo a tu navegador. Comprueba ambos antes de elegir **Open**. Al seleccionar **Always open links to this site** se omite la confirmación posterior para ese sitio exacto. Quita un sitio en **Trusted link sites**, o usa **Forget all** y luego **Confirm forget all**, para restaurar la confirmación de la lista.

La confirmación antes de abrir enlaces deja activas las solicitudes automáticas de vistas previas. Para detenerlas, desactiva también **Link previews**.

<figure><a href="/docs/linux/privacy.svg"><img src="/docs/linux/privacy.svg" alt="Pestaña Privacy de una versión anterior, con Link previews activado y Share usage and diagnostics desactivado." loading="lazy" width="1036" height="356" /></a><figcaption class="type-small">Vistas previas de enlaces y diagnósticos compartidos en una versión anterior. En la versión actual, Link previews está en Settings &gt; Connection y los diagnósticos compartidos en Settings &gt; Privacy &amp; storage. Selecciona la imagen para ampliarla.</figcaption></figure>

<a id="location-cards"></a>

## Ubicaciones

La primera tarjeta de ubicación pide tu permiso antes de cargar datos del mapa. **Settings > Connection > Location maps** permite cambiar esa elección. Las imágenes del mapa proceden de OpenStreetMap, que recibe tu dirección IP y la zona que ves. Nominatim recibe la ubicación redondeada a unos 100 m para buscar nombres de lugares. Al desactivar **Link previews** también se ocultan las tarjetas.

**Open locations in** elige OpenStreetMap, Apple Maps, Kagi Maps o Google Maps para el enlace externo de la tarjeta. Al abrir el enlace, envías la ubicación al sitio elegido. La tarjeta sigue usando OpenStreetMap.

**Send location**, dentro de **More tools** en el cuadro de redacción, envía al chat el punto que marcas en el mapa. No se envía nada hasta que eliges **Send location**. En Linux, **Use current location** pide tu ubicación al sistema. En Windows, esa opción indica que no pudo obtenerla. Coloca el marcador manualmente.

## Vistas previas de notificaciones

Abre **Settings > Notifications** y desactiva **Message previews** para mostrar **New message** en lugar del texto del mensaje. El escritorio sigue recibiendo el título del aviso. Para ocultar también el título, desactiva **Desktop notifications** y revisa la configuración de notificaciones y de la pantalla de bloqueo de tu sistema.

Los remitentes bloqueados y las conversaciones silenciadas no generan avisos. Consulta [Notificaciones](/docs/using/notifications/linux) para ver las demás condiciones.

## Bloquea a un contacto

1. Abre la página de contacto de la persona.
2. Elige **Block**, lee **Block this contact?** y confirma con **Block**.

El bloqueo es local y no se publica nada. Los mensajes de la persona quedan ocultos hasta que decidas mostrarlos. Su chat directo se queda sin cuadro de redacción y conserva el historial. Elige **Unblock** en la página del contacto o en el chat directo para volver a intercambiar mensajes. La persona sigue en los grupos compartidos y las copias de los mensajes en otros dispositivos se conservan.

**Block and Report** solo está en las aplicaciones móviles. Consulta [Contactos](/docs/using/contacts/linux) para encontrar a alguien y gestionar las etiquetas locales.

## Límites del proxy y del diagnóstico

En **Settings > Connection > SOCKS5 proxy** está **Use a SOCKS5 proxy**. Guarda los cambios y reinicia para aplicarlos. El proxy resuelve los nombres de los relés, mientras que las comprobaciones de servidores multimedia siguen usando el DNS local. Los navegadores externos, otras aplicaciones y las comprobaciones de actualizaciones en Windows no pasan por el proxy, así que el interruptor solo cubre las conexiones de relés y de la aplicación de White Noise.

**Share usage and diagnostics** y **Audit logs** son dos opciones independientes y desactivadas de forma predeterminada. Las métricas pueden incluir un identificador de instalación, datos de la aplicación y del dispositivo y etiquetas de relés. El colector recibe tu dirección IP. Los registros de auditoría contienen datos de diagnóstico e identificadores transformados con una función hash. No se han verificado los plazos de conservación ni el envío de datos al colector de auditoría. Consulta [Registros locales y diagnósticos](/docs/settings/linux/diagnostics) antes de activar estas opciones o compartir registros.

Tu perfil de Nostr y tu foto de perfil son públicos. Usa un nombre y una foto que te parezca bien publicar; los archivos adjuntos de los chats cifrados siguen otra ruta. Consulta [Tu perfil](/docs/using/profiles/linux) y la [política de privacidad](/privacy).
