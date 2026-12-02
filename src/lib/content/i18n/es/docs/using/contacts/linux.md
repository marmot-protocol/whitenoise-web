# Contactos

Abre **Contacts** para explorar la lista **People**, iniciar una conversación o mover una lista de contactos entre clientes.

El texto sigue la [fuente de Linux revisada](/docs/compatibility#linux). Las capturas muestran `v2026.10.6-build.1` con datos sintéticos sin conexión. Los controles pueden variar; no se ha verificado la mensajería entre clientes distintos ni la recuperación completa.

## Abre un contacto e inicia un chat

1. Selecciona a una persona en la lista People.
2. Revisa su nombre y su clave pública. La página también muestra el estado del paquete de claves, los relays en común y los grupos en común cuando están disponibles.
3. Haz clic en **Start chat**.

También puedes usar **New chat** en Chats y buscar en el selector de contactos. Consulta [Enviar un mensaje](/docs/get-started/first-message/linux).

Un nombre para mostrar no es un identificador único. Compara la clave pública de la persona por un canal en el que ya confíes antes de fiarte de un nombre o una imagen que te resulten familiares.

## Pon un apodo privado a alguien

1. Abre el contacto.
2. Escribe una etiqueta en **Nickname**.
3. Pulsa Enter para guardarla.

El apodo cambia tus etiquetas locales, no el perfil de Nostr publicado de la persona. Borra el campo y pulsa Enter para quitarlo. Los apodos son solo locales, pero las exportaciones de contactos los incluyen, así que no compartas una exportación como si contuviera solo información pública.

## Copia o muestra la clave pública de un contacto

Haz clic en **Copy** junto a `npub`, o en **Show as QR** para mostrar el código de la persona. Para compartir tu propia cuenta, abre [Tu perfil](/docs/using/profiles/linux#share-your-public-key).

## Exporta contactos

> Un archivo de contactos exportado se puede leer fuera de White Noise. Incluye nombres, claves públicas, tus apodos privados y el estado de bloqueo. Guárdalo en un lugar adecuado y revísalo antes de compartirlo.

1. Abre Contacts.
2. En la parte inferior de la barra de contactos, haz clic en **Export CSV** o **Export JSON**.
3. Elige un destino para el archivo en el cuadro de diálogo de guardado.

Estos botones aparecen cuando tienes contactos. Es una exportación de la lista de contactos, no una copia de seguridad de tu cuenta, tus mensajes ni el estado de cifrado de los grupos.

<figure><a href="/docs/linux/contacts.svg"><img src="/docs/linux/contacts.svg" alt="Barra People vacía con los controles Search contacts e Import contacts." loading="lazy" width="365" height="250" /></a><figcaption class="type-small">La barra People contiene la búsqueda de contactos e Import contacts. Los controles de exportación aparecen cuando existen contactos. Selecciona la imagen para ampliarla.</figcaption></figure>

## Importa contactos

> Importar añade personas a tu lista de contactos de Nostr mediante operaciones de seguimiento. Tu lista de contactos publicada no es una libreta de direcciones privada. Los apodos y el estado de bloqueo se restauran localmente para los registros recién añadidos.

1. Abre Contacts y haz clic en **Import contacts** en la parte inferior de la barra.
2. Elige una exportación de contactos `.csv` o `.json`.
3. Espera el resultado, que indica cuántos contactos se añadieron, se omitieron o fallaron.

Los contactos existentes y las claves públicas duplicadas se omiten en lugar de sobrescribirse. Los nombres importados no sustituyen el nombre del perfil publicado de la persona, que se obtiene de Nostr.

Usa una exportación de White Noise para Linux como formato de referencia. Los archivos CSV necesitan exactamente el encabezado `name,npub,nickname,blocked`, con `true` o `false` en la columna blocked. Los archivos JSON necesitan una matriz de registros que contengan exactamente `name`, `npub`, `nickname` (cadenas) y `blocked` (un booleano). Cada clave pública debe ser un `npub` válido.

Si una importación falla, corrige el registro indicado e importa de nuevo. Si hay un error de relay, revisa la [configuración de Linux](/docs/settings/linux) antes de reintentar; los contactos ya añadidos se omitirán.

## Elimina o bloquea a alguien

> Eliminar un contacto cambia tu lista de contactos publicada. No quita a ninguno de los dos de los grupos que ya tienen en común.

En la página del contacto, elige **Remove contact** y confirma con **Remove**.

Bloquear es una acción local aparte. Elige **Block** y confirma para ocultar sus mensajes e impedir la mensajería directa con esa persona. Ese bloqueo no publica nada. **Unblock** lo revierte. Bloquear no quita a la persona de un grupo compartido ni borra los mensajes que ya recibió; consulta [Controles de privacidad](/docs/using/privacy/linux).

## Relacionado

- [Tu perfil](/docs/using/profiles/linux)
- [Grupos](/docs/using/groups/linux)
- [Controles de privacidad](/docs/using/privacy/linux)
