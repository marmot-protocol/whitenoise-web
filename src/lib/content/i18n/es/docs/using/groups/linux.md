# Grupos

Crea un grupo, revisa invitaciones y gestiona miembros en White Noise para Linux.

El texto sigue el [código fuente de Linux revisado](/docs/compatibility#linux). Las capturas muestran `v2026.10.6-build.1` con datos sintéticos sin conexión. Los controles pueden variar; no se han verificado la mensajería entre clientes distintos ni la recuperación completa.

## Crear un grupo

1. En Chats, abre **New chat** (Nuevo chat) y luego elige **New group** (Nuevo grupo).
2. Escribe un **Group name** (Nombre del grupo).
3. Opcionalmente, haz clic en **Choose image** (Elegir imagen) o **Create from emoji** (Crear a partir de emoji) para la foto del grupo. **Remove** (Quitar) quita una foto que hayas seleccionado durante la configuración.
4. En **First member** (Primer miembro), busca en tus contactos y selecciona a alguien, o pega una dirección de Nostr.
5. Si aparece **Look up** (Buscar) para una dirección, completa la búsqueda y luego haz clic en **Create group** (Crear grupo).

Linux requiere un primer miembro; no puedes usar este flujo para crear un grupo vacío. Después de crearlo, usa Members para invitar a más personas.

## Aceptar una invitación

Abre la conversación pendiente y revisa quién te invitó antes de hacer clic en **Accept** (Aceptar). Para rechazarla, haz clic en **Decline** (Rechazar) y confirma. Al rechazar, el chat se quita de tu lista; para unirte más tarde necesitarás otra invitación.

## Abrir los ajustes o los miembros del grupo

Haz clic en el nombre o el avatar de la conversación, o en el control **Settings** (Configuración) del encabezado, para abrir **Group settings** (Configuración del grupo). El control independiente **Members** (Miembros) abre la lista de miembros.

Los miembros pueden ver el nombre, la descripción, la foto y el temporizador de mensajes temporales del grupo. Solo los administradores ven los controles para cambiar los detalles del grupo, invitar a personas y gestionar los permisos de administrador.

<figure><a href="/docs/linux/group-settings.svg"><img src="/docs/linux/group-settings.svg" alt="Configuración del grupo ficticio de la expedición Acorn, con su foto, su descripción y el control Rename." loading="lazy" width="700" height="610" /></a><figcaption class="type-small">Abre Group settings para editar un grupo que administras. La captura usa un grupo ficticio de un solo miembro; no se probó la entrega de invitaciones. Selecciona la imagen para ampliarla.</figcaption></figure>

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

Abre Group settings, haz clic en **Leave group** (Salir del grupo) y confirma con **Leave** (Salir).

## Guardar una transcripción

Group settings incluye **Export chat** (Exportar chat) con las opciones **HTML** y **Markdown**. Estas generan archivos legibles a partir de la ventana de chat cargada, no una copia de seguridad restaurable de la cuenta. Lee la advertencia y los pasos de la exportación en [Mensajes](/docs/using/messages/linux#export-a-conversation).

## Relacionado

- [Mensajes](/docs/using/messages/linux)
- [Contactos](/docs/using/contacts/linux)
- [Notificaciones](/docs/using/notifications/linux)
