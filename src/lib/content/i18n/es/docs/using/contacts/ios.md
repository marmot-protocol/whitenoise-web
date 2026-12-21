# Contactos

En iOS encuentras personas e inicias conversaciones desde la lista de chats. Busca o escanea un código QR de perfil para llegar a las personas que ya están en White Noise, y envía una invitación a todas las demás.

## Inicia un chat con alguien

<figure><a href="/docs/ios/new-message.svg"><img src="/docs/ios/new-message.svg" alt="Pantalla Nuevo chat con Nuevo grupo, Escanear código QR y un campo de búsqueda de nombre o npub." loading="lazy" width="1206" height="2340" /></a><figcaption class="type-small">Busca por nombre o npub en la parte inferior, o elige Escanear código QR. Este ejemplo no tiene contactos existentes. Selecciona la imagen para ampliarla.</figcaption></figure>

1. En la lista de chats, toca **Nuevo mensaje** para abrir la pantalla **Nuevo chat**.
2. Busca a la persona, o toca **Escanear código QR** y escanea el código de su perfil, y luego selecciónala.
3. Si ya tienes una conversación con esta persona, White Noise te pregunta cuál continuar. Tócala, o toca **Iniciar nueva conversación**.

Resultado esperado: se abre la conversación. Cuando buscas por dirección de Nostr, una insignia **Verificado** marca una dirección que White Noise ha confirmado.

## Invita a alguien

En la pantalla **Nuevo chat**, toca **Invitar a White Noise**. Luego toca **Compartir invitación** y elige cómo enviarla.

## Crea un grupo

1. En la pantalla **Nuevo chat**, toca **Nuevo grupo**.
2. Selecciona personas. Aparecen en **Seleccionado**.
3. Toca **Continuar** para abrir **Configurar grupo**.

Un grupo que empieza solo contigo necesita un nombre. Los grupos sin nombre muestran los nombres de sus miembros, y puedes añadir miembros después de crear el grupo.

## Comparte el perfil de alguien en un chat

**Al elegir a una persona, su perfil se envía de inmediato.** El mensaje contiene su nombre público y su npub, nunca un apodo privado que le hayas puesto.

1. En un chat, toca **+** en el campo de mensaje y luego toca **User** (usuario).
2. En **Personas**, elige a alguien o busca por nombre, npub o dirección NIP-05.

Resultado esperado: White Noise muestra el mensaje como una tarjeta de perfil que abre el perfil al tocarla. Otras apps pueden mostrarlo como el nombre y el npub en texto sin formato.

## Ayuda a otros a encontrarte

Toca la tarjeta de perfil en la parte superior de **Configuración** para abrir **Compartir y conectar**, donde puedes compartir la URL o la imagen de tu perfil, o mostrar tu código QR. Consulta [Tu perfil en iOS](/docs/using/profiles/ios).

## Soluciona problemas comunes

- Si una búsqueda de dirección no da resultados, revisa la ortografía o pide a la persona que comparta la URL o el código QR de su perfil.
- Si White Noise informa de que no pudo comprobar una dirección, revisa tu conexión y toca **Reintentar**.
- Si un chat no se inicia, toca **Reintentar**.
- Cuando un chat aparece como no disponible, puede que aún se esté sincronizando. Espera un momento y toca **Reintentar**.

Si aparece **Escaneo de QR no disponible**, sigue su explicación. Si se denegó el acceso a la cámara, toca **Abrir Configuración** y permite el acceso a la cámara para White Noise. Si la cámara está ocupada o interrumpida, cierra la otra aplicación de cámara o espera y toca **Reintentar**. Usa White Noise a pantalla completa si se te pide. Las restricciones del dispositivo o la falta de cámara requieren otra forma de conectar, como la URL de un perfil.

## Relacionado

- [Tu perfil en iOS](/docs/using/profiles/ios)
- [Contactos en Android](/docs/using/contacts/android)
