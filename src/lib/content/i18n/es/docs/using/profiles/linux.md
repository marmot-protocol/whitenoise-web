# Tu perfil

Edita tu perfil público de Nostr y elige qué cuenta usas en White Noise para Linux.

El texto sigue la [fuente de Linux revisada](/docs/compatibility#linux). Las capturas muestran `v2026.10.6-build.1` con datos sintéticos sin conexión. Los controles pueden variar; no se ha verificado la mensajería entre clientes distintos ni la recuperación completa.

> Los datos y la imagen de tu perfil son públicos. La foto de perfil se sube de forma pública a Blossom, no se envía como un archivo adjunto de chat cifrado. Publica solo la información que quieras que vean los demás.

## Edita tus datos

1. Abre **Your profile** desde la barra de navegación.
2. Comprueba la cuenta marcada como **ACTIVE** en la lista de cuentas.
3. Haz clic en **Edit profile**.
4. Rellena **DISPLAY NAME** y, opcionalmente, **ABOUT**, **NIP-05** (`name@example.com`) y **LIGHTNING** (`you@wallet.com`). Para publicar se necesita un nombre para mostrar.
5. Haz clic en **Publish changes** o pulsa Enter.

Usa Tab para moverte entre los campos. **Cancel** o Escape salen de la edición de texto sin publicar el borrador.

<figure><a href="/docs/linux/profile.svg"><img src="/docs/linux/profile.svg" alt="Perfil ficticio de Tame Badger con Edit profile y un código QR de la clave pública." loading="lazy" width="1050" height="758" /></a><figcaption class="type-small">Edit profile y el uso compartido de la clave pública en una cuenta ficticia y sin conexión. Esto no demuestra la publicación del perfil. Selecciona la imagen para ampliarla.</figcaption></figure>

## Cambia tu imagen

Mientras editas tu perfil, haz clic en **Change picture** o en el avatar del perfil y elige una imagen de tu computadora. La aplicación sube y publica la imagen por separado del formulario de texto; cancelar las ediciones de texto no deshace esa subida. Espera a que **Uploading picture** termine.

Si no se puede leer o decodificar el archivo, elige otra imagen. Pueden quedar copias de una imagen ya publicada en otros servidores incluso después de que la cambies.

## Comparte tu clave pública

En la tarjeta **IDENTITY** del perfil, haz clic en **Copy** junto a `npub`, o deja que alguien escanee el código QR que se muestra. La clave pública identifica esta cuenta aunque cambies su nombre o su imagen.

Comparte el `npub` público, no un `nsec` privado. Para los controles de la clave privada, consulta la [configuración de Linux](/docs/settings/linux).

## Cambia de cuenta

Haz clic en otra cuenta de la lista de cuentas del perfil. También puedes hacer clic en el avatar de la barra izquierda para abrir el selector **Accounts** y seleccionar allí una cuenta.

Las cuentas con clave local y las cuentas con firmante remoto se pueden usar a la vez. Las cuentas conectadas siguen recibiendo mensajes en segundo plano. Normalmente la aplicación abre la cuenta que usaste por última vez; si esa cuenta usa un firmante remoto, empieza con una cuenta local mientras el firmante se reconecta.

Comprueba la cuenta activa antes de editar un perfil o enviar un mensaje. Cambiar de cuenta borra la consulta y los resultados de la búsqueda en todos los chats.

## Añade otra cuenta

1. Haz clic en **Add account** en la lista de cuentas del perfil o en el selector Accounts.
2. Elige **I have an nsec**, **Generate a new key**, **Connect with a bunker link** o **Pair with a remote signer**.
3. Completa el flujo de inicio de sesión. Para un firmante remoto, mantenlo abierto y aprueba allí la conexión y las firmas solicitadas.

La [guía de configuración de Linux](/docs/get-started/install/linux) explica la creación de cuentas y el inicio de sesión. La clave privada de un firmante remoto permanece en ese firmante y no se puede mostrar ni exportar desde White Noise.

## Cierra sesión o elimina una cuenta

**Sign out** en la página del perfil conserva las claves de una cuenta local en la bóveda de este dispositivo. En una cuenta con firmante remoto, elimina la sesión guardada del firmante e intenta cerrar la sesión remota; mantén el firmante disponible para volver a conectar. Lee la confirmación antes de continuar.

> **Remove account** es diferente: el botón de la papelera elimina de este dispositivo las claves y los chats de esa cuenta. No se puede deshacer. Los demás miembros del grupo siguen viendo la cuenta como miembro; eliminarla no la saca de sus grupos. Lee [Copia de seguridad y recuperación de tu cuenta](/docs/using/recovery/linux) antes de eliminar algo que necesites conservar.

Para eliminar una cuenta, haz clic en su botón de papelera en la lista de cuentas o en el selector Accounts y confirma con **Remove**.

## Relacionado

- [Contactos](/docs/using/contacts/linux)
- [Configuración de Linux](/docs/settings/linux)
- [Copia de seguridad y recuperación de tu cuenta](/docs/using/recovery/linux)
