# Copia de seguridad y recuperación de tu cuenta

Tu clave privada es lo que te permite volver a iniciar sesión en este perfil, y solo tú la tienes. White Noise no tiene forma de recuperarla por ti, así que haz una copia de seguridad antes de cerrar sesión, borrar una cuenta o cambiar de teléfono.

## Qué restaura una copia de seguridad de la clave

Una copia de seguridad de la clave privada restaura tu identidad: tu perfil y la capacidad de iniciar sesión como tú. El historial de mensajes y el estado del cifrado de grupos (MLS) viven en el dispositivo donde se crearon y no entran en la copia. Si te pasas a un teléfono nuevo solo con tu clave, tu identidad va contigo y tus conversaciones se quedan en el dispositivo antiguo. Para volver a unirte a los grupos desde un dispositivo nuevo, pide a los miembros que te inviten de nuevo.

Si todavía tienes la sesión abierta en el teléfono antiguo, vincula el teléfono nuevo. Inicia sesión en el nuevo, elige **Vincular este dispositivo** y confirma los emojis en el antiguo. Después, tus dispositivos añaden el nuevo teléfono a los chats en los que ya participa esta cuenta. Consulta [Dispositivos vinculados](/docs/using/devices/android). Si activaste las [Copias de seguridad del historial](/docs/settings/android#history-backups), también puedes recuperar los mensajes anteriores de los chats a los que ya se ha unido el teléfono nuevo con otras palabras de recuperación.

## Importación de copias de seguridad cifradas

White Noise exporta las copias de seguridad de identidad como cadenas NIP-49 `ncryptsec1` protegidas con tu frase de contraseña. Las pantallas de inicio de sesión actuales requieren una clave privada descifrada, que se muestra como `nsec` en estas guías. Antes de eliminar una identidad o los datos de su aplicación, mantén el perfil existente con la sesión iniciada en su dispositivo y ten a mano la copia de seguridad `ncryptsec1` y su frase de contraseña. Pide a los responsables del runtime o de la aplicación un método de confianza para descifrar NIP-49 de forma local, y confirma que produce tu `nsec` antes de eliminar nada. Guarda la clave y la frase de contraseña en dispositivos de confianza; evita los convertidores en línea y las subidas a la web.

## Haz una copia de seguridad de tu clave privada

<figure><a href="/docs/android/backup-dialog.svg"><img src="/docs/android/backup-dialog.svg" alt="Cuadro de diálogo Exportar clave privada cifrada con los campos de contraseña y de confirmación vacíos." loading="lazy" width="360" height="416" /></a><figcaption class="type-small">Usa una contraseña larga y única y confírmala antes de exportar tu clave privada cifrada. Selecciona la imagen para ampliarla.</figcaption></figure>

Cualquier acción con la clave privada en **Claves del perfil**, como mostrarla, copiarla o exportarla en cualquiera de los dos formatos, primero pide que desbloquees la pantalla o te identifiques con datos biométricos en **Verifica tu identidad para acceder a tu clave privada**. Si tu teléfono no tiene bloqueo de pantalla, la aplicación muestra **Configura primero un bloqueo de pantalla en los ajustes de Android.**

Si creaste este perfil con **Registrarse** en este teléfono, la lista de chats muestra **Guarda tu clave privada** en cuanto tienes un chat. **Guardar clave** abre **Claves del perfil**. **Ahora no** oculta el recordatorio definitivamente. También desaparece al copiar o exportar la clave.

1. Ve a **Configuración** > **Perfil** > **Claves del perfil**.
2. En **Exportar**, toca **Exportar clave privada cifrada**.
3. Escribe una **Contraseña** y repítela en **Confirmar contraseña**. Elige una contraseña larga y única; el indicador de **Seguridad** la valora desde **Demasiado corta** hasta **Frase fuerte**. Necesitas esta contraseña para abrir el archivo.
4. Toca **Exportar** para guardar la copia de seguridad en un archivo que elijas, o toca **Ver copia de seguridad** para verla primero.
5. Completa el guardado en la ubicación que elegiste.

Resultado esperado: un archivo de copia de seguridad cifrada en la ubicación que elegiste. Tu copia de seguridad solo existe una vez que esa ubicación la ha guardado, así que comprueba que está allí. Guarda la contraseña en un lugar distinto de la copia de seguridad, porque necesitas ambas para restaurar.

**Ver copia de seguridad** abre **Tu copia cifrada** con **Copiar** y **Exportar**. La vista previa se oculta a los 30 segundos o cuando sales de la pantalla. Una copia de seguridad copiada se borra del portapapeles pasado aproximadamente un minuto.

### Copia o exporta la clave privada sin cifrar

Cualquiera que tenga tu clave privada controla tu perfil, y no se puede recuperar ni restablecer. Usa la copia de seguridad cifrada, o guarda la clave sin cifrar solo en un gestor de contraseñas de confianza.

- **Mostrar clave privada** revela la clave en esta pantalla. No la copia ni la comparte. La clave vuelve a ocultarse pasados 30 segundos o cuando sales de la pantalla.
- **Copiar clave privada** la copia al portapapeles, marcada como sensible. White Noise la borra pasados unos 60 segundos, incluso si sales de la pantalla. El borrado se omite si copias otra cosa mientras tanto. Android puede ejecutarlo con algo de retraso, así que pega la clave enseguida y no confíes en el temporizador.
- **Exportar nsec** abre **Mantén segura tu clave privada**. Elige **Compartir** para enviar la clave en texto plano a una aplicación que elijas, o **Exportar nsec** para guardarla como archivo de texto plano sin contraseña. Compartir expone la clave a la aplicación que elijas.

Puedes usar la misma clave privada para iniciar sesión en otras aplicaciones de Nostr como la misma identidad, con la misma clave pública. Dásela solo a aplicaciones en las que confíes para guardarla, o guárdala en una aplicación de firma como Amber, que firma para otras aplicaciones sin entregarles la clave.

Si **Claves del perfil** muestra **Sesión iniciada con Amber**, Amber guarda la clave privada de este perfil. Administra las copias de seguridad en Amber. Si muestra **Ingresado con una aplicación de firma remota**, tu aplicación de firma guarda la clave y aprueba cada acción. Haz allí la copia de seguridad.

### Si una exportación se detiene

- **Exportación caducada**: vuelve a **Claves del perfil** y empieza de nuevo. No se guardaron datos de la clave.
- **No se pudo guardar el archivo**: elige otra ubicación e inténtalo de nuevo.
- **No se pudo abrir la opción de compartir**: elige otra aplicación o guarda la clave en un archivo.

## Cierra sesión

Haz primero una copia de seguridad de tu clave privada si aún no la tienes. En **Configuración**, o en **Claves del perfil** bajo **Sesión de cuenta**, toca **Cerrar sesión**. Al cerrar sesión, se conservan los datos locales de la cuenta en el dispositivo, incluidos los grupos, el historial de mensajes y los borradores de texto, junto con el acceso guardado. Mientras la sesión está cerrada, se suspenden las notificaciones de la cuenta y se borran los datos temporales. Los mensajes de voz sin enviar se eliminan. Vuelve a iniciar sesión desde el selector de cuentas.

La hoja de cierre de sesión tiene un interruptor **Eliminar las claves de invitación de los relays**, que empieza activado. Mientras está activado, al cerrar sesión se eliminan de los relés tus claves de invitación publicadas, así que nadie puede invitarte a grupos nuevos hasta que vuelvas a iniciar sesión. Desactívalo para dejarlas publicadas.

Un aviso de que aún puede haber claves de invitación en los relés significa que el cierre de sesión terminó, pero la limpieza de los relés quedó incompleta.

## Cierra sesión y borra

> **Advertencia:** **Cerrar sesión y borrar** elimina de forma permanente los mensajes y los datos de cifrado de grupos de esta cuenta, quita de este dispositivo su clave de inicio de sesión y elimina de los relés sus claves de invitación publicadas. Puedes volver a iniciar sesión más adelante con la misma clave. Los grupos, mensajes y archivos multimedia anteriores desaparecen de este dispositivo para siempre, y volver a unirte a los grupos requiere invitaciones nuevas.

1. Haz primero una copia de seguridad de tu clave privada y confirma que está guardada.
2. En **Sesión de cuenta**, toca **Cerrar sesión y borrar** y revisa **Qué se destruye**.
3. Toca **Cerrar sesión y borrar** para continuar.
4. Escribe WIPE en **Verificación** y luego toca **Borrar**.

Resultado esperado: el proceso comienza por salir de los grupos y quitar las claves de invitación, borra los datos locales y termina con **Cuenta borrada de este dispositivo**. Puede tardar hasta un minuto. Mantén White Noise abierto hasta que termine.

Si algo quedó pendiente, la aplicación muestra **Borrado finalizado con** junto con el número de problemas. La lista también puede indicar que algunos chats quedaron pendientes para que otros dispositivos completen el proceso o que no pudo pedirles que terminaran de cerrar la sesión de este dispositivo. En ese caso, es posible que esos dispositivos lo sigan mostrando hasta que lo quites desde uno de ellos.

Si el resultado muestra **Borrado de datos locales incompleto** o **No se pudo borrar la cuenta**, lee la lista de resultados y anota lo que informa antes de tocar **Cerrar**. Usa una acción de recuperación solo si la aplicación ofrece una expresamente. Después ponte en contacto con el soporte con esos detalles. No reinstales, no borres el almacenamiento de la aplicación ni inicies el borrado de nuevo hasta que el soporte te lo indique, porque repetir pasos destructivos puede hacer más difícil aclarar el estado restante.

## Relacionado

- [Ajustes de privacidad y seguridad](/docs/using/privacy/android)
