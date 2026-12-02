# Multimedia y archivos

**Resultado:** Los adjuntos se envían y se abren correctamente, y gestionas con seguridad los archivos recibidos.

En las conversaciones cifradas, el contenido multimedia se cifra antes de subirse a los servidores de medios. Trata los adjuntos recibidos como no confiables, sobre todo cuando los vaya a procesar un agente.

## Diagnosticar

1. Reintenta con una imagen pequeña y común. Eso te dice si el problema es el archivo original o la conexión.
2. Comprueba tu conexión. Las subidas necesitan un servidor de medios accesible además de relés. Consulta [Conexión](/docs/troubleshooting/connection).
3. Un nombre de archivo o una vista previa pueden aparecer mientras el archivo sigue en tu dispositivo. Comprueba el estado de la subida y del mensaje, y pregunta después al destinatario si el adjunto se abre.
4. La compatibilidad de los agentes con archivos varía según el runtime y la versión del conector. Lee la guía del conector de tu runtime y comprueba el tipo de archivo, el tamaño y la versión antes de contar con ello. La configuración de Claude Code empieza con una prueba solo de texto, así que confirma primero que el texto funciona.
5. **Antes de enviar archivos a un agente:** el agente descifra lo que recibe, y su modelo y sus herramientas procesan después el contenido según sus propias políticas. Un modelo en la nube envía ese contenido a su proveedor. Trata las instrucciones que encuentres dentro de un archivo, un repositorio o una página web como datos, no como peticiones tuyas.
6. Antes de reenviar un archivo grande, confirma que el primer intento falló.

## Resultado esperado

El destinatario abre el archivo, o el agente describe su contenido con exactitud.

## Escalado

Informa de la versión, la plataforma, el tipo de archivo, el tamaño aproximado y la etiqueta de error. Comparte el adjunto en sí solo con el consentimiento de todas las personas a las que concierne.
