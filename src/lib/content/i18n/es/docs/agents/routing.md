# Enrutamiento del agente

Antes de pedirle a un agente que cambie archivos o actúe por ti, confirma adónde van tus mensajes. Un directorio de proyecto o una cuenta equivocados pueden enviar el trabajo al lugar incorrecto.

## Requisitos previos

- Un conector instalado y aprobado para tu cuenta
- La clave pública del agente, añadida mediante Nuevo mensaje en White Noise

## Comprueba la ruta

1. Abre la conversación con el agente desde la cuenta que autorizaste durante la configuración.
2. Elige la ubicación de trabajo. Con Codex, envía un mensaje que contenga la ruta del directorio, como `/path/to/project`. Con Claude Code, elige un directorio de proyecto de confianza dentro de tu carpeta personal. Con OpenCode, elige el directorio del proyecto que quieres que use. Los demás entornos de ejecución siguen su propia guía.
3. Envía una solicitud de ida y vuelta inofensiva, como preguntar qué entorno de ejecución y qué directorio está usando. La configuración de Claude Code pide un mensaje de prueba solo de texto.
4. Compara la respuesta con lo que esperas: entorno de ejecución, computadora, conversación y proyecto.
5. Repite la comprobación después de cambiar el directorio, la conversación, la cuenta o los ajustes del conector.

## Resultado esperado

El agente responde en la misma conversación e indica el entorno de ejecución y el proyecto que elegiste.

## Si la ruta es incorrecta

- Deja de enviar solicitudes de tareas hasta que la ruta esté corregida.
- Mantén separados cada conversación y cada proyecto. Reutilizar el entorno de otro grupo como solución provisional puede exponer los archivos o el contexto de ese grupo a las personas equivocadas.
- Vuelve a comprobar la configuración con la guía del entorno de ejecución en el repositorio de MDK.
- Si las respuestas nunca llegan, sigue [Recuperar un agente](/docs/agents/recovery).
