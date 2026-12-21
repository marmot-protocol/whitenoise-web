# Diagnósticos de Android y registros locales

White Noise para Android tiene dos interruptores opcionales de uso compartido, y ambos se aplican a todos los perfiles del dispositivo. Los envíos empiezan solo después de que actives el uso compartido. Puedes revisar, exportar o borrar en cualquier momento los registros de diagnóstico guardados en el dispositivo. Consulta la [política de privacidad](/privacy).

## Abrir los controles

1. Abre **Configuración > Privacidad y seguridad**.
2. Toca **Diagnóstico y mejoras**. El valor de la fila muestra Activado, Uso, Registros o Desactivado. La pantalla se abre con **Compartir uso y telemetría** y **Compartir registros de diagnóstico de grupos**, y después **Envío de registros de auditoría** y **Registros de diagnóstico almacenados**.

Si la pantalla muestra **No se pudo cargar o guardar la configuración.**, toca **Reintentar**. Si muestra **El uso compartido ahora incluye la actividad de funciones. Revísalo y elige de nuevo.**, revisa el aviso y elige de nuevo.

## Cuándo lo pregunta White Noise por primera vez

Tras una instalación nueva, White Noise guarda los registros de diagnóstico solo en este dispositivo y no los sube. Cuando tienes un chat o han pasado unos cinco minutos de uso, la lista de chats muestra **Ayúdanos a corregir errores más rápido**.

- **Revisar y compartir** abre **Ayuda a mejorar White Noise**, con **Compartir uso** y **Compartir registros de diagnóstico**. **Detalles**, debajo de cada opción, indica qué datos comparte. Al activar **Compartir registros de diagnóstico**, también se pueden subir los registros aptos que ya están en el dispositivo. Cada interruptor surte efecto sin otro aviso de confirmación.
- **No, gracias** deja ambas opciones desactivadas y elimina los registros guardados desde la configuración.

Si cierras el panel sin compartir nada o dejas la pregunta sin responder durante 24 horas, también se dejan de guardar registros y se eliminan los que ya se guardaron. Los datos de uso solo se recopilan una vez que actives la opción para compartirlos.

## Compartir uso y telemetría

**Compartir uso y telemetría** comparte el uso de funciones y el rendimiento de todos los perfiles de este dispositivo. Los datos incluyen un ID de sesión temporal y un ID de instalación que puedes restablecer, y no incluyen los ID de cuenta ni de grupo.

## Compartir registros de diagnóstico de grupos

Cuando lo activas, White Noise genera registros de diagnóstico de grupos de todos los perfiles de este dispositivo y los envía al recolector de auditoría de White Noise, operado por la Internet Privacy Foundation.

> **Antes de activarlo:** También pueden enviarse los registros que ya estén guardados en este dispositivo. Los registros pueden incluir ID de grupos y de mensajes, direcciones de relés, marcas de tiempo, referencias de cuenta seudónimas, un ID de instalación, el modelo de tu dispositivo y la versión de la app, y los miembros aparecen solo como referencias con hash. Se excluyen el contenido de los mensajes, los nombres de perfil, los nombres de grupo y las claves privadas.

1. Activa **Compartir registros de diagnóstico de grupos**.
2. Lee la confirmación y toca **Activar envío automático**, o toca **Cancelar** para dejar el uso compartido desactivado.

Si cambian los detalles del uso compartido, la app muestra **Los detalles de uso compartido han cambiado. Revísalos antes de reactivar los registros.**

## Conservación y desactivación del uso compartido

Los servidores de White Noise eliminan los registros de diagnóstico de grupos a los 30 días, la telemetría a los 90 días y las analíticas del producto a los 180 días. Cuando desactivas el uso compartido, se dejan de registrar y de enviar datos nuevos, aunque un envío que ya esté en curso puede terminar. Los registros de este dispositivo permanecen hasta que los borres, y las copias enviadas siguen los periodos de conservación indicados arriba.

## Mensajes de estado

| Estado | Significado |
|---|---|
| Listo para compartir | El uso compartido está configurado. |
| Se necesita consentimiento | Antes se requiere un permiso. |
| Sin configurar, No disponible en esta versión | El uso compartido está desactivado en esta compilación. |
| Configuración rechazada | Se rechazó la configuración. |
| Sin cargar | El estado aún no se ha cargado. |
| **No se pudo cargar o guardar la configuración.** | Toca **Reintentar**. |

## Envío de registros de auditoría

<figure><a href="/docs/android/audit-delivery.svg"><img src="/docs/android/audit-delivery.svg" alt="Envío de registros de auditoría en pausa tras una respuesta HTTP 403, última comprobación correcta Nunca, 8,2 kB pendientes de envío, con Reanudar envío y Actualizar." loading="lazy" width="360" height="325" /></a><figcaption class="type-small">Envío de registros de auditoría muestra si los envíos están en pausa, la última comprobación correcta y cuántos datos están en espera. Reanudar envío reinicia los envíos en pausa. Selecciona la imagen para ampliarla.</figcaption></figure>

**Envío de registros de auditoría** muestra si los registros de grupos están llegando al recolector: Desactivado, Sin configurar, Activo, Reintentando automáticamente, En pausa, Estado no disponible o Cargando. Añade el código HTTP cuando lo hay.

- **Última comprobación correcta** muestra una fecha y una hora, o **Nunca**. Se oculta mientras el envío está Desactivado o Sin configurar.
- **Pendiente de envío** muestra cuántos datos guardados están en espera, cuando los hay.
- **Reanudar envío** aparece solo mientras el envío está En pausa. Si falla, la app muestra **No se pudo reanudar el envío**.
- **Actualizar** vuelve a comprobar el estado, salvo que el envío esté Desactivado.

**Conservar registros de auditoría durante** define cuánto tiempo conserva este dispositivo los registros de auditoría: 1, 3, 7, 14 o 30 días, o el valor que ya esté guardado. Funciona tanto si el uso compartido está activado como si no. Un periodo más corto elimina de forma permanente los registros más antiguos de este dispositivo, incluidos los que aún esperan para enviarse, así que la app te pide que lo confirmes con **Eliminar registros antiguos** en **¿Eliminar los registros de auditoría antiguos?**.

## Exportar los registros guardados

Para exportar solo algunos archivos, toca **Elegir archivos de auditoría**, selecciona los archivos y toca **Exportar**. Si no hay nada que exportar, la app dice **No hay registros de diagnóstico para exportar**.

Para exportarlo todo:

1. En **Registros de diagnóstico almacenados**, toca **Exportar registros de diagnóstico**.
2. Lee la advertencia de que los registros contienen identificadores técnicos y detalles de actividad y toca **Continuar**.
3. Elige **Guardar en el dispositivo** o **Compartir**.

Los registros se empaquetan en un único archivo .zip. Compártelo solo con alguien en quien confíes. Si falla la preparación o el guardado, la app muestra un error y puedes intentarlo de nuevo.

## Borrar los registros guardados

1. Toca **Borrar registros de diagnóstico**.
2. Confirma con **Borrar registros**.

El cuadro de diálogo **¿Borrar registros de diagnóstico?** advierte de que esto elimina de forma permanente de este dispositivo los registros de diagnóstico de todos los perfiles. Tus ajustes de uso compartido se quedan como están, y las copias ya enviadas permanecen en los servidores.

## Diagnóstico para desarrolladores

Activa **Modo desarrollador** en **Configuración > Ayuda y soporte > Herramientas de desarrollo** y abre **Diagnóstico**. Su menú **Acciones** tiene **Estado y rendimiento** (Relay Health, Tiempo de ejecución y registros de rendimiento), **Enviar a uno mismo** y **Borrar**, y la pantalla enumera los Eventos. **Enviar a uno mismo** ejecuta una prueba de entrega. Crea un grupo temporal, envía allí un mensaje de prueba y lo archiva.

Los **Registros de rendimiento** recopilan en este dispositivo eventos de tiempos que respetan la privacidad durante un tiempo limitado, y se detienen a los 30 minutos o cuando White Noise se reinicia. **Copiar registros de rendimiento** copia los eventos de la sesión actual o de la más reciente, y esa sesión también se incluye en tu próxima exportación de los registros guardados.

## Informar de un problema

**Configuración** > **Ayuda y soporte** > **Ayuda** > **Informar de un error** abre una pantalla de revisión que indica que no hay archivos adjuntos y luego abre un formulario público vacío en GitHub. Todo lo que añadas será público. Si quieres adjuntar registros, expórtalos primero y elimina los datos que prefieras mantener en privado. También puedes tocar **Habla con el equipo de White Noise** en **Ayuda y soporte** y luego **Iniciar chat** en **Soporte de White Noise**. La opción solo aparece mientras hay un perfil activo, y el perfil debe tener publicado un relé de recepción. Consulta [Informa de un problema](/docs/troubleshooting/report-problem).
