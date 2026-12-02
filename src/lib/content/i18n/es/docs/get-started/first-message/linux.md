# Enviar un mensaje

Las dos personas necesitan White Noise u otro cliente compatible con Marmot, con una cuenta conectada y claves de invitación publicadas. Una clave pública de Nostr, que empieza por `npub`, identifica a la persona; tener un perfil de Nostr no significa por sí solo que esté lista para recibir invitaciones de chat cifradas.

El texto sigue la [fuente de Linux revisada](/docs/compatibility#linux). Las capturas muestran `v2026.10.6-build.1` con datos sintéticos sin conexión. Los controles pueden variar; no se ha verificado la mensajería entre clientes distintos ni la recuperación completa.

## Comprueba tu configuración

Si Chats muestra **Get started**, revisa primero **Connect to relays** y **Publish your key package**. Usa **Check now** para actualizar una comprobación en espera y luego **Publish** si hace falta. Una fila de paquete de claves completada dice **Key package published**.

Mantén abierto un firmante remoto y aprueba allí las solicitudes si tu cuenta usa uno. Un firmante desconectado puede retrasar operaciones aunque los relays estén conectados.

## Inicia un chat directo

1. Elige **New chat** en Chats o en la lista de **Get started**.
2. Usa **Search contacts...** para encontrar un contacto guardado.
3. Selecciona el contacto. White Noise crea y abre la conversación.

También puedes abrir la página de contacto de una persona y elegir **Start chat**. Consulta [Contactos](/docs/using/contacts/linux) si la persona no está en tu lista de contactos.

## O empieza con una dirección de Nostr

La búsqueda de contactos de un chat nuevo es un selector de contactos, no la pantalla de entrada de direcciones de la versión móvil. Para crear un grupo con alguien que no está guardado como contacto:

1. En **New chat**, elige **New group**.
2. Escribe un nombre en **Group name**. La foto es opcional.
3. En **First member**, pega el npub de la persona, o busca y selecciona un contacto.
4. Elige **Create group**. Si introduces una dirección que debe resolverse, la acción puede decir primero **Look up**; revisa a la persona resuelta antes de crear el grupo.

Un grupo necesita un primer miembro además de ti. Esto crea un grupo, no una búsqueda especial de chat directo. Consulta [Grupos](/docs/using/groups/linux) para gestionarlo.

Si la creación falla porque la persona no tiene clave de invitación, pídele que abra su cliente compatible, se conecte a los relays y publique un paquete de claves. Confirma su clave pública por un canal de confianza antes de volver a intentarlo.

## Envía tu primer mensaje

1. Abre la conversación. Un chat vacío dice **No messages yet** y te invita a enviar el primer mensaje.
2. Escribe en **Send a message...**.
3. Pulsa **Enter** para enviar. Usa **Shift+Enter** para una línea nueva.

Resultado esperado: tu texto aparece en la conversación. Un resultado de envío local no demuestra que la otra persona lo haya recibido o leído. Los mensajes escritos sin conexión entran en la cola de envío del dispositivo para cuando se restablezca la conexión; no elimines la bóveda ni quites la cuenta para arreglar un problema de conexión.

Si ves **You can't send messages to someone you blocked**, comprueba la identidad de la persona y elige **Unblock** solo si quieres reanudar la mensajería directa. Para otros fallos, conserva los detalles del error y consulta [Problemas de entrega](/docs/troubleshooting/delivery) y [Diagnósticos de Linux](/docs/settings/linux/diagnostics).

<figure><a href="/docs/linux/composer.svg"><img src="/docs/linux/composer.svg" alt="Campo de redacción con el borrador ficticio Las ardillas tomaron prestado el orden del día de la reunión, con controles de adjuntos y de micrófono." loading="lazy" width="692" height="107" /></a><figcaption class="type-small">Un borrador ficticio en el campo de redacción real. El clip añade adjuntos; el micrófono inicia una grabación. No se envió nada. Selecciona la imagen para ampliarla.</figcaption></figure>

## Responde a una invitación

Una conversación pendiente muestra **You were invited to this group.** Elige **Accept** para unirte o **Decline** para declinarla. Lee la invitación antes de aceptar; no uses la eliminación de la cuenta como forma de rechazarla.

Para compartir tu propia dirección, abre **Settings > Keys & identity > Identity** y usa **Copy** junto a **Public key (npub)**. Comparte el npub, nunca tu clave privada `nsec` ni una contraseña de copia de seguridad.
