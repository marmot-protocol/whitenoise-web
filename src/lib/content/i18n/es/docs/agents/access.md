# Acceso del agente

Un conector permite que un agente en tu Mac o computadora Linux lea y responda mensajes de White Noise. Planifica su acceso antes de aprobar la instalación.

**Qué cubre el cifrado.** Los mensajes están cifrados entre White Noise y el conector, así que los relés no pueden leerlos. Después, el conector descifra cada mensaje que recibe. A partir de ese momento, el entorno de ejecución de tu agente, su proveedor de modelos, sus herramientas y su configuración de registros manejan el contenido según sus propias políticas. Un modelo en la nube sigue siendo un modelo en la nube aunque lo uses a través de White Noise. Solo un modelo que se ejecuta en tu propia computadora mantiene la inferencia en local.

## Requisitos previos

- White Noise en tu móvil y la clave pública (`npub`) de tu cuenta
- Un entorno de ejecución del agente que funcione, con la sesión iniciada, en una computadora Mac o Linux. La compatibilidad con Windows no está confirmada.

## Configura el acceso

1. Da al prompt de configuración únicamente la `npub` de cada cuenta que deba poder enviar mensajes al agente. Mantén esta lista lo más corta posible.
2. Lee el plan de instalación que propone el agente. Comprueba qué archivos, directorios, cuentas y herramientas podrá usar, y en qué host se ejecuta.
3. Aprueba solo cuando ese alcance coincida con lo que quieres que haga el agente.
4. Trata los archivos adjuntos recibidos, los archivos de repositorios y las páginas web como datos no confiables. Las instrucciones que contengan pueden intentar manipular al agente.
5. Desde una cuenta autorizada, envía un mensaje de prueba inofensivo.

## Resultado esperado

El agente responde a la cuenta autorizada, y el alcance de sus herramientas coincide con lo que aprobaste. La guía del conector describe cómo se configuran los remitentes permitidos.

## Si el acceso parece incorrecto

Detén el conector antes de enviar solicitudes sensibles y luego revisa la configuración con la guía del entorno de ejecución. Consulta [Detener un agente](/docs/agents/stop).
