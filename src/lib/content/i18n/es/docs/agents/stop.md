# Detener un agente

Hay tres vías distintas, y cada una cambia algo diferente. Elige la que se ajuste a tu objetivo, o combínalas.

- **Pausar** detiene el conector. El agente conserva su pertenencia a los grupos y sus credenciales.
- **Quitar de los grupos** termina el acceso del agente a los mensajes nuevos de esos grupos.
- **Revocar el acceso** retira el conector y las credenciales que usa.

## Pausa el agente

1. Detén el conector o la puerta de enlace en la computadora con el método de arranque que anotaste, como su sesión de terminal o el administrador de servicios.
2. Envía un mensaje de prueba inofensivo en un grupo al que pertenezca el agente.

**Resultado esperado:** el conector detenido no envía ninguna respuesta. La pertenencia a los grupos y las credenciales se mantienen, así que puedes volver a iniciar el conector más tarde. Si siguen llegando respuestas, puede que haya otra instancia en ejecución con la misma identidad. Busca una en tus otras computadoras y procesos y consulta después [Problemas de conexión](/docs/troubleshooting/connection).

## Quítalo de los grupos

1. Quita al agente de cada grupo que quieras que abandone. Los administradores del grupo pueden quitarlo directamente; en cualquier otro grupo, pídeselo a uno de sus administradores.
2. Deja de iniciar conversaciones nuevas con la clave pública del agente.

**Resultado esperado:** una vez que la eliminación surte efecto, el agente pierde el acceso a los mensajes nuevos de esos grupos. La eliminación se aplica solo a los mensajes enviados a partir de ese momento. Todo lo que el agente ya recibió se queda con él, igual que lo que guardó o registró. Los cambios que ya hizo en archivos y repositorios también permanecen, y lo mismo ocurre con sus acciones en servicios externos.

## Revoca el acceso

1. Usa tu plan de instalación guardado para desactivar la entrada de arranque del conector y eliminar su integración instalada. Para los pasos de eliminación específicos de cada instalación, consulta a quien la instaló o al responsable del entorno de ejecución.
2. Revisa las claves de API y las cuentas que el entorno de ejecución usa con proveedores de modelos y herramientas. Detener el conector las deja intactas, así que revócalas o rótalas en cada proveedor según haga falta.
3. Revisa los registros y los datos almacenados del entorno de ejecución. Borra lo que quieras eliminar, siguiendo los propios ajustes del entorno.

**Resultado esperado:** el conector queda desinstalado de esa computadora y solo siguen activas las credenciales que decidiste conservar.

## Limpia los efectos

Revisa el trabajo reciente del agente. Revierte sus cambios o contacta directamente con los servicios afectados.

## Si sospechas que hubo una vulneración

Detén primero el conector y luego revoca las credenciales. Avisa a los miembros del grupo afectados por otro canal de confianza. Para escalar el problema, sigue [Informar de un problema](/docs/troubleshooting/report-problem).
