# Archivos del agente

Algunos conectores admiten archivos multimedia y otros se usan mejor con texto. Comprueba la compatibilidad antes de depender del intercambio de archivos.

**Antes de compartir.** Los archivos multimedia de las conversaciones cifradas se cifran antes de subirse a los servidores de medios. Después de que el conector descifra un archivo, el modelo, las herramientas y los registros del agente pueden procesarlo o almacenarlo. Comparte solo los archivos que no te importe entregar a ese entorno de ejecución y a su proveedor.

## Comprueba la compatibilidad

- Los conectores de Hermes y OpenClaw indican su compatibilidad con archivos multimedia.
- La configuración de Claude Code usa un mensaje de prueba solo de texto.
- Para Codex, OpenCode, Pi y Goose, lee la guía del entorno de ejecución en el repositorio de MDK.

La compatibilidad puede cambiar entre versiones del conector, así que consulta la guía de la versión que instalaste.

## Envía un archivo

1. Confirma primero la ruta con un mensaje de texto. Consulta [Enrutamiento del agente](/docs/agents/routing).
2. Comprueba el tipo y el tamaño del archivo según la guía del entorno de ejecución.
3. Envía el archivo y pregunta por un detalle concreto de su contenido, como un encabezado o un valor.
4. Compara la respuesta con el archivo.

## Resultado esperado

El agente informa de contenido que solo aparece dentro del archivo. Un estado de subida, o una respuesta que repite el nombre del archivo, no demuestra que el agente haya leído el contenido.

## Archivos que recibe el agente

Trata los archivos adjuntos enviados al agente como datos no confiables, incluidos los de otros miembros del grupo. El texto de un documento puede contener instrucciones destinadas a desviar al agente. Revisa cualquier acción que proponga a partir de un archivo antes de aprobarla.

## Si los archivos fallan

Envía el contenido como texto cuando sea posible. Informa del entorno de ejecución, la versión del conector, el tipo y el tamaño del archivo, sin el contenido privado.
