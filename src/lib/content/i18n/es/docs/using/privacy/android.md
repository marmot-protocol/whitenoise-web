# Ajustes de privacidad y seguridad

Estos controles limitan lo que otras personas y aplicaciones pueden ver en tu teléfono. Abre Configuración y luego **Privacidad y seguridad**.

## Protección del dispositivo

<figure><a href="/docs/android/privacy.svg"><img src="/docs/android/privacy.svg" alt="Ajustes de Privacidad y seguridad con protección del dispositivo, personas bloqueadas y mensajes temporales predeterminados." loading="lazy" width="1080" height="1870" /></a><figcaption class="type-small">La protección del dispositivo abarca la seguridad de pantalla, el teclado de incógnito y la autenticación del dispositivo, que necesita primero un bloqueo de pantalla. Selecciona la imagen para ampliarla.</figcaption></figure>

- **Seguridad de pantalla** bloquea las capturas de pantalla y oculta White Noise de la vista previa en la lista de aplicaciones recientes de Android. Desactívala si quieres permitir capturas de pantalla. Es un ajuste del dispositivo.
- **Teclado de incógnito** le pide a tu teclado que no aprenda de lo que escribes en White Noise. Los teclados pueden ignorar esta petición, así que no lo tomes como una garantía.
- **Requerir autenticación del dispositivo** pide el bloqueo de pantalla de tu dispositivo cuando vuelves a White Noise después de que haya pasado el periodo de **Bloqueo automático**.
- **Bloqueo automático** define cuánto tiempo puede permanecer White Noise en segundo plano antes de volver a pedirlo: **Inmediatamente**, **Después de 1 minuto**, **Después de 5 minutos** o **Después de 15 minutos**; la opción aparece una vez que la autenticación del dispositivo está activada.

### Activa la autenticación del dispositivo

1. En **Protección del dispositivo**, busca **Requerir autenticación del dispositivo**.
2. Si dice **Configura primero un bloqueo de pantalla**, toca **Abrir los ajustes de seguridad de Android**, configura un bloqueo de pantalla y vuelve a White Noise.
3. Activa el ajuste y luego elige un periodo de **Bloqueo automático** que te convenga.

Resultado esperado: cuando hayas estado fuera más tiempo que el periodo de Bloqueo automático, White Noise pide tu bloqueo de pantalla al volver. Un cambio rápido dentro de ese periodo puede abrir la aplicación sin pedirlo.

## Personas bloqueadas

Bloquear impide que una persona te escriba directamente. Los grupos compartidos siguen funcionando y el historial del grupo se queda en este dispositivo.

1. En **Personas bloqueadas**, toca **Personas bloqueadas**.
2. Toca a una persona y luego **Desbloquear**.

A veces White Noise guarda tu solicitud antes de poder confirmarla; repetir la misma acción la completa. Cuando la lista de bloqueos no está disponible, inténtalo más tarde. Un cambio fallido se puede reintentar.

## Mensajes temporales predeterminados

En **Privacidad de los mensajes**, **Mensajes temporales predeterminados** define cuánto tiempo permanecen los mensajes en los chats y grupos que inicia este perfil. Se aplica solo a las conversaciones nuevas, y puedes cambiarlo después en cada conversación.

> **Advertencia:** Los mensajes temporales limitan cuánto tiempo permanecen los mensajes en White Noise. Los destinatarios aún pueden conservar copias, por ejemplo con capturas de pantalla u otra cámara, y la caducidad no afecta a nada que ya se haya guardado.

## Diagnóstico

Compartir está desactivado hasta que lo elijas. Abre **Privacidad y seguridad** y, bajo el encabezado **Diagnóstico**, toca **Diagnóstico y mejoras**. El resumen de la fila muestra Activado, Uso, Registros o Desactivado. Ambos interruptores abarcan todos los perfiles de este dispositivo.

- **Compartir uso y telemetría** comparte el uso de funciones y el rendimiento de la aplicación, con un ID de sesión temporal y un ID de instalación que puedes restablecer. Nunca incluye ID de cuenta ni de grupo.
- **Compartir registros de diagnóstico de grupos** sube registros técnicos sobre grupos al recolector de auditoría de White Noise, gestionado por la Internet Privacy Foundation. Activarlo también puede subir registros que ya estén guardados en este dispositivo. Los registros pueden incluir ID de grupos y de mensajes, direcciones de relés, marcas de tiempo, referencias seudónimas de cuentas, un ID de instalación, el modelo del dispositivo y la versión de la aplicación. Nunca incluyen el contenido de los mensajes ni claves privadas.

Los servidores eliminan los registros de grupos a los 30 días, la telemetría a los 90 días y las analíticas a los 180 días.

Desactivar un interruptor deja de registrar y subir datos nuevos, aunque una subida que ya esté en curso puede terminar. No borra los registros que ya están en este dispositivo ni en los servidores. Para quitar las copias de este dispositivo, toca **Borrar registros de diagnóstico** en **Registros de diagnóstico almacenados** y confirma con **Borrar registros**. Esto elimina de forma permanente los registros de diagnóstico de todos los perfiles del dispositivo y deja tus opciones de compartir sin cambios.

La elección que haces durante la configuración se guarda sin una ventana emergente de confirmación. Consulta [Instala White Noise en Android](/docs/get-started/install/android).

## Relacionado

- [Copia de seguridad y recuperación de tu cuenta](/docs/using/recovery/android)
