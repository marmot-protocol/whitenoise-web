# Configuración en macOS

Elige **White Noise > Configuración…** o pulsa Comando + coma. La configuración se abre en la ventana principal y muestra sus páginas en la barra lateral. Escribe en **Buscar**, en la parte superior de la barra lateral, para encontrar un ajuste por su nombre.

Esta guía se basa en el [código fuente de macOS revisado](/docs/compatibility#macos).

El primer grupo de páginas reúne los ajustes de tu cuenta. Incluye **Perfil**, **Llaves del perfil**, **Dispositivos**, **Notificaciones**, **Apariencia**, **Privacidad y seguridad**, **Uso de datos**, **Relés** y **Agentes de IA**. El segundo grupo reúne los ajustes de la app. Incluye **Preferencias**, **Ayuda**, **Donar** y **Herramientas de desarrollador**. **Dispositivos** solo aparece si la vinculación de dispositivos está disponible. **Eliminar perfil** y **Cerrar sesión…** están al final de la barra lateral, encima de la versión y del número de compilación.

## Ajustes de la cuenta

- En **Perfil** y **Llaves del perfil** puedes gestionar tu perfil público, tu npub y la copia de seguridad de tu clave privada. Consulta [Tu perfil](/docs/using/profiles/macos) y [Copia de seguridad y recuperación de tu cuenta](/docs/using/recovery/macos).
- En **Dispositivos**, puedes vincular este Mac con tus otros dispositivos y revisar los inicios de sesión. Consulta [Vincula este Mac con otro dispositivo](/docs/using/recovery/macos#link-this-mac-to-another-device).
- Para configurar **Notificaciones**, consulta [Notificaciones](/docs/using/notifications/macos).
- En **Privacidad y seguridad**, encontrarás controles de contenido remoto, usuarios bloqueados, diagnóstico y borrado de datos de la app. Consulta [Ajustes de privacidad y seguridad](/docs/using/privacy/macos) y [Diagnósticos y registros locales de macOS](/docs/settings/macos/diagnostics).
- En **Uso de datos**, puedes gestionar la carpeta de descargas, los límites de almacenamiento y la caché multimedia. Consulta [Contenido multimedia y descargas](/docs/using/media/macos#download-location-and-storage).

## Apariencia

- En **Apariencia**, elige **Sistema**, **Claro** u **Oscuro**.
- En **Idioma**, **Sistema** usa el idioma del Mac. Si eliges otro idioma, White Noise se actualiza al instante.
- En **Reacción con doble clic**, elige el emoji que se añade cuando haces doble clic en un mensaje.

<figure><a href="/docs/macos/appearance.svg"><img src="/docs/macos/appearance.svg" alt="Ajustes de Apariencia en White Noise para macOS con tema de Apariencia, Idioma y Reacción con doble clic." loading="lazy" width="760" height="672" /></a><figcaption class="type-small">Apariencia controla el tema, el idioma de la app y la reacción con doble clic. Selecciona la imagen para ampliarla.</figcaption></figure>

## Preferencias

**Inicio**

- **Abrir White Noise al iniciar sesión** abre la ventana de White Noise cuando inicias sesión en tu Mac. Si macOS te pide autorización, haz clic en **Abrir ajustes de ítems de inicio** y permite White Noise allí.
- **Restaurar el último chat seleccionado** vuelve al último chat abierto cuando inicias la app o cambias de perfil.

**Reacciones rápidas** controla qué emojis aparecen en el menú de acciones del mensaje. Haz clic en una reacción para cambiarla o mantén pulsada la tecla Control mientras haces clic para moverla. **Restaurar valores predeterminados** recupera los emojis originales.

<figure><a href="/docs/macos/preferences.svg"><img src="/docs/macos/preferences.svg" alt="Ajustes de Preferencias en White Noise para macOS con Inicio, Reacciones rápidas, Traducción y Dictado." loading="lazy" width="760" height="672" /></a><figcaption class="type-small">Preferencias reúne Inicio, Reacciones rápidas, Traducción y Dictado. Selecciona la imagen para ampliarla.</figcaption></figure>

### Traducción

En **Preferencias > Traducción**, elige un idioma en **Traducir a**. **Igual que el idioma de la app** sigue la opción que elegiste en **Idioma**.

Para traducir un mensaje recibido, elige **Traducir** en su menú. La función de traducción de Apple funciona en este Mac y descarga el idioma la primera vez que se necesita. Esta sección te avisa si la traducción no está disponible en tu Mac.

### Dictado

En macOS 26 o posterior, **Preferencias** también incluye **Dictado**. Activa **Dictar mensajes**, haz clic en el botón con forma de onda en el campo del mensaje y habla. El texto aparece en el campo para que lo revises antes de enviarlo. macOS descarga de Apple el modelo de voz y convierte lo que dices en texto en este Mac. El audio no se guarda ni se envía. Si **Modelo de voz** muestra **Descargar**, haz clic primero en ese botón.

## Relés

Los relés permiten que esta cuenta publique su perfil y reciba invitaciones a chats nuevos. Abre **Relés** para ver **Relés de la cuenta** y el estado de cada uno.

- En **Añadir relé…**, introduce una **URL del relé** que empiece por `wss://` y haz clic en **Añadir**. Las direcciones `ws://` sin cifrar solo se permiten para relés alojados en este Mac.
- Haz clic en un relé para ver su **URL** y su **Estado**. Los interruptores de **Usar para** se aplican al instante. **Perfil** publica el perfil y la lista de relés de la cuenta. **Bandeja de entrada** recibe invitaciones a chats y grupos nuevos.
- **Quitar relé…** hace que esta cuenta deje de usar ese relé. Si es el único relé de una función, añade otro antes de quitarlo.

**Antes de restaurar los valores predeterminados**, ten en cuenta que **Restaurar valores predeterminados…** sustituye las dos listas de relés de esta cuenta por las listas predeterminadas. Se quitan los relés que hayas añadido.

Consulta [Relés](/docs/settings/relays) para saber cómo funcionan.

<figure><a href="/docs/macos/relays.svg"><img src="/docs/macos/relays.svg" alt="Ajustes de Relés en White Noise para macOS con Relés de la cuenta, estado de conexión, Restaurar valores predeterminados y Añadir relé." loading="lazy" width="760" height="672" /></a><figcaption class="type-small">Relés muestra Relés de la cuenta, el estado de conexión, Restaurar valores predeterminados y Añadir relé. Selecciona la imagen para ampliarla.</figcaption></figure>

## Agentes de IA

Un agente se ejecuta en tu propio equipo o servidor como una cuenta independiente. Puedes chatear con él como con cualquier contacto. Usa solo agentes en los que confíes.

En **Conectores**, haz clic en **Ver instrucción** para leer la instrucción de configuración. Haz clic en **Copiar instrucción** y pégala en tu agente. La instrucción incluye tu npub, que es una clave pública. Tu clave privada nunca se incluye. **Configuración manual** ofrece **Copiar llave pública** y un enlace a la **Documentación del conector de agentes**.

## Ayuda y donaciones

- En **Ayuda**, haz clic en **Iniciar chat** dentro de **Soporte de White Noise** si necesitas ayuda o quieres compartir una sugerencia. Si ya tienes un chat con el equipo de soporte, el botón dice **Abrir chat**. En **Otras formas de obtener ayuda** están los enlaces **Sitio web** y **Enviar correo al soporte**. Consulta [Reportar un problema](/docs/troubleshooting/report-problem).
- En **Donar**, elige un **Método de donación** para ver su dirección y código QR, o haz clic en **Donar con tarjeta de crédito**.

## Herramientas de desarrollador

Activa **Modo desarrollador** para usar las herramientas de diagnóstico, entre ellas la exportación del registro de auditoría y las páginas **Paquetes de llaves** y **Grupos en cuarentena**. Consulta [Diagnósticos y registros locales de macOS](/docs/settings/macos/diagnostics#other-tools).

## Encuentra tu versión y actualizaciones

Al final de la barra lateral de Configuración aparece **White Noise ·**, seguido de la versión y el número de compilación entre paréntesis. Incluye ambos al reportar un problema.

Las compilaciones directas en DMG buscan actualizaciones automáticamente mediante Sparkle 2 e incluyen **White Noise > Buscar actualizaciones…** en el menú de la app. Las compilaciones desde el código fuente omiten esa opción del menú.
