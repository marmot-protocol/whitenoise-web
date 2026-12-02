# Instala y configura White Noise

White Noise para iOS funciona en iOS 18 o posterior. Después de instalarlo, puedes crear un perfil nuevo o iniciar sesión con una identidad de Nostr que ya tengas.

## Consigue la aplicación

1. Ve a [Descarga](/download) y sigue la opción de iOS que aparece en esa página.
2. Abre White Noise. La primera vez, la pantalla de bienvenida enlaza los Términos del servicio y la Política de uso aceptable. Revísalos y toca **Aceptar y continuar** para aceptarlos.

**Resultado esperado:** la pantalla de bienvenida muestra **Registrarse** e **Iniciar sesión**.

<figure><a href="/docs/ios/welcome.svg"><img src="/docs/ios/welcome.svg" alt="Bienvenida a White Noise con Aceptar y continuar." loading="lazy" width="1206" height="1620" /></a><figcaption class="type-small">Revisa los términos enlazados antes de elegir Aceptar y continuar. Selecciona la imagen para ampliarla.</figcaption></figure>

## Crea un perfil nuevo

**Antes de registrarte, ten en cuenta que tu perfil es público.** Cualquier persona puede ver tu nombre y tu foto junto con tu biografía, incluidas las que usan otras aplicaciones en la misma red. Las fotos pueden seguir en línea incluso después de que las elimines, así que considera usar un apodo y una imagen que te parezca bien compartir.

1. Toca **Registrarse** en la pantalla de bienvenida para abrir el formulario del perfil.
2. Conserva el **Nombre** sugerido o escribe el tuyo. El texto de **Acerca de** y la foto son opcionales.
3. Toca **Registrarse** para crear tu perfil.

<figure><a href="/docs/ios/sign-up.svg"><img src="/docs/ios/sign-up.svg" alt="Formulario de registro con el nombre ficticio Emerald Flounder y el campo Acerca de en blanco." loading="lazy" width="1206" height="2340" /></a><figcaption class="type-small">Un apodo es suficiente. El botón Registrarse requiere un nombre. Tu nombre, tu foto y tu biografía son públicos. Selecciona la imagen para ampliarla.</figcaption></figure>

Si falla el guardado del progreso de tu registro, libera espacio de almacenamiento en tu dispositivo e inténtalo de nuevo. Si falla la restauración de un registro sin terminar, toca **Reintentar** o **Descartar borrador**. Descartar elimina solo el formulario de registro guardado en este dispositivo y conserva tus cuentas, junto con todo lo que ya se haya subido o publicado.

## Inicia sesión con una identidad existente

Si tienes una copia de seguridad cifrada, sigue primero [Importar una copia de seguridad cifrada](/docs/settings/identity#encrypted-backup-import).

Tu llave pública (npub) es la dirección que compartes con los demás, y tu llave privada (nsec) te permite iniciar sesión. Mantén tu nsec en privado, porque cualquiera que la tenga puede actuar como tú.

**Antes de aprobar cualquier lista de relays:** al guardarla, se publica como tu lista pública de relays. Sustituye la lista anterior y elimina las entradas que dejes fuera, así que comprueba cada dirección antes de aprobarla.

1. Toca **Iniciar sesión** en la pantalla de bienvenida para abrir el formulario de llave privada.
2. Introduce tu **Llave privada**, que empieza por nsec. También puedes escanear un código QR que la contenga.
3. Toca **Iniciar sesión** y espera mientras White Noise prepara tu cuenta.

<figure><a href="/docs/ios/sign-in.svg"><img src="/docs/ios/sign-in.svg" alt="Hoja de inicio de sesión con un campo de llave privada vacío y el control de escaneo QR." loading="lazy" width="1158" height="780" /></a><figcaption class="type-small">En este ejemplo, el campo de llave privada está en blanco. Nunca compartas una captura de pantalla que contenga tu llave privada. Selecciona la imagen para ampliarla.</figcaption></figure>

Después de iniciar sesión, una lista de comprobación **Preparando todo para chatear** comprueba tu perfil, las personas a las que sigues, los relays, la bandeja de mensajes, los chats de este dispositivo y la mensajería segura. Toca **Revisar y continuar** en cualquier elemento que necesite tu atención y comprueba cada propuesta antes de aprobarla. Cuando todo esté listo, toca **Abrir chats**.

**Tu perfil.** Si White Noise no encuentra ningún perfil, o encuentra uno que necesita que revises, muestra un formulario **Tu perfil**. Toca **Guardar** para publicarlo o **Ahora no** para omitirlo. Si el paso falla, toca **Reintentar**. Cuando no puede continuar, aquí también aparece **Cancelar inicio de sesión**.

**Relés.** Los relays de entrada reciben invitaciones a chats y grupos nuevos. Si White Noise no encuentra una lista de relays utilizable, ofrece relays predeterminados o una búsqueda en un relay que hayas usado con este perfil. La búsqueda solo lee de ese relay. Al elegir **Reemplazar por relays predeterminados**, primero se te pide confirmación. Si ya tienes una lista de relays de entrada, los predeterminados la sustituyen y los relays que dejes fuera dejan de recibir tus invitaciones. Revisas el cambio antes de que se publique nada.

**Chats en este dispositivo.** Cada inicio de sesión tiene su propio historial de chats. Los chats de otra aplicación o de otro dispositivo se quedan allí y no aparecen aquí. Cuando alguien inicia un chat nuevo contigo, puede llegar a cualquiera de las dos aplicaciones. Toca **Continuar** para aceptarlo, o **Continuar de todos modos** si White Noise encontró llaves de mensajería de otra aplicación o no pudo comprobarlo.

La configuración puede detenerse en algunos puntos:

- **Un paso necesita otra revisión:** toca **Comprobar de nuevo** para repetir las comprobaciones, o **Revisar y continuar** para corregir el elemento que se muestra.
- **La configuración se detiene con un error:** toca **Reintentar**.
- **Este inicio de sesión no puede continuar:** toca **Cancelar inicio de sesión** y confirma. Después vuelves a iniciar sesión; los cambios ya publicados se conservan.
- **Se rechaza tu llave:** comprueba que no le falten caracteres ni le sobren.
- **Un código escaneado contiene algo distinto de una llave privada:** toca **Reintentar** y escanea el código correcto.

## Recupera una configuración sin terminar

White Noise ofrece dos opciones de recuperación. Ambas solo reparan la configuración, y ninguna restaura el historial de conversaciones anterior.

- **Recuperar identidad** aparece cuando un inicio de sesión anterior se detuvo antes de terminar la configuración. Elimina esa configuración incompleta de este dispositivo y luego intenta iniciar sesión de nuevo. Un paquete de llaves (KeyPackage) del intento fallido puede seguir publicado en los relays.
- **Recuperar configuración** aparece en la pantalla **Recuperación del inicio de sesión** cuando White Noise no puede restaurar la configuración de inicio de sesión guardada de un perfil. Cierra la sesión del perfil y restablece su configuración, así que tienes que volver a iniciar sesión tú mismo con la llave privada. Nada cambia en los relays. La misma pantalla tiene **Eliminar perfil de este dispositivo**, que borra la llave guardada y los chats locales de ese perfil.

Después de cerrar sesión de forma normal, el flujo de bienvenida muestra el perfil en **Listo para iniciar sesión**. Su botón **Iniciar sesión** sigue pidiendo la llave privada del perfil. Toca **Iniciar sesión con otra cuenta** para usar una llave distinta.

Para obtener más ayuda, consulta [Problemas de acceso](/docs/troubleshooting/access), o sigue [Informar de un problema](/docs/troubleshooting/report-problem) si el problema continúa. Cuando la configuración esté completa, continúa con [Enviar un mensaje](/docs/get-started/first-message/ios).
