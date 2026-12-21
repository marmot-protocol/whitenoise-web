# Diagnósticos y registros locales de macOS

White Noise para macOS ofrece dos ajustes opcionales para compartir datos. Ambos se aplican a todas las cuentas de este Mac. Los datos se suben solo después de que actives la opción correspondiente. También puedes elegir cuánto tiempo conservar los registros en el Mac, borrarlos y exportar los registros de auditoría. Consulta la [política de privacidad](/privacy).

Esta guía se basa en el [código fuente de macOS revisado](/docs/compatibility#macos).

Al llegar a los chats por primera vez, aparece **Ayuda a mejorar White Noise** con esos mismos dos ajustes. Ambos están desactivados al principio. Si cierras la ventana sin activar ninguno, ambos quedan registrados como desactivados. Puedes cambiarlos más adelante.

<figure><a href="/docs/macos/diagnostics-consent.svg"><img src="/docs/macos/diagnostics-consent.svg" alt="Panel Ayuda a mejorar White Noise en White Noise para macOS con ambos interruptores opcionales para compartir desactivados." loading="lazy" width="1040" height="700" /></a><figcaption class="type-small">El panel inicial Ayuda a mejorar White Noise con ambas opciones para compartir desactivadas de forma predeterminada. Selecciona la imagen para ampliarla.</figcaption></figure>

## Abre los controles

Abre Configuración y luego **Privacidad y seguridad**. Los ajustes para compartir datos están en **Diagnóstico y mejoras**.

## Qué comparte cada ajuste

| Ajuste | Qué se sube |
|---|---|
| Compartir uso y telemetría | Recuentos de uso de funciones y métricas de rendimiento de la app. Los datos de uso se asocian a identificadores de sesión temporales y la telemetría usa un identificador de instalación que puedes restablecer. Ninguno incluye identificadores de cuenta ni de grupo. |
| Compartir registros de diagnóstico de grupos | Registros técnicos con identificadores de grupos y mensajes, marcas de tiempo y cambios de miembros. Los miembros se identifican solo con referencias generadas mediante hash. Estos registros nunca contienen el contenido de los mensajes, nombres de perfiles o grupos ni claves privadas. |

> **Antes de activar el uso compartido de registros**, ten en cuenta que también se pueden subir los registros ya guardados en este Mac.

Cuando compartes datos de uso, **Uso** y **Telemetría** indican si se pueden enviar datos de cada tipo. Por ejemplo, pueden indicar **Listo para compartir** o **No configurado**.

Los servidores de White Noise borran los registros de diagnóstico de grupos después de 30 días, la telemetría después de 90 días y los datos de análisis del producto después de 180 días. Al desactivar el uso compartido se dejan de registrar datos nuevos y se detienen las nuevas subidas automáticas. Si ya se está subiendo un lote, es posible que termine de subirse. Los datos ya guardados en este Mac o en los servidores se conservan.

## Registros guardados

**Registros de diagnóstico almacenados** muestra cuánto espacio ocupan los registros **En este Mac** o indica **No hay registros almacenados en este Mac**.

- **Subir ahora** envía los registros guardados sin esperar a la siguiente subida automática.
- **Borrar registros…** abre la confirmación **¿Borrar los registros de diagnóstico?** Haz clic en **Borrar registros** para eliminar permanentemente de este Mac toda la actividad de diagnóstico registrada. Tus ajustes para compartir datos se conservan y las copias ya subidas permanecen en los servidores.

En **Conservación de registros**, **Conservar registros durante** define cuántos días se guardan en este Mac y **Límite de almacenamiento por cuenta** fija cuánto espacio pueden ocupar. Los registros se borran automáticamente cuando superan ese plazo. Si se supera el límite de almacenamiento, primero se borran los registros más antiguos que ya se enviaron o que no tienen un destino de envío. Los registros pendientes de envío se conservan hasta que alcancen el límite de antigüedad.

## Exporta registros de auditoría

1. Abre Configuración, entra en **Herramientas de desarrollador** y activa **Modo desarrollador**.
2. En **Archivos de registro de auditoría**, haz clic en **Exportar…** junto a un archivo y elige dónde guardarlo.

Los registros pueden incluir identificadores de grupos y mensajes. Revisa lo que has exportado antes de enviarlo y compártelo solo con alguien de confianza.

## Otras herramientas

Con **Modo desarrollador** activado, **Herramientas de desarrollador** también muestra dónde guarda White Noise sus datos en este Mac, con la opción **Mostrar en el Finder** y las páginas **Paquetes de llaves** y **Grupos en cuarentena**. **Paquetes de llaves** muestra los paquetes de claves activos en **Actual en este Mac**, **Otros KeyPackages en relays** (etiquetados como **Cuánticamente seguro** o **Clásico**) e **Historial de eventos en relés**, con **Actualizar** para consultar tus relés. Un grupo queda en cuarentena cuando White Noise no puede cargar de forma segura su estado de cifrado guardado en este Mac. **Reintentar recuperación** vuelve a intentarlo sin borrar el historial ni volver a unirse al grupo.

## Reporta un problema

En Configuración, abre **Ayuda** y haz clic en **Iniciar chat** o **Abrir chat** para hacer una pregunta o reportar un problema. Describe lo que ocurrió antes de enviar registros. Consulta [Reportar un problema](/docs/troubleshooting/report-problem).
