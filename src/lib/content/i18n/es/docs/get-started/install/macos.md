# Instala y configura White Noise

White Noise para macOS funciona en un Mac con chip de Apple y macOS 15.6 o posterior. Crea un perfil nuevo o inicia sesión con una identidad de Nostr que ya tengas.

Esta guía se basa en el [código fuente de macOS revisado](/docs/compatibility#macos). Las guías de esta app aún no tienen capturas de pantalla.

## Consigue la app

Para usar la app para Mac, sigue las [instrucciones de compilación en GitHub](https://github.com/marmot-protocol/whitenoise-mac/blob/master/README.md#building-and-running). Necesitas Xcode con las herramientas de Swift 6 y conexión a Internet para la primera compilación. Consulta [Descargar](/download) para ver si hay nuevas opciones de distribución.

> **Antes de compilar el proyecto**, ten en cuenta que al ejecutarlo en Xcode se genera una app de desarrollo llamada **White Noise Dev**. Sus datos se guardan por separado de los de la app habitual, así que los perfiles y chats que crees en una app no aparecen en la otra. Si vas a probar el inicio de sesión con una identidad real, haz primero una copia de seguridad de su clave privada.

En la pantalla de bienvenida de White Noise verás **Iniciar sesión** y **Registrarse**.

## Crea un perfil nuevo

**Tu perfil es público.** Cualquier persona puede ver tu nombre, tu foto y tu descripción, incluso si usa otra app de la misma red. Puedes usar un apodo como nombre. Las fotos pueden seguir en Internet después de que las quites del perfil.

1. Haz clic en **Registrarse** en la pantalla de bienvenida.
2. En **Crea tu perfil**, introduce un **Nombre**. El campo **Acerca de** y la foto son opcionales.
3. Para añadir una foto, haz clic en **Añadir foto** y elige **Elegir archivo…** o **Buscar imagen en la web…**. La búsqueda en la web envía a Openverse los términos que escribas. La imagen que elijas se copia a un servidor multimedia público antes de usarse.
4. Haz clic en **Crear perfil**.

Si sales antes de terminar, verás la pregunta **¿Descartar este perfil?** Haz clic en **Descartar** para eliminar lo que hayas introducido o en **Cancelar** para seguir editando.

## Inicia sesión con una clave privada

Tu clave pública (npub) es la dirección que compartes con otras personas. Tu clave privada (nsec) te permite iniciar sesión. Cualquier persona que tenga tu nsec puede usar tu perfil. White Noise no puede recuperar una clave que hayas perdido.

1. Haz clic en **Iniciar sesión** en la pantalla de bienvenida.
2. Pega tu clave en **Llave privada**. Empieza por nsec.
3. Haz clic en **Iniciar sesión**.

Si la clave falla, comprueba que la hayas copiado entera. El aviso que aparece es **Esa llave privada no es válida. Revísala e inténtalo de nuevo.** La pantalla de inicio de sesión exige un nsec. Si tienes una copia cifrada `ncryptsec1`, consulta [Importar una copia de seguridad cifrada](/docs/settings/identity#encrypted-backup-import).

## Inicia sesión con un firmante remoto

Con un firmante remoto, la clave privada se queda en la app del firmante y White Noise le pide que firme. Necesitas un enlace bunker NIP-46 del firmante.

1. En la pantalla **Iniciar sesión**, haz clic en **Usar un firmante remoto**.
2. Pega el enlace en **Enlace bunker**. Empieza por bunker://. Haz clic en **Continuar**.
3. En **Permitir este firmante**, revisa los permisos que solicita White Noise. Debes aprobarlos para iniciar la conexión. Haz clic en **Aprobar y conectar**.
4. Aprueba la solicitud de conexión en la app del firmante. Si aparece **Se requiere aprobación del firmante**, haz clic en **Abrir página de aprobación**, termina el proceso en tu navegador y haz clic en **Ya terminé**.

## Completa la configuración

Después de iniciar sesión, White Noise pasa por una lista de comprobaciones que incluye **Tu perfil**, **Personas que sigues**, **Tus relays**, **Bandeja de mensajes**, **Chats en este Mac** y **Mensajería segura**. Cada elemento muestra **En espera**, **Comprobando…**, **Listo** u **Omitido**. Si alguno muestra **Revisar u omitir** o **Soluciona el problema para continuar**, haz clic en **Revisar y continuar** para ver qué requiere tu atención.

**Antes de guardar una lista de relés**, comprueba cada dirección. Al guardar la lista, se publica como tu lista pública de relés, sustituye a la anterior y elimina las entradas que hayas dejado fuera.

- Si White Noise no encuentra un perfil en **Tu perfil**, te pide que crees uno. Haz clic en **Guardar** para publicarlo o en **Ahora no** para omitirlo.
- En **Tus relays** y **Bandeja de mensajes**, los relés de la bandeja de entrada reciben invitaciones a chats y grupos nuevos. Si no se encuentra una lista que puedas usar, elige **Usar relays predeterminados** o **Buscar mis relays** para buscar en un relé que ya hayas usado con este perfil. La búsqueda no publica nada. Las funciones de lectura y escritura se configuran para cada relé. Conserva al menos uno de escritura. Haz clic en **Revisar cambios** para comprobar la lista antes de publicarla.
- Para **Chats en este Mac**, iniciar sesión por sí solo no restaura tus chats ni mensajes. Si usas otro dispositivo, conserva allí la app y sus datos hasta comprobar tus chats en este Mac. Para recuperar tus chats, consulta [Vincula este Mac con otro dispositivo](/docs/using/recovery/macos#link-this-mac-to-another-device).
- **Mensajería segura** debe estar lista para que puedas abrir los chats.

Cuando la lista indique **Ya puedes chatear**, haz clic en **Abrir chats**. Si falla un paso, haz clic en **Reintentar**. Para salir del proceso, haz clic en **Cancelar inicio de sesión**. Tu sesión no se iniciará en este Mac y se conservarán los cambios que ya hayas hecho.

## Elige qué compartir

Al llegar a los chats por primera vez, aparece **Ayuda a mejorar White Noise** con dos opciones para compartir datos. Ambas están desactivadas al principio. Si cierras la ventana sin activar ninguna, se registra que decidiste no compartir los datos. Consulta [Diagnósticos y registros locales de macOS](/docs/settings/macos/diagnostics).

Antes de quitar la app o cambiar de Mac, [haz una copia de seguridad de tu clave privada](/docs/using/recovery/macos). Después sigue [Enviar un mensaje](/docs/get-started/first-message/macos).
