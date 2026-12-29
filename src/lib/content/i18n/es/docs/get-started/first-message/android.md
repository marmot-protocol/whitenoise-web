# Enviar un mensaje

Tanto tú como tu amigo necesitan White Noise, u otro cliente compatible con Marmot, configurado y conectado. Una clave pública de Nostr (una dirección que empieza por `npub`) lo identifica. Además, su aplicación debe publicar claves de invitación para que puedas iniciar un chat. Si eso falla, consulta [Problemas con las invitaciones](/docs/troubleshooting/invitations).

Busca a tu amigo con su clave pública de Nostr o con el código QR de su perfil y luego inicia un chat directo.

<figure><a href="/docs/android/chats.svg"><img src="/docs/android/chats.svg" alt="La pantalla Conversaciones muestra una lista de chats con la familia, amigos y un agente de IA, y una flecha dibujada señala el botón de lápiz de bordes redondeados en la esquina inferior derecha." loading="lazy" width="1080" height="2340" /></a><figcaption class="type-small">Toca el botón de lápiz en la esquina inferior derecha de Conversaciones para empezar un mensaje. Selecciona la imagen para ampliarla.</figcaption></figure>

## Busca a tu amigo

1. En **Conversaciones**, toca el control de lápiz llamado **Nuevo mensaje** para abrir la búsqueda de destinatarios.
2. En **Nombre o npub**, escribe un nombre o una dirección de Nostr, o toca **Pegar** para insertar un npub o un enlace de perfil que hayas copiado. Para escanear un código de perfil, toca **Conectar con QR**.
3. Elige a tu amigo en los resultados. Los resultados se agrupan en **Personas en chats**, **Siguiendo**, **Resultados de la red** y **En este dispositivo**, y las personas a las que sigues aparecen marcadas con **Sigues a esta persona**.

La misma pantalla también tiene las filas **Invitar a un amigo** y **Habla con tu agente**, y una fila **Nuevo grupo** para los chats de grupo.

<figure><a href="/docs/android/new-message.svg"><img src="/docs/android/new-message.svg" alt="Pantalla Nuevo mensaje con Nombre o npub resaltado sobre Nuevo grupo, Conectar con QR, Invitar a un amigo y Habla con tu agente." loading="lazy" width="1080" height="980" /></a><figcaption class="type-small">Busca en Nombre o npub, o crea un grupo, conecta con QR, invita a un amigo o habla con tu agente. Selecciona la imagen para ampliarla.</figcaption></figure>

Si White Noise marca una dirección como no verificada, toca **Reintentar** o confirma la dirección con tu amigo antes de escribirle. Si la búsqueda en la red falla o parece incompleta, revisa tu conexión y toca **Reintentar**; también puedes pegar directamente su npub.

## Envía tu primer mensaje

1. Abre el chat y espera mientras White Noise configura el cifrado y muestra una conversación vacía.
2. Escribe tu mensaje en el campo de redacción y envíalo.

Un mensaje puede tener hasta 8.000 caracteres. Si es más largo, no se envía y White Noise muestra **Mensaje demasiado largo. Acórtalo y vuelve a enviarlo.**

**Resultado esperado:** tu texto aparece en el chat. Para comprobarlo, selecciona el mensaje y toca **Información** para abrir **Detalles del mensaje**, donde **Estado** muestra **Enviando…**, **Enviado** o **Falló**. La lista de personas que aparece debajo repite ese mismo estado para cada miembro, no acuses de recibo individuales. **Enviado** no indica que alguien haya recibido o leído el mensaje, y es posible que esas personas estén sin conexión. **Recibido** aparece solo en los mensajes que te envían a ti.

<figure><a href="/docs/android/conversation.svg"><img src="/docs/android/conversation.svg" alt="Campo de redacción con el borrador: Las ardillas se comieron el orden del día de la reunión." loading="lazy" width="1080" height="260" /></a><figcaption class="type-small">Escribe en Mensaje y toca Enviar mensaje. El borrador son datos de prueba ficticios. Selecciona la imagen para ampliarla.</figcaption></figure>

Si no se puede iniciar el chat, revisa tu conexión y toca **Reintentar**. Si White Noise muestra **Chat creado** con **Abrir chat**, el chat existe y aún está llegando a tu lista; espera un momento y toca **Abrir chat**. Si falla un mensaje tuyo, White Noise muestra **Envío fallido**. Revisa tu conexión y elige **Reintentar** en el mensaje, o **Descartar mensaje fallido** para quitarlo de tu chat. Algunos mensajes que no se han enviado solo se pueden descartar. Consulta [Problemas de entrega](/docs/troubleshooting/delivery).

## Deja que otros te escriban

En **Configuración**, toca tu tarjeta de perfil (**Compartir y conectar**) para mostrar tu código QR o copiar tu npub y dárselo a otras personas.

## Invita a alguien nuevo

Toca **Invitar a un amigo** para abrir las opciones de compartir de tu dispositivo con un enlace para descargar White Noise.

## Acepta o rechaza una invitación

Cuando alguien inicia un chat o un grupo contigo, aparece como invitación en tu lista de chats. Ábrela y toca **Aceptar** para unirte o **Rechazar** para declinarla. Si la invitación aún se está comprobando, espera a que termine, y si la comprobación falla, toca **Reintentar**. Consulta [Problemas con las invitaciones](/docs/troubleshooting/invitations) para obtener más ayuda.
