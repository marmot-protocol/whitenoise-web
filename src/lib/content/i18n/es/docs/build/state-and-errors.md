# Estado y errores

Un cliente de Marmot guarda estado local para que las conversaciones puedan continuar después de un reinicio. Ese estado contiene los datos del grupo MLS que tu cliente necesita para descifrar y enviar mensajes, así que trátalo con cuidado cuando algo falle.

## Qué significa el estado local

- La clave de identidad identifica la cuenta. Por sí sola no puede restaurar el historial de mensajes ni el estado del grupo MLS.
- Borrar el almacenamiento o reinstalar puede eliminar de forma permanente las conversaciones de ese dispositivo. No uses ninguna de las dos cosas como primer paso de solución de problemas.
- Los cambios de grupo pueden llegar desordenados. Procésalos con las operaciones de grupo y de mensajes de la biblioteca para que tu estado siga siendo coherente con el de los demás miembros.

## Sigue los estados por separado

Muestra el estado de envío local y el estado del destinatario como dos cosas distintas. Cuando un relé acepta un evento, eso demuestra que tu cliente lo publicó. No demuestra que el destinatario lo haya recibido, descifrado o leído. Las notificaciones push dependen de los permisos del sistema y de las condiciones en segundo plano, así que tampoco pueden demostrar la entrega.

## Diagnosticar un error

1. Antes de cambiar nada, guarda la solicitud exacta, el texto del error y la versión y el commit de la biblioteca.
2. Determina qué capa falló: identidad, invitación, procesamiento de grupo, almacenamiento o transporte.
3. En los errores de transporte, comprueba si se puede llegar a los relés. Los relés, las VPN y los proveedores de red pueden bloquear el tráfico.
4. Si no estás seguro de que algo haya llegado a la red, como un mensaje o un cambio de grupo, confírmalo primero. Revisa los relés o pregunta al destinatario.
5. Reintenta solo cuando sepas que el intento anterior falló. Los envíos duplicados a ciegas pueden causar mensajes repetidos o cambios de grupo en conflicto.

## Registros y capturas de pantalla

Los registros pueden contener identificadores y contenido de otras personas. Antes de compartir un registro, oculta las claves de otras personas, los identificadores de grupos y mensajes, y el texto de los mensajes. No incluyas nunca claves privadas.

## Escalado

Si el estado sigue pareciendo incoherente, abre una incidencia en el repositorio de la biblioteca con los datos que guardaste. Consulta a los responsables antes de borrar cualquier dato local.
