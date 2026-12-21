# Tu perfil

Tu perfil contiene tu nombre, tu dirección de Nostr verificada y una biografía breve. Las personas ven estos datos cuando te encuentran o chatean contigo, así que trátalos como públicos.

<figure><a href="/docs/ios/profile.svg"><img src="/docs/ios/profile.svg" alt="Perfil de Emerald Flounder con Nombre, Dirección de Nostr verificada en blanco y Acerca de en blanco." loading="lazy" width="1206" height="2100" /></a><figcaption class="type-small">La pantalla Perfil muestra tus datos públicos. Este ejemplo usa un nombre ficticio. Selecciona la imagen para ampliarla.</figcaption></figure>

## Edita tus datos

1. Abre **Perfil** y toca **Editar**.
2. Actualiza **Nombre**, **Dirección de Nostr verificada** (una dirección como nombre@ejemplo.com) y **Acerca de**.
3. Toca **Listo** para guardar tus cambios, o toca **Cancelar** para descartarlos.

<figure><a href="/docs/ios/edit-profile.svg"><img src="/docs/ios/edit-profile.svg" alt="Formulario de Perfil editable con Cancelar, Listo, Añadir foto y el aviso de perfil público." loading="lazy" width="1206" height="2340" /></a><figcaption class="type-small">Edita tus datos públicos y luego elige Listo para guardar o Cancelar para descartar. Selecciona la imagen para ampliarla.</figcaption></figure>

Resultado esperado: la pantalla Perfil muestra tus datos actualizados. Si White Noise informa de **No se pudo guardar tu perfil**, revisa tu conexión y toca **Reintentar**. Si informa de **No se pudo cargar tu perfil**, toca **Reintentar** para cargarlo de nuevo.

## Comparte tu perfil

1. En **Configuración**, toca la tarjeta de perfil de la parte superior (tu imagen y tu nombre, con un icono QR) para abrir **Compartir y conectar**.
2. Usa el selector **Modo** para cambiar entre **Compartir** y **Conectar**. En **Compartir**, aparece tu código QR con el texto **Escanea para conectar.**
3. Toca el botón **Compartir perfil** de la parte superior derecha y luego elige **Compartir URL del perfil** o **Compartir imagen del perfil**.

<figure><a href="/docs/ios/share-profile.svg"><img src="/docs/ios/share-profile.svg" alt="Pestaña Compartir con el npub público del perfil sintético y el código QR Escanea para conectar." loading="lazy" width="1206" height="2340" /></a><figcaption class="type-small">Muestra el código QR de tu perfil público para conectar. La identidad de la imagen es solo un ejemplo. Selecciona la imagen para ampliarla.</figcaption></figure>

Aparece un indicador de progreso mientras White Noise prepara la imagen del perfil. Si falla el uso compartido, White Noise te pide que lo intentes de nuevo.

## Cambia de perfil o añade perfiles

Abre **Configuración**. La fila de gestión de perfiles bajo la tarjeta de perfil depende de cuántos otros perfiles tengan la sesión iniciada en este dispositivo:

- Si solo está tu perfil actual, la fila dice **Agregar perfil**. Tócala para añadir otro perfil.
- Si hay otros perfiles con la sesión iniciada, la fila muestra sus imágenes y dice **Cambiar perfil**. Tócala y luego elige un perfil con la sesión iniciada o toca **Agregar perfil**.

## Cierra sesión

1. En **Configuración**, toca **Cerrar sesión**.
2. Deja **Borrar datos locales** desactivado y toca **Cerrar sesión**.

Resultado esperado: se cierra tu sesión, y este perfil y sus chats se quedan en este dispositivo. Si hay otros perfiles con la sesión iniciada, elige uno para continuar o toca **Agregar perfil**. Cuando más tarde abras **Iniciar sesión** en la pantalla de bienvenida, este perfil aparece en **Listo para iniciar sesión**. Su botón **Iniciar sesión** sigue requiriendo la llave privada del perfil. Toca **Iniciar sesión con otra cuenta** para usar una llave distinta.

Para borrar también los chats, los archivos multimedia y la llave secreta de este perfil de este dispositivo, activa **Borrar datos locales**, escribe el nombre del perfil en **Nombre del perfil** y toca **Cerrar sesión y eliminar datos**. Sin otros dispositivos vinculados, sales de tus grupos y necesitas invitaciones nuevas para volver a unirte. Si este perfil tiene otros dispositivos vinculados, estos conservan los chats en los que están y terminan de quitar este dispositivo de esos chats. Solo sales de los demás. Salir de los chats puede tardar hasta un minuto. Tus otros dispositivos vinculados tardan unos 30 segundos en quitar este dispositivo de sus chats. Mantén White Noise abierto hasta que termine la limpieza. Si falla parte de la limpieza, **Detalles de la limpieza** enumera lo que se eliminó y lo que puede quedar.

## Elimina un perfil

> **Advertencia:** **Eliminar perfil** cierra tu sesión y elimina de forma permanente de este dispositivo los chats, archivos multimedia, borradores, llave secreta y ajustes locales de este perfil. Si vuelves a iniciar sesión con una llave secreta guardada, conservas la misma identidad de Nostr, pero los chats y archivos multimedia eliminados no se restaurarán, y necesitarás invitaciones nuevas para volver a unirte a los grupos. Los mensajes y la información del perfil en poder de otras personas o de relays independientes pueden permanecer.

1. Haz una copia de seguridad de tu llave privada y confirma que la copia está guardada. Para una copia de seguridad cifrada, sigue [Importar una copia de seguridad cifrada](/docs/settings/identity#encrypted-backup-import) y confirma que puedes recuperar tu llave antes de eliminar nada.
2. Abre **Configuración** y toca **Eliminar perfil**.
3. Lee el resumen de lo que se elimina.
4. En **Nombre del perfil**, escribe el nombre del perfil exactamente como se muestra.
5. Toca **Eliminar perfil** y mantén White Noise abierto. Salir de los chats puede tardar hasta un minuto. Tus otros dispositivos vinculados tardan unos 30 segundos en quitar este dispositivo de sus chats.

Resultado esperado: el perfil desaparece de este dispositivo. Si la limpieza está incompleta, **Detalles de la limpieza** muestra lo que puede quedar.

Para borrar toda la aplicación, **Privacidad y seguridad** tiene **Borrar datos de la app**. Cierra la sesión de todos los perfiles y elimina de forma permanente todos los datos de White Noise de este iPhone.

Para saber más sobre las llaves, el cierre de sesión y el borrado de datos, consulta [Ajustes de identidad](/docs/settings/identity).

## Relacionado

- [Ajustes de identidad](/docs/settings/identity)
- [Contactos en iOS](/docs/using/contacts/ios)
- [Tu perfil en Android](/docs/using/profiles/android)
