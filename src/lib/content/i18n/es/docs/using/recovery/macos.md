# Copia de seguridad y recuperación de tu cuenta

Tu clave privada (nsec) te permite volver a entrar en este perfil. Haz una copia de seguridad antes de cerrar sesión, eliminar el perfil, borrar los datos de la app o cambiar de Mac.

Esta guía se basa en el [código fuente de macOS revisado](/docs/compatibility#macos).

## Qué recuperas con la copia de seguridad de una clave

Una copia de seguridad de la clave privada recupera tu identidad, es decir, tu perfil y la posibilidad de iniciar sesión con él. Tus chats no forman parte de la copia. El historial de mensajes y el estado del cifrado de grupo (MLS) se guardan en cada dispositivo. Si inicias sesión en otro Mac solo con tu clave, tus chats no aparecerán allí. Para recuperarlos, [vincula el Mac con otro dispositivo](#link-this-mac-to-another-device) que aún los tenga. Si no tienes otro dispositivo con esos chats, pide a los integrantes de los grupos que te vuelvan a invitar.

## Haz una copia de seguridad de tu clave privada

Abre Configuración y luego **Llaves del perfil**. En **Haz una copia de tu llave privada**, haz clic en **Hacer copia de seguridad de la clave privada…**.

**Con contraseña (recomendado)**

1. Haz clic en **Exportar con contraseña…**.
2. Rellena **Contraseña** y **Confirmar la contraseña**. Usa una contraseña larga y única. La necesitarás para abrir la copia de seguridad y White Noise no la guarda.
3. Haz clic en **Exportar**, elige dónde guardar el archivo y vuelve a hacer clic en **Exportar**.

En la ubicación que elegiste se guarda un archivo de texto con tu clave cifrada, que empieza por `ncryptsec1`. Guarda la contraseña en un lugar separado del archivo. La pantalla actual de inicio de sesión requiere el nsec descifrado. Consulta también [Importar una copia de seguridad cifrada](/docs/settings/identity#encrypted-backup-import).

**Sin contraseña**

> Ten cuidado al elegir **Exportar sin contraseña…**. Esta opción guarda tu clave privada como texto sin cifrar. Cualquier persona que consiga ese archivo puede usar tu perfil. Usa la copia protegida con contraseña a menos que necesites el nsec sin cifrar.

Haz clic en **Exportar sin contraseña…** y elige dónde guardar el archivo.

En la fila **Llave privada** también encuentras **Mostrar la llave privada** y **Copiar llave privada**. Antes de copiarla se te pide confirmación. Usa estas opciones solo cuando las necesites.

Si iniciaste sesión con un firmante remoto, **Llave privada** muestra **No guardada en este dispositivo**. Haz la copia de seguridad de la clave en la app del firmante.

## Inicia sesión con tu clave

1. En la pantalla de bienvenida, haz clic en **Iniciar sesión**.
2. Pega tu clave en **Llave privada**. Empieza por nsec.
3. Haz clic en **Iniciar sesión** y completa la lista de pasos de configuración.

Si la configuración no puede recuperar el progreso guardado al iniciar sesión con un perfil, White Noise ofrece **Recuperar inicio de sesión**. Esta opción cierra la sesión del perfil y sustituye los datos de configuración que no se pueden leer. Los cambios ya publicados en los relés se conservan. Después necesitarás la clave privada o tu firmante remoto para volver a iniciar sesión.

## Vincula este Mac con otro dispositivo

La vinculación añade un dispositivo a tu perfil. Al aprobar la solicitud, puedes decidir si quieres darle acceso a tus chats existentes y a su historial. Ambos dispositivos deben tener White Noise con la vinculación de dispositivos activada (**Dispositivos** aparece en Configuración solo cuando la vinculación de dispositivos está disponible en tu compilación) y ambos deben estar en línea. Abre Configuración y luego **Dispositivos**. Elige **Añadir dispositivo…** para aprobar una solicitud de tu otro dispositivo o **Vincular este Mac…** si este Mac es el dispositivo nuevo.

**Si este Mac es el dispositivo nuevo**

1. Inicia sesión en este Mac con la clave privada del perfil.
2. Abre Configuración, entra en **Dispositivos** y haz clic en **Vincular este Mac…**.
3. Abre White Noise en un dispositivo donde ya hayas iniciado sesión con este perfil. La solicitud aparece allí y caduca después de 10 minutos.
4. En **Compara los emoji**, comprueba que en el otro dispositivo aparezcan los mismos emojis en el mismo orden. Haz clic en **Coinciden** solo si es así.
5. En el otro dispositivo, elige **Vincular dispositivo** para terminar. Mantén White Noise abierto en este Mac hasta que aparezca **Este Mac está vinculado**.

**Si el dispositivo nuevo es otro**

1. En el dispositivo nuevo, inicia sesión con la clave privada de este perfil.
2. En ese dispositivo, abre Configuración, entra en **Dispositivos** y solicita la vinculación.
3. En este Mac, haz clic en **Añadir dispositivo…**. La solicitud aparece aquí.
4. Compara los emojis de ambas pantallas. Haz clic en **Coinciden** solo si son los mismos y aparecen en el mismo orden. Si no, haz clic en **No coinciden**.
5. Ponle un nombre al dispositivo y elige sus opciones. Con **Añadir a todos mis chats**, tus dispositivos lo añaden a los chats en los que participas. Con **Traer el historial de chats**, también le envían el historial cuando lo añaden a un chat.
6. Haz clic en **Vincular dispositivo**.

Puedes vincular hasta 20 dispositivos. En **Tus dispositivos**, **Quitar dispositivo…** quita un dispositivo de tus chats para que deje de recibir sus mensajes. Para quitar este Mac, cierra sesión.

**Revisa los inicios de sesión.** En **Inicios de sesión**, White Noise muestra los inicios de sesión de tu perfil que ninguno de tus dispositivos reconoce. Si tú no hiciste uno de esos inicios de sesión, haz clic en **No fui yo…**. Es posible que otra persona tenga tu clave privada. Quita los dispositivos que no reconozcas y considera cambiar a una cuenta nueva.

<figure><a href="/docs/macos/devices.svg"><img src="/docs/macos/devices.svg" alt="Ajustes de Dispositivos en White Noise para macOS con Añadir dispositivo, Vincular este Mac e Inicios de sesión no reconocidos." loading="lazy" width="760" height="672" /></a><figcaption class="type-small">Ajustes de Dispositivos con Añadir dispositivo, Vincular este Mac y la lista de Inicios de sesión no reconocidos. Selecciona la imagen para ampliarla.</figcaption></figure>

## Importar una copia de seguridad cifrada

White Noise exporta copias de seguridad de identidad protegidas con contraseña como cadenas NIP-49 `ncryptsec1`. Las pantallas de inicio de sesión actuales requieren una clave privada descifrada (`nsec`). Antes de eliminar un perfil o borrar los datos de la app, mantén una instalación existente con la sesión iniciada y confirma que dispones de un método local de confianza para descifrar tu copia de seguridad `ncryptsec1`. Consulta [Importar una copia de seguridad cifrada](/docs/settings/identity#encrypted-backup-import).

## Cierra sesión o elimina el perfil

Consulta [Tu perfil](/docs/using/profiles/macos#sign-out) para cerrar sesión, borrar un perfil de este Mac o eliminarlo. Para quitar todos los perfiles y datos de White Noise, consulta [Borra los datos de la app](/docs/using/privacy/macos#erase-app-data).

## Más información

- [Identidad y claves](/docs/settings/identity)
- [Ajustes de privacidad y seguridad](/docs/using/privacy/macos)
