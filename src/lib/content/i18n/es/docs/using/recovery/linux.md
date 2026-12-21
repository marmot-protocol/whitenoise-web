# Copia de seguridad y recuperación de tu cuenta

Haz una copia de seguridad de cada identidad antes de borrar una cuenta o una bóveda, desinstalar White Noise o cambiar de equipo. La contraseña de la bóveda, la exportación de identidad y la copia de la configuración protegen cosas distintas.

El texto sigue la versión `v2026.11.27-build.2` (consulta [Compatibilidad](/docs/compatibility#linux-and-windows)) y se aplica a Windows y Linux. Las capturas muestran la aplicación de Linux en la versión `v2026.10.6-build.1` con datos ficticios y sin conexión. No se han verificado el intercambio de mensajes entre clientes ni la recuperación completa.

## Qué cubre cada copia de seguridad

### Exportación de una identidad local

La clave secreta de una cuenta local, en forma de nsec o con una exportación cifrada `ncryptsec`, te permite iniciar sesión con la misma identidad de Nostr. Quedan fuera el historial de mensajes de este dispositivo, el estado de los grupos MLS, los envíos en cola y la caché multimedia.

### Copia de seguridad del firmante remoto

La copia de seguridad del firmante remoto protege la identidad que gestiona según su propio procedimiento de recuperación. No restaura el estado de las conversaciones de White Noise en este dispositivo.

<a id="storage-settings-backup"></a>

### Copia de seguridad de la configuración

La copia de la configuración `.wnbk` incluye estos datos.

- Configuración y borradores.
- Apodos privados y estado de bloqueo.
- Identificadores de mensajes ocultos.
- Emojis personalizados y temas de usuario.

Quedan fuera las claves secretas de las cuentas, el estado MLS, el historial de mensajes, los envíos en cola cuando no hay conexión, las notas y fotos privadas de los contactos y los archivos multimedia, pegatinas y GIF que dependen de la bóveda. No borres la instalación original si solo has guardado un archivo `.wnbk`.

### Contraseña de la bóveda

La contraseña desbloquea la bóveda cifrada de este dispositivo. Para recuperar los datos con ella, necesitas la bóveda y los archivos de la aplicación asociados.

Una clave puede recuperar tu identidad sin recuperar tus conversaciones. Conserva el dispositivo anterior y los datos de la aplicación hasta que compruebes qué has recuperado. Estas guías no describen un procedimiento verificado para migrar todos los datos o restaurar conversaciones entre plataformas. Si pierdes el estado local de un grupo, pide una nueva invitación a uno de sus administradores. No cuentes con recuperar el historial anterior.

## Antes de desinstalar o reinstalar en Windows

> **Antes de desinstalar o volver a ejecutar el instalador en Windows:** Las dos acciones borran la bóveda del dispositivo, las claves de cuentas locales, los chats y la configuración de ese equipo. Windows trata la carpeta de instalación `%LOCALAPPDATA%\WhiteNoise` y la carpeta de datos `%LOCALAPPDATA%\whitenoise` como una sola. Ambas acciones vacían esa carpeta, incluso después de usar el ZIP portátil. Exporta primero la identidad de cada cuenta local y, si quieres, haz una copia de la configuración. Guarda las copias fuera de esa carpeta.

Para actualizar White Noise en Windows, usa el actualizador de la aplicación, que se describe en [Mantener White Noise al día](/docs/get-started/install/linux#keep-white-noise-up-to-date). Volver a ejecutar el instalador no actualiza la aplicación: borra los datos mencionados arriba.

## Exportar una identidad local

> **Antes de exportar:** Cualquiera que tenga tu nsec puede hacerse pasar por ti. Lo mismo ocurre si alguien tiene tu clave cifrada y su contraseña. Usa un lugar de confianza para guardar la exportación y guarda la contraseña por separado.

1. Cambia a la cuenta de la que quieres hacer una copia.
2. Abre **Settings > Account & devices**.
3. En **Device vault**, busca **Export encrypted key (ncryptsec)** y elige **Export**.
4. En **Back up your key**, escribe una contraseña única para esta exportación en **PASSWORD** y **CONFIRM PASSWORD**. Puedes elegir una distinta de la que usas para la bóveda.
5. Elige **Export key**.
6. Usa **Save file** o **Copy** para guardar la clave cifrada y cierra el cuadro de diálogo con **Done**.

Comprueba que se haya guardado el valor completo. Repite el proceso con cada cuenta local. Cada exportación cubre solo la cuenta activa.

En **Security actions**, **Reveal secret key (nsec)** ofrece **Reveal**, seguido de **Confirm reveal**, **Show/Hide** y **Copy**. Usa esta opción solo si necesitas la clave secreta sin cifrar y guárdala directamente en un gestor de contraseñas de confianza. Evita las capturas de pantalla, los mensajes de chat y los conversores de claves en línea.

<figure><a href="/docs/linux/security.svg"><img src="/docs/linux/security.svg" alt="Controles para cambiar la contraseña de la bóveda, exportar la clave cifrada y mostrar la clave privada en una versión anterior. La clave permanece oculta." loading="lazy" width="1036" height="457" /></a><figcaption class="type-small">Controles de claves en una versión anterior. En la versión actual aparecen en Settings &gt; Account &amp; devices (ahora llamado Reveal secret key (nsec)). La clave secreta permanece oculta. Selecciona la imagen para ampliarla.</figcaption></figure>

### Importar una identidad cifrada

El formulario de inicio de sesión **Import a secret key (nsec)** no tiene un campo de contraseña para descifrar una exportación NIP-49 `ncryptsec`. **Import settings backup** solo admite copias de la configuración en formato `.wnbk`.

Antes de quitar la cuenta original o sus datos, consigue un método local de confianza para descifrar la exportación NIP-49 y confirma que puedes recuperar el nsec correcto. Conserva la instalación original hasta comprobar la recuperación. No subas la clave ni la contraseña a ningún sitio web.

Para iniciar sesión con un nsec recuperado, sigue [Instala y configura White Noise](/docs/get-started/install/linux). Esto te permite acceder a la identidad sin restaurar la base de datos de mensajes anterior.

### Cuentas con firmante remoto

White Noise no puede mostrar ni exportar la clave secreta de la identidad de un firmante remoto. Guarda una copia desde el firmante y conserva sus instrucciones de recuperación. Cuando haga falta, vuelve a conectarlo con **Connect with a bunker link** o **Pair with a remote signer**. La copia de configuración no incluye el firmante y, al reconectarlo, el historial de mensajes no se restaura.

## Vincular otro dispositivo

Conserva el equipo original y la copia de la identidad hasta que veas los chats que necesitas en el equipo nuevo. La vinculación aún no se ha probado para estas guías. En algunos chats, un administrador tiene que habilitar los dispositivos vinculados. Los mensajes antiguos pueden tardar en llegar.

1. Inicia sesión con la misma cuenta en ambos equipos. En el nuevo, abre **Settings > Account & devices > Linked devices**, elige **Link to another device** y después **Start linking**.
2. En el equipo que tiene los chats, abre la solicitud que sale encima de **Your devices**. Si aún no aparece, elige **Add a new device** y luego **Check now**.
3. Compara los siete emojis numerados de ambos equipos. Elige **They match** solo si todos coinciden y aparecen en el mismo orden.
4. En el equipo que tiene los chats, **Add to all chats** y **Bring chat history** están activados de forma predeterminada. Revisa las dos opciones antes de aprobar la vinculación. Después, elige **Open chats** en el equipo nuevo para ver qué chats están disponibles.

## Crear una copia de seguridad de la configuración

1. Abre **Settings > Privacy & storage**.
2. En **Encrypted backups**, busca **Back up local data** y elige **Create backup...**.
3. Elige una contraseña para la copia, escríbela dos veces y selecciona **Create backup**.
4. Completa el cuadro de diálogo para guardar. El nombre de archivo predeterminado es `whitenoise-backup.wnbk`.

Una vez guardado el archivo, la aplicación muestra **Backup created.** y actualiza **Last backup**. Si cancelas el guardado, no se crea la copia. Guarda su contraseña. La de la bóveda o la de una exportación de identidad solo abrirá el archivo si elegiste deliberadamente la misma.

## Importar una copia de seguridad de la configuración

> **Antes de importar:** La copia sustituye la configuración, los borradores, los emojis personalizados y los temas de este dispositivo. Guarda primero lo que necesites de la instalación de destino. Las cuentas, claves y conversaciones quedan fuera de la importación.

1. Abre **Settings > Privacy & storage**.
2. En **Import a backup**, elige **Import...** y luego **Confirm import**.
3. Selecciona el archivo `.wnbk`.
4. Escribe la contraseña que elegiste al crear la copia y elige **Import backup**.
5. Lee **Backup imported: … files restored.** y revisa que se hayan restaurado los ajustes que necesitabas.

La pantalla de cuenta también ofrece **Import settings backup** para el mismo formato. Si el archivo no se abre, comprueba el archivo seleccionado y la contraseña. Una importación correcta indica el número de archivos restaurados. Comprueba los ajustes que querías recuperar.

## Pérdida de contraseña, cierre de sesión y borrado de cuenta

Si conoces la contraseña de la bóveda, puedes cambiarla en **Settings > Account & devices > Device vault**. Elige **Change...** junto a **Change vault password**, escribe la contraseña actual y la nueva, vuelve a escribirla para confirmarla y elige **Change password**. Las contraseñas de las claves exportadas y de los archivos `.wnbk` anteriores siguen siendo las mismas.

> **Antes de cerrar sesión:** Al cerrar sesión se borran de este dispositivo las notas y fotos privadas de los contactos de esta cuenta.

**Sign out** en tu perfil conserva las claves y los chats de esta cuenta en la bóveda del dispositivo. Puedes volver a iniciar sesión con una cuenta local sin introducir tu clave secreta. Si usas un firmante remoto, vuelve a conectarlo para iniciar sesión.

> **Antes de borrar una cuenta:** **Sign out and wipe** en tu perfil borra de forma irreversible las claves y los chats de esa cuenta en este dispositivo. Si no hay dispositivos vinculados, el equipo intenta salir de sus chats primero. Los dispositivos vinculados conservan sus propios chats. Haz primero una copia de la identidad. Una copia de la clave no recupera las conversaciones de este dispositivo.

Al borrar la cuenta, aparece **Sign out and wipe your profile?**. Elige **Sign out and wipe** para confirmar. Para conservar los chats de la cuenta en el dispositivo, usa **Sign out**.

> **Antes de borrar una bóveda:** Borrar la bóveda desde la pantalla de contraseña elimina datos de forma irreversible y no recupera la contraseña. Al hacerlo, pierdes todas las cuentas de esa bóveda en el equipo, el acceso a ellas, los envíos pendientes, los archivos multimedia en caché y las pegatinas y GIF guardados. Una copia `.wnbk` no restituye esos datos. Los demás dispositivos, los perfiles públicos y la pertenencia a los grupos se conservan.

Si olvidas la contraseña, **Forgot password?** explica qué puedes hacer. **Review local data deletion** indica qué se pierde al borrar la bóveda. **Keep vault** la conserva y **Delete vault** la borra. No borres la bóveda para resolver un problema de contraseña incorrecta. Conserva los datos de la aplicación y comprueba tus copias de identidad o del firmante antes de restablecer nada. Consulta [Problemas de acceso](/docs/troubleshooting/access) para ver cómo describir el problema.
