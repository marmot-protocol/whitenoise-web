# Tu perfil

Edita tu perfil público de Nostr y elige qué cuenta quieres usar en White Noise para Windows y Linux.

El texto sigue la versión `v2026.11.27-build.2` (consulta [Compatibilidad](/docs/compatibility#linux-and-windows)) y se aplica a Windows y Linux. Las capturas muestran la aplicación de Linux en la versión `v2026.10.6-build.1` con datos ficticios y sin conexión. No se han verificado el intercambio de mensajes entre clientes ni la recuperación completa.

> Los datos de tu perfil y tu foto son públicos. La foto de perfil se sube a un servidor público de imágenes Blossom. Los adjuntos de los chats cifrados se guardan por separado. Publica solo la información que quieras mostrar.

## Edita tus datos

1. Abre **Your profile** desde la barra de navegación.
2. Comprueba la cuenta marcada como **ACTIVE** en la lista de cuentas.
3. Haz clic en **Edit profile**.
4. Completa **DISPLAY NAME** y, si quieres, **ABOUT**, **VERIFIED ADDRESS** (una dirección Nostr NIP-05, como `name@example.com`) y **LIGHTNING** (`you@wallet.com`). Necesitas un nombre visible para publicar.
5. Lee el aviso que aparece encima del botón y elige **Publish text changes**.

> **Antes de publicar:** Al publicar, tu nombre visible, tu descripción, tu dirección verificada y tu dirección Lightning quedan visibles en los relés públicos de Nostr.

Pulsa Tab para moverte entre campos. **Cancel text edit** descarta el borrador de texto sin publicarlo.

<figure><a href="/docs/linux/profile.svg"><img src="/docs/linux/profile.svg" alt="Perfil ficticio Tame Badger con Edit profile y un código QR de clave pública en una versión anterior." loading="lazy" width="1050" height="758" /></a><figcaption class="type-small">Edición del perfil y código para compartir la clave pública de una cuenta ficticia sin conexión, en una versión anterior. El perfil de la captura no se publicó. Selecciona la imagen para ampliarla.</figcaption></figure>

## Cambia tu imagen

> **Antes de cambiar tu foto:** La foto nueva se sube y se publica en cuanto la eliges, por separado del formulario de texto. **Cancel text edit** deja la foto publicada.

Mientras editas el perfil, haz clic en **Change picture** o en el avatar del perfil y elige una imagen de tu equipo. Espera a que termine el proceso indicado por **Uploading and publishing your picture…**.

Si no se puede leer o decodificar el archivo, elige otra imagen. Pueden quedar copias de una imagen ya publicada en otros servidores incluso después de que la cambies.

## Comparte tu clave pública

En la tarjeta **IDENTITY** del perfil, haz clic en **Copy** junto a `npub`, o deja que alguien escanee el código QR que se muestra. La clave pública identifica esta cuenta aunque cambies su nombre o su imagen.

Comparte el `npub` público y mantén en secreto el `nsec`. Los controles para la clave secreta se describen en [Configuración de Linux y Windows](/docs/settings/linux#account--devices).

## Cambia de cuenta

Haz clic en otra cuenta de la lista de cuentas del perfil. También puedes hacer clic en el avatar de la barra izquierda para abrir el selector **Accounts** y seleccionar allí una cuenta.

Las cuentas con clave local y las cuentas con firmante remoto se pueden usar a la vez. Las cuentas conectadas siguen recibiendo mensajes en segundo plano. Normalmente la aplicación abre la cuenta que usaste por última vez; si esa cuenta usa un firmante remoto, empieza con una cuenta local mientras el firmante se reconecta.

Comprueba la cuenta activa antes de editar un perfil o enviar un mensaje. Cambiar de cuenta borra la consulta y los resultados de la búsqueda en todos los chats.

## Añade otra cuenta

1. Haz clic en **Add account** en la lista de cuentas del perfil o en el selector Accounts.
2. Elige **Create an account** para crear una identidad nueva o **Use an existing account** para iniciar sesión con **Import a secret key (nsec)**, **Connect with a bunker link** o **Pair with a remote signer**.
3. Completa el flujo de inicio de sesión. Para un firmante remoto, mantenlo abierto y aprueba allí la conexión y las firmas solicitadas.

[Instala y configura White Noise](/docs/get-started/install/linux#add-an-account) explica cómo crear una cuenta e iniciar sesión. La clave secreta de un firmante remoto permanece en el firmante y no se puede ver ni exportar desde White Noise.

<a id="sign-out-or-remove-an-account"></a>

## Cerrar sesión o borrar una cuenta

> **Antes de cerrar sesión:** **Sign out** borra de este dispositivo las notas y fotos privadas de los contactos de la cuenta.

En la página del perfil, **Sign out** muestra **Sign out of this account?**. Una cuenta local conserva la clave y los chats en la bóveda del dispositivo, así que puedes volver a iniciar sesión sin introducir tu clave secreta. Una cuenta con firmante remoto conserva los chats. Vuelve a conectar el firmante para entrar de nuevo.

> **Antes de borrar la cuenta:** **Sign out and wipe** borra de forma irreversible las claves y los chats de esta cuenta en el dispositivo. Si no hay dispositivos vinculados, el equipo intenta salir de sus chats primero. Los demás dispositivos vinculados conservan sus propios chats. Lee [Copia de seguridad y recuperación de tu cuenta](/docs/using/recovery/linux) y guarda primero una copia de la identidad.

Para borrar una cuenta, elige **Sign out and wipe** en su perfil, lee **Sign out and wipe your profile?** y confirma con **Sign out and wipe**.

## Relacionado

- [Contactos](/docs/using/contacts/linux)
- [Configuración de Linux y Windows](/docs/settings/linux)
- [Copia de seguridad y recuperación de tu cuenta](/docs/using/recovery/linux)
