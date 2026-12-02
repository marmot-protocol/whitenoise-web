# Contribuir

El trabajo de Marmot se reparte en varios repositorios públicos. Elige el que corresponda a tu cambio y lee primero su README para ver las notas de compilación y contribución.

| Área | Repositorio |
|---|---|
| Especificación del protocolo | [marmot-protocol/marmot](https://github.com/marmot-protocol/marmot) |
| MDK en Rust e integraciones de agentes | [marmot-protocol/mdk](https://github.com/marmot-protocol/mdk) |
| Biblioteca de TypeScript | [marmot-protocol/marmot-ts](https://github.com/marmot-protocol/marmot-ts) |
| Contenido del sitio web | [marmot-protocol/whitenoise-web](https://github.com/marmot-protocol/whitenoise-web) |

Si encuentras un problema al usar la app, empieza por [Informar de un problema](/docs/troubleshooting/report-problem).

## Antes de compartir nada

Las incidencias (issues) son públicas. Elimina estos datos antes de publicar:

- Claves privadas y tokens
- Claves públicas de otras personas
- Identificadores de grupos y mensajes, y el texto de los mensajes
- Capturas de pantalla que muestren conversaciones de otras personas

Si crees que has encontrado una vulnerabilidad de seguridad, busca una política de seguridad en el repositorio antes de publicar cualquier detalle.

## Cómo redactar un informe útil

1. Indica el repositorio y el SHA completo del commit.
2. Incluye la versión de tu toolchain y tu sistema operativo, junto con el comando exacto que ejecutaste y su salida completa.
3. Describe lo que esperabas y, después, lo que ocurrió en su lugar.
4. Anota cualquier efecto externo, como mensajes que puede que ya se hayan enviado.

## Cambiar código o documentación

- Mantén cada cambio centrado en un solo problema.
- Informa solo de los resultados que hayas visto tú mismo. Si solo ejecutaste un grupo acotado de pruebas, indícalo así y enuméralo aparte de los resultados de la suite completa o de dispositivos.
- En la documentación, enlaza a la fuente pública de cada afirmación e indica qué sigue sin probarse.

## Resultado esperado

Los responsables pueden reproducir el problema usando solo los datos públicos de tu informe.
