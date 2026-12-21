# Compatibilidad

Esta página enumera las versiones de las publicaciones y del código fuente con las que se comprobaron estas guías. Las demás guías enlazan aquí para reunir en un solo lugar los detalles de versión. Para descargas de iPhone, Android y Mac, ve a [Descargar](/download). Los paquetes de Linux y la app de Mac también tienen guías de configuración: [Linux](/docs/get-started/install/linux) y [macOS](/docs/get-started/install/macos).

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

### Linux

Hay paquetes disponibles para x86-64, con un tarball portátil para ARM64. [GitHub Releases](https://github.com/marmot-protocol/whitenoise-linux/releases) ofrece AppImage, Flatpak y tarballs portátiles. Los tarballs portátiles requieren glibc 2.39 o posterior.

- Última versión pública: `v2026.10.6-build.1`.
- Código fuente revisado: `7d961e3526b534bd7283e5d409677806c5c64f2c`.
- Código fuente de las capturas: compilación publicada `acbc3bb812c4676b550b0b42451c8ec2fcc64ec8`.
- Evidencia: se verificó la suma de comprobación del tarball portátil para x86-64, se ejecutó y se navegó con el controlador de video ficticio de SDL, cuentas sintéticas y la red desactivada. Las capturas conservan los píxeles representados por la app; los pies de imagen distinguen los borradores de los mensajes enviados.
- Comprobaciones pendientes: instalación de AppImage y Flatpak, firmantes remotos, recuperación completa, integración de las notificaciones de escritorio y entrega entre clientes. Las capturas no determinan qué controles más recientes del código fuente están en la versión publicada.

Los controles para crear un chat nuevo difieren entre estas versiones de referencia. La compilación publicada abre un formulario con una dirección y el nombre del grupo, y permite un grupo sin otro miembro. El código fuente revisado usa un selector de contactos, seguido de **New group** (Nuevo grupo), y exige un primer miembro. Las guías describen el código fuente revisado; las capturas se colocan junto a los controles presentes en la versión publicada que se capturó.

### macOS

Requiere macOS 15.6 o posterior en una Mac con chip de Apple. Consigue la imagen de disco notarizada con Developer ID (`White-Noise-macOS-arm64.dmg`) desde [Descargar](/download) o [GitHub Releases](https://github.com/marmot-protocol/whitenoise-mac/releases/latest), o compílala desde el [repositorio del código fuente](https://github.com/marmot-protocol/whitenoise-mac); consulta [Instala y configura White Noise](/docs/get-started/install/macos).

- Versión: `v2026.12.21`, compilación 34, commit `8b8a10744f2c1e4993c4151e5f4efcf75f2d984c`, comprobada el 21 de diciembre de 2026. Las compilaciones directas en DMG incluyen actualizaciones automáticas mediante Sparkle 2 (**White Noise > Buscar actualizaciones…**).
- Capturas de pantalla: dieciséis capturas en inglés tomadas de una compilación local Debug sin modificar de `v2026.12.21` (compilación 34) en macOS 27.2.1, con perfiles sintéticos y un grupo ficticio de dos miembros, con el uso compartido de diagnósticos desactivado. Los datos de desarrollo aislados se eliminaron después de la captura.
- Comprobaciones pendientes: entrega de extremo a extremo entre dispositivos separados, acciones desde notificaciones de escritorio, vinculación de dispositivos y recuperación.

### Computadora del conector de agentes

La guía de configuración actual del sitio web menciona Mac y Linux. Se desconoce si Windows es compatible.

## Qué significa esto

- Las instrucciones de iOS y Android usan los códigos fuente revisados indicados arriba. Las capturas de iOS abarcan dos compilaciones locales identificadas por separado. Si un control es distinto, compara la versión de tu app con la versión de referencia de su plataforma y actualiza la app cuando haya una versión más reciente.
- Las instrucciones de macOS usan la versión revisada indicada arriba. Si un control es distinto, compara la versión de tu app con la versión de referencia de macOS y elige **White Noise > Buscar actualizaciones…** (o instala el último DMG desde GitHub Releases).
- Las instrucciones de Linux usan el código fuente revisado indicado arriba, que puede incluir controles más recientes que la versión pública. La app de Linux usa una bóveda cifrada con contraseña y tiene su propio procedimiento de copia de seguridad; las instrucciones de recuperación del teléfono no se aplican a esa bóveda.
- Las capturas de pantalla de los dispositivos usan datos de prueba sintéticos y muestran cómo moverse por la app. La entrega de mensajes entre dispositivos reales quedó fuera de su alcance. Otras ilustraciones de la app usan las imágenes de referencia de la interfaz que el proyecto de Android tiene incluidas en el código fuente revisado. Ilustran los controles sin afirmar que esas funciones se ejecutaran en un dispositivo.
- Las guías se comprobaron con estos códigos fuente y no se han probado de extremo a extremo en cada versión.
- Tampoco se ha probado el funcionamiento conjunto de distintas versiones de la app ni de distintos clientes.
- En iPhone, Android y Linux, la vinculación de dispositivos sigue en desarrollo y una segunda instalación no sincroniza tu historial. La versión revisada para Mac permite vincular dispositivos si aparece **Dispositivos** en la configuración. Consulta [Vincula este Mac con otro dispositivo](/docs/using/recovery/macos#link-this-mac-to-another-device).
- Los conectores de agentes se ejecutan en tu Mac o tu computadora Linux, separados de la app del teléfono.

Para el código fuente fijado de MDK, la cadena de herramientas de Rust y el resultado de las pruebas específicas, consulta [Guía rápida para compilar](/docs/build/quickstart).

## Encuentra tu versión

En iPhone, abre Ajustes, luego General, luego Almacenamiento del iPhone, y selecciona White Noise para ver la versión que tienes instalada. En Android, abre **Configuración > Ayuda y soporte > Ayuda > Acerca de y licencias**. **Versión** y **Compilación** muestran lo que está instalado. Compáralas con los nombres de las versiones en GitHub Releases, como `android-v2026.11.17`. Los detalles de la app White Noise en el sistema de Android también muestran la versión.

En Linux, abre **Settings > About** (Configuración > Acerca de) y compara la versión con la etiqueta de la versión de Linux en GitHub.

En macOS, abre la configuración. La versión y la compilación aparecen al final de la barra lateral, después de **White Noise ·**.

## Informa de un problema

Cuando informes de un problema, incluye tu plataforma y la versión del sistema operativo, además de la versión y la compilación de tu app. Antes, quita de las capturas de pantalla los datos de otras personas. Después sigue [Informar de un problema](/docs/troubleshooting/report-problem).
