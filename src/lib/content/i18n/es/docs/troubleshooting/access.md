# Acceso a la cuenta

**Resultado:** Puedes volver a usar tu identidad de White Noise y entiendes exactamente qué restaura tu clave privada.

**Requisitos previos:** El dispositivo que tiene la cuenta, o una copia de seguridad segura de tu clave privada.

**Antes de actuar:** White Noise no puede restablecer ni recuperar tu clave privada, así que guarda tu copia de seguridad de forma segura. Tu clave restaura solo tu identidad. El historial de mensajes y el estado de cifrado de los grupos están en el dispositivo que los tiene, y reinstalar la app o borrar sus datos elimina las conversaciones guardadas en ese dispositivo.

Para una copia de seguridad cifrada de identidad de Android, iOS o macOS, sigue primero [Importar una copia de seguridad cifrada](/docs/settings/identity#encrypted-backup-import). Para el acceso a la bóveda de Windows y Linux y los límites de las copias de seguridad, usa [Copia de seguridad y recuperación de tu cuenta](/docs/using/recovery/linux) antes de cambiar o eliminar cualquier archivo.

## Diagnosticar

1. Empieza en el dispositivo que ya tiene la cuenta. Si la app se abre pero falla, reiníciala y sigue [Conexión](/docs/troubleshooting/connection) antes de cambiar nada más.
2. Conserva la instalación existente. Los datos de las conversaciones están en el dispositivo, así que reinstalar o borrar el almacenamiento debe ser el último recurso.
3. ¿Te cambias a un dispositivo nuevo? En Android, vincula el dispositivo nuevo desde uno existente para incorporarte a los chats compatibles y traer mensajes anteriores (consulta [Dispositivos vinculados](/docs/using/devices/android)), o restaura una [Copia de seguridad del historial](/docs/settings/android#history-backups). En iOS, vincula el dispositivo nuevo a uno que ya tenga el perfil para que aparezcan los chats con los dispositivos vinculados activados (consulta [Dispositivos](/docs/settings/ios#devices) y [Dispositivos vinculados en un chat](/docs/using/groups/ios#linked-devices-in-a-chat)). En macOS, consulta [Vincula este Mac con otro dispositivo](/docs/using/recovery/macos#link-this-mac-to-another-device). En Windows y Linux está disponible la vinculación de dispositivos para chats compatibles (no probada para estas guías; consulta [Vincular otro dispositivo](/docs/using/recovery/linux#link-another-device)). En plataformas o chats sin vinculación de dispositivos, importar tu clave privada conserva la misma identidad, pero las conversaciones anteriores y su estado de cifrado se quedan en el dispositivo antiguo y empiezas de cero.
4. Si tu dispositivo o tu clave pueden haber sido robados, trata la identidad como comprometida y avisa a tus contactos por otro canal de confianza. Los mensajes que ya estaban guardados en el dispositivo robado permanecen allí, porque el cifrado no puede borrarlos.
5. Comparte solo tu clave pública (`npub`). Mantén tu clave privada fuera de los chats y de las solicitudes de soporte, y también fuera de las indicaciones que des a los agentes.

## Resultado esperado

La cuenta se abre con la misma clave pública. En una instalación nueva, puede que tus contactos tengan que volver a invitarte a las conversaciones.

## Escalado

Si la cuenta sigue sin cargarse, anota la versión de tu app y la plataforma. Copia también la etiqueta exacta del error y sigue [Informar de un problema](/docs/troubleshooting/report-problem). Antes de compartir capturas de pantalla, quita las claves y los nombres de los contactos. Quita también el contenido de los mensajes.
