# Enviar un mensaje

Las dos personas necesitan White Noise u otro cliente compatible con Marmot, con una cuenta conectada y claves de invitación publicadas. Una clave pública de Nostr, que empieza por `npub`, identifica a la persona; tener un perfil de Nostr no significa por sí solo que esté lista para recibir invitaciones de chat cifradas.

El texto sigue la versión `v2026.11.27-build.2` (consulta [Compatibilidad](/docs/compatibility#linux-and-windows)) y se aplica a Windows y Linux. Las capturas muestran la aplicación de Linux en la versión `v2026.10.6-build.1` con datos ficticios y sin conexión. No se han verificado el intercambio de mensajes entre clientes ni la recuperación completa.

## Comprueba tu configuración

Hasta que inicies tu primer chat, **Chats** muestra una breve lista de comprobaciones. Revisa primero **Connect to relays** y **Publish your key package**. Usa **Check now** para volver a intentar la conexión a los relés, **Check for a key package** para buscar un paquete de claves que ya exista y **Publish** si aún no has publicado ninguno. Cuando esa comprobación se completa, aparece **Key package published**.

Mantén abierto un firmante remoto y aprueba allí las solicitudes si tu cuenta usa uno. Un firmante desconectado puede retrasar operaciones aunque los relés estén conectados.

<a id="start-with-a-nostr-address-instead"></a>

## Inicia un chat directo

1. Elige **New chat** en **Chats** o en la lista de comprobaciones.
2. En **Search by name or Nostr address, or paste a public key...**, escribe el nombre de un contacto, una dirección de Nostr como `name@example.com`, o pega su `npub`.
3. Selecciona a la persona. Tras pegar una clave o encontrar una dirección, aparece **Start chat** o **Open chat** si ya tienes un chat con esa persona. White Noise crea y abre la conversación.

Si la búsqueda muestra **This key has a typo.**, compara cada carácter con la clave original. También puedes abrir la ficha de la persona y elegir **Start chat**. En [Contactos](/docs/using/contacts/linux) se explica cómo guardar a alguien.

Confirma una clave pública por un canal de confianza antes de usarla para iniciar un chat. Cualquiera puede publicar un perfil con un nombre y una foto que te resulten familiares.

## Iniciar un grupo

1. En **New chat**, elige **New group**.
2. Escribe un nombre en **Group name**. La foto, la descripción (**Description**) y los mensajes temporales (**Disappearing messages**) son opcionales.
3. En **Members**, busca contactos o pega una o varias claves públicas y elige **Add**. Para una dirección de Nostr, elige **Look up** y comprueba a quién encuentra.
4. Elige **Create group**.

Para crear un grupo hace falta al menos otra persona. Consulta [Grupos](/docs/using/groups/linux) para gestionarlo.

Si no puedes crearlo porque la persona no tiene una clave de invitación, pídele que abra su cliente compatible, se conecte a los relés y publique un paquete de claves.

## Envía tu primer mensaje

1. Abre la conversación. Si está vacía, aparece **No messages yet**.
2. Escribe en **Send a message...**.
3. Pulsa **Enter** para enviar. Usa **Shift+Enter** para una línea nueva.

Tu texto aparece en la conversación al enviarlo. Que aparezca en tu aplicación no confirma que la otra persona lo haya recibido o leído. Los mensajes que escribas sin conexión esperan en la cola de envío de este dispositivo hasta que se reconecte. Borrar la bóveda o quitar la cuenta descarta los mensajes pendientes y deja sin resolver el problema de conexión.

Si aparece **You can't send messages to someone you blocked.**, verifica la identidad de la persona y elige **Unblock** solo si quieres volver a intercambiar mensajes directos. Si se produce otro fallo, guarda los detalles del error y consulta [Problemas de entrega](/docs/troubleshooting/delivery) y [Diagnóstico](/docs/settings/linux/diagnostics).

<figure><a href="/docs/linux/composer.svg"><img src="/docs/linux/composer.svg" alt="Cuadro de redacción con el borrador ficticio The squirrels borrowed the meeting agenda y los controles para adjuntar archivos y grabar audio." loading="lazy" width="692" height="107" /></a><figcaption class="type-small">Un borrador ficticio en el cuadro de redacción de una versión anterior. El clip añade adjuntos y el micrófono inicia la grabación. No se envió ningún mensaje. Selecciona la imagen para ampliarla.</figcaption></figure>

## Responde a una invitación

En una conversación pendiente aparece **You were invited to this chat.** o **You were invited to this group.**. Elige **Accept** para unirte o **Decline** para rechazar la invitación. Si la rechazas, el chat desaparece de tu lista y necesitas otra invitación si luego quieres unirte. Lee la invitación antes de aceptarla. Usa **Decline** para rechazarla sin quitar la cuenta.

Para compartir tu dirección, abre **Settings > Account & devices** y elige **Copy** junto a **Public key (npub)**. Comparte el npub y mantén en secreto tu clave `nsec` y la contraseña de tus copias de seguridad.
