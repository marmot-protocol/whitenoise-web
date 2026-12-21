# Ajustes de privacidad y seguridad

La mayoría de estos controles están en Configuración, en **Privacidad y seguridad**.

## Seguridad de la aplicación

- **Ocultar contenido sensible** oculta el contenido de la aplicación en el selector de aplicaciones y mientras iOS detecta una grabación o un uso compartido de la pantalla. Sigue siendo posible hacer capturas de pantalla normales.
- **Requerir Face ID**, **Requerir Touch ID**, **Requerir Optic ID** o **Requerir código** bloquea White Noise cuando sales de la aplicación. El interruptor indica el método que tiene tu iPhone, y el código de tu iPhone es la alternativa. Configura primero un código en el iPhone, o el interruptor no estará disponible.
- **Bloqueo automático** aparece cuando el bloqueo está activado y define cuándo se bloquea White Noise. Consulta la [configuración de iOS](/docs/settings/ios#privacy--security) para ver los retrasos disponibles.

<figure><a href="/docs/ios/privacy.svg"><img src="/docs/ios/privacy.svg" alt="Privacidad y seguridad con los interruptores de Seguridad de la app, los controles de Media &amp; External Content, Usuarios bloqueados y Diagnóstico." loading="lazy" width="1206" height="2340" /></a><figcaption class="type-small">Privacidad y seguridad controla Seguridad de la app, Media &amp; External Content, Usuarios bloqueados y Diagnóstico. En este ejemplo, ni Ocultar contenido sensible ni el bloqueo de la aplicación están activados. Selecciona la imagen para ampliarla.</figcaption></figure>

## Multimedia y contenido externo

Cargar una imagen, una vista previa de enlace o un GIF desde el servidor de otra persona puede revelar tu dirección IP a ese servidor. En **Privacidad y seguridad > Media & External Content** (multimedia y contenido externo), elige quién puede activar la carga automática:

| Fila | Qué controla |
|---|---|
| Chat Avatars (avatares del chat) | Controla cuándo se cargan las fotos de perfil y cuándo aparecen las fotos de perfil y de grupo sin tocarlas. Las de perfiles bloqueados e invitaciones pendientes siguen ocultas. |
| Chat Attachments (adjuntos del chat) | De quién se descargan las fotos, el audio, los videos y los archivos según tus ajustes de Descarga automática en **Data & Storage** (Datos y almacenamiento). |
| Link Previews (vistas previas de enlaces) | De quién se cargan automáticamente las vistas previas de enlaces en los chats. Una vista previa comparte tu dirección IP con el sitio web enlazado y con el que aloja la imagen. |
| Remote GIFs (GIFs remotos) | De quién se cargan automáticamente los GIFs. Cargar un GIF comparte tu dirección IP y el GIF solicitado con GIPHY. |

Cada fila ofrece **Desactivado** (toca para cargar manualmente), **Contacts** (contactos: las personas a las que sigues y los chats 1 a 1 aceptados) o **Accepted Chats** (chats aceptados: los contactos, más todos los chats y grupos aceptados). El contenido de las invitaciones pendientes solo se carga si lo tocas. Los cambios se aplican de inmediato. **Reset to Defaults** (restablecer valores predeterminados) aparece después de cambiar una fila y restablece las cuatro. Si habías activado o desactivado el antiguo ajuste de vistas previas de enlaces o de GIFs remotos, esa elección se mantiene como **Accepted Chats** o **Desactivado**.

## Modo de aislamiento

Cuando el modo de aislamiento (Lockdown Mode) de iOS está activado, White Noise establece **Desactivado** como valor predeterminado de las cuatro filas y muestra encima de ellas un aviso **Lockdown Mode Is On** (el modo de aislamiento está activado). Las filas que no hayas cambiado solo cargan entonces imágenes, adjuntos, vistas previas de enlaces y GIFs cuando los tocas. Sin el modo de aislamiento, el valor predeterminado es **Accepted Chats**.

Los ajustes que ya cambiaste se conservan al activar o desactivar el modo de aislamiento. Mientras el modo de aislamiento está activado, el botón de restablecer dice **Reset to Lockdown Mode Defaults** (restablecer los valores predeterminados del modo de aislamiento). **Data & Storage** también indica que las descargas automáticas están desactivadas de forma predeterminada mientras el modo de aislamiento está activado.

## Dispositivos vinculados

Todos los dispositivos vinculados a tu perfil pueden leer y enviar mensajes en tu nombre. Aprueba una vinculación solo si la iniciaste tú y tienes contigo el dispositivo nuevo. White Noise nunca se pone en contacto contigo para pedirte que vincules un dispositivo o que compares emojis. Si aparece **Puede que otra persona tenga tu clave privada** en la lista de chats o en **Configuración > Dispositivos**, revisa allí **Inicios de sesión por revisar**. Consulta [Dispositivos](/docs/settings/ios#devices).

## Diagnóstico

Abre **Diagnóstico y mejoras** para elegir qué compartes, definir cuánto tiempo se conservan los registros o borrar los registros de diagnóstico de este dispositivo. Hasta que se registre una elección, aparece una hoja **Ayuda a mejorar White Noise** en la lista de chats. Las dos opciones empiezan desactivadas, y tocar **Listo** sin cambiarlas no activa ninguna. Consulta [Diagnósticos de iOS y registros locales](/docs/settings/ios/diagnostics).

## Usuarios bloqueados

Bloquear oculta los mensajes de una persona y te impide escribirle en chats directos. El historial existente se conserva. **Usuarios bloqueados** solo muestra iniciales, así que abrirlo no carga las fotos de perfil de las personas bloqueadas.

1. Abre **Usuarios bloqueados** desde **Privacidad y seguridad**.
2. Desliza la fila de la persona y toca **Desbloquear**.
3. Confirma **¿Desbloquear a este usuario?** con **Desbloquear usuario**.

Resultado esperado: sus mensajes vuelven a aparecer y puedes escribirle.

## Notificaciones y vistas previas de enlaces

- En **Notificaciones**, **Native Push** usa una señal de activación genérica para comprobar si hay mensajes nuevos. Los detalles de los mensajes se quedan en este iPhone. Si solo usas **Notificaciones locales**, la entrega puede esperar hasta que White Noise esté activo.
- Las vistas previas de enlaces muestran el título y la imagen de un enlace. Cargar una vista previa revela tu dirección IP al sitio web enlazado y al sitio que aloja su imagen. Elige de quién se cargan las vistas previas en **Privacidad y seguridad > Media & External Content**; consulta [Multimedia y contenido externo](#media-and-external-content).

## Tu perfil es público

Cualquier persona puede ver tu nombre, tu foto y tu biografía, incluidas las que usan otras aplicaciones en la misma red. Basta con un apodo. Las fotos pueden seguir en línea después de que las elimines.

## Borra los datos de la aplicación

> **Advertencia:** Borrar datos de la app cierra la sesión de todos los perfiles y elimina de forma permanente todos los datos de White Noise de este iPhone, incluidos chats, archivos multimedia, borradores, llaves y ajustes. Es irreversible. Haz primero una copia de seguridad de la llave privada de cada perfil y confirma que cada copia está guardada. Las pantallas de inicio de sesión actuales requieren una llave privada descifrada, que se muestra como `nsec` en estas guías. Antes de borrar, sigue [Importar una copia de seguridad cifrada](/docs/settings/identity#encrypted-backup-import) y confirma que un método de descifrado local de confianza produce el `nsec` de cada perfil mientras su perfil existente sigue con la sesión iniciada. Conserva disponible cada copia de seguridad cifrada y su frase de contraseña.

1. En **Privacidad y seguridad**, en **Datos del dispositivo**, toca **Borrar datos de la app**.
2. Escribe las tres palabras que se muestran, exactamente como están escritas.
3. Confirma.

Si ves «El borrado no se completó. Es posible que queden algunos datos.», mantén ese mensaje en pantalla y anota sus detalles. Si la pantalla ofrece una acción de reintento o de recuperación, úsala. Si no, ponte en contacto con el soporte con los detalles antes de dar otros pasos, como eliminar la aplicación.

## Relacionado

- [Copia de seguridad y recuperación de tu cuenta](/docs/using/recovery/ios)
