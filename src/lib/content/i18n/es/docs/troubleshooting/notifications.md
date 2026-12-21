# Notificaciones

**Resultado:** Los mensajes nuevos activan una alerta mientras White Noise se ejecuta en segundo plano.

Las notificaciones son solo alertas. Que falte una alerta no significa que un mensaje haya fallado, y una alerta no demuestra la entrega.

## Diagnosticar

1. Abre White Noise y busca el mensaje esperado. Si aparece, céntrate en los ajustes de alertas que se indican abajo. Si falta, revisa también la [entrega de mensajes](/docs/troubleshooting/delivery).
2. Asegúrate de que tu sistema operativo permite las notificaciones de White Noise. Este permiso se administra en los ajustes del sistema de tu dispositivo. En Android, **Configuración > Notificaciones > Entrega y batería** muestra **Permiso de notificaciones** como Permitido o Bloqueado en **Controles de Android**, y **Ajustes de notificaciones de Android** en la pantalla Notificaciones abre la página del sistema.
3. Comprueba las condiciones en segundo plano. El ahorro de batería, el ahorro de datos, los modos de concentración y las restricciones de apps en segundo plano pueden retrasar u ocultar las alertas. En Android, **Configuración > Notificaciones > Entrega y batería** muestra si las alertas llegan por **Push** o **Local**, y la **Política de batería** como Optimizada, Sin restricciones o Restringida.
4. Asegúrate de que el dispositivo se mantiene conectado en segundo plano. Las VPN y las redes restrictivas pueden bloquear los servicios de los que dependen las alertas.
5. Revisa los ajustes de silencio del chat (y los ajustes de menciones donde estén disponibles). Consulta Grupos para [Android](/docs/using/groups/android#notifications-and-disappearing-messages), [iOS](/docs/using/groups/ios#notifications-and-disappearing-messages), [macOS](/docs/using/groups/macos) o [Linux](/docs/using/groups/linux).
6. Revisa las opciones de entrega para [Android](/docs/using/notifications/android), [iOS](/docs/using/notifications/ios) o [Linux](/docs/using/notifications/linux). Las notificaciones push del teléfono tienen sus propios flujos de datos, descritos en la [política de privacidad](/privacy). Para macOS, consulta [Notificaciones](/docs/using/notifications/macos).
7. Conserva tu instalación. Reinstalar para arreglar las alertas puede eliminar las conversaciones guardadas en el dispositivo.

## Resultado esperado

Con la app en segundo plano, un mensaje de prueba de un contacto produce una alerta, y el mensaje está ahí cuando abres la app.

## Escalado

Informa de la versión de la app, la plataforma, la versión del sistema operativo y los ajustes que cambiaste. Oculta las vistas previas de mensajes y los nombres de los contactos en las capturas de pantalla.
