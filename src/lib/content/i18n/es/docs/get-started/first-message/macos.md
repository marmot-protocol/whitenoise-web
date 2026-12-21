# Enviar un mensaje

Ambas personas necesitan tener White Noise u otro cliente compatible con Marmot configurado y conectado. La clave pública de Nostr (una dirección que empieza por `npub`) identifica a la persona. Su app también tiene que publicar las claves de invitación para que puedas iniciar un chat. Si esto falla, consulta [Problemas con las invitaciones](/docs/troubleshooting/invitations).

Esta guía se basa en el [código fuente de macOS revisado](/docs/compatibility#macos).

## Inicia un chat

1. Elige **Archivo > Nuevo chat…** o pulsa Comando + N. También puedes hacer clic en el botón **Nuevo chat** encima de la lista de chats.
2. En **Nombre o npub**, escribe un nombre o pega una dirección de Nostr (como name@example.com), un npub o un enlace al perfil.
3. Elige a la persona. Las personas que sigues aparecen en **Contactos**. Las demás que encuentre White Noise aparecen en **Personas**.

Mientras White Noise busca a la persona, el panel muestra **Buscando en tu red...**. Si aparece **Sin coincidencias**, confirma la dirección con la persona. Si aparece **No se pudo completar la búsqueda.**, comprueba tu conexión y haz clic en **Reintentar**.

Si ya tienes un chat con esa persona, White Noise muestra **Conversaciones con** seguido de su nombre. Elige una conversación para continuar o haz clic en **Iniciar nueva conversación**.

<figure><a href="/docs/macos/new-chat.svg"><img src="/docs/macos/new-chat.svg" alt="Panel de búsqueda Nuevo chat en White Noise para macOS con el resultado de búsqueda de un contacto de un perfil sintético." loading="lazy" width="1040" height="700" /></a><figcaption class="type-small">Pega un npub o escribe un nombre en Nuevo chat para encontrar a alguien. Selecciona la imagen para ampliarla.</figcaption></figure>

## Envía tu primer mensaje

1. Escribe en el campo **Mensaje** al final de la conversación.
2. Pulsa Retorno para enviar. Para empezar otra línea, pulsa Mayús + Retorno.

Tu texto aparece en el chat. Su estado solo indica el progreso en este Mac. Es posible que la otra persona siga sin conexión o aún no lo haya leído.

<figure><a href="/docs/macos/conversation.svg"><img src="/docs/macos/conversation.svg" alt="White Noise para macOS mostrando una conversación de grupo sintética con mensajes ficticios y el campo para escribir mensajes." loading="lazy" width="1040" height="700" /></a><figcaption class="type-small">Una conversación de grupo sintética que muestra mensajes enviados y la barra para escribir mensajes. Selecciona la imagen para ampliarla.</figcaption></figure>

Si un mensaje muestra **No entregado**, haz clic en **Reintentar**. Si los mensajes siguen fallando, consulta [Problemas de entrega](/docs/troubleshooting/delivery).

Si la conversación muestra **Has bloqueado a este usuario**, no puedes enviar mensajes en ella hasta que desbloquees a la persona. Consulta [Contactos](/docs/using/contacts/macos#block-someone).

## Invita a alguien nuevo

Si la persona que eliges aún no usa White Noise, aparece un aviso con la opción **Invitar**. Haz clic en ella y elige cómo compartir la invitación para descargar la app.

## Acepta o rechaza una invitación

Cuando alguien te invita, el chat aparece en tu lista con la indicación **Invitación pendiente**. En la conversación verás el aviso **Alguien te invitó a un chat seguro.** Haz clic en **Aceptar** para unirte o en **Rechazar** si no quieres unirte. Si la rechazas, el chat desaparece de tu lista. Para ver solo las invitaciones, elige **Invitaciones** en el filtro de la lista de chats.

Para más ayuda, consulta [Problemas con las invitaciones](/docs/troubleshooting/invitations).
