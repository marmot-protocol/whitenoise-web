# Informar de un problema

Un buen informe describe qué ocurrió y dónde, y lo compara con lo que esperabas. Comparte el mínimo posible de datos de las conversaciones.

**La privacidad, primero.** Las capturas de pantalla y los registros pueden exponer los nombres y las claves de tus contactos. Los mensajes copiados exponen además sus palabras. Recorta u oculta los datos de otras personas y pídeles permiso antes de compartir cualquier cosa que hayan escrito. Los registros de diagnóstico de grupos son una opción independiente que hay que activar y que incluye identificadores de grupos y de mensajes. En iOS y Android, activar el uso compartido de registros envía automáticamente a IPF los registros que cumplen los requisitos. En macOS, al activar esta opción también se pueden enviar registros que ya estaban guardados en tu Mac.

## Dónde informar

En Android, abre **Configuración > Ayuda y soporte > Habla con el equipo de White Noise**, que aparece mientras hay un perfil activo. En iOS, abre **Configuración > Chatear con soporte**. En macOS, abre la configuración, ve a **Ayuda** y haz clic en **Iniciar chat** o **Abrir chat**. En Windows y Linux, abre **Settings > Help & about > Reach out to support**. Cualquiera de estas opciones abre la ayuda dentro de White Noise. Para un error reproducible, elige el proyecto afectado:

- [Incidencias de Android](https://github.com/marmot-protocol/whitenoise-android/issues)
- [Incidencias de iOS](https://github.com/marmot-protocol/whitenoise-ios/issues)
- [Incidencias de macOS](https://github.com/marmot-protocol/whitenoise-mac/issues)
- [Incidencias de Windows y Linux](https://github.com/marmot-protocol/whitenoise-linux/issues)
- [Incidencias del conector de agentes](https://github.com/marmot-protocol/mdk/issues)
- [Incidencias del sitio web](https://github.com/marmot-protocol/whitenoise-web/issues)

## Pantalla de informe de errores de Android

Abre **Configuración > Ayuda y soporte > Ayuda > Informar de un error**. Primero, White Noise muestra una pantalla de revisión que explica que no se adjunta nada: los mensajes, los archivos multimedia, los contactos, los datos del perfil, las claves y los registros se quedan fuera del formulario. Toca **Abrir GitHub** para abrir el formulario público de incidencias y revisa después todo lo que añadas. Si no hay ningún navegador disponible, vuelve a Ayuda o inténtalo de nuevo después de instalar uno.

## Antes de informar

Para los controles de registros de Windows y Linux y sus límites de privacidad, consulta [Registros locales y diagnósticos en Linux y Windows](/docs/settings/linux/diagnostics). Para macOS, consulta [Diagnósticos y registros locales de macOS](/docs/settings/macos/diagnostics).

1. Anota tu plataforma y tu dispositivo. Añade también tu versión de White Noise; [Compatibilidad](/docs/compatibility#find-your-version) explica dónde aparece.
2. Escribe los pasos que llevaron al problema y cuándo ocurrió. Copia también la etiqueta exacta del error, si apareció alguna.
3. Mantén separados dos tipos de estado. Un mensaje marcado como enviado en tu dispositivo tiene un estado local. No demuestra que el destinatario lo haya leído, así que confirma la recepción o la lectura preguntándoselo al destinatario por otro canal. En Android, **Detalles del mensaje** muestra **Recibido** solo en los mensajes que llegaron a tu dispositivo, no como acuse de recibo de los mensajes que enviaste.
4. Comprueba tu conexión con [Conexión](/docs/troubleshooting/connection). Un relé o una VPN pueden bloquear o retrasar el tráfico. Los proveedores de red pueden hacer lo mismo, y White Noise depende de todos ellos para la conectividad.
5. Si faltan notificaciones, confirma que el sistema operativo permite que White Noise te notifique y se ejecute en segundo plano. Trata una notificación como una comodidad; la entrega la confirma el destinatario.

## Conserva intactos los datos locales

Borrar el almacenamiento o restablecer la app puede eliminar el estado local del que dependen tus conversaciones, y reinstalar tiene el mismo efecto. Tu clave de identidad por sí sola no restaura el historial de conversaciones de MLS. Informa del problema antes de probar cualquiera de estos pasos.

## Problemas con agentes

Para un agente conectado, incluye el nombre del runtime (por ejemplo Hermes o Claude Code) y lo que respondió el agente. Añade los errores del conector sin el contenido privado. Las guías de los conectores están en el repositorio de MDK.

## Resultado esperado

Los responsables pueden reproducir o acotar el problema mientras tus conversaciones privadas siguen siendo privadas.
