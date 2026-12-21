# Diagnósticos de iOS y registros locales

White Noise para iOS tiene dos ajustes opcionales de uso compartido, y ambos se aplican a todos los perfiles del dispositivo. Los envíos empiezan solo después de que actives el uso compartido. También puedes elegir cuánto tiempo permanecen los registros en tu iPhone, borrarlos y exportar los registros de auditoría. Consulta la [política de privacidad](/privacy).

Hasta que se guarde una elección, aparece una sola vez en la lista de chats la hoja **Ayuda a mejorar White Noise** con los mismos dos ajustes. Ambos empiezan desactivados, y tocar **Listo** sin cambiarlos no activa ninguno. Puedes cambiarlos más tarde.

## Abrir los controles

Abre **Configuración > Privacidad y seguridad** y, en **Diagnóstico**, toca **Diagnóstico y mejoras**. La fila muestra un resumen de tu elección actual.

<figure><a href="/docs/ios/diagnostics.svg"><img src="/docs/ios/diagnostics.svg" alt="Diagnóstico y mejoras con ambas opciones de uso compartido desactivadas, Conservar registros en 30 días y sin registros de diagnóstico almacenados." loading="lazy" width="1206" height="1600" /></a><figcaption class="type-small">Ambas opciones de uso compartido están desactivadas. Conservar registros se muestra en 30 días; en este ejemplo no hay registros de diagnóstico almacenados. Selecciona la imagen para ampliarla.</figcaption></figure>

## Qué comparte cada ajuste

| Ajuste | Qué se envía |
|---|---|
| Compartir uso y telemetría | Recuentos de uso de funciones y métricas de rendimiento de la app. Los datos de uso usan identificadores de sesión temporales, y la telemetría usa un identificador de instalación que puedes restablecer. Se omiten los identificadores de cuenta y de grupo. |
| Compartir registros de diagnóstico de grupos | Registros técnicos que pueden incluir identificadores de grupos y de mensajes, marcas de tiempo y cambios de membresía, y los miembros aparecen solo como referencias con hash. Se excluyen el contenido de los mensajes, los nombres de perfil, los nombres de grupo y las claves privadas. |

> **Antes de activar el uso compartido de registros:** También pueden enviarse los registros que ya estén guardados en este dispositivo.

Los servidores de White Noise eliminan los registros de diagnóstico de grupos a los 30 días, la telemetría a los 90 días y las analíticas del producto a los 180 días. Al desactivar el uso compartido se dejan de registrar datos nuevos y de hacer envíos automáticos, aunque un lote que ya se esté enviando puede terminar. Los registros almacenados en este dispositivo siguen **Conservar registros**, o puedes borrarlos antes. Los datos enviados siguen los periodos de conservación del servidor indicados arriba.

## Borrar los registros guardados

En **Registros de diagnóstico almacenados**, **Conservar registros** define cuánto tiempo permanecen los registros en este iPhone: 1, 3, 7, 14 o 30 días. Los registros más antiguos se eliminan de este dispositivo, incluidos los que aún no se han enviado. Un periodo más largo se aplica de inmediato. Para uno más corto, White Noise pregunta **¿Eliminar registros antiguos?**; toca **Eliminar registros antiguos** para confirmar.

Para eliminarlo todo:

1. En **Registros de diagnóstico almacenados**, toca **Borrar registros de diagnóstico**. El botón aparece solo cuando hay registros almacenados.
2. Confirma con **Borrar registros**.

Esto elimina de forma permanente de este iPhone la actividad de diagnóstico registrada de todos los perfiles. Las copias ya enviadas permanecen en los servidores, y el registro y los envíos automáticos continúan mientras el uso compartido está activado.

## Exportar los registros de auditoría

Puedes exportar los registros de auditoría desde Herramientas de desarrollo.

1. Abre **Configuración > Herramientas de desarrollo** y activa **Herramientas de desarrollo**.
2. En **Registros de diagnóstico**, toca **Exportar los registros de auditoría recientes** y elige **Últimas 24 horas**, **Últimas 48 horas** o **Últimas 72 horas**. White Noise agrupa en un único archivo .zip los registros modificados en ese periodo, que guardas con Archivos.
3. Para exportar un solo registro, toca su fila y elige **Compartir** o **Guardar en Archivos**.

Las exportaciones conservan el JSONL original completo, incluidos los detalles de los eventos, y los registros pueden incluir identificadores de grupos y de mensajes. Revisa una exportación antes de enviarla y compártela solo con alguien en quien confíes. Cuando la lista de registros está vacía, la pantalla dice No hay registros.

## Otras herramientas

Con **Herramientas de desarrollo** activadas, **Modo de depuración del chat** añade detalles técnicos de la conversación, y **Paquetes de llaves** y **Diagnóstico de inicio** muestran información técnica para pruebas. **Simulate Lockdown Mode** (simular el modo de aislamiento) aplica en este dispositivo, para pruebas, los valores predeterminados del [modo de aislamiento](/docs/using/privacy/ios#lockdown-mode) para multimedia, avatares, vistas previas de enlaces y GIFs. **Envío de registros** muestra el estado de los envíos de registros de este perfil. Si el envío se pausa, **Reanudar envío** lo intenta de nuevo. **Uso y diagnóstico** tiene una acción **Actualizar** que vuelve a cargar tu elección de uso compartido.

## Informar de un problema

Usa **Chatear con soporte** en Configuración para hacer una pregunta o informar de un problema. Describe lo que ocurrió antes de enviar ningún registro. Consulta [Informar de un problema](/docs/troubleshooting/report-problem).
