# Invitaciones

**Resultado:** Ambas personas ven la conversación y pueden intercambiar mensajes.

**Requisitos previos:** White Noise instalado para ambas personas. Necesitas además la clave pública o el enlace de perfil de la otra persona; su código QR también sirve.

Tu clave pública se puede compartir sin riesgo. Mantén en secreto tu clave privada, también en las conversaciones sobre la resolución de problemas.

## Diagnosticar

1. Confirma la identidad. Compara el `npub` que escribiste con el que aparece en el perfil de la otra persona, usando un canal de confianza. Un solo carácter distinto indica otra cuenta. En iOS, **This invitation is paused until you confirm.** (esta invitación está en pausa hasta que confirmes) o **Inviting this contact is paused until you confirm.** (la invitación a este contacto está en pausa hasta que confirmes) significa que falta la clave de seguridad resistente a la computación cuántica del contacto o que ha cambiado. Habla con esa persona antes de confirmar; consulta [Advertencias sobre la clave de seguridad](/docs/using/groups/ios#security-key-warnings).
2. Pide al destinatario que abra White Noise y se mantenga conectado unos minutos. Una cuenta tiene que publicar el material de claves que otros necesitan antes de que nadie pueda invitarla.
3. Revisa los relés. Todas las personas de una conversación necesitan una forma compartida de intercambiar mensajes. Si alguno de los dos usa una lista de relés personalizada, asegúrate de que ambos pueden acceder al menos a un relé en común.
4. Revisa las listas de invitaciones de ambas personas antes de iniciar otra conversación. Usa una acción de reintento si White Noise la ofrece. En Android, una invitación que recibiste muestra **Aceptar** y **Rechazar**, o **Invitación pendiente**. Si dice **No se pudo comprobar la invitación**, toca **Reintentar**. Volver a empezar puede crear una conversación duplicada.
5. Si se trata de un agente, añade la clave pública del agente en Nuevo mensaje. Envía un mensaje de prueba breve desde la cuenta que autorizaste durante la configuración. Si el agente sigue en silencio, confirma que el conector está en ejecución y que tu cuenta está en su lista de remitentes permitidos.
6. En grupos de 150 miembros o más, Android avisa de que las invitaciones adicionales podrían no entregarse de forma fiable. Comprueba que el nuevo miembro ve el grupo antes de contar con ello.
7. Si te expulsaron de un grupo, pide a un administrador que te vuelva a añadir. Los mensajes enviados mientras estabas fuera quedan fuera de tu alcance.

## Resultado esperado

La conversación aparece para ambas personas y llega un mensaje de prueba.

## Escalado

Anota la versión de la app y la plataforma. Añade la hora de la invitación y cualquier etiqueta de error. Oculta las claves y los nombres de los contactos y sigue [Informar de un problema](/docs/troubleshooting/report-problem).
