# Recuperar un agente

Cuando un agente deja de responder o falla a mitad de una tarea, puede que una acción ya se haya ejecutado. Averigua qué pasó antes de reintentar.

**Antes de reintentar.** Repetir una solicitud puede repetir sus efectos, como un segundo commit, mensaje o compra. Confirma primero el resultado del primer intento.

## Diagnostica

1. Guarda la solicitud exacta que enviaste, la hora y cualquier error que mostró el agente o el conector.
2. Separa el estado de White Noise de la actividad del agente. Un mensaje enviado en tu móvil muestra el estado local, no que el conector lo haya recibido.
3. En la computadora, comprueba que el entorno de ejecución del agente esté en marcha y siga con la sesión iniciada.
4. Si usas Hermes u OpenClaw, confirma que la puerta de enlace se reinició como indica la guía tras la instalación o los cambios.
5. Comprueba directamente los efectos externos: los archivos del proyecto, el repositorio o el servicio que usaba el agente.
6. Revisa tu red. Un relé, una VPN o un proveedor pueden bloquear o retrasar el tráfico.

## Reintenta con seguridad

1. Anota qué se completó y qué no.
2. Envía un mensaje de prueba inofensivo y espera una respuesta. Consulta [Enrutamiento del agente](/docs/agents/routing).
3. Pide solo los pasos que faltan e indica lo que ya está hecho.

## Resultado esperado

El agente responde al mensaje de prueba y el trabajo restante termina sin duplicados.

## Escala el problema

Si el conector sigue fallando, sigue la solución de problemas de la guía del entorno de ejecución en el repositorio de MDK. Evita reinstalar o borrar el estado como primer paso. Informa del problema con los errores que guardaste y sin contenido privado.
