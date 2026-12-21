# Compatibilidad

Esta página enumera las versiones de las publicaciones y del código fuente con las que se comprobaron estas guías. Las demás guías enlazan aquí para reunir en un solo lugar los detalles de versión. Para las apps móviles, ve a [Descargar](/download). Para los paquetes de Linux, consulta [Instala y configura White Noise](/docs/get-started/install/linux).

## Versiones de referencia por plataforma

### iPhone

Requiere iOS 18 o posterior. Consíguela en la App Store; consulta [Descargar](/download).

- Versión de la App Store: el 20 de diciembre de 2026, la App Store ofrecía la versión 2026.11.16, publicada el 18 de noviembre de 2026. La ficha de la App Store no muestra el número de compilación.
- Código fuente revisado: versión 2026.12.18, compilación 61, commit `0d165f0a4243c55a2b9b3594cb31cea6380441cc` en la rama `master` de iOS, comprobado el 20 de diciembre de 2026. Es la compilación que se está probando para la próxima versión de la App Store. Añade dispositivos vinculados, el estado del cifrado resistente a la computación cuántica, sesiones de agentes en los chats y otros controles que la versión 2026.11.16 no tiene. Si tu app muestra la 2026.11.16, algunos pasos describen controles que todavía no tienes.
- Imágenes de la compilación actual: Bienvenida, Iniciar sesión, Chats, Configuración, Dispositivos, Apariencia, Privacidad y seguridad, Data & Storage, Gestionar almacenamiento, Agentes de IA, Nueva encuesta, Información del grupo, Relés del grupo y Moderación del grupo se capturaron el 21 de diciembre de 2026 desde una compilación local Debug-Production sin modificar del código fuente revisado, versión 2026.12.18 (61), commit `0d165f0a4243c55a2b9b3594cb31cea6380441cc`. Muestran un perfil sintético y un grupo ficticio de un solo miembro, no conversaciones personales.
- Imágenes anteriores: el campo de mensaje, los emojis personalizados, los stickers, los controles de dictado y los diagnósticos usan la versión 2026.11.16 (52), código fuente `c2ee45e980f71f175abba1948022163a9bc11cf1`. Otras pantallas seleccionadas usan la versión 2026.11.10 (48), código fuente `9e8e60372b2cbedfd77062342b9bc6c3821b55a7`. La imagen más antigua de **Almacenamiento de descargas** está marcada como histórica: esa pantalla se eliminó del código fuente revisado. Cada captura conserva su propio código fuente y compilación en el inventario de imágenes.
- Entorno de captura: simulador de iPhone 17 con iOS 27.2 (17 de noviembre y 21 de diciembre de 2026). No son binarios de la App Store ni capturas de un iPhone físico. Mantener pulsado para dictar y **Transcribir** en mensajes de voz requieren iOS 26 o posterior y un modelo de voz compatible; la propia app sigue siendo compatible con iOS 18.
- Comprobaciones pendientes: transcripción de voz en vivo, pruebas en un dispositivo físico y con la compilación de la App Store, vinculación de dispositivos, actualizaciones al cifrado resistente a la computación cuántica, entrega de mensajes entre dispositivos, notificaciones push, recuperación y moderación. Las notificaciones y el uso compartido de diagnósticos estaban desactivados durante la captura. El perfil sintético y el grupo de un solo miembro siguen en la app local de producción; no se ha verificado su limpieza. La app de staging que ya existía no se tocó. La cobertura de imágenes restante se sigue en [issue14](https://github.com/marmot-protocol/whitenoise-web/issues/14).

### Android

Requiere Android 11 o posterior. Consíguela en Zapstore (recomendado), Google Play o GitHub; consulta [Descargar](/download).

- Última versión pública: `android-v2026.11.17`.
- Fuente revisada: versión 2026.12.18, compilación 31, commit `a9e483251263dc3d31e32530527958b93eb4e98f`. Los controles documentados a partir del código fuente revisado pueden ser más recientes que la última versión pública hasta que se publique la versión 2026.12.18.
- Evidencia: revisión del código fuente. Las capturas en inglés se tomaron al recorrer la aplicación en un dispositivo con la compilación de vista previa de CI de la [solicitud de cambios 3879](https://github.com/marmot-protocol/whitenoise-android/pull/3879), fuente `f2e491ccc2350fcc2e5fb0a0fda0d0c70e9a2221`, Android SDK 37 y datos de prueba sintéticos. Esa compilación es anterior a la versión 2026.11.17. Algunas pantallas han cambiado desde entonces. Si una captura difiere de lo que ves en la aplicación, el texto de la guía sigue el código fuente revisado.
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

### Computadora del conector de agentes

La guía de configuración actual del sitio web menciona Mac y Linux. Se desconoce si Windows es compatible.

## Qué significa esto

- Las instrucciones de iOS y Android usan los códigos fuente revisados indicados arriba. El código fuente revisado de iOS es más reciente que la versión de la App Store. Las capturas de iOS abarcan tres compilaciones locales identificadas por separado, incluidas catorce capturas de la compilación revisada 2026.12.18 (61). Si un control es distinto, compara la versión de tu app con la versión de referencia de su plataforma y actualiza la app cuando haya una versión más reciente.
- Las instrucciones de Linux usan el código fuente revisado indicado arriba, que puede incluir controles más recientes que la versión pública. La app de Linux usa una bóveda cifrada con contraseña y tiene su propio procedimiento de copia de seguridad; las instrucciones de recuperación del teléfono no se aplican a esa bóveda.
- Las capturas de un dispositivo usan datos de prueba sintéticos y muestran cómo navegar por la aplicación. La entrega de mensajes entre dispositivos reales quedó fuera de esa prueba. Las ilustraciones adicionales usan imágenes de referencia de la interfaz guardadas en el repositorio del proyecto Android para la versión 2026.11.17. Muestran los controles sin afirmar que esas funciones se ejecutaron en un dispositivo.
- Las guías se comprobaron con estos códigos fuente y no se han probado de extremo a extremo en cada versión.
- Tampoco se ha probado el funcionamiento conjunto de distintas versiones de la app ni de distintos clientes.
- En Android y en la versión de iOS revisada, puedes vincular dispositivos para usar la misma cuenta en todos ellos; los dispositivos pueden incorporarse a chats compatibles y compartir mensajes anteriores (consulta [Dispositivos vinculados](/docs/using/devices/android) en Android y [Dispositivos](/docs/settings/ios#devices) en iOS). La sincronización entre varios dispositivos en otras plataformas depende de la versión de referencia de cada plataforma.
- Los conectores de agentes se ejecutan en tu Mac o tu computadora Linux, separados de la app del teléfono.

Para el código fuente fijado de MDK, la cadena de herramientas de Rust y el resultado de las pruebas específicas, consulta [Guía rápida para compilar](/docs/build/quickstart).

## Encuentra tu versión

En iPhone, abre Ajustes, luego General, luego Almacenamiento del iPhone, y selecciona White Noise para ver la versión que tienes instalada. En Android, abre **Configuración > Ayuda y soporte > Ayuda > Acerca de y licencias**. **Versión** y **Compilación** muestran lo que está instalado. Compáralas con los nombres de las versiones en GitHub Releases, como `android-v2026.11.17`. Los detalles de la app White Noise en el sistema de Android también muestran la versión.

En Linux, abre **Settings > About** (Configuración > Acerca de) y compara la versión con la etiqueta de la versión de Linux en GitHub.

## Informa de un problema

Cuando informes de un problema, incluye tu plataforma y la versión del sistema operativo, además de la versión y la compilación de tu app. Antes, quita de las capturas de pantalla los datos de otras personas. Después sigue [Informar de un problema](/docs/troubleshooting/report-problem).
