# Ajustes de privacidad y seguridad

La mayoría de estos controles están en Configuración, en **Privacidad y seguridad**.

## Seguridad de la aplicación

- **Ocultar contenido sensible** oculta el contenido de la aplicación en el selector de aplicaciones y mientras iOS detecta una grabación o un uso compartido de la pantalla. Sigue siendo posible hacer capturas de pantalla normales.
- **Requerir Face ID**, **Requerir Touch ID**, **Requerir Optic ID** o **Requerir código** bloquea White Noise cuando sales de la aplicación. El interruptor indica el método que tiene tu iPhone, y el código de tu iPhone es la alternativa. Configura primero un código en el iPhone, o el interruptor no estará disponible.
- **Bloqueo automático** aparece cuando el bloqueo está activado y define cuándo se bloquea White Noise. Consulta la [configuración de iOS](/docs/settings/ios#privacy--security) para ver los retrasos disponibles.

<figure><a href="/docs/ios/privacy.svg"><img src="/docs/ios/privacy.svg" alt="Privacidad y seguridad con Ocultar contenido sensible y Requerir Face ID desactivados, además del diagnóstico y Borrar datos de la app." loading="lazy" width="1206" height="2160" /></a><figcaption class="type-small">En este ejemplo, ni Ocultar contenido sensible ni el bloqueo de la aplicación están activados. Selecciona la imagen para ampliarla.</figcaption></figure>

## Diagnóstico

Abre **Diagnóstico y mejoras** para elegir qué compartes, definir cuánto tiempo se conservan los registros o borrar los registros de diagnóstico de este dispositivo. Hasta que se registre una elección, aparece una hoja **Ayuda a mejorar White Noise** en la lista de chats. Las dos opciones empiezan desactivadas, y tocar **Listo** sin cambiarlas no activa ninguna. Consulta [Diagnósticos de iOS y registros locales](/docs/settings/ios/diagnostics).

## Usuarios bloqueados

Bloquear oculta los mensajes de una persona y te impide escribirle en chats directos. El historial existente se conserva.

1. Abre **Usuarios bloqueados** desde **Privacidad y seguridad**.
2. Desliza la fila de la persona y toca **Desbloquear**.
3. Confirma **¿Desbloquear a este usuario?** con **Desbloquear usuario**.

Resultado esperado: sus mensajes vuelven a aparecer y puedes escribirle.

## Notificaciones y vistas previas de enlaces

- En **Notificaciones**, **Native Push** usa una señal de activación genérica para comprobar si hay mensajes nuevos. Los detalles de los mensajes se quedan en este iPhone. Si solo usas **Notificaciones locales**, la entrega puede esperar hasta que White Noise esté activo.
- En **Apariencia**, las vistas previas de enlaces muestran el título y la imagen de un enlace. Cargar una vista previa revela tu dirección IP al sitio web enlazado y al sitio que aloja su imagen.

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
