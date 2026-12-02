# Copia de seguridad y recuperación de tu cuenta

Haz una copia de seguridad de cada identidad antes de eliminar una cuenta, borrar una bóveda o pasarte a otra computadora. La contraseña de tu bóveda, una exportación de identidad y la copia de seguridad de ajustes de Linux protegen cosas distintas.

El texto sigue la [fuente de Linux revisada](/docs/compatibility#linux). Las capturas muestran `v2026.10.6-build.1` con datos sintéticos sin conexión. Los controles pueden variar; no se ha verificado la mensajería entre clientes distintos ni la recuperación completa.

## Qué cubre cada copia de seguridad

### Exportación de una identidad local

La clave privada de una cuenta local, como nsec o como exportación cifrada `ncryptsec`, te permite iniciar sesión como la misma identidad de Nostr. No restaura el historial de mensajes de este dispositivo, el estado de los grupos MLS, los envíos en cola ni la caché multimedia.

### Copia de seguridad del firmante remoto

La copia de seguridad propia del firmante remoto protege la identidad que gestiona ese firmante, según su procedimiento de recuperación. No restaura el estado local de las conversaciones de White Noise en el dispositivo.

### Copia de seguridad de ajustes desde Storage

La copia de seguridad `.wnbk` de Storage incluye:

- Ajustes y borradores.
- Apodos privados y estado de bloqueo.
- ID de mensajes ocultos.
- Emojis personalizados y temas de usuario.

No restaura las claves privadas de las cuentas, el estado MLS, el historial de mensajes, la cola de envío sin conexión ni los almacenes de medios, stickers y GIF vinculados a la bóveda.

La fila de Storage se llama **Back up everything**, pero su implementación es una copia de seguridad de ajustes, no una copia de toda la bóveda ni de la cuenta. No elimines la instalación original después de guardar solo un archivo `.wnbk`.

### Contraseña de la bóveda

La contraseña de tu bóveda desbloquea la bóveda cifrada de este dispositivo. No ofrece recuperación sin la bóveda y sus datos de aplicación relacionados.

Una clave puede recuperar tu identidad sin recuperar tus conversaciones. Conserva el dispositivo antiguo y los datos de su aplicación hasta que sepas qué se ha recuperado. Estas guías no ofrecen una migración verificada de todo el estado ni una restauración de conversaciones entre plataformas. Si se pierde el estado local de un grupo, pide a un administrador del grupo una invitación nueva en lugar de dar por hecho que el historial antiguo volverá.

## Exporta una identidad local

> **Antes de exportar:** Cualquiera que tenga tu nsec puede actuar como tú. Cualquiera que tenga una exportación cifrada de la clave y su contraseña puede hacer lo mismo. Usa un almacenamiento de confianza y guarda la contraseña separada de la exportación.

1. Cambia a la cuenta de la que quieres hacer la copia de seguridad.
2. Abre **Settings > Keys & identity > Security**.
3. En **Export encrypted key (ncryptsec)**, elige **Export** y luego **Confirm**.
4. Escribe una contraseña única para esta exportación. No tiene que ser la contraseña de la bóveda del dispositivo.
5. Elige **Export key**.
6. Usa **Save file** o **Copy** para guardar la clave cifrada resultante y luego cierra el cuadro de diálogo con **Done**.

Comprueba que el destino que elegiste guardó el valor completo. Repite el proceso con cada cuenta local; exportar la cuenta activa no hace una copia de las demás.

**Reveal private key (nsec)** ofrece **Reveal**, luego **Confirm reveal**, seguido de **Show/Hide** y **Copy**. Úsalo solo cuando necesites la clave privada sin cifrar, y colócala directamente en un gestor de contraseñas de confianza. Evita las capturas de pantalla, los mensajes de chat y los convertidores de claves en línea.

<figure><a href="/docs/linux/security.svg"><img src="/docs/linux/security.svg" alt="Controles Change vault password, Export encrypted key y Reveal private key sin ninguna clave revelada." loading="lazy" width="1036" height="457" /></a><figcaption class="type-small">Exporta una identidad cifrada por separado de la copia de seguridad de ajustes. No se muestra ninguna clave privada. Selecciona la imagen para ampliarla.</figcaption></figure>

### Importa una exportación de identidad cifrada

El formulario de inicio de sesión **I have an nsec** de Linux no tiene un campo de contraseña para descifrar una exportación `ncryptsec` de NIP-49. **Import backup** es para las copias de seguridad de ajustes `.wnbk`, no para claves de identidad cifradas.

Antes de eliminar la cuenta original o los datos de su aplicación, obtén un método local de confianza para descifrar la exportación NIP-49 y confirma que puedes recuperar el nsec correcto. Pide ayuda a los responsables del runtime o de la aplicación si necesitas elegir ese método. Conserva la instalación original hasta que se confirme la recuperación; no subas la clave y la contraseña a un sitio web.

Para iniciar sesión con un nsec recuperado, sigue [Instala y configura White Noise](/docs/get-started/install/linux). Esto inicia sesión en la identidad, no en una copia restaurada de la antigua base de datos de mensajes.

### Cuentas con firmante remoto

Linux no puede mostrar ni exportar la clave privada de identidad de un firmante remoto. Haz la copia de seguridad en el propio firmante. Ten a mano sus instrucciones de recuperación y vuelve a conectar con **Connect with a bunker link** o **Pair with a remote signer** cuando haga falta. Una copia de seguridad de ajustes no es una copia de seguridad del firmante, y volver a conectar un firmante no es una restauración del historial de mensajes.

## Crea una copia de seguridad de ajustes

1. Abre **Settings > Storage**.
2. En **Back up everything**, elige **Create backup...**.
3. Elige una contraseña para la copia de seguridad y luego elige **Create backup**.
4. Termina el cuadro de diálogo de guardado. El nombre de archivo predeterminado es `whitenoise-backup.wnbk`.

La aplicación muestra **Backup created.** cuando se escribe el archivo y actualiza **Last backup**. Un guardado cancelado no es una copia de seguridad guardada. Guarda esta contraseña: ni la contraseña de la bóveda ni la de una clave de identidad abrirán el archivo, salvo que hayas usado deliberadamente el mismo valor.

## Importa una copia de seguridad de ajustes

> **Antes de importar:** La copia de seguridad sustituye los ajustes y archivos incluidos, entre ellos los borradores y las preferencias locales. Guarda primero lo que necesites de la instalación de destino. No fusiona cuentas ni restaura claves y conversaciones.

1. Abre **Settings > Storage**.
2. Elige **Import...** y luego **Confirm import**.
3. Selecciona el archivo `.wnbk`.
4. Escribe la contraseña elegida cuando se creó ese archivo y elige **Import backup**.
5. Lee **Backup imported: … files restored.** y comprueba los ajustes que necesitabas.

La pantalla de inicio de sesión también ofrece **Import backup** para el mismo formato de ajustes. Si no se puede abrir el archivo, comprueba que seleccionaste el archivo y la contraseña correctos. Una importación correcta informa de un número de archivos; eso no prueba que se haya restaurado cada ajuste que querías.

## Pérdida de contraseña, cierre de sesión y eliminación de cuentas

Puedes cambiar una contraseña de bóveda que conozcas en **Keys & identity > Security > Change vault password**. Escribe la contraseña actual, una nueva y su confirmación y luego elige **Change password**. Esto no cambia las contraseñas de las claves exportadas anteriormente ni de los archivos `.wnbk`.

**Sign out** en tu perfil conserva las claves de esta cuenta en la bóveda del dispositivo, así que puedes volver a iniciar sesión desde la pantalla de cuentas. En una cuenta con firmante remoto, elimina la sesión guardada del firmante e intenta cerrar la sesión remota; mantén el firmante disponible para una conexión posterior.

> **Antes de eliminar una cuenta:** La acción de la papelera en la fila de una cuenta elimina de forma permanente sus claves y chats locales de este dispositivo. No avisa a los grupos de que la cuenta se ha ido. Haz primero una copia de seguridad de la identidad; una copia de la clave no deshará la pérdida del estado local de las conversaciones.

La acción de la papelera de la cuenta abre **Remove this account?**; **Remove** la confirma. Usa **Sign out** en su lugar si quieres conservar los datos locales de la cuenta.

> **Antes de eliminar una bóveda:** **Delete this vault** en la pantalla de contraseña es un restablecimiento destructivo, no una recuperación de contraseña. Elimina la bóveda y su cola, caché multimedia, stickers y datos de GIF guardados vinculados a la bóveda. Una copia de seguridad `.wnbk` no sustituye esos secretos. No existe una recuperación de contraseña que los conserve.

No uses **Confirm: delete this vault** para solucionar una contraseña incorrecta. Si has perdido la contraseña, conserva los datos de la aplicación existentes y revisa tus copias de seguridad aparte de la identidad o del firmante antes de restablecer nada. Consulta [Problemas de acceso](/docs/troubleshooting/access) para obtener ayuda para describir el problema.
