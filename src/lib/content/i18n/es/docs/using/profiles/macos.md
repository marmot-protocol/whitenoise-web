# Tu perfil

Tu perfil contiene tu nombre, tu foto, tu dirección de Nostr y una descripción breve. Estos datos se muestran a quienes te encuentran o chatean contigo, así que trátalos como información pública. Cualquiera puede verlos, incluso si usa otra app de la misma red. Las fotos pueden seguir en Internet después de que las quites.

Esta guía se basa en el [código fuente de macOS revisado](/docs/compatibility#macos). Para abrir Configuración, elige **White Noise > Configuración…** o pulsa Comando + coma.

## Edita tus datos

1. En Configuración, haz clic en **Perfil**.
2. Actualiza **Nombre**, **Acerca de** y **Dirección Nostr**. Una dirección de Nostr tiene un formato como name@example.com y es opcional. White Noise muestra **Verificada** o **No verificada** junto a la dirección.
3. Para añadir o cambiar tu foto, haz clic en **Añadir foto** o **Cambiar foto** y elige **Elegir archivo…** o **Buscar imagen en la web…**. La búsqueda en la web envía a Openverse los términos que escribas.
4. Haz clic en **Guardar** o en **Cancelar** para descartar los cambios.

En el perfil aparecen tus datos actualizados.

<figure><a href="/docs/macos/profile.svg"><img src="/docs/macos/profile.svg" alt="Ajustes de Perfil en White Noise para macOS con la barra lateral de configuración, la tarjeta de perfil y los campos Nombre, Dirección Nostr y Acerca de." loading="lazy" width="760" height="672" /></a><figcaption class="type-small">Ajustes de Perfil con Nombre, Dirección Nostr, Acerca de y Añadir perfil en la barra lateral. Selecciona la imagen para ampliarla.</figcaption></figure>

## Comparte tu clave pública

Las personas usan tu clave pública (npub) para encontrarte. En Configuración, abre **Llaves del perfil**. En **Llave pública**, haz clic en **Copiar npub** o en **Mostrar código QR del npub** para que alguien pueda escanearlo.

## Cambia de perfil o añade otro

White Noise permite mantener la sesión iniciada en varios perfiles en este Mac. Cada perfil tiene sus propios chats y ajustes.

- Haz clic en tu nombre al final de la lista de chats. El panel muestra los perfiles con una sesión abierta. Elige uno para cambiar de perfil o haz clic en **Añadir perfil…** para iniciar sesión o crear otro perfil.
- En Configuración, la tarjeta de perfil en la parte superior de la barra lateral ofrece las mismas opciones en **Cambiar de perfil** o **Añadir perfil…**.

## Cierra sesión

1. En Configuración, haz clic en **Cerrar sesión…** al final de la barra lateral.
2. Deja **Borrar los datos de este Mac** desactivado y haz clic en **Cerrar sesión**.

La sesión se cierra. La cuenta y sus datos locales permanecen en el Mac, así que más adelante podrás volver a iniciar sesión con tu clave privada.

> **Advertencia:** Activar **Borrar los datos de este Mac** borra de este Mac la cuenta y todos sus datos locales. Esta acción es irreversible. Primero haz una copia de seguridad de tu clave privada y confirma que puedes recuperarla; consulta [Importar una copia de seguridad cifrada](/docs/settings/identity#encrypted-backup-import).

Para borrar los datos al cerrar sesión, activa **Borrar los datos de este Mac**, escribe el nombre del perfil en **Nombre del perfil** y haz clic en **Cerrar sesión y borrar datos**. Si este Mac está vinculado a tus otros dispositivos, ellos conservan los chats en los que participan y completan la eliminación de este Mac de esos chats. Esto puede tardar unos 30 segundos.

## Elimina un perfil

> **Advertencia:** Eliminar un perfil borra de este Mac sus chats, archivos multimedia, borradores y clave privada. Volver a iniciar sesión no los recupera. Si este Mac es tu único dispositivo para el perfil, saldrás de tus grupos y necesitarás nuevas invitaciones para volver a unirte; si quedan otros dispositivos vinculados, conservan esos chats y quitan este Mac de ellos. Pueden conservarse mensajes e información de perfil en poder de otras personas o de relés independientes.

1. Haz una copia de seguridad de tu clave privada y confirma que tienes una copia utilizable o un método local de descifrado de confianza. Consulta [Copia de seguridad y recuperación de tu cuenta](/docs/using/recovery/macos) e [Importar una copia de seguridad cifrada](/docs/settings/identity#encrypted-backup-import).
2. En Configuración, haz clic en **Eliminar perfil** en la barra lateral y luego en **Eliminar perfil…**.
3. Lee la lista de lo que se va a eliminar.
4. Escribe el nombre del perfil tal como aparece y haz clic en **Eliminar perfil**.

El perfil se elimina de este Mac. Tus otros perfiles quedan intactos.

Para quitar todos los perfiles y datos de White Noise de una vez, consulta **Borrar los datos de la app** en [Ajustes de privacidad y seguridad](/docs/using/privacy/macos#erase-app-data).

## Más información

- [Identidad y claves](/docs/settings/identity)
- [Contactos](/docs/using/contacts/macos)
- [Configuración en macOS](/docs/settings/macos)
