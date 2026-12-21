# Grupos

Los grupos te permiten chatear con varias personas a la vez.

## Crear un grupo

<figure><a href="/docs/ios/new-group.svg"><img src="/docs/ios/new-group.svg" alt="Selector de miembros de Nuevo grupo sin personas todavía, con campo de búsqueda y Continuar." loading="lazy" width="1206" height="2340" /></a><figcaption class="type-small">Elige personas antes de Continuar. Este perfil de ejemplo no tiene contactos, así que el selector está vacío. Selecciona la imagen para ampliarla.</figcaption></figure>

1. En la lista de chats, toca **Nuevo mensaje** y luego **Nuevo grupo**.
2. Elige a las personas que quieras y toca **Continuar**. Tus elecciones aparecen en **Seleccionado**.
3. En **Configurar grupo**, puedes añadir una foto de grupo, un nombre y una descripción, y ajustar **Mensajes temporales**. La foto y la descripción son opcionales. El nombre es obligatorio si empiezas a solas; si seleccionas miembros, un grupo sin nombre muestra a sus miembros en su lugar.
4. Toca **Crear**.

Si White Noise no puede invitar a alguien, por ejemplo porque no ha configurado White Noise o su app necesita una actualización, el grupo se crea igualmente para los demás y una advertencia **No se pudo añadir** nombra a las personas que quedaron fuera. Si no se puede añadir a ninguna de las personas que elegiste, no se crea ningún grupo y **No se pudo crear el chat** explica el motivo.

Resultado esperado: el nuevo grupo aparece en tus chats. Tócalo para abrirlo. Un grupo en el que solo estás tú muestra **Solo tú estás aquí**; toca **Agregar miembros** para invitar a personas. Toca **Reintentar** cuando el chat no se inicie. **Chat no disponible** puede significar que el chat aún se está sincronizando, así que espera un momento y toca **Reintentar**.

<figure><a href="/docs/ios/group-setup.svg"><img src="/docs/ios/group-setup.svg" alt="Configurar grupo con nombre y descripción vacíos, mensajes temporales desactivados y Crear deshabilitado." loading="lazy" width="1206" height="2340" /></a><figcaption class="type-small">Configurar grupo es aquí un formulario sin terminar. Un grupo que empiezas a solas necesita un nombre; no se creó ningún grupo durante la captura. Selecciona la imagen para ampliarla.</figcaption></figure>

## Abrir la información del grupo

Abre la conversación y toca su encabezado. **Información del grupo** muestra **Grupo · N miembros** y acciones rápidas para **Silenciar**, **Temporales** y **Buscar**. Debajo están el [estado del cifrado](#quantum-safe-encryption) del chat y el estado de sus [dispositivos vinculados](#linked-devices-in-a-chat). Quienes no son administradores ven **Sólo los administradores pueden agregar o administrar miembros.**

<figure><a href="/docs/ios/group-info.svg"><img src="/docs/ios/group-info.svg" alt="Información del grupo ficticio Acorn Council con Silenciar, Temporales, Buscar, el estado Resistente a la computación cuántica y Configuración." loading="lazy" width="1206" height="2380" /></a><figcaption class="type-small">Información del grupo ficticio Acorn Council de un solo miembro, con acciones rápidas, el estado Resistente a la computación cuántica y ajustes del chat. Selecciona la imagen para ampliarla.</figcaption></figure>

**Archivos multimedia compartidos** muestra una vista previa de las fotos y los videos recientes; toca **Ver contenido compartido** para verlo todo. Si el chat no tiene fotos ni videos, la fila puede mostrar en su lugar un recuento como **3 archivos**, **2 enlaces** o **4 mensajes de voz**. La sección se oculta cuando no se ha compartido nada.

Con **Herramientas de desarrollo** activadas, la información del grupo también ofrece **Herramientas de desarrollo del chat**. Su opción **Copiar lista de miembros** copia al portapapeles, en formato CSV, el npub, los nombres y el estado de administrador de cada miembro.

## Editar los detalles del grupo

Solo los administradores pueden editar, y todos en el grupo ven el nombre y la descripción.

1. Toca **Editar** o toca **Añadir descripción**.
2. En **Editar información del grupo**, cambia el nombre o la descripción. Deja la descripción en blanco para quitarla.
3. Toca **Guardar**.

Para cambiar la imagen, toca la foto del grupo. Si una actualización falla, revisa tu conexión e inténtalo de nuevo.

## Gestionar miembros y administradores

> Los miembros eliminados pierden el acceso a los mensajes nuevos. Eliminarlos no puede borrar los mensajes que ya recibieron.

> Los administradores invitados pueden gestionar miembros, editar la información del grupo y cambiar sus ajustes.

- **Añadir:** toca **Añadir personas**, selecciona a las personas y toca **Siguiente**. En **Revisar invitación**, establece el **Rol** de cada persona en **Miembro** o **Administrador** y toca **Invitar**. Desliza a una persona y toca **Eliminar** para quitarla de la lista.
- **Eliminar:** abre las acciones de un miembro y elige **Eliminar**.
- **Cambiar roles:** en las mismas acciones, elige **Hacer administrador** o **Quitar permisos de administrador**.
- **Dejar de ser administrador:** toca **Renunciar como administrador**. Si eres el único administrador, primero nombra administrador a otra persona.
- **Desde un perfil:** en **Grupos en común**, toca **Agregar a un grupo**. Muestra los grupos que administras y a los que la persona aún no se ha unido. Elige un grupo, elige un **Rol** y toca **Invitar**.

Los administradores aparecen etiquetados como **Administrador** y primero en la lista. Si una acción falla, revisa tu conexión y vuelve a intentarla. Cuando inicias un segundo chat con alguien mediante **Iniciar nueva conversación**, ambos son administradores de ese chat.

Si el chat aún se está sincronizando, o el último cambio del grupo no ha llegado a todos sus relés, White Noise te avisa antes de que cambies el grupo o invites a personas. La alerta dice **Es posible que este chat no esté actualizado** o **El último cambio del grupo no se ha entregado**. Toca **Esperar** e inténtalo de nuevo más tarde. Si tocas **Continuar de todos modos**, el cambio puede dividir el grupo, o algunos miembros podrían no poder seguirlo.

## Ver los relés del grupo

En los detalles de la conversación, abre **Relés** para ver los servidores que usa esta conversación. La lista es de solo lectura. Cambiar la lista de relés de tu cuenta no cambia el enrutamiento de un grupo existente.

<figure><a href="/docs/ios/group-relays.svg"><img src="/docs/ios/group-relays.svg" alt="Lista de Relés del grupo con los relés de solo lectura que usa el grupo ficticio Acorn Council." loading="lazy" width="1206" height="860" /></a><figcaption class="type-small">Pantalla Relés de solo lectura del grupo ficticio Acorn Council. Selecciona la imagen para ampliarla.</figcaption></figure>

## Revisar las denuncias del grupo

Los administradores activos del grupo pueden abrir **Moderación** desde la información del grupo. Cada entrada muestra la denuncia y el mensaje, cuando está disponible. Toca **Descartar** para cerrar la denuncia sin eliminar el mensaje, o **Eliminar** para revisar la confirmación de **Eliminar mensaje**.

> Eliminar afecta a los miembros que usan clientes compatibles. Los clientes más antiguos pueden conservar el mensaje, y las copias guardadas quedan fuera de tu control.

Toca **Reintentar** si la lista no se carga, o **Cargar más** para ver más denuncias. **Guardado; la confirmación de entrega está pendiente.** significa que la acción aún está esperando confirmación.

<figure><a href="/docs/ios/group-moderation.svg"><img src="/docs/ios/group-moderation.svg" alt="Pantalla de moderación del grupo con el mensaje No hay reportes que revisar." loading="lazy" width="1206" height="660" /></a><figcaption class="type-small">Moderación para los administradores del grupo cuando no hay denuncias pendientes. Selecciona la imagen para ampliarla.</figcaption></figure>

## Notificaciones y mensajes temporales

Toca **Notificaciones**. En **Notificarme sobre**, elige **Todos los mensajes**, **Solo menciones** o **Nada**. Toca **Silenciar** para silenciar el chat y **Activar sonido** para restaurarlo. Toca **Reintentar** cuando los ajustes no se carguen.

> Los administradores definen el temporizador de los mensajes temporales para todos, y los mensajes caducados se eliminan de forma permanente. El temporizador no puede impedir las copias guardadas ni las capturas de pantalla.

1. Toca **Mensajes temporales**.
2. Elige un ajuste predefinido o **Personalizado** y toca **Guardar**.
3. Toca **Establecer temporizador** para confirmar.

Quienes no son administradores ven el temporizador actual como de solo lectura, con un candado y **Solo los administradores pueden cambiar esto.**

## Salir de un grupo o eliminarlo

> Al salir, dejas de recibir mensajes nuevos. El historial permanece en este dispositivo hasta que lo elimines.

- **Salir:** en la información del grupo, toca **Dejar grupo** y confirma con **Salir** en **¿Dejar este grupo?** Si eres el único administrador, no puedes salir hasta que nombres administrador a otro miembro; si una salida ya está atascada por ese motivo, toca **Cancelar salida**. Si eres el único miembro que queda, la información del grupo te sugiere **Finalizar grupo** y después **Eliminar copia local**, o **Archivar** cuando no puedes finalizar el grupo. En la lista de chats, también puedes elegir **Salir del chat**. La fila entonces muestra **Chat abandonado**, o **Eliminado del chat** si alguien te eliminó. Con **Filtro** puedes encontrar estos chats.
- **Archivar:** toca **Archivar**. Oculta el chat de tu lista principal y no avisa a nadie.

> Eliminar quita de forma permanente el chat y sus mensajes de este dispositivo. Volver a iniciar sesión no los restaurará.

- **Eliminar:** después de que hayas salido, te hayan eliminado o el grupo haya terminado, la información del grupo ofrece **Eliminar copia local**; no envía una solicitud de salida. En la lista de chats, elige **Eliminar chat**. Para eliminar varios, toca **Seleccionar chat** y elige **Eliminar chats**.

> Finalizar un grupo elimina a todos de forma permanente. Después, nadie puede enviar mensajes ni hacer cambios.

- **Finalizar (administradores):** toca **Finalizar grupo** y confirma en **¿Terminar este grupo?** Mientras se procesa se muestra **Terminando grupo…** y después **Grupo terminado**. El chat muestra **Finalizaste el grupo**, y los demás miembros ven que lo finalizaste.

**Finalizar grupo** no está disponible mientras algunos miembros usen una versión antigua de White Noise, por ejemplo con **Miembros que deben actualizar White Noise antes de que puedas finalizar este grupo: 2**. **Esperando a:** indica sus nombres. Si aparece **Uno de tus dispositivos debe actualizar White Noise.**, actualiza primero White Noise en tu otro dispositivo.

## Cifrado resistente a la computación cuántica

La información del grupo, y la información del chat en un chat directo, muestran el estado del cifrado del chat:

- **Resistente a la computación cuántica**: el chat usa cifrado resistente a la computación cuántica, o se actualizó a él.
- **Cifrado estándar**: el chat aún no se ha actualizado. Se actualiza automáticamente cuando todos actualizan White Noise.
- **Actualizando a cifrado resistente a la computación cuántica…**: el chat está esperando a que llegue el chat actualizado.
- **Actualizado a cifrado resistente a la computación cuántica**: este chat se sustituyó por un chat actualizado, o el chat actualizado no llegó.

Después de una actualización, la cronología muestra **Este chat se actualizó a cifrado resistente a la computación cuántica**. El chat anterior pasa a ser de solo lectura: **Este chat se actualizó a cifrado resistente a la computación cuántica. Los mensajes nuevos están desactivados aquí.** Si el chat actualizado no llega, la conversación muestra **Upgraded chat didn’t arrive** (el chat actualizado no llegó) y tu historial guardado sigue siendo de solo lectura. Toca **Descartar** para ocultar el aviso.

### Advertencias sobre la clave de seguridad

Cuando falta la clave resistente a la computación cuántica de un contacto o ha cambiado, el chat y el perfil del contacto muestran **Falta la clave resistente a la computación cuántica de Nombre** o **Name’s security key changed** (la clave de seguridad de Nombre cambió). Una clave cambiada puede significar que otra persona tiene su clave, o que restableció su dispositivo. Las invitaciones de ese contacto o para ese contacto quedan en pausa hasta que confirmes.

> Confirma solo después de haberlo comprobado con el contacto por otro canal de confianza.

1. Pregunta al contacto si restableció su dispositivo o perdió su clave.
2. Toca **Confirm Without Key** (confirmar sin clave) o **Confirm New Key** (confirmar la clave nueva) y luego confirma.

Si lo prefieres, toca **Descartar** para cerrar la advertencia. Si aparece **Couldn’t update key alert** (no se pudo actualizar la alerta de clave), inténtalo de nuevo.

## Dispositivos vinculados en un chat

Cuando vinculas otro dispositivo en [Configuración > Dispositivos](/docs/settings/ios#devices), solo puede unirse a los chats que tienen activados los dispositivos vinculados. La información del grupo muestra el estado de cada chat en **Dispositivos vinculados**:

- **Activadas**: los miembros pueden añadir sus otros dispositivos a este chat.
- **Activándose automáticamente**: la app de todos está lista, y los dispositivos vinculados se activarán pronto.
- **Esperando actualizaciones de la app**: algunos miembros deben actualizar White Noise.
- **Un dispositivo debe volver a unirse**: un dispositivo debe salir del chat y alguien debe añadirlo de nuevo.
- **Límite de dispositivos alcanzado**: un miembro tiene demasiados dispositivos en este chat. Quitar un dispositivo sobrante permite activar los dispositivos vinculados.
- **Dispositivos vinculados no disponibles**: este chat antiguo no puede usar dispositivos vinculados. Inicia un chat nuevo con contactos actualizados para usar allí tus dispositivos vinculados.

Si el problema está de tu lado, la sección lo indica, por ejemplo **Uno de tus dispositivos debe actualizar White Noise.** Los administradores también ven qué miembros lo están retrasando, con un motivo para cada uno; si son más de tres, toca **Esperando a**.

> Activar los dispositivos vinculados no se puede deshacer.

Mientras el estado sea **Activándose automáticamente**, un administrador puede tocar **Activar ahora** y luego otra vez **Activar ahora** en **¿Activar dispositivos vinculados ahora?** **Dispositivos vinculados pendientes** significa que el cambio está guardado pero aún no confirmado.

Para ver todos los chats a los que tus dispositivos vinculados aún no pueden unirse, abre **Configuración > Dispositivos > Chats aún no listos para dispositivos vinculados**. La pantalla **Chats que no se sincronizan** los agrupa por motivo, como **Formato de chat antiguo** o **Límite de 20 dispositivos alcanzado**. Toca un chat para abrirlo. Toca el botón de información para ver **Cómo funcionan los chats multidispositivo**.

Cuando los mensajes anteriores llegan desde tu otro dispositivo, la conversación muestra **Trayendo mensajes anteriores de tu otro dispositivo…** y después un separador como **Los mensajes de arriba vienen de otro dispositivo**.

## Avanzado: recuperar un grupo

Usa estos pasos solo cuando un grupo deje de sincronizarse. Para otros diagnósticos, consulta [Configuración](/docs/settings/ios).

**Volver a unirte.** Después de **No se pudo restablecer la sincronización del grupo.**, algunas invitaciones se reintentan automáticamente. Vuelve a invitar desde la información del grupo a quien siga faltando. Luego toca **Revisar invitación para volver a unirse**; **Invitado por** indica quién te invita.

> Volver a unirte reemplaza el estado del grupo en este dispositivo por la copia de la invitación. El historial guardado se conserva. Vuelve a unirte solo si confías en quien te invita; que exista una versión más reciente del grupo no es, por sí solo, una prueba.

Toca **Volver a unirse al grupo** o **Rechazar invitación**, o **Cancelar** para decidir más tarde. Si la comprobación falla, toca **Reintentar**.

**Eliminar el grupo local.**

> Esto elimina el historial local del grupo, su estado, el borrador y los archivos multimedia descargados en este dispositivo. Los demás miembros no se ven afectados. Para volver a unirte necesitas una invitación nueva de alguien que siga en el grupo.

En la información del grupo, abre **Herramientas de desarrollo del chat**, toca **Eliminar grupo local** y confirma.

**Grupos en cuarentena.** White Noise pone en cuarentena un grupo almacenado cuando no puede cargar con seguridad su estado de cifrado. Abre **Configuración > Herramientas de desarrollo**, activa **Herramientas de desarrollo** y luego abre **Grupos en cuarentena**. En la mayoría de los casos, toca **Reintentar recuperación**. Toca **Reintentar carga** cuando aparezca **Error de carga**. Un reintento conserva tu historial, y la validación y la pertenencia al grupo siguen como están. Si aparece **Falló el reintento de recuperación**, inténtalo más tarde. Si aparece **Falló la restauración tras el rebobinado**, no hay opción de reintento. Reinicia la app para restaurar el grupo. La pantalla indica cuándo se cargan todos los grupos almacenados.

## Relacionado

- [Mensajes](/docs/using/messages/ios)
- [Configuración](/docs/settings/ios)
- [Grupos en Android](/docs/using/groups/android)
