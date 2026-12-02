# Diagnósticos y registros locales de Linux

Linux tiene un interruptor para compartir diagnósticos y un registrador de auditoría independiente. Ambos están desactivados hasta que los actives. Activar uno no equivale a activar el otro.

El texto sigue el [código fuente de Linux revisado](/docs/compatibility#linux). Las capturas de pantalla muestran `v2026.10.6-build.1` con datos sintéticos sin conexión. Los controles pueden ser distintos; no se han verificado la mensajería entre clientes ni la recuperación completa. Los controles de Linux y la información de conservación de datos difieren de las guías de Android e iOS.

## Compartir uso y diagnósticos

Abre **Settings > Advanced > Privacy** (Configuración > Avanzado > Privacidad) y busca **Share usage and diagnostics** (Compartir uso y diagnósticos).

Cuando está activado, comparte tiempos de rendimiento agregados y diagnósticos de relays. La información que se muestra enumera:

- Un identificador de instalación aleatorio que se usa hasta que desactives el uso compartido.
- Detalles de la app y del dispositivo, incluidas la versión de la app y la información del sistema operativo.
- Etiquetas de relays.

El recolector también recibe tu dirección IP. El contenido de los mensajes y los identificadores de cuenta o de grupo quedan excluidos de este flujo de diagnósticos. La exportación de eventos de uso no está configurada en el código fuente revisado; el nombre del interruptor no debe interpretarse como una promesa de que se recopile todo tipo de analítica de producto.

El recolector de métricas predeterminado es `https://otlp.ipf.dev/v1/metrics`. Una configuración `observability.toml` personalizada puede cambiar el destino. El código fuente de Linux revisado no verifica su política de conservación, así que los periodos de conservación de las guías móviles no garantizan nada sobre la conservación en Linux.

Desactiva el interruptor para detener los futuros envíos de diagnósticos. Los datos ya enviados no se pueden recuperar. Si falla el cambio del ajuste, la app muestra **Couldn't change diagnostics sharing. Please try again.** Un cambio fallido no confirma que el uso compartido esté activado.

## Registrar e inspeccionar los registros de auditoría

Abre **Settings > Advanced > Audit logs**. Activa **Audit logs** solo si necesitas registrar la actividad de diagnóstico de los grupos. La página describe los identificadores como cifrados con hash; el hash por sí solo no hace que un registro sea seguro para publicarlo.

Elige **Refresh** para recargar **Audit log files**. Cada fila muestra un nombre de archivo, un tamaño y, cuando está disponible, la hora de modificación. Una lista vacía dice **No audit log files.**

La página ofrece un interruptor de registro y la eliminación de archivos, no los controles **Export Latest Audit Log** ni **Share group diagnostic logs** de los móviles. Desactivar el uso compartido de métricas no desactiva este registrador.

El cliente también configura un servicio de seguimiento de auditoría en `https://goggles.ipf.dev/api/v1/audit-logs/`, salvo que se configure otro. La interfaz revisada no confirma el comportamiento de envío ni la política de conservación de ese servicio. No des por hecho que la presencia de una lista de registros locales significa que los registros nunca se pueden transmitir, ni apliques a los registros de auditoría las exclusiones de identificadores del flujo de métricas.

<figure><a href="/docs/linux/audit-logs.svg"><img src="/docs/linux/audit-logs.svg" alt="Pestaña Audit logs con el registro desactivado, Refresh y una lista vacía de archivos de registro." loading="lazy" width="1036" height="340" /></a><figcaption class="type-small">El registro de auditoría es independiente del uso compartido de diagnósticos. Esta cuenta aislada no tiene archivos de auditoría registrados. Selecciona la imagen para ampliarla.</figcaption></figure>

## Eliminar un registro

> **Antes de eliminar:** Eliminar borra de forma permanente el archivo local seleccionado. Consérvalo si el soporte lo necesita. Eliminar un archivo local no recupera ninguna copia que ya se haya compartido en otro lugar.

1. En **Audit log files**, elige **Delete** junto al archivo.
2. Comprueba de nuevo el nombre del archivo y elige **Confirm delete**.
3. Lee el estado resultante. Si se estaba registrando en ese archivo, White Noise inicia un archivo nuevo y el registro continúa.

Desactiva también **Audit logs** si quieres que el registro se detenga. Después se puede actualizar la lista de archivos sin volver a activar el registro.

## Reunir un informe de problema útil

Empieza por la versión de la app en **Settings > About**, tu formato de paquete (AppImage, Flatpak o tarball), la distribución de Linux y una breve descripción de lo que hiciste. Incluye el texto del error y si la cuenta usa una clave local o un firmante remoto. Para los problemas de conexión, anota el número de relays conectados en **Network & relays**.

**Advanced > Developer > Developer mode** añade **Debug** y herramientas de inspección de paquetes de claves. Las pantallas técnicas pueden exponer información de cuentas y de grupos. Revisa las capturas de pantalla y los registros antes de enviarlos; nunca incluyas un nsec, la contraseña de la bóveda, el secreto de emparejamiento del firmante ni la contraseña de una copia de seguridad.

En estas guías no hay un procedimiento verificado de exportación de registros de Linux de extremo a extremo. Pregunta al soporte qué archivo necesita y cómo enviarlo antes de copiar archivos de las carpetas de la app. Consulta [Informar de un problema](/docs/troubleshooting/report-problem) y la [política de privacidad](/privacy).
