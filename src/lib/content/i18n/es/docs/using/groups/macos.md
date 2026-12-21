# Grupos

Un grupo es un chat cifrado con varios miembros. Cada persona que añadas debe usar ya White Noise u otro cliente compatible con Marmot.

Esta guía se basa en el [código fuente de macOS revisado](/docs/compatibility#macos).

## Crea un grupo

1. Elige **Archivo > Nuevo chat…** o pulsa Comando + N y después haz clic en **Nuevo grupo**.
2. Elige a las personas que quieras añadir y haz clic en **Continuar**.
3. En **Configurar grupo**, rellena **Nombre del grupo (obligatorio)**. Si quieres, configura **Mensajes temporales**.
4. Haz clic en **Crear**.

Si alguien a quien elegiste aún no usa White Noise, la app te avisa de que esa persona no se añadirá al grupo y ofrece **Invitar**. Invítala y añádela cuando haya configurado la app.

El grupo se abre y White Noise envía invitaciones a las personas que elegiste.

<figure><a href="/docs/macos/new-group.svg"><img src="/docs/macos/new-group.svg" alt="Panel Configurar grupo en White Noise para macOS con nombre del grupo, selector de Mensajes temporales, miembro seleccionado y botón Crear." loading="lazy" width="1040" height="700" /></a><figcaption class="type-small">Configurar grupo con nombre del grupo, temporizador de mensajes temporales y un miembro sintético seleccionado. Selecciona la imagen para ampliarla.</figcaption></figure>

## Abre la información del grupo

Selecciona el grupo y elige **Visualización > Mostrar inspector** o pulsa Control + Comando + I. También puedes elegir **Conversación > Mostrar información del chat**. El panel de información muestra el nombre y la descripción del grupo, sus acciones rápidas, sus miembros y su estado.

Puedes usar estas acciones rápidas.

- **Silenciar** te permite elegir cuánto tiempo silenciar el grupo.
- **Temporales** configura un temporizador para los mensajes nuevos. Elige **Desactivado**, una duración fija o **Personalizado…**. Si alguien está sin conexión desde que se envía un mensaje hasta que vence su temporizador, puede que no llegue a verlo.
- **Archivar** oculta el grupo de la lista de chats activos. Usa el filtro **Archivados** para volver a encontrarlo.
- **Editar** aparece si tienes permiso para cambiar los datos del grupo.

<figure><a href="/docs/macos/group-info.svg"><img src="/docs/macos/group-info.svg" alt="Inspector de información del grupo en White Noise para macOS con acciones rápidas, estado Cuánticamente seguro, Ver contenido compartido, Miembros y Denuncias." loading="lazy" width="1040" height="700" /></a><figcaption class="type-small">La información del grupo muestra acciones rápidas, estado de cifrado, Ver contenido compartido, Miembros y Denuncias. Selecciona la imagen para ampliarla.</figcaption></figure>

## Edita el nombre, la descripción o la foto

1. En la información del grupo, haz clic en **Editar**.
2. En **Editar información del grupo**, cambia **Nombre del grupo**, **Descripción** o la foto.
3. Haz clic en **Guardar**.

Todas las personas del grupo verán el nombre y la descripción. Para quitar la descripción, déjala en blanco.

## Gestiona los miembros

- Para añadir personas, haz clic en **Añadir miembros…** en **Miembros**, elige a las personas con **Nombre o npub** y haz clic en **Invitar**.
- Para encontrar a alguien en un grupo grande, usa **Buscar miembros**. Para abrir la lista completa, haz clic en el botón que muestra cuántos miembros hay, por ejemplo, **Ver los 20 miembros**.
- Haz clic en un miembro para abrir su información. Los administradores también ven allí **Nombrar administrador**, **Eliminar administrador** y **Eliminar del grupo…**.

## Deja de administrar el grupo o sal de él

Con **Renunciar como administrador…**, sigues en el grupo, pero otro administrador tendrá que devolverte esos permisos si quieres recuperarlos. Primero nombra administrador a otro miembro.

Con **Salir del grupo…**, esta cuenta deja de recibir los mensajes del grupo. Si eres el único administrador, White Noise te pide que completes **Elige un nuevo administrador** y hagas clic en **Nombrar administrador y salir**. Después de salir puedes seguir leyendo el historial, aunque ya no puedes enviar mensajes nuevos.

## Finaliza un grupo

> Ten cuidado al elegir **Finalizar grupo…**. Esta opción elimina a todos los miembros y disuelve el grupo de forma permanente. Nadie podrá enviar mensajes nuevos. Esta acción es irreversible.

Los administradores encuentran **Finalizar grupo…** al final de la información del grupo.

## Quita un grupo de este Mac

Una vez finalizado el grupo, en su información aparece **Quitar de este dispositivo…**, que elimina su historial local de este Mac.

Los administradores también ven **Eliminar grupo local…**. Esta opción borra el historial y el estado del grupo en este Mac. Sigues siendo miembro y el grupo sigue disponible para los demás. Necesitarás una nueva invitación para volver a unirte en este Mac.

## Reportes

Cuando alguien reporta un mensaje en un grupo, el reporte se comparte dentro del grupo y sus miembros pueden leerlo. Consulta [Mensajes](/docs/using/messages/macos#report-a-message). Los administradores revisan los reportes en **Denuncias**, en la información del grupo. **Descartar reporte** quita un reporte de la lista.

## Más información

- [Mensajes](/docs/using/messages/macos)
- [Contactos](/docs/using/contacts/macos)
- [Problemas con las invitaciones](/docs/troubleshooting/invitations)
