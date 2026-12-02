# Controles de privacidad

Los controles de privacidad de Linux abarcan la bóveda del dispositivo, las notificaciones, las solicitudes de red y el bloqueo local de contactos. Los chats cifrados no hacen privada la información pública del perfil, los archivos descargados ni todos los ajustes de la aplicación.

El texto sigue la [fuente de Linux revisada](/docs/compatibility#linux). Las capturas muestran `v2026.10.6-build.1` con datos sintéticos sin conexión. Los controles pueden variar; no se ha verificado la mensajería entre clientes distintos ni la recuperación completa.

## Bloquea la bóveda del dispositivo

Elige **Lock now** en la barra de estado, o pulsa **Ctrl+P** y elígelo en la paleta de comandos. Bloquear cierra las conexiones del entorno de ejecución, borra la clave de la bóveda y el estado de la sesión, y vuelve a la pantalla de contraseña sin cerrar la ventana. Introduce la contraseña de tu bóveda y elige **Unlock** para reconectar.

Una cuenta con firmante remoto se desconecta cuando se bloquea o se reinicia sin cerrar sesión. Su clave de identidad privada permanece en el firmante; la bóveda del dispositivo contiene la sesión de cliente guardada y las claves locales.

**Close to tray** solo oculta la ventana. No es un bloqueo de la bóveda. Estas guías no confirman que Linux tenga un control de bloqueo automático por inactividad, de desbloqueo biométrico ni de bloqueo de capturas de pantalla. Usa también el bloqueo de pantalla de tu escritorio cuando te alejes de la computadora.

Guarda bien la contraseña de la bóveda. No existe una recuperación de contraseña que conserve los secretos cifrados. Lee [Copia de seguridad y recuperación de tu cuenta](/docs/using/recovery/linux) antes de cambiar de dispositivo o de usar un restablecimiento destructivo.

## Entiende qué se guarda localmente

La bóveda protege los secretos de la cuenta y una clave que se usa para los almacenes locales cifrados, como la cola de envío y la caché multimedia. No es un cifrado de toda la carpeta. El cliente revisado escribe los ajustes, incluidos los borradores, los apodos privados y el estado de bloqueo, en un archivo JSON de ajustes aparte; los ID de los mensajes ocultos también se guardan por separado. No des por hecho que esos archivos están protegidos por la contraseña de la bóveda.

Los archivos que guardas o exportas deliberadamente también quedan fuera de esa protección. Protege tu cuenta de Linux y tu almacenamiento, y revisa las copias de seguridad antes de compartirlas. **Settings > Storage > Location** muestra la carpeta de datos de la aplicación, no todos los archivos de configuración independientes.

## Limita las solicitudes automáticas de enlaces

Abre **Settings > Advanced > Privacy** y desactiva **Link previews** si no quieres que los enlaces de los mensajes se obtengan automáticamente. Está activado de forma predeterminada. Los servidores de las vistas previas pueden ver tu dirección IP, y este interruptor detiene las nuevas vistas previas automáticas en lugar de retirar las solicitudes anteriores. No detiene las descargas de archivos adjuntos.

Al abrir un enlace de un mensaje puede aparecer **Open this link?** con su sitio y su URL completa antes de pasarlo a tu navegador. Comprueba ambos antes de elegir **Open**. Al seleccionar **Always open links to this site** se omite la confirmación posterior para ese sitio exacto. Quita un sitio en **Trusted link sites**, o usa **Forget all** y luego **Confirm forget all**, para restaurar la confirmación de la lista.

La confirmación al abrir enlaces no impide las solicitudes automáticas de vista previa. Desactiva las vistas previas por separado si ese es tu objetivo.

<figure><a href="/docs/linux/privacy.svg"><img src="/docs/linux/privacy.svg" alt="Pestaña Privacy con Link previews activado y Share usage and diagnostics desactivado." loading="lazy" width="1036" height="356" /></a><figcaption class="type-small">Las vistas previas de enlaces y el uso compartido de diagnósticos son controles independientes. Los servidores de las vistas previas pueden recibir tu dirección IP. Selecciona la imagen para ampliarla.</figcaption></figure>

## Tarjetas de ubicación

La primera tarjeta de ubicación pide permiso antes de cargar datos de mapas. **Advanced > Privacy > Location maps** cambia esa elección más adelante. Los mosaicos del mapa provienen de OpenStreetMap, y Nominatim recibe coordenadas redondeadas a tres decimales para obtener nombres de lugares. Desactivar Link previews también oculta estas tarjetas.

**Open locations in** elige OpenStreetMap, Apple Maps, Kagi Maps o Google Maps para el enlace externo de la tarjeta. Al abrir ese enlace se envía la ubicación al sitio elegido; la tarjeta en sí sigue usando OpenStreetMap. La aplicación de Linux revisada muestra las ubicaciones recibidas, pero no comparte tu ubicación actual.

## Vistas previas de notificaciones

Abre **Settings > Notifications** y desactiva **Show message preview** para sustituir el cuerpo por **New message**. El título de la notificación se sigue pasando al escritorio, así que no es un modo de notificaciones anónimas. Desactiva **Desktop notifications** si esa exposición no es adecuada, y revisa también los ajustes de notificaciones y de pantalla de bloqueo de tu escritorio.

Los remitentes bloqueados y las conversaciones silenciadas no activan las notificaciones ordinarias de mensajes nuevos. Consulta [Notificaciones](/docs/using/notifications/linux) para ver las demás condiciones.

## Bloquea a un contacto

1. Abre la página de contacto o de perfil de la persona.
2. Elige **Block**, lee **Block this contact?** y confirma con **Block**.

Bloquear es local: no se publica nada. Sus mensajes se contraen tras un control Show, el historial se conserva y un chat directo con esa persona ya no tiene campo de redacción. Puedes elegir **Unblock** en su página o en el chat directo para reanudar la mensajería. Esto no quita a la persona de los grupos compartidos ni borra las copias de los mensajes en otros dispositivos.

Linux no expone el flujo móvil **Block and Report** en estos controles. Consulta [Contactos](/docs/using/contacts/linux) para encontrar a una persona y gestionar tus etiquetas locales.

## Límites del proxy y del diagnóstico

**Network & relays** tiene **Use a SOCKS5 proxy**. Guarda los cambios y reinicia para aplicarlos. Los nombres de los relays se resuelven a través del proxy, pero las comprobaciones de los servidores de medios siguen usando el DNS local. Los navegadores externos y otras aplicaciones no usan este ajuste. No lo trates como una garantía de anonimato en todo el dispositivo.

**Share usage and diagnostics** y **Audit logs** son controles de adhesión voluntaria independientes, ambos desactivados al principio. Las métricas pueden incluir un identificador de instalación, datos de la aplicación y del dispositivo y etiquetas de relays, y su recolector recibe tu dirección IP. Los registros de auditoría contienen actividad de diagnóstico e identificadores con hash. Estas guías no confirman la retención en los servidores para Linux ni cómo transmite los datos el rastreador de auditoría; consulta [Diagnósticos y registros locales de Linux](/docs/settings/linux/diagnostics) antes de activar o compartir registros.

Tu perfil de Nostr y tu foto de perfil son públicos. Usa un nombre y una foto que te parezca bien publicar; los archivos adjuntos de los chats cifrados siguen otra ruta. Consulta [Tu perfil](/docs/using/profiles/linux) y la [política de privacidad](/privacy).
