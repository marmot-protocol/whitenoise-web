# Grupos

Crea y gestiona chats de grupo en White Noise para Windows y Linux.

El texto sigue la versión `v2026.11.27-build.2` (consulta [Compatibilidad](/docs/compatibility#linux-and-windows)) y se aplica a Windows y Linux. Las capturas muestran la aplicación de Linux en la versión `v2026.10.6-build.1` con datos ficticios y sin conexión. No se han verificado el intercambio de mensajes entre clientes ni la recuperación completa.

## Crear un grupo

1. En Chats, abre **New chat** (Nuevo chat) y luego elige **New group** (Nuevo grupo).
2. Escribe un **Group name** (Nombre del grupo).
3. Si quieres una foto de grupo, elige **Choose image** o **Create from emoji**. Para quitar la foto durante la configuración, usa **Remove**.
4. En **Members**, busca entre tus contactos o pega una o varias claves públicas y elige **Add**. Para buscar una dirección de Nostr, elige **Look up** y comprueba a quién encuentra.
5. De forma opcional, añade una descripción en **Description** y fija un temporizador en **Disappearing messages**.
6. Elige **Create group**.

**Create group** se habilita cuando el grupo tiene nombre y al menos una persona además de ti. Una vez creado el grupo, usa **Members** para invitar a más personas.

## Aceptar una invitación

Abre la conversación pendiente y revisa quién te invitó antes de hacer clic en **Accept** (Aceptar). Para rechazarla, haz clic en **Decline** (Rechazar) y confirma. Al rechazar, el chat se quita de tu lista; para unirte más tarde necesitarás otra invitación.

## Abrir los ajustes o los miembros del grupo

Haz clic en el nombre o avatar de la conversación, o en el control de configuración del encabezado, para abrir **Group settings**. El control **Members** abre la lista de miembros. Dentro de **Group settings**, **Group relays** muestra los relés que usa el grupo.

Los miembros ven el nombre, la descripción, la foto y el temporizador de mensajes temporales del grupo. Solo los administradores ven los controles para cambiar los datos del grupo y gestionar los miembros y sus permisos.

<figure><a href="/docs/linux/group-settings.svg"><img src="/docs/linux/group-settings.svg" alt="Configuración del grupo ficticio Acorn expedition, con su foto, descripción y el control Rename." loading="lazy" width="700" height="610" /></a><figcaption class="type-small">Configuración de un grupo ficticio de un solo miembro en una versión anterior. No se comprobó la entrega de invitaciones. Selecciona la imagen para ampliarla.</figcaption></figure>

## Editar los detalles del grupo

Como administrador, abre Group settings:

- Escribe un nuevo **Group name** y haz clic en **Rename** (Renombrar).
- Haz clic en **Edit** (Editar) junto a la descripción, cámbiala y luego haz clic en **Save** (Guardar). **Cancel** (Cancelar) conserva la descripción actual.
- Haz clic en **Change photo** (Cambiar foto) y luego en **From file** (Desde archivo) o **From emoji** (Desde emoji).

Estos cambios se comparten con el grupo. Si una foto no se puede decodificar, prueba con un PNG o un JPEG.

**Search images** (Buscar imágenes) es otra opción para la foto. Usar la búsqueda de imágenes en la web contacta con un servicio de búsqueda externo y con servidores de imágenes; usa un archivo local si no quieres esas solicitudes.

## Invitar y gestionar miembros

1. Abre **Members**.
2. Como administrador, escribe un `npub`, una clave pública hexadecimal, `name@domain` o una dirección `.bit` en **Add member** (Añadir miembro).
3. Usa **Look up** cuando se te pida y luego **Invite** (Invitar).

Para un miembro existente, abre su menú **...**. Los administradores pueden elegir **Promote** (Promover), **Demote** (Degradar) o **Remove** (Eliminar) y luego revisar la confirmación. Promover da a la persona permiso para añadir y eliminar miembros y cambiar los detalles del grupo. Degradar la deja en el grupo como miembro normal.

> Eliminar a un miembro corta su acceso a los mensajes nuevos del grupo. No puede borrar los mensajes, archivos, exportaciones o capturas de pantalla que esa persona ya haya guardado.

En tu propia fila de administrador, **Step down** (Dejar de ser administrador) quita tus permisos de administrador y te mantiene en el grupo. Otro administrador debe devolverte esos permisos.

Los miembros pueden usar **Nickname** (Apodo) en la fila de otra persona sin permisos de administrador. Escribe el apodo y pulsa Intro. Esto cambia una etiqueta local, no el nombre público de la persona ni la pertenencia al grupo.

## Configurar los mensajes temporales

> Cambiar el temporizador afecta a los mensajes que ya están en el chat y también a los nuevos. Se aplica a todos. Un temporizador no puede eliminar las copias que alguien guardó, exportó, reenvió o capturó.

Como administrador, abre Group settings y elige **Off** (Desactivado), **1h**, **1d**, **1w** o **4w** en **Disappearing messages** (Mensajes temporales). Revisa el aviso y haz clic en **Change timer** (Cambiar temporizador) para aplicarlo. Quienes no son administradores ven el temporizador actual sin controles para cambiarlo.

## Silenciar, archivar o salir

Para silenciar una conversación, haz clic derecho en su fila de la lista de chats y elige **Mute** (Silenciar). **Unmute** (Activar el sonido) vuelve a activar las alertas. Esto es independiente de los [ajustes globales de notificaciones](/docs/using/notifications/linux).

**Archive** (Archivar), en el mismo menú, oculta la conversación de la lista principal de chats sin salir de ella. La búsqueda en todos los chats aún puede encontrar mensajes almacenados localmente de los chats archivados.

> Al salir, dejas de recibir mensajes nuevos. Necesitas una nueva invitación para volver a unirte. Si otra persona necesita gestionar el grupo, promuévela antes de salir o de dejar de ser administrador.

Abre **Group settings**, haz clic en **Leave group**, lee **Leave this group?** y confirma con **Leave**.

> **Antes de borrar un grupo:** Si eres su último miembro, **Group settings** muestra **Delete group** en lugar de **Leave group**. Al borrarlo se eliminan del dispositivo la conversación y sus mensajes de forma irreversible. Exporta primero lo que quieras conservar.

Para borrarlo, elige **Delete group**, lee **Delete this group?** y elige **Delete**.

## Guardar una transcripción

En **Group settings**, **Export chat** ofrece **HTML** y **Markdown**. Las dos opciones generan archivos que puedes leer a partir del historial cargado. Para respaldar la identidad de la cuenta hace falta una copia por separado. Lee el aviso y los pasos de exportación en [Mensajes](/docs/using/messages/linux#export-a-conversation).

## Relacionado

- [Mensajes](/docs/using/messages/linux)
- [Contactos](/docs/using/contacts/linux)
- [Notificaciones](/docs/using/notifications/linux)
