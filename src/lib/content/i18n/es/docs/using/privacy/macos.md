# Ajustes de privacidad y seguridad

La mayoría de estos controles están en Configuración, dentro de **Privacidad y seguridad**.

Esta guía se basa en el [código fuente de macOS revisado](/docs/compatibility#macos).

## Tu perfil es público

Cualquier persona puede ver tu nombre, tu foto y tu descripción, incluso si usa otra app de la misma red. Puedes usar un apodo como nombre. Las fotos pueden seguir en Internet después de que las quites del perfil.

## Diagnóstico

En **Diagnóstico y mejoras** están los ajustes **Compartir uso y telemetría** y **Compartir registros de diagnóstico de grupos**. Estos ajustes se aplican a todas las cuentas de este Mac. Al llegar a los chats por primera vez, aparece **Ayuda a mejorar White Noise** y te pregunta qué quieres compartir. Ambas opciones están desactivadas al principio. Si cierras la ventana sin activar ninguna, ambas quedan registradas como desactivadas. Consulta [Diagnósticos y registros locales de macOS](/docs/settings/macos/diagnostics).

## Contenido remoto

Algunos contenidos se cargan desde servidores externos al chat. Al cargarlos, revelas tu dirección IP a esos servidores. En **Contenido remoto** encontrarás estos controles.

- Con **Cargar GIFs remotos automáticamente** activado, al abrir una conversación puedes revelar a GIPHY tu dirección IP y el GIF que se solicitó. Si el ajuste está desactivado, los GIF recibidos solo se cargan cuando haces clic en ellos.
- Con **Cargar stickers automáticamente** activado, al abrir una conversación puedes revelar tu dirección IP y el sticker solicitado al servidor del paquete de stickers. Si el ajuste está desactivado, los stickers de paquetes que no hayas instalado solo se cargan cuando haces clic en ellos.
- **Mostrar vistas previas de enlaces** muestra el título y la imagen de los enlaces en los chats, así como las publicaciones de Nostr a las que apuntan. Al cargar una vista previa, revelas tu dirección IP al sitio enlazado, a los sitios que alojan sus imágenes y a los relés y servicios de búsqueda de los que se obtiene la publicación. Las vistas previas obtenidas se almacenan en caché cifradas en este Mac y se eliminan junto con las cachés de contenido multimedia compartido cuando cierras sesión, desvinculas o eliminas una cuenta.

Si buscas en GIPHY un GIF para enviarlo o buscas en la web una foto de perfil, también envías tu búsqueda a esos servicios.

<figure><a href="/docs/macos/privacy-security.svg"><img src="/docs/macos/privacy-security.svg" alt="Ajustes de Privacidad y seguridad en White Noise para macOS con los interruptores de Contenido remoto y Diagnóstico y mejoras." loading="lazy" width="760" height="672" /></a><figcaption class="type-small">Privacidad y seguridad controla Contenido remoto, Diagnóstico y mejoras y los registros almacenados. Selecciona la imagen para ampliarla.</figcaption></figure>

## Usuarios bloqueados

Al bloquear a alguien, se ocultan sus mensajes y ya no puedes enviarle mensajes en chats directos. El historial existente se conserva.

1. Abre **Usuarios bloqueados** en **Privacidad y seguridad**.
2. Haz clic en **Desbloquear** junto a la persona.

Sus mensajes vuelven a aparecer y puedes enviarle mensajes. Para bloquear a alguien, consulta [Contactos](/docs/using/contacts/macos#block-someone).

## Borra los datos de la app

> **Advertencia:** **Borrar los datos de la app…** cierra la sesión de todas las cuentas y borra permanentemente todos los datos de White Noise de este Mac, incluidos los chats y los mensajes. White Noise vuelve al estado de una instalación nueva. Esta acción es irreversible. Primero haz una copia de seguridad de la clave privada de cada perfil y confirma que tienes una copia funcional o un método local de descifrado de confianza antes de borrar; consulta [Importar una copia de seguridad cifrada](/docs/settings/identity#encrypted-backup-import).

1. En **Privacidad y seguridad**, dentro de **Datos del dispositivo**, haz clic en **Borrar los datos de la app…**.
2. En **¿Borrar los datos de la app?**, haz clic en **Borrar los datos de la app**.

Para quitar un solo perfil, consulta [Tu perfil](/docs/using/profiles/macos#delete-a-profile).

## Más información

- [Copia de seguridad y recuperación de tu cuenta](/docs/using/recovery/macos)
- [Notificaciones](/docs/using/notifications/macos)
- [Configuración en macOS](/docs/settings/macos)
