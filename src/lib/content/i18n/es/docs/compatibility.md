# Compatibilidad

En esta página se indican las versiones y el código fuente con los que se comprobaron estas guías. Las demás guías enlazan aquí para reunir los detalles de las versiones en un solo lugar. Consulta [Descargar](/download) para los paquetes de iPhone, Android, Windows y Linux.

## Versiones de referencia por plataforma

### iPhone

Requiere iOS 18 o posterior. Consíguela en la App Store; consulta [Descargar](/download).

- Versión de la App Store: versión 2026.11.16, publicada el 18 de noviembre de 2026. La ficha de la App Store no muestra el número de compilación. La etiqueta más reciente de la 2026.11.16 es la compilación 52, `v2026.11.16-build.52`.
- Código fuente revisado: versión 2026.11.16, compilación 52, commit `c2ee45e980f71f175abba1948022163a9bc11cf1`, comprobado el 17 de noviembre de 2026. Tras la etiqueta de la compilación 52 añade una corrección del desplazamiento en las conversaciones fijadas y cambios en las pruebas; ninguno de ellos modifica las guías.
- Imágenes de la compilación actual: el campo de mensaje, los emojis personalizados, los stickers, los controles de dictado, Apariencia, Uso de datos y los diagnósticos se capturaron desde una compilación local Debug-Production sin modificar de ese código fuente. Muestran un perfil sintético y un grupo ficticio de un solo miembro, no conversaciones personales.
- Imágenes anteriores: otras pantallas seleccionadas usan la versión 2026.11.10 (48), código fuente `9e8e60372b2cbedfd77062342b9bc6c3821b55a7`. La imagen más antigua de **Almacenamiento de descargas** está marcada como histórica: esa pantalla se eliminó del código fuente revisado. Cada captura conserva su propio código fuente y compilación en el inventario de imágenes.
- Entorno de captura: simulador de iPhone 17 con iOS 27.2, el 17 de noviembre de 2026. No son binarios de la App Store ni capturas de un iPhone físico. Mantener pulsado para dictar requiere iOS 26 o posterior y un modelo de voz compatible; la propia app sigue siendo compatible con iOS 18.
- Comprobaciones pendientes: transcripción de voz en vivo, pruebas en un dispositivo físico y con la compilación de la App Store, entrega de mensajes entre dispositivos, notificaciones push, recuperación y moderación. Las notificaciones y el uso compartido de diagnósticos estaban desactivados durante la captura. El perfil sintético y el grupo de un solo miembro siguen en la app local de producción; no se ha verificado su limpieza. La app de staging que ya existía no se tocó. La cobertura de imágenes restante se sigue en [issue14](https://github.com/marmot-protocol/whitenoise-web/issues/14).

### Android

Requiere Android 11 o posterior. Consíguela en Zapstore (recomendado), Google Play o GitHub; consulta [Descargar](/download).

- Versión: `android-v2026.11.17`, compilación 27, código fuente `045fd9be34aa05de3347a9337622c6a671a8a703`.
- Evidencia: revisión del código fuente de la versión. Capturas en inglés tomadas en un dispositivo con la compilación de vista previa de CI de la [pull request 3879](https://github.com/marmot-protocol/whitenoise-android/pull/3879), código fuente `f2e491ccc2350fcc2e5fb0a0fda0d0c70e9a2221`, Android SDK 37, datos de prueba sintéticos, con navegación en un dispositivo. Esa compilación es anterior a la versión en cuatro cambios en la carga de multimedia e imágenes, los accesos directos del encabezado del chat, el lector de PDF y HTML y una corrección de la página Miembros. Ninguno de ellos modifica las pantallas mostradas.
- Comprobaciones pendientes: pruebas completas de entrega.

Las capturas de Android en otros idiomas se tomaron con la compilación de vista previa de CI de [PR 4289](https://github.com/marmot-protocol/whitenoise-android/pull/4289) y datos de prueba sintéticos.

<a id="linux"></a>

### Linux y Windows

La aplicación de escritorio funciona en Windows 10 o posterior y en Linux. En [GitHub Releases](https://github.com/marmot-protocol/whitenoise-linux/releases) hay un instalador y un ZIP portátil de Windows para x86-64, un AppImage y un Flatpak para x86-64, y archivos tar portátiles para x86-64 y ARM64. Los archivos tar portátiles requieren glibc 2.39 o posterior. Consulta [Instala y configura White Noise](/docs/get-started/install/linux).

- Última versión estable publicada el 27 de noviembre de 2026: `v2026.11.27-build.2`. (En GitHub Releases también está publicada una versión preliminar más reciente, `v2026.11.28-build.1`, de la que proceden algunas capturas localizadas.)
- Código fuente revisado: el commit de la versión, `084ac37092f613167f255546fb26e331540aeb98`.
- Capturas de la versión anterior `v2026.10.6-build.1`, compilación `acbc3bb812c4676b550b0b42451c8ec2fcc64ec8`. Se verificó la suma de comprobación del archivo tar portátil x86-64, se inició la aplicación y se recorrieron sus pantallas con el controlador de vídeo simulado de SDL, cuentas ficticias y la red desactivada. Los pies de foto indican qué ha cambiado en la versión actual.
- Comprobaciones en Windows: la lista de archivos de la versión y `SHA256SUMS.txt`, el encabezado del instalador, que carece de firma de código, y el contenido del ZIP portátil. La ubicación de la instalación y de los datos, las actualizaciones y la desinstalación se documentaron a partir del código de la aplicación y su actualizador Velopack 1.2.158.
- Pruebas pendientes: ejecutar los dos paquetes para Windows, instalar AppImage y Flatpak, probar firmantes remotos, dispositivos vinculados, recuperación completa, integración de notificaciones de escritorio y entrega entre clientes.

### Computadora del conector de agentes

La guía de configuración actual del sitio web menciona Mac y Linux. Se desconoce si Windows es compatible.

## Qué significa esto

- Las instrucciones de iOS y Android usan los códigos fuente revisados indicados arriba. Las capturas de iOS abarcan dos compilaciones locales identificadas por separado. Si un control es distinto, compara la versión de tu app con la versión de referencia de su plataforma y actualiza la app cuando haya una versión más reciente.
- Las instrucciones para Linux y Windows corresponden a la última versión estable. La aplicación de escritorio usa una bóveda cifrada con contraseña y tiene su propio procedimiento de copia de seguridad. Las instrucciones de recuperación del teléfono no sirven para esa bóveda.
- Las capturas de pantalla de los dispositivos usan datos de prueba sintéticos y muestran cómo moverse por la app. La entrega de mensajes entre dispositivos reales quedó fuera de su alcance. Otras ilustraciones de la app usan las imágenes de referencia de la interfaz que el proyecto de Android tiene incluidas en el código fuente revisado. Ilustran los controles sin afirmar que esas funciones se ejecutaran en un dispositivo.
- Las guías se comprobaron con estos códigos fuente y no se han probado de extremo a extremo en cada versión.
- Tampoco se ha probado el funcionamiento conjunto de distintas versiones de la app ni de distintos clientes.
- Los dispositivos vinculados son una función nueva en Linux y Windows y aún no se han probado para estas guías. Sin vincularlos, una segunda instalación no sincroniza tu historial.
- Los conectores de agentes se ejecutan en tu Mac o tu computadora Linux, separados de la app del teléfono.

Para el código fuente fijado de MDK, la cadena de herramientas de Rust y el resultado de las pruebas específicas, consulta [Guía rápida para compilar](/docs/build/quickstart).

## Encuentra tu versión

En iPhone, abre Ajustes, luego General, luego Almacenamiento del iPhone, y selecciona White Noise para ver la versión que tienes instalada. En Android, abre **Configuración > Ayuda y soporte > Ayuda > Acerca de y licencias**. **Versión** y **Compilación** muestran lo que está instalado. Compáralas con los nombres de las versiones en GitHub Releases, como `android-v2026.11.17`. Los detalles de la app White Noise en el sistema de Android también muestran la versión.

En Windows y Linux, abre **Settings > Help & about** y compara la versión con la etiqueta de la versión de escritorio en GitHub.

## Informa de un problema

Cuando informes de un problema, incluye tu plataforma y la versión del sistema operativo, además de la versión y la compilación de tu app. Antes, quita de las capturas de pantalla los datos de otras personas. Después sigue [Informar de un problema](/docs/troubleshooting/report-problem).
