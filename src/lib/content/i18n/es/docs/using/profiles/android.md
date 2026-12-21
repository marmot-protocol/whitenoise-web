# Tu perfil

Tu perfil es la forma en que las personas te reconocen en White Noise. La pantalla **Perfil** muestra el aviso **El perfil es público**, lo que significa que todas las personas de la red pueden ver la información de tu perfil, así que añade solo los datos que te parezca bien publicar.

## Edita tus datos

1. Ve a **Configuración** > **Perfil** > **Perfil**, o toca tu avatar en **Configuración** y luego toca **Editar**.
2. Actualiza cualquiera de estos campos:
   - **Nombre**: tu nombre para mostrar. Toca **Restaurar el nombre guardado** para recuperar el último nombre guardado.
   - **Dirección NIP-05**: una dirección de Nostr con la forma nombre@dominio.
   - **Dirección Lightning**: por ejemplo tu@proveedordecartera.com. White Noise muestra **Comprobando…** mientras confirma la dirección.
   - **Acerca de**: una biografía breve.
3. Toca **Guardar**.

Resultado esperado: aparece **Guardando perfil…** mientras White Noise publica tus cambios. Una dirección NIP-05 confirmada muestra **Dirección de Nostr verificada**.

## Añade una foto o un banner

1. Toca **Añadir foto** o **Añadir banner**. Si ya tienes uno, toca **Cambiar foto** o **Cambiar banner**.
2. Elige **Elegir fotos** o **Elegir archivos** para usar una imagen de tu dispositivo, o elige **Buscar imagen en la web**. Los enlaces a imágenes deben ser URL HTTPS públicas.
3. Para quitar una imagen de tu perfil, elige **Eliminar foto** o **Eliminar banner**.

**Subiendo…** permanece en pantalla hasta que la imagen se almacena.

> **Privacidad:** Antes de tocar **Buscar imagen en la web**, ten en cuenta que tu búsqueda va a un servicio de búsqueda de imágenes, y que cargar los resultados contacta con los sitios que los alojan. Esos servicios reciben la solicitud y tu dirección IP, como describe la política de privacidad de White Noise. Elegir una imagen de tu dispositivo evita ese intercambio.

Las fotos de perfil y los banners son públicos. Quitar uno actualiza tu perfil, pero pueden quedar copias en los servidores independientes que lo almacenaron o retransmitieron.

## Comprueba el estado del perfil

White Noise muestra **Configura tu perfil** hasta que añades un nombre. Después muestra **Perfil listo** o **Perfil listo · Puedes añadir datos opcionales**. Toca **Detalles** para ver la lista de comprobación, donde **Nombre para mostrar** está marcado como **Recomendado** y los demás elementos (**Foto de perfil**, **Biografía**, **Portada**, **Dirección NIP-05**, **Dirección Lightning**) son **Opcional**.

## Comparte tu perfil

<figure><a href="/docs/android/share-qr.svg"><img src="/docs/android/share-qr.svg" alt="Pantalla Compartir y conectar con Compartir URL del perfil, Compartir imagen del perfil y Guardar en la galería sobre un código QR de perfil de ejemplo y Escanear código QR." loading="lazy" width="360" height="780" /></a><figcaption class="type-small">Compartir y conectar muestra el código QR de tu perfil. Su menú de compartir puede compartir un enlace o una tarjeta del perfil, o guardar la tarjeta en tu galería. Selecciona la imagen para ampliarla.</figcaption></figure>

Toca tu perfil en la parte superior de **Configuración** para abrir **Compartir y conectar**.

- Deja que alguien escanee tu **Perfil código QR**.
- Toca tu clave pública abreviada para copiarla, o toca **Copiar clave pública**. White Noise muestra **Copiado**.
- Toca **Compartir y conectar** y luego **Compartir URL del perfil** o **Compartir imagen del perfil**. La tarjeta dice *¿Estás en White Noise? Escríbeme aquí.*
- Toca **Guardar en la galería** para guardar la imagen de la tarjeta. Resultado esperado: **Guardado en la galería**.
- Toca **Escanear código QR** para escanear el código del perfil de otra persona.

Para mostrar tu código sin salir de un chat, activa **Voltear para mostrar el código QR** en **Configuración** > **Conversaciones** > **Acciones al deslizar**. Con White Noise abierto, sostén el teléfono en vertical e inclina el borde superior hacia delante hasta que la pantalla apunte hacia la otra persona. Mantenlo en esa posición un momento. Vuelve atrás para regresar al chat.

## Cambia de perfil o añade perfiles

En **Configuración**, toca **Añadir perfil** si el dispositivo tiene un perfil o **Cambiar de perfil** si tiene más. **Cambiar de perfil** te permite elegir otro perfil que tenga una sesión abierta o añadir uno. Al añadir un perfil, toca **Iniciar sesión** para usar una clave privada, Amber o una aplicación de firma remota, o **Registrarse** para crear una identidad nueva. Consulta [Instala y configura White Noise](/docs/get-started/install/android) para ver los pasos.

<figure><a href="/docs/android/add-profile.svg"><img src="/docs/android/add-profile.svg" alt="Opciones de Añadir perfil para iniciar sesión o crear una identidad nueva." loading="lazy" width="360" height="160" /></a><figcaption class="type-small">Añadir otro perfil ofrece las mismas opciones de Iniciar sesión y Registrarse. Selecciona la imagen para ampliarla.</figcaption></figure>

Si falla la creación de la identidad o el inicio de sesión con Amber, empieza el paso de nuevo. Cuando Amber pida aprobación, aprueba la solicitud para que el inicio de sesión pueda terminar.

**Cerrar sesión** está en la parte inferior de **Configuración** y en **Configuración** > **Perfil** > **Claves del perfil**. Cerrar sesión conserva tus grupos, el historial y los borradores de texto en este dispositivo; los mensajes de voz sin enviar se eliminan. Para saber más sobre las claves, el cierre de sesión y lo que elimina **Cerrar sesión y borrar**, consulta [Recupera y respalda tus claves](/docs/using/recovery/android) y [Ajustes de identidad](/docs/settings/identity).

## Soluciona problemas comunes

- Si tu perfil no se guarda, revisa cada campo y toca **Guardar** de nuevo. Las direcciones NIP-05 y Lightning usan la forma nombre@ejemplo.com.
- Si una dirección Lightning no se resuelve, corrige la ortografía. Cuando White Noise informe de un problema de red, vuelve a conectarte y guarda de nuevo.
- Si falla la subida o la preparación de una imagen, inténtalo de nuevo o elige otra imagen.
- Si se rechaza un código escaneado por no ser un perfil de White Noise, pide a la persona que muestre el código desde su pantalla **Compartir y conectar**.

## Relacionado

- [Ajustes de identidad](/docs/settings/identity)
- [Contactos en Android](/docs/using/contacts/android)
- [Tu perfil en iOS](/docs/using/profiles/ios)
