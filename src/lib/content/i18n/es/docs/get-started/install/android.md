# Instala y configura White Noise

White Noise para Android funciona en Android 11 o posterior. Después de instalarlo, puedes crear un perfil nuevo o iniciar sesión con una identidad de Nostr que ya tengas.

## Consigue la aplicación

1. En Android, recomendamos instalar White Noise desde [Zapstore](https://zapstore.dev/apps/dev.ipf.whitenoise.android).
2. En la ficha de White Noise, elige **Descargar** y sigue las instrucciones de instalación de Zapstore. Si Zapstore no tiene una versión para tu teléfono, usa otra opción de descarga.
3. Si prefieres usar Google Play o descargar desde GitHub, consulta [Descarga](/download) para ver esas opciones.
4. Abre White Noise para llegar a la pantalla de bienvenida.

**Resultado esperado:** la pantalla de bienvenida muestra **Registrarse** e **Iniciar sesión**. Si la aplicación informa de un problema de conexión, conéctate a Wi-Fi o a datos móviles y toca **Reintentar**.

<figure><a href="/docs/android/welcome.svg"><img src="/docs/android/welcome.svg" alt="Pantalla de bienvenida con las opciones Iniciar sesión y Registrarse." loading="lazy" width="360" height="160" /></a><figcaption class="type-small">Elige Registrarse para un perfil nuevo o Iniciar sesión para una identidad existente. Selecciona la imagen para ampliarla.</figcaption></figure>

## Crea un perfil nuevo

**Antes de registrarte, ten en cuenta que tu perfil es público.** Todas las personas de la red pueden ver los datos que publiques, incluida tu foto, así que considera usar un apodo en lugar de tu nombre real.

1. Toca **Registrarse** en la pantalla de bienvenida para abrir el formulario **Registrarse**.
2. Revisa el **Nombre** que verán los demás. White Noise rellena un nombre generado. Edítalo o toca **Sugerir nombre** para obtener otro. Si borras el campo, White Noise publica un nombre generado.
3. Si quieres, añade texto en **Acerca de**, o toca **Añadir foto** y elige **Elegir fotos** o **Elegir archivos**. **Buscar imagen en la web** envía tu búsqueda y tu dirección IP a DuckDuckGo y a los servidores de imágenes, así que elige una imagen de tu dispositivo para evitarlo. Usa **Cambiar foto** o **Eliminar foto** para ajustarla.
4. Toca **Registrarse** y espera mientras White Noise muestra **Creando identidad**, **Subiendo…** y **Publicando perfil…**.

<figure><a href="/docs/android/sign-up.svg"><img src="/docs/android/sign-up.svg" alt="Formulario de registro con Añadir foto y un campo Nombre vacío." loading="lazy" width="360" height="365" /></a><figcaption class="type-small">Añade una foto de perfil si quieres y escribe el nombre que verán los demás. Selecciona la imagen para ampliarla.</figcaption></figure>

Si la creación de la identidad se detiene, revisa tu conexión y toca **Registrarse** de nuevo. Si tu identidad se creó pero la subida de la foto o la publicación del perfil se detuvo a medias, toca **Reintentar**, que conserva la misma identidad. También puedes elegir **Continuar sin estos cambios**, que conserva la identidad; edita tu perfil más tarde desde [Perfiles](/docs/using/profiles/android).

## Inicia sesión con una identidad existente

Si tienes una copia de seguridad cifrada, sigue primero [Importar una copia de seguridad cifrada](/docs/settings/identity#encrypted-backup-import).

Una identidad de Nostr tiene dos claves: tu clave pública (npub) es la dirección que compartes con los demás, y tu clave privada (nsec) te permite iniciar sesión. Mantén tu nsec en privado, porque cualquiera que la tenga puede actuar como tú.

1. Toca **Iniciar sesión** en la pantalla de bienvenida para abrir el formulario de clave privada.
2. Pega o escribe tu nsec en **Introduce la clave privada**. Para escanearla en su lugar, toca **Escanear código QR** y permite el acceso a la cámara.
3. Toca **Iniciar sesión** y espera mientras muestra **Iniciando sesión…**. Después, White Noise termina de configurar tu cuenta. Cuando el inicio de sesión se completa, borra el campo de la clave y el portapapeles.

<figure><a href="/docs/android/sign-in.svg"><img src="/docs/android/sign-in.svg" alt="Formulario de inicio de sesión con un campo de clave privada vacío y el botón del escáner QR." loading="lazy" width="360" height="235" /></a><figcaption class="type-small">El campo de clave privada acepta tu nsec. El botón QR abre el escáner. Selecciona la imagen para ampliarla.</figcaption></figure>

**Iniciar sesión con Amber** aparece solo cuando la aplicación de firma Amber está instalada. Tócalo, aprueba la solicitud de identidad en tu aplicación de firma (paso 1 de 2) y luego firma la prueba de identidad (paso 2 de 2). Si Amber indica que se canceló el inicio de sesión, empieza de nuevo desde la pantalla de bienvenida.

Si tienes perfiles guardados en este dispositivo, la pantalla de bienvenida ofrece **Continuar como** con el nombre de un perfil, o **Elegir perfil**.

Mensajes de inicio de sesión y qué hacer:

- **Esa es una clave pública. Introduce tu clave secreta (nsec) para iniciar sesión.** Sustituye el npub por tu nsec.
- **Eso no parece una clave nsec o npub válida.** Comprueba si hay errores de escritura o caracteres que falten.
- **No se pudo iniciar sesión con esa clave. Revísala e inténtalo de nuevo.** También aparece con una clave cifrada que empieza por `ncryptsec1`, que esta pantalla no puede importar.
- **La configuración de la cuenta no terminó. Toca iniciar sesión otra vez para reanudarla.** o **La configuración de la cuenta aún está terminando. Toca iniciar sesión otra vez para completarla.** Toca **Iniciar sesión** de nuevo.
- **Estado de cuenta inesperado, así que se detuvo el inicio de sesión. No se cambió nada.** Consulta [Problemas de acceso](/docs/troubleshooting/access).

Sin conexión, White Noise dice **Sin conexión a internet** y te pide que vuelvas a conectarte y lo intentes de nuevo.

## Termina la configuración de la cuenta

Si **Iniciar sesión** sigue abierto después de iniciar sesión, White Noise está comprobando tu cuenta por etapas. La barra de progreso muestra la etapa actual y la página muestra una decisión a la vez. Las comprobaciones abarcan tu perfil, la lista de seguidos, los relés de lectura y escritura, los relés de entrada, el uso del dispositivo y las claves de mensajería. Verás **Comprobando tu cuenta…**, la etapa actual (**Etapa X de Y**) y cuántas etapas están completas. Algunas comprobaciones tardan más. Toca **Detalles** para ver cada comprobación en **Comprobaciones de configuración**, con un estado como **En espera**, **Comprobando**, **Listo**, **Necesita atención**, **Volver a intentar**, **Esperando la aplicación de firma** u **Omitido**. **Otras opciones** muestra más acciones.

Si aparece una decisión sobre relés, toca **Revisar los cambios sugeridos** o **Revisar relés** y luego inspecciona las listas de lectura y escritura propuestas. Las recomendaciones conservan las entradas de relés existentes, mientras que una lista personalizada elimina las entradas que dejes fuera. Los cambios pueden afectar a tus otras aplicaciones de Nostr, así que revisa las listas antes de elegir **Guardar**. Elige **Descartar propuesta** si no quieres publicarlos.

<figure><a href="/docs/android/setup-relays.svg"><img src="/docs/android/setup-relays.svg" alt="Configuración de la cuenta, etapa 3 de 6, relés de lectura y escritura, con listas de relés de ejemplo, Guardar y Descartar propuesta." loading="lazy" width="360" height="665" /></a><figcaption class="type-small">Revisa los relés de lectura y escritura propuestos y luego guárdalos o descarta tus cambios. Selecciona la imagen para ampliarla.</figcaption></figure>

Una decisión sobre el perfil (**¿Agregar un perfil?**) ofrece **Editar perfil** o **Continuar sin perfil**. Añadir un perfil actualiza tu perfil en otras aplicaciones de Nostr.

<figure><a href="/docs/android/setup-checklist.svg"><img src="/docs/android/setup-checklist.svg" alt="Configuración de la cuenta en la etapa 1 de 6, Perfil, con Continuar sin perfil y Editar perfil." loading="lazy" width="360" height="380" /></a><figcaption class="type-small">La configuración de la cuenta pregunta si quieres añadir un perfil. Puedes continuar sin uno y añadirlo más tarde. Selecciona la imagen para ampliarla.</figcaption></figure>

**Chats en este dispositivo** (también aparece como **Un teléfono por cuenta**) viene a continuación. Los chats no se sincronizan entre teléfonos, así que usa esta cuenta en un solo teléfono a la vez. Si White Noise encuentra claves de mensajería de otra aplicación o dispositivo, este dispositivo tiene sus propios chats independientes, los chats de la otra aplicación se quedan allí, y un chat nuevo contigo puede llegar a cualquiera de las dos aplicaciones. Si no puede comprobarlo, lo indica y da la misma advertencia. Lee la advertencia y luego toca el botón que confirma que lo entiendes para continuar.

<figure><a href="/docs/android/setup-device.svg"><img src="/docs/android/setup-device.svg" alt="Configuración de la cuenta, etapa 5 de 6, Chats en este dispositivo, que explica que los chats de la otra aplicación se quedan allí, con botones para confirmar y continuar o ver Detalles." loading="lazy" width="360" height="500" /></a><figcaption class="type-small">La configuración explica que este dispositivo conserva sus propios chats cuando la cuenta ya tiene claves de mensajería de otra aplicación o dispositivo. Selecciona la imagen para ampliarla.</figcaption></figure>

Si no se puede conectar con un relé o se necesita una aplicación de firma, elige **Probar otro relé de descubrimiento** o **Reconectar la aplicación de firma**. Si la configuración se detiene, toca **Reanudar comprobaciones**. Para detenerla, elige **Cancelar configuración**.

Cuando todas las comprobaciones están listas, White Noise muestra **Abriendo tus chats…**; toca **Abrir chats** si se queda esperando. Para salir antes, elige **Terminar más tarde**: tu progreso se guarda y eliges esta cuenta de nuevo para terminar. Todo lo que ya se haya publicado permanece en los relés.

<figure><a href="/docs/android/setup-ready.svg"><img src="/docs/android/setup-ready.svg" alt="Mensaje Abriendo tus chats con un botón Abrir chats." loading="lazy" width="360" height="135" /></a><figcaption class="type-small">Tras las seis etapas, la configuración abre tus chats. Selecciona la imagen para ampliarla.</figcaption></figure>

## Elige si compartir diagnósticos

Cuando termina la configuración, **Ayuda a mejorar White Noise** aparece sobre tus chats con dos interruptores, ambos desactivados hasta que los actives:

- **Compartir uso**: uso de funciones y rendimiento de la aplicación.
- **Compartir registros de diagnóstico**: datos técnicos sobre la mensajería.

No hay botón de confirmar. Al cerrar la hoja se guarda tu elección, y si la cierras sin elegir, ambos se guardan como desactivados. Puedes cambiarlo más tarde en **Configuración** > **Privacidad y seguridad** > **Diagnóstico y mejoras**; consulta [Privacidad](/docs/using/privacy/android#diagnostics).

## Recupera una configuración sin terminar

White Noise ofrece dos opciones de recuperación, y ninguna restaura el historial de conversaciones anterior.

- **Recuperar** aparece en el aviso **¿Recuperar esta cuenta?** cuando un inicio de sesión anterior se detuvo a medias. Recuperar borra la configuración sin terminar e intenta iniciar sesión de nuevo. Las claves de invitación que ya se hubieran publicado pueden permanecer en los relés. **Cancelar** cierra el aviso y no cambia nada.
- **Recuperar configuración** aparece en **¿Recuperar la configuración de acceso?** en un perfil guardado cuya configuración necesita reparación. Cierra la sesión de ese perfil y borra la configuración que no terminó, así que tienes que volver a iniciar sesión tú mismo con la clave privada del perfil. Todo lo que ya se haya publicado en los relés permanece allí, y no se publica nada nuevo. Después, White Noise dice **Configuración borrada. Vuelve a iniciar sesión con la clave privada de este perfil.**

Si el inicio de sesión se detiene por un estado de cuenta inesperado, White Noise indica que no se cambió nada. Consulta [Problemas de acceso](/docs/troubleshooting/access) para obtener más ayuda.
