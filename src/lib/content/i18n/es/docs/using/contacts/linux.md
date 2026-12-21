# Contactos

En **People**, en la barra de navegación, aparecen tus contactos. Desde ahí puedes abrir un chat o mover tu lista de contactos entre clientes.

El texto sigue la versión `v2026.11.27-build.2` (consulta [Compatibilidad](/docs/compatibility#linux-and-windows)) y se aplica a Windows y Linux. Las capturas muestran la aplicación de Linux en la versión `v2026.10.6-build.1` con datos ficticios y sin conexión. No se han verificado el intercambio de mensajes entre clientes ni la recuperación completa.

## Abre un contacto e inicia un chat

1. Selecciona a una persona en la lista People.
2. Revisa su nombre y su clave pública. La página también muestra el estado del paquete de claves, los relés en común y los grupos en común cuando están disponibles.
3. Haz clic en **Start chat**.

También puedes usar **New chat** en Chats y buscar en el selector de contactos. Consulta [Enviar un mensaje](/docs/get-started/first-message/linux).

Un nombre para mostrar no es un identificador único. Compara la clave pública de la persona por un canal en el que ya confíes antes de fiarte de un nombre o una imagen que te resulten familiares.

## Pon un apodo privado a alguien

1. Abre el contacto.
2. Escribe una etiqueta en **Nickname**.
3. Pulsa Enter para guardarla.

El apodo solo cambia cómo aparece la persona en tu equipo. Su perfil público de Nostr sigue igual. Para quitar el apodo, vacía el campo y pulsa Intro. Los apodos se quedan en este dispositivo, pero se incluyen en las exportaciones de contactos. Guarda esas exportaciones en privado.

## Añadir una nota y una foto privadas

> **Antes de cerrar sesión:** Al cerrar sesión se borran de este dispositivo las notas y fotos privadas de los contactos de la cuenta. Las copias de seguridad de la configuración no las incluyen.

1. Abre el contacto y busca **PRIVATE NOTE AND PHOTO**.
2. Elige **Edit private note and photo**.
3. Escribe en **Private note** y usa **Choose photo** o **Change photo** para añadir una foto que solo tú puedas ver. **Remove private photo** la quita.
4. Elige **Save**.

La nota y la foto se cifran con la bóveda de tu dispositivo. Se mantienen privadas y quedan fuera de las exportaciones de contactos.

## Copia o muestra la clave pública de un contacto

En **IDENTITY**, haz clic en **Copy** junto al `npub` o deja que la otra persona escanee el código QR que aparece. Para compartir tu propia cuenta, abre [Tu perfil](/docs/using/profiles/linux#share-your-public-key).

## Exporta contactos

> Un archivo de contactos exportado se puede leer fuera de White Noise. Incluye nombres, claves públicas, tus apodos privados y el estado de bloqueo. Guárdalo en un lugar adecuado y revísalo antes de compartirlo.

1. Abre **People**.
2. En la parte inferior de la barra de contactos, haz clic en **Export CSV** o **Export JSON**.
3. Elige un destino para el archivo en el cuadro de diálogo de guardado.

Estos botones aparecen cuando tienes contactos. La exportación solo incluye la lista de contactos. Quedan fuera tu cuenta, mensajes, notas privadas y estado de cifrado de los grupos.

<figure><a href="/docs/linux/contacts.svg"><img src="/docs/linux/contacts.svg" alt="Panel People vacío con la búsqueda y el control Import contacts de una versión anterior." loading="lazy" width="365" height="250" /></a><figcaption class="type-small">Panel People en una versión anterior, con la búsqueda y el control Import contacts. Los controles de exportación aparecen cuando añades contactos. Selecciona la imagen para ampliarla.</figcaption></figure>

## Importa contactos

> Importar añade personas a tu lista de contactos de Nostr mediante operaciones de seguimiento. Tu lista de contactos publicada no es una libreta de direcciones privada. Los apodos y el estado de bloqueo se restauran localmente para los registros recién añadidos.

1. Abre **People** y haz clic en **Import contacts** al pie del panel.
2. Elige una exportación de contactos `.csv` o `.json`.
3. Espera a que aparezca **Contacts imported:** con el número de contactos añadidos, omitidos y que no se pudieron importar.

Los contactos existentes y las claves públicas duplicadas se omiten y se mantienen como estaban. El nombre del perfil público se obtiene de Nostr y se conserva aunque el archivo tenga otro nombre.

Usa como modelo una exportación de White Noise para escritorio. Los CSV necesitan el encabezado exacto `name,npub,nickname,blocked` y un `true` o `false` en la columna de bloqueo. Los JSON necesitan una lista de registros con exactamente `name`, `npub` y `nickname` (texto) y `blocked` (valor booleano). Cada clave pública debe ser un `npub` válido.

Si falla la importación, corrige el registro indicado y vuelve a importar. Si falla un relé, revisa **Settings > Connection** en [Configuración de Linux y Windows](/docs/settings/linux#connection) antes de volver a intentarlo. Se omitirán los contactos que ya hayas añadido.

## Elimina o bloquea a alguien

> Eliminar un contacto cambia tu lista de contactos publicada. No quita a ninguno de los dos de los grupos que ya tienen en común.

En la página del contacto, elige **Remove contact**, lee **Remove this contact?** y confirma con **Remove**.

Puedes bloquear a alguien sin eliminar su contacto. Elige **Block** y confirma para ocultar sus mensajes e impedir el intercambio de mensajes directos. El bloqueo es privado y **Unblock** lo revierte. La otra persona sigue en los grupos compartidos y conserva los mensajes que ya recibió. Consulta [Controles de privacidad](/docs/using/privacy/linux).

## Relacionado

- [Tu perfil](/docs/using/profiles/linux)
- [Grupos](/docs/using/groups/linux)
- [Controles de privacidad](/docs/using/privacy/linux)
