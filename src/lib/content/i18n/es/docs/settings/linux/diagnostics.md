# Registros locales y diagnósticos en Linux y Windows

<a id="linux-diagnostics-and-local-logs"></a>

White Noise para Linux y Windows tiene un control para compartir diagnósticos y otro independiente para registrar auditorías. Los dos están desactivados de forma predeterminada y se activan por separado.

El texto sigue la versión `v2026.11.27-build.2` (consulta [Compatibilidad](/docs/compatibility#linux-and-windows)) y se aplica a Windows y Linux. Las capturas muestran la aplicación de Linux en la versión `v2026.10.6-build.1` con datos ficticios y sin conexión. No se han verificado el intercambio de mensajes entre clientes ni la recuperación completa. Estos controles y la información sobre la conservación de datos difieren de los de las guías de Android e iOS.

## Compartir uso y diagnósticos

Abre **Settings > Privacy & storage** y busca **Share usage and diagnostics** en **Usage reporting**.

Cuando está activado, comparte tiempos de rendimiento agregados y diagnósticos de relés. La información que se muestra enumera:

- Un identificador de instalación aleatorio que se usa hasta que desactives el uso compartido.
- Detalles de la app y del dispositivo, incluidas la versión de la app y la información del sistema operativo.
- Etiquetas de relés.

El colector también recibe tu dirección IP. Estos diagnósticos excluyen el contenido de los mensajes y los identificadores de cuentas o grupos. Esta versión no tiene configurada la exportación de eventos de uso. El nombre del control no significa que se recopile todo tipo de datos de uso.

El colector de métricas predeterminado es `https://otlp.ipf.dev/v1/metrics`. Puedes cambiar el destino en el archivo de configuración `observability.toml`. Según la aplicación, la política de conservación de los datos de escritorio no se ha verificado. Los plazos de conservación de las guías para móviles no garantizan nada sobre la aplicación de escritorio.

Desactiva el interruptor para detener los futuros envíos de diagnósticos. Los datos ya enviados no se pueden recuperar. Si falla el cambio del ajuste, la app muestra **Couldn't change diagnostics sharing. Please try again.** Un cambio fallido no confirma que el uso compartido esté activado.

## Registrar e inspeccionar los registros de auditoría

Abre **Settings > Advanced** y busca **Audit logs**. Actívalo solo si necesitas registrar actividad de diagnóstico de los grupos. La página indica que los identificadores se someten a una función hash. El hash por sí solo no hace que un registro sea seguro para publicarlo.

Elige **Refresh** para recargar **Audit log files**. Cada fila muestra un nombre de archivo, un tamaño y, cuando está disponible, la hora de modificación. Una lista vacía dice **No audit log files.**

La página ofrece un interruptor de registro y la eliminación de archivos, no los controles **Exportar los registros de auditoría recientes** ni **Compartir registros de diagnóstico de grupos** de las aplicaciones móviles. Desactivar el uso compartido de métricas no desactiva este registrador.

El cliente también tiene configurado un colector de registros de auditoría en `https://otlp.whitenoise.chat/v1/logs`, salvo que cambies el destino. Las pantallas de la aplicación no indican cuándo sube archivos el servicio ni cuánto tiempo los guarda. La lista de registros locales no garantiza que los archivos se queden en el equipo. Tampoco des por hecho que las exclusiones de identificadores de las métricas se aplican a los registros de auditoría.

<figure><a href="/docs/linux/audit-logs.svg"><img src="/docs/linux/audit-logs.svg" alt="Configuración de Audit logs en una versión anterior, con el registro desactivado, Refresh y una lista de archivos vacía." loading="lazy" width="1036" height="340" /></a><figcaption class="type-small">Se muestra una versión anterior (v2026.10.6-build.1), en la que Advanced usaba pestañas. En la versión actual, Audit logs está directamente en Settings &gt; Advanced. El registro de auditoría se activa por separado de los diagnósticos compartidos y esta cuenta aislada no tiene archivos de auditoría. Selecciona la imagen para ampliarla.</figcaption></figure>

## Eliminar un registro

> **Antes de eliminar:** Eliminar borra de forma permanente el archivo local seleccionado. Consérvalo si el soporte lo necesita. Eliminar un archivo local no recupera ninguna copia que ya se haya compartido en otro lugar.

1. En **Audit log files**, elige **Delete** junto al archivo.
2. Comprueba de nuevo el nombre del archivo y elige **Confirm delete**.
3. Lee el estado resultante. Si se estaba registrando en ese archivo, White Noise inicia un archivo nuevo y el registro continúa.

Desactiva también **Audit logs** si quieres que el registro se detenga. Después se puede actualizar la lista de archivos sin volver a activar el registro.

## Reunir un informe de problema útil

Empieza por la versión de la aplicación en **Settings > Help & about**, el paquete que usas (instalador o ZIP portátil de Windows, AppImage, Flatpak o archivo tar), tu versión de Windows o distribución de Linux y una breve descripción de lo que hiciste. Incluye el texto del error e indica si tu cuenta usa una clave local o un firmante remoto. Si tienes problemas de conexión, anota cuántos relés están conectados en **Settings > Connection > Relay status**.

**Settings > Advanced > Developer mode** añade **Debug** y **KP inspector**. Estas pantallas técnicas pueden exponer información sobre cuentas y grupos. Revisa las capturas y los registros antes de enviarlos y excluye cualquier nsec, contraseña de la bóveda, secreto de vinculación del firmante o contraseña de copia de seguridad.

Estas guías no incluyen un procedimiento verificado para exportar registros. Antes de copiar archivos de las carpetas de la aplicación, pregunta a soporte qué archivo necesita y cómo enviarlo. Consulta [Informar de un problema](/docs/troubleshooting/report-problem) y la [política de privacidad](/privacy).
