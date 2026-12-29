# Instala y configura White Noise

White Noise para Android funciona en Android 11 o posterior. Después de instalarlo, puedes crear un perfil nuevo o iniciar sesión con una identidad de Nostr que ya tengas.

## Consigue la aplicación

1. Descarga White Noise desde [Zapstore](https://zapstore.dev/apps/dev.ipf.whitenoise.android), la opción que recomendamos, o desde [Google Play](https://play.google.com/store/apps/details?id=dev.ipf.whitenoise.android) o [GitHub](https://github.com/marmot-protocol/whitenoise-android/releases/latest).
2. Zapstore y Google Play: instala la app desde la ficha de White Noise. Si la tienda no tiene una versión para tu teléfono, usa otra opción.
3. GitHub: descarga el archivo que termina en `.apk` y ábrelo. Es posible que Android te pida que permitas instalaciones desde tu navegador.
4. Abre White Noise.

**Resultado esperado:** la primera vez que usas la app, se abre en una pantalla acogedora con un nombre aleatorio listo para ti, como «Scarlet Penguin». Consulta [Primera vez que abres White Noise](#first-time-opening-white-noise). Si sigues con la sesión iniciada, tus chats se abrirán enseguida. Si ya usaste la app antes o tu teléfono ya tiene datos de la app, pero no tienes la sesión iniciada, verás una pantalla de bienvenida con **Registrarse** e **Iniciar sesión**. Si la app muestra un problema de conexión, conéctate a Wi-Fi o a datos móviles y toca **Reintentar**.

<figure><a href="/docs/android/welcome.svg"><img src="/docs/android/welcome.svg" alt="Pantalla de bienvenida con las opciones Iniciar sesión y Registrarse." loading="lazy" width="360" height="160" /></a><figcaption class="type-small">Elige Registrarse para un perfil nuevo o Iniciar sesión para una identidad existente. Selecciona la imagen para ampliarla.</figcaption></figure>

## Primera vez que abres White Noise

Cuando abres White Noise por primera vez, ya tiene un nombre aleatorio listo para ti, como «Scarlet Penguin». La pantalla dice **Ya puedes chatear. Sí, así de rápido.** Aún no se crea ni se publica nada.

**El nombre pasa a formar parte de tu perfil público en cuanto White Noise crea tu cuenta.** Para cambiarlo antes, toca el saludo para abrir **Cambiar nombre**, edita **Nombre** o pide otra sugerencia, y toca **Guardar**. Hasta que se cree la cuenta, el nombre se guarda solo en este dispositivo.

Estas opciones crean tu cuenta, publican el nombre y continúan con la acción que elegiste.

- **Compartir tu contacto**
- **Nuevo grupo**
- **Chatear con el equipo**
- **Buscar por nombre** en la pantalla **Buscar personas**
- Abrir un contacto que pegaste o escaneaste en la pantalla **Buscar personas**

**Buscar personas**, **Hacer un recorrido rápido**, el botón de configuración y **Usar una cuenta existente** no crean nada. En **Buscar personas**, escribe un npub o un enlace de contacto en **Enlace de contacto o clave pública**, o toca **Escanear código QR**. Si introduces una clave privada, el campo la rechaza y dice **Mantén tus datos de acceso en privado. Usa una clave pública o un enlace de contacto.**

Mientras crea la cuenta, White Noise muestra **Configurando tu cuenta…**. Si falla, dice **No se pudo crear tu cuenta. Vuelve a intentarlo o inicia sesión en una cuenta que ya tengas.** Toca **Reintentar** para completar la acción que elegiste o inicia sesión.

Para usar una cuenta que ya tienes, toca **Usar una cuenta existente**. Consulta [Inicia sesión con una identidad existente](#sign-in-with-an-existing-identity).

## Crea un perfil nuevo

**Antes de registrarte, ten en cuenta que tu perfil es público.** Todas las personas de la red pueden ver los datos que publiques, incluida tu foto, así que considera usar un apodo en lugar de tu nombre real.

1. Toca **Registrarse** en la pantalla de bienvenida para abrir el formulario **Registrarse**.
2. Revisa el **Nombre** generado que verán los demás. Edítalo o toca **Sugerir nombre** para obtener otro. Si borras el campo, White Noise publica un nombre generado.
3. Si quieres, añade texto en **Acerca de**, o toca **Añadir foto** y elige **Elegir fotos** o **Elegir archivos**. **Buscar imagen en la web** envía tu búsqueda y tu dirección IP a DuckDuckGo y a los servidores de imágenes, así que elige una imagen de tu dispositivo para evitarlo. Usa **Cambiar foto** o **Eliminar foto** para ajustarla.
4. Toca **Registrarse** y espera mientras White Noise muestra **Creando identidad**, **Subiendo…** y **Publicando perfil…**.

<figure><a href="/docs/android/sign-up.svg"><img src="/docs/android/sign-up.svg" alt="El formulario de registro muestra Añadir foto, un campo Nombre completado con «Scarlet Penguin» y un botón Sugerir nombre." loading="lazy" width="1080" height="1400" /></a><figcaption class="type-small">White Noise sugiere un nombre al azar. Puedes conservarlo o escribir el nombre que quieras. El que elijas es el nombre que verán los demás. Selecciona la imagen para ampliarla.</figcaption></figure>

Si la creación de la identidad se detiene, revisa tu conexión y toca **Registrarse** de nuevo. Si tu identidad se creó pero la subida de la foto o la publicación del perfil se detuvo a medias, toca **Reintentar**, que conserva la misma identidad. También puedes elegir **Continuar sin estos cambios**, que conserva la identidad; edita tu perfil más tarde desde [Perfiles](/docs/using/profiles/android).

## Inicia sesión con una identidad existente

Si tienes una copia de seguridad cifrada, sigue primero [Importar una copia de seguridad cifrada](/docs/settings/identity#encrypted-backup-import).

Una identidad de Nostr tiene dos claves: tu clave pública (npub) es la dirección que compartes con los demás, y tu clave privada (nsec) te permite iniciar sesión. Mantén tu nsec en privado, porque cualquiera que la tenga puede actuar como tú.

1. Toca **Iniciar sesión** en la pantalla de bienvenida, o **Usar una cuenta existente** si acabas de instalar la aplicación, para abrir el formulario de clave privada.
2. Pega o escribe tu nsec en **Introduce la clave privada**. Para escanearla en su lugar, toca **Escanear código QR** y permite el acceso a la cámara.
3. Toca **Iniciar sesión** y espera mientras muestra **Iniciando sesión…**. Después, White Noise termina de configurar tu cuenta. Cuando el inicio de sesión se completa, borra el campo de la clave y el portapapeles.

<figure><a href="/docs/android/sign-in.svg"><img src="/docs/android/sign-in.svg" alt="Formulario de inicio de sesión con un campo de clave privada vacío y el botón del escáner QR." loading="lazy" width="360" height="235" /></a><figcaption class="type-small">El campo de clave privada acepta tu nsec. El botón QR abre el escáner. Selecciona la imagen para ampliarla.</figcaption></figure>

**Iniciar sesión con Amber** aparece solo cuando la aplicación de firma Amber está instalada. Tócalo, aprueba la solicitud de identidad en tu aplicación de firma (paso 1 de 2) y luego firma la prueba de identidad (paso 2 de 2). Si Amber indica que se canceló el inicio de sesión, empieza de nuevo desde la pantalla de bienvenida.

La pantalla de bienvenida ofrece **Continuar como** o **Elegir perfil** cuando hay un perfil guardado en el dispositivo.

Si otro de tus dispositivos desvinculó de este un perfil guardado, la pantalla de bienvenida ofrece quitarlo de este dispositivo. Al quitar el perfil, se eliminan sus chats y datos solo de este dispositivo. Los otros conservan sus datos. Si introduces la clave privada de ese perfil para iniciar sesión, White Noise te pide confirmación y ofrece **Eliminar e iniciar sesión**. Consulta [Dispositivos vinculados](/docs/using/devices/android#when-this-device-is-unlinked).

### Inicia sesión con una aplicación de firma remota

Una aplicación de firma remota guarda tu clave privada en una aplicación de firma o en otro dispositivo. White Noise le pide que apruebe cada acción. Un enlace `bunker://` funciona como una contraseña, así que mantenlo en privado. White Noise no lo muestra ni lo guarda.

1. En el formulario de clave privada, toca **Usar una aplicación de firma remota**. Si introduces un enlace `bunker://` en el campo de la clave y tocas **Iniciar sesión**, White Noise abre **Aplicación de firma remota** con ese enlace.
2. Elige **Usar un enlace Bunker** para pegar o escanear el enlace de tu aplicación de firma y toca **Continúa**. También puedes elegir **Muestre un código de conexión** para que tu aplicación de firma escanee un código de esta pantalla. El código de conexión llega a tu aplicación de firma a través de los relés `relay.nsec.app` y `nos.lol`.
3. En **Permitir esta aplicación de firma**, revisa los permisos que White Noise solicitará a tu aplicación de firma. Toca **Muestre todos los permisos** para ver cada uno. Todos son necesarios y tu aplicación de firma debe aprobarlos. Toca **Aprobar y conectar**.
4. Aprueba la solicitud en tu aplicación de firma. Si usas un enlace bunker, White Noise muestra **Conectarse a su aplicación de firma...** y puede tardar hasta 90 segundos. Si usas un código de conexión, escanea el código de **Escanear con su aplicación de firma**, o toca **Código de conexión copiado** y pégalo en tu aplicación de firma. White Noise borra el código copiado del portapapeles al cabo de un minuto.
5. Si White Noise dice **Tu aplicación de firma necesita una verificación adicional**, toca **Página de aprobación abierta**, completa la comprobación en tu navegador y toca **He terminado.**

**Resultado esperado:** White Noise muestra **Iniciando sesión…** y continúa con la configuración de la cuenta.

Si tu aplicación de firma rechaza la solicitud, no responde a tiempo o no se puede conectar, toca **Inténtalo de nuevo.** Si responde por otra cuenta, no puede hacer lo que White Noise necesita o termina la conexión, no se guarda nada. Toca **Comience de nuevo** y vuelve a vincularla.

Mensajes de inicio de sesión y qué hacer:

- **Esa es una clave pública. Introduce tu clave secreta (nsec) para iniciar sesión.** Sustituye el npub por tu nsec.
- **Eso no parece una clave nsec o npub válida.** Comprueba si hay errores de escritura o caracteres que falten.
- **No se pudo iniciar sesión con esa clave. Revísala e inténtalo de nuevo.** También aparece con una clave cifrada que empieza por `ncryptsec1`, que esta pantalla no puede importar.
- **La configuración de la cuenta no terminó. Toca iniciar sesión otra vez para reanudarla.** o **La configuración de la cuenta aún está terminando. Toca iniciar sesión otra vez para completarla.** Toca **Iniciar sesión** de nuevo.
- **Estado de cuenta inesperado, así que se detuvo el inicio de sesión. No se cambió nada.** Consulta [Problemas de acceso](/docs/troubleshooting/access).

Sin conexión, White Noise dice **Sin conexión a internet** y te pide que vuelvas a conectarte y lo intentes de nuevo.

## Termina la configuración de la cuenta

Si se abre **Configurar cuenta** después de iniciar sesión, White Noise está comprobando tu cuenta por etapas. La barra de progreso muestra la etapa actual y la página muestra una decisión a la vez. Las comprobaciones abarcan tu perfil, la lista de seguidos, los relés de lectura y escritura, los relés de entrada, el uso del dispositivo y las claves de mensajería. Verás **Comprobando tu cuenta…**, la etapa actual (**Etapa X de Y**) y cuántas etapas están completas. Algunas comprobaciones tardan más. Toca **Detalles** para ver cada comprobación en **Comprobaciones de configuración**, con un estado como **En espera**, **Comprobando**, **Listo**, **Necesita atención**, **Volver a intentar**, **Esperando la aplicación de firma** u **Omitido**. **Otras opciones** muestra más acciones.

Si aparece una decisión sobre relés, toca **Revisar los cambios sugeridos** o **Editar relés** y luego inspecciona las listas de lectura y escritura propuestas. Las recomendaciones conservan las entradas de relés existentes, mientras que una lista personalizada elimina las entradas que dejes fuera. Los cambios pueden afectar a tus otras aplicaciones de Nostr, así que revisa las listas antes de elegir **Guardar**. Elige **Descartar propuesta** si no quieres publicarlos. Si algunos relés no se pueden usar, **Quitar los relés que no se pueden usar** los quita de la lista. No se publica nada hasta que guardes.

<figure><a href="/docs/android/setup-relays.svg"><img src="/docs/android/setup-relays.svg" alt="Configuración de la cuenta, etapa 3 de 6, relés de lectura y escritura, con listas de relés de ejemplo, Guardar y Descartar propuesta." loading="lazy" width="360" height="665" /></a><figcaption class="type-small">Revisa los relés de lectura y escritura propuestos y luego guárdalos o descarta tus cambios. Selecciona la imagen para ampliarla.</figcaption></figure>

Una decisión sobre el perfil (**¿Agregar un perfil?**) ofrece **Editar perfil** o **Continuar sin perfil**. Añadir un perfil actualiza tu perfil en otras aplicaciones de Nostr.

<figure><a href="/docs/android/setup-checklist.svg"><img src="/docs/android/setup-checklist.svg" alt="Configuración de la cuenta en la etapa 1 de 6, Perfil, con Continuar sin perfil y Editar perfil." loading="lazy" width="360" height="380" /></a><figcaption class="type-small">La configuración de la cuenta pregunta si quieres añadir un perfil. Puedes continuar sin uno y añadirlo más tarde. Selecciona la imagen para ampliarla.</figcaption></figure>

A continuación aparece **Chats en este dispositivo**. Indica si White Noise encontró señales de que ya iniciaste sesión en esta cuenta desde otro dispositivo o aplicación. Si es así, puedes vincular este dispositivo después de iniciar sesión para recibir los chats de tus otros dispositivos. Consulta [Dispositivos vinculados](/docs/using/devices/android). Si no pudo completar la comprobación, advierte que los chats de otra aplicación no aparecerán aquí automáticamente. Confirma que lo entiendes para continuar.

<figure><a href="/docs/android/setup-device.svg"><img src="/docs/android/setup-device.svg" alt="Configuración de la cuenta, etapa 5 de 6, Chats en este dispositivo, que explica que los chats de la otra aplicación se quedan allí, con botones para confirmar y continuar o ver Detalles." loading="lazy" width="360" height="500" /></a><figcaption class="type-small">Mostrado de la versión 2026.11.17: la configuración indica que los chats de otra aplicación no aparecen automáticamente; en 2026.12.18 puedes vincular este dispositivo después. Selecciona la imagen para ampliarla.</figcaption></figure>

Si no se puede conectar con un relé o se necesita una aplicación de firma, elige **Probar otro relé de descubrimiento** o **Reconectar la aplicación de firma**. Si la configuración se detiene, toca **Reanudar comprobaciones**. Para detenerla, elige **Cancelar configuración**.

Cuando todas las comprobaciones están listas, White Noise muestra **Abriendo tus chats…**; toca **Abrir chats** si se queda esperando. Para salir antes, elige **Terminar más tarde**: tu progreso se guarda y eliges esta cuenta de nuevo para terminar. Todo lo que ya se haya publicado permanece en los relés.

<figure><a href="/docs/android/setup-ready.svg"><img src="/docs/android/setup-ready.svg" alt="Mensaje Abriendo tus chats con un botón Abrir chats." loading="lazy" width="360" height="135" /></a><figcaption class="type-small">Tras las seis etapas, la configuración abre tus chats. Selecciona la imagen para ampliarla.</figcaption></figure>

Si White Noise encontró esta cuenta en otro dispositivo, pregunta **¿Vincular este dispositivo?** después de la configuración. Consulta [Vincula un dispositivo nuevo](/docs/using/devices/android#link-a-new-device).

## Elige si compartir diagnósticos

Cuando empieces a usar White Noise, aparece **Ayúdanos a corregir errores más rápido** en la lista de chats. Toca **Revisar y compartir** para abrir **Ayuda a mejorar White Noise**, donde ambas opciones están inicialmente desactivadas.

- **Compartir uso**: qué funciones se usan y con qué rapidez responden.
- **Compartir registros de diagnóstico**: registros de envío, recepción y sincronización que ayudan a corregir fallos de entrega.

No hay botón de confirmar. Al cerrar la hoja se guarda tu elección, y si la cierras sin elegir, ambos se guardan como desactivados. En una instalación nueva, White Noise guarda registros de diagnóstico locales hasta por 24 horas sin subirlos hasta que respondas, y activar **Compartir registros de diagnóstico** puede subir registros válidos que ya estén en el dispositivo (consulta [Cuándo lo pregunta White Noise por primera vez](/docs/settings/android/diagnostics#when-white-noise-first-asks)). Puedes cambiarlo más tarde en **Configuración** > **Privacidad y seguridad** > **Diagnóstico y mejoras**; consulta [Privacidad](/docs/using/privacy/android#diagnostics).

## Recupera una configuración sin terminar

White Noise ofrece dos opciones de recuperación, y ninguna restaura el historial de conversaciones anterior.

- **Recuperar** aparece en el aviso **¿Recuperar esta cuenta?** cuando un inicio de sesión anterior se detuvo a medias. Recuperar borra la configuración sin terminar e intenta iniciar sesión de nuevo. Las claves de invitación que ya se hubieran publicado pueden permanecer en los relés. **Cancelar** cierra el aviso y no cambia nada.
- **Recuperar configuración** aparece en **¿Recuperar la configuración de acceso?** en un perfil guardado cuya configuración necesita reparación. Cierra la sesión de ese perfil y borra la configuración que no terminó, así que tienes que volver a iniciar sesión tú mismo con la clave privada del perfil. Todo lo que ya se haya publicado en los relés permanece allí, y no se publica nada nuevo. Después, White Noise dice **Configuración borrada. Vuelve a iniciar sesión con la clave privada de este perfil.**

Si el inicio de sesión se detiene por un estado de cuenta inesperado, White Noise indica que no se cambió nada. Consulta [Problemas de acceso](/docs/troubleshooting/access) para obtener más ayuda.
