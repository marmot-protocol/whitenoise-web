# Identidad, claves y cierre de sesión

Tu perfil se identifica mediante un par de claves. Comparte tu **clave pública** para que otras personas puedan encontrarte y conectar contigo. Quien tenga tu **clave privada** puede usar tu perfil, y White Noise no puede recuperarla por ti.

Los procedimientos siguientes cubren Android e iOS. En Windows y Linux, usa [Copia de seguridad y recuperación de tu cuenta](/docs/using/recovery/linux) para las contraseñas de la bóveda, las claves de identidad y los límites de las copias de seguridad, y [Tu perfil](/docs/using/profiles/linux) para cerrar sesión o borrar una cuenta. No uses el procedimiento de copia de seguridad del teléfono para recuperar una bóveda de Windows o Linux. En macOS, usa [Copia de seguridad y recuperación de tu cuenta](/docs/using/recovery/macos) y [Tu perfil](/docs/using/profiles/macos#sign-out).

> **Importante:** Tu clave privada solo restaura tu identidad. Después de un borrado, los grupos, mensajes y archivos multimedia anteriores desaparecen de ese dispositivo, incluso si vuelves a iniciar sesión con la misma clave, y necesitas invitaciones nuevas para volver a unirte a los grupos. Consulta Recuperación para [Android](/docs/using/recovery/android) o [iOS](/docs/using/recovery/ios).

## Importar una copia de seguridad cifrada

White Noise exporta las copias de seguridad de identidad como cadenas NIP-49 `ncryptsec1` protegidas con tu frase de contraseña. Las pantallas de inicio de sesión actuales requieren una clave privada descifrada, que en estas guías aparece como `nsec`. Antes de eliminar una identidad o los datos de su app, mantén el perfil existente con la sesión iniciada en su dispositivo y ten a mano la copia de seguridad `ncryptsec1` y su frase de contraseña. Pide a los responsables del runtime o de la app un método de confianza para descifrar NIP-49 en local, y confirma que produce tu `nsec` antes de eliminar nada. Guarda la clave y la frase de contraseña en dispositivos de confianza; evita los conversores en línea y las subidas web.

## Claves de invitación

Las claves de invitación, también llamadas paquetes de claves, se publican en tus relés para que otros puedan añadirte a grupos. Necesitas al menos una clave publicada para recibir nuevas invitaciones. En iOS, activa primero **Herramientas de desarrollo**, luego abre **Herramientas de desarrollo > Paquetes de claves** y toca **Publicar nuevo paquete de claves**. En Android, abre **Configuración** > **Ayuda y soporte** > **Herramientas de desarrollo** > **Gestión de paquetes de llaves** y usa **Publicar nuevo paquete de claves**; **Actualizar paquetes de llaves** vuelve a publicar el paquete actual sin reemplazarlo, y **Eliminar paquete de claves** publica un evento de eliminación y borra el paquete de la caché local. Android agrupa los paquetes en **Este dispositivo** y **Otros paquetes de llaves**. Cada paquete aparece como **Publicado** o **Sin publicar**, y **Seguridad cuántica** o **Clásico**. Cuando este dispositivo tiene un paquete poscuántico publicado, el perfil, en la parte superior de **Configuración** de Android, muestra **Listo con seguridad cuántica**. En macOS, **Herramientas de desarrollador > Paquetes de llaves** muestra las ranuras activas y el historial de eventos en relés, y te permite usar **Actualizar** para consultarlos en los relés. Consulta la guía de grupos para [Android](/docs/using/groups/android), [iOS](/docs/using/groups/ios) o [macOS](/docs/using/groups/macos).

## Android: claves del perfil

Abre **Configuración** > **Perfil** > **Claves del perfil**. El encabezado muestra si el perfil usa **Firma local** o un **Firmante externo**. También muestra si la sesión de la cuenta está en ejecución, junto con el estado de la conexión.

- **Llave pública**: **Copiar clave pública** copia tu clave pública.
- **Clave privada** (solo con firma local): **Mostrar clave privada** revela la clave sin copiarla, y **Copiar clave privada** la copia. Acceder a la clave privada o exportarla solicita el bloqueo de pantalla o una confirmación biométrica del dispositivo cuando hay uno configurado. White Noise borra esa copia del portapapeles pasados unos 60 segundos, salvo que copies otra cosa antes, y Android puede ejecutar el borrado con retraso.
- Si iniciaste sesión con Amber o con una aplicación de firma remota, esa aplicación de firma guarda la clave privada, así que administra las copias de seguridad allí.

### Exportar la clave privada

1. En **Exportar**, en la pantalla **Claves del perfil**, toca **Exportar clave privada cifrada**.
2. Escribe dos veces una contraseña larga y única. La app muestra su solidez, y necesitas esta contraseña para abrir el archivo cifrado.
3. Toca **Exportar** para guardar un archivo, o **Ver copia de seguridad** para copiarla o exportarla. La vista previa se oculta a los 30 segundos o cuando sales de la pantalla.

**Exportar nsec** abre **Mantén segura tu clave privada**, donde compartes o guardas la clave sin procesar como un archivo de texto plano sin protección. Expone la clave a la app que elijas. Una copia de seguridad cifrada o un gestor de contraseñas de confianza es más seguro. Si la exportación caduca, vuelve a Claves del perfil y empieza de nuevo; no se escribió ningún dato de la clave. Consulta [Copia de seguridad y recuperación de tu cuenta](/docs/using/recovery/android).

### Cerrar sesión

**Cerrar sesión** está al final de **Configuración** y en **Sesión de cuenta**, dentro de Claves del perfil.


- **Permanece en este dispositivo:** Se conservan tus grupos, tu historial de mensajes y tus borradores de texto. Los mensajes de voz sin enviar se eliminan. El perfil sigue disponible en este dispositivo, así que puedes volver a iniciar sesión desde el selector de cuentas.
- **Qué cambia:** Las notificaciones de esta cuenta se detienen y se borran los datos temporales de la app.
- **Eliminar las claves de invitación de los relays**: Activado de forma predeterminada. Intenta eliminarlas para que no recibas invitaciones de grupo nuevas mientras tienes la sesión cerrada. Desactívalo para dejarlas publicadas.

Si la app dice que algunas claves de invitación pueden seguir en los relés, tu sesión está cerrada pero esas claves pueden seguir publicadas.

### Cerrar sesión y borrar

> **Advertencia:** Esto elimina de forma permanente los mensajes y los datos de cifrado de grupo de esta cuenta y quita de este dispositivo su clave de inicio de sesión. Sus claves de invitación publicadas también se eliminan de los relés. Puedes volver a iniciar sesión con la misma clave, pero los grupos, mensajes y archivos multimedia anteriores desaparecen de este dispositivo. Haz antes una copia de seguridad de tu clave privada.

1. En **Sesión de cuenta**, dentro de **Claves del perfil**, toca **Cerrar sesión y borrar** una vez que tu clave privada tenga una copia de seguridad segura.
2. Escribe WIPE en el campo de confirmación y toca **Borrar**.
3. La app abandona tus grupos y elimina tus claves de invitación. Después borra los datos locales e informa de cuántos grupos se abandonaron y cuántas claves se eliminaron.

Si el resultado es **Borrado de datos locales incompleto**, puede que queden algunos datos en el dispositivo.

Para quitar a la vez todos los perfiles y datos de White Noise de un dispositivo Android, usa [Borrar todos los datos de la aplicación](/docs/settings/android#erase-all-app-data).

## iOS: claves del perfil

Abre **Configuración > Llaves del perfil**. **Llave pública** muestra solo tu npub, con un botón para copiar. En **Llave privada**, **Mostrar clave privada** y **Copiar llave privada** piden cada uno una confirmación y después revelan o copian la clave en texto sin cifrar. Al hacerlo, la clave queda marcada de forma permanente como gestionada de manera insegura.

En **Haz una copia de tu llave privada**:

- **Crear copia con contraseña** abre la hoja **Llave privada cifrada**. Escribe una **Contraseña** de al menos 12 caracteres y repítela en **Confirmar contraseña**, y toca **Exportar** para compartir una copia de seguridad ncryptsec1. Necesitas esta contraseña para abrir la copia de seguridad, y White Noise nunca la guarda. Un medidor califica la contraseña como **Débil**, **Aceptable** o **Fuerte** a modo de guía aproximada. **Exportar** no está disponible hasta que la contraseña tenga la longitud suficiente y ambos campos coincidan.
- **Crear copia sin contraseña** pregunta **¿Exportar sin contraseña?**. Toca **Exportar llave** para compartir la clave en texto sin cifrar y marcarla de forma permanente como gestionada de manera insegura.

## iOS: cerrar sesión y eliminar el perfil

Ambas acciones están al final de la pantalla principal de Configuración y se aplican al perfil activo.

- **Cerrar sesión** abre una hoja. Con **Borrar datos locales** desactivado, este perfil y sus datos locales permanecen en este dispositivo, y su botón **Iniciar sesión** en la lista **Listo para iniciar sesión** de la pantalla de bienvenida sigue requiriendo su clave privada. **Iniciar sesión con otra cuenta** usa una clave distinta. Con **Borrar datos locales** activado, los chats, los archivos multimedia y la clave secreta de este perfil se borran de este dispositivo. Si tienes [dispositivos vinculados](/docs/settings/ios#devices), estos conservan los chats en los que están y terminan de quitar este dispositivo de ellos, y abandonas los demás chats. Sin dispositivos vinculados, abandonas tus grupos. Escribe el nombre del perfil y toca **Cerrar sesión y eliminar datos**.
- **Eliminar perfil** es el equivalente en iOS de Cerrar sesión y borrar en Android. Cierra tu sesión y elimina de forma permanente de este dispositivo los chats, los archivos multimedia, los borradores, la clave secreta y los ajustes locales de este perfil. Si tienes [dispositivos vinculados](/docs/settings/ios#devices), estos conservan los chats en los que están y terminan de quitar este dispositivo de ellos, y abandonas los demás chats. Sin dispositivos vinculados, abandonas tus grupos. Tus otros perfiles no se ven afectados. Escribe el nombre del perfil exactamente para confirmar. Si falla, la pantalla dice No se pudo borrar el perfil.

Abandonar los chats puede tardar hasta un minuto, así que mantén White Noise abierto hasta que termine. Con dispositivos vinculados, tus otros dispositivos terminan de quitar este en unos 30 segundos. Si aparece **Detalles de la limpieza**, es que parte de la limpieza no terminó, y la pantalla enumera lo que se eliminó y lo que puede quedar. Si no se pudo contactar con tus otros dispositivos, puede que sigan mostrando este dispositivo hasta que lo quites desde uno de ellos.

Otro de tus dispositivos puede desvincular este, y entonces este dispositivo deja de recibir los mensajes del perfil; consulta [Dispositivos](/docs/settings/ios#devices). Si vuelves a iniciar sesión con ese perfil en este dispositivo, aparece **¿Quitar el perfil desvinculado?**. **Quitar e iniciar sesión** elimina la copia de los chats del perfil que hay en este dispositivo y vuelve a iniciar tu sesión, y después puedes vincular este dispositivo de nuevo.

> **Advertencia:** Después de eliminar un perfil o borrar sus datos locales, volver a iniciar sesión con la misma clave conserva tu identidad, pero no restaura en este dispositivo los grupos, mensajes ni archivos multimedia anteriores. Sin otro dispositivo vinculado que todavía tenga esos chats, necesitarás invitaciones de grupo nuevas. Los mensajes cifrados que ya se entregaron a otros miembros y las copias que conservan relés independientes se quedan donde están.

> **Advertencia:** Haz una copia de seguridad de la clave privada de cada perfil y confirma que tienes un método de recuperación local que funcione para cada copia de seguridad cifrada antes de borrar todos los datos de la app.

**Borrar datos de la app** en Privacidad y seguridad elimina todos los perfiles y todos los datos locales del iPhone. Consulta [Configuración de iOS](/docs/settings/ios).
