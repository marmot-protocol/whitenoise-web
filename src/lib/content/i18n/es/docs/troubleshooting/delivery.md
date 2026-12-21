# Entrega de mensajes

**Resultado:** Puedes seguir el recorrido de un mensaje desde tu dispositivo hasta su destinatario y encontrar el punto en el que se detuvo.

El estado en tu dispositivo solo registra el progreso local del envío. Solo el destinatario puede confirmar que el mensaje se obtuvo y se descifró, y lo mismo ocurre con saber si lo leyó.

En Android, tus propios mensajes muestran **Enviando…**, **Enviado** o **Falló**, y un mensaje cuya publicación White Noise no pudo confirmar muestra **Entrega no confirmada**. **Recibido** aparece en los mensajes de otras personas: significa que el mensaje llegó y se descifró en tu dispositivo. No es un acuse de recibo de los mensajes que envías. **Detalles del mensaje** muestra el estado, las horas y el remitente de un mensaje.

## Diagnosticar

1. Comprueba el estado en tu dispositivo. Si un mensaje se queda en **Enviando…** (Android) o **Envío…** (iOS), suele haber un problema de conexión o de relés. Consulta primero [Conexión](/docs/troubleshooting/connection). En iOS, si aparece **No se puede usar ninguno de los relays de este chat, así que no se envió nada.**, abre la información del chat y revisa **Relés**.
2. Un mensaje fallido ofrece **Descartar mensaje fallido**, que lo quita del chat. Si no, pregunta al destinatario si llegó, en la conversación o por otro canal de confianza. La entrega se retrasa mientras un participante está sin conexión o mientras los participantes no tienen un relé al que todos puedan acceder.
3. Antes de reenviar, averigua si llegó el original, ya que los duplicados saturan un grupo y pueden hacer que un agente repita una acción. Conserva el texto exacto del mensaje junto con su etiqueta de error.
4. Confirma que el destinatario sigue siendo miembro del grupo. Cuando una expulsión surte efecto, el miembro expulsado pierde la capacidad de descifrar los mensajes nuevos.
5. Si se trata de un agente, envía una ida y vuelta inofensiva, como pedirle que responda con una palabra fija. Comprueba que la respuesta viene del runtime y la cuenta esperados, y que coincide con el grupo y el proyecto esperados. Da a cada entorno su propio grupo exclusivo.
6. Si una tarea de un agente puede haberse ejecutado a medias, comprueba sus resultados externos antes de pedirle que lo intente de nuevo. Mira los archivos modificados y los commits, además de cualquier servicio que la tarea haya tocado.

## Resultado esperado

El destinatario confirma la recepción, o has identificado al participante o al relé que no logra conectarse.

## Escalado

Anota la versión y la plataforma. Añade marcas de tiempo y etiquetas de error y sigue [Informar de un problema](/docs/troubleshooting/report-problem).

**Antes de compartir registros:** los registros de diagnóstico de grupos son opcionales e incluyen identificadores de grupos y de mensajes. En iOS, Android y macOS, activar el uso compartido de registros envía automáticamente los registros que cumplen los requisitos a la Internet Privacy Foundation. En Android y macOS, el interruptor es **Compartir registros de diagnóstico de grupos**. Abarca todos los perfiles del dispositivo, y también pueden enviarse los registros que ya estén guardados. Pide el consentimiento de los demás participantes antes de compartir registros o capturas de pantalla que los revelen.
