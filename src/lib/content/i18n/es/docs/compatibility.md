# Compatibilidad

En esta página se indican las versiones y el código fuente con los que se comprobaron estas guías. Las demás guías enlazan aquí para reunir los detalles de las versiones en un solo lugar. Consulta [Descargar](/download) para los paquetes de iPhone, Android, Mac, Windows y Linux.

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

<a id="linux"></a>

### Linux y Windows

La aplicación de escritorio funciona en Windows 10 o posterior y en Linux. En [GitHub Releases](https://github.com/marmot-protocol/whitenoise-linux/releases) hay un instalador y un ZIP portátil de Windows para x86-64, un AppImage y un Flatpak para x86-64, y archivos tar portátiles para x86-64 y ARM64. Los archivos tar portátiles requieren glibc 2.39 o posterior. Consulta [Instala y configura White Noise](/docs/get-started/install/linux).

- Última versión estable publicada el 27 de noviembre de 2026: `v2026.11.27-build.2`. (En GitHub Releases también está publicada una versión preliminar más reciente, `v2026.11.28-build.1`, de la que proceden algunas capturas localizadas.)
- Código fuente revisado: el commit de la versión, `084ac37092f613167f255546fb26e331540aeb98`.
- Capturas de la versión anterior `v2026.10.6-build.1`, compilación `acbc3bb812c4676b550b0b42451c8ec2fcc64ec8`. Se verificó la suma de comprobación del archivo tar portátil x86-64, se inició la aplicación y se recorrieron sus pantallas con el controlador de vídeo simulado de SDL, cuentas ficticias y la red desactivada. Los pies de foto indican qué ha cambiado en la versión actual.
- Comprobaciones en Windows: la lista de archivos de la versión y `SHA256SUMS.txt`, el encabezado del instalador, que carece de firma de código, y el contenido del ZIP portátil. La ubicación de la instalación y de los datos, las actualizaciones y la desinstalación se documentaron a partir del código de la aplicación y su actualizador Velopack 1.2.158.
- Pruebas pendientes: ejecutar los dos paquetes para Windows, instalar AppImage y Flatpak, probar firmantes remotos, dispositivos vinculados, recuperación completa, integración de notificaciones de escritorio y entrega entre clientes.

### macOS

Requiere macOS 15.6 o posterior en una Mac con chip de Apple. Consigue la imagen de disco notarizada con Developer ID (`White-Noise-macOS-arm64.dmg`) desde [Descargar](/download) o [GitHub Releases](https://github.com/marmot-protocol/whitenoise-mac/releases/latest), o compílala desde el [repositorio del código fuente](https://github.com/marmot-protocol/whitenoise-mac); consulta [Instala y configura White Noise](/docs/get-started/install/macos).

- Versión: `v2026.12.21`, compilación 34, commit `8b8a10744f2c1e4993c4151e5f4efcf75f2d984c`, comprobada el 21 de diciembre de 2026. Las compilaciones directas en DMG incluyen actualizaciones automáticas mediante Sparkle 2 (**White Noise > Buscar actualizaciones…**).
- Capturas de pantalla: dieciséis capturas en inglés tomadas de una compilación local Debug sin modificar de `v2026.12.21` (compilación 34) en macOS 27.2.1, con perfiles sintéticos y un grupo ficticio de dos miembros, con el uso compartido de diagnósticos desactivado. Los datos de desarrollo aislados se eliminaron después de la captura.
- Comprobaciones pendientes: entrega de extremo a extremo entre dispositivos separados, acciones desde notificaciones de escritorio, vinculación de dispositivos y recuperación.

### Computadora del conector de agentes

La guía de configuración actual del sitio web menciona Mac y Linux. Se desconoce si Windows es compatible.

## Qué significa esto

- Las instrucciones de iOS y Android usan los códigos fuente revisados indicados arriba. El código fuente revisado de iOS es más reciente que la versión de la App Store. Las capturas de iOS abarcan tres compilaciones locales identificadas por separado, incluidas catorce capturas de la compilación revisada 2026.12.18 (61). Si un control es distinto, compara la versión de tu app con la versión de referencia de su plataforma y actualiza la app cuando haya una versión más reciente.
- Las instrucciones de macOS usan la versión revisada indicada arriba. Si un control es distinto, compara la versión de tu app con la versión de referencia de macOS y elige **White Noise > Buscar actualizaciones…** (o instala el último DMG desde GitHub Releases).
- Las instrucciones para Linux y Windows corresponden a la última versión estable. La aplicación de escritorio usa una bóveda cifrada con contraseña y tiene su propio procedimiento de copia de seguridad. Las instrucciones de recuperación del teléfono no sirven para esa bóveda.
- Las capturas de un dispositivo usan datos de prueba sintéticos y muestran cómo navegar por la aplicación. La entrega de mensajes entre dispositivos reales quedó fuera de esa prueba. Las ilustraciones adicionales usan imágenes de referencia de la interfaz guardadas en el repositorio del proyecto Android para la versión 2026.11.17. Muestran los controles sin afirmar que esas funciones se ejecutaron en un dispositivo. Las ilustraciones de las pantallas “Conversaciones” y “Registrarse” en Android son imágenes renderizadas de la versión 2026.12.21 que muestran chats ficticios y un nombre generado al azar.
- Las guías se comprobaron con estos códigos fuente y no se han probado de extremo a extremo en cada versión.
- Tampoco se ha probado el funcionamiento conjunto de distintas versiones de la app ni de distintos clientes.
- En Android, en la versión de iOS revisada y en macOS, puedes vincular dispositivos para usar la misma cuenta en todos ellos; los dispositivos pueden incorporarse a chats compatibles y compartir mensajes anteriores (consulta [Dispositivos vinculados](/docs/using/devices/android) en Android, [Dispositivos](/docs/settings/ios#devices) en iOS y [Vincula este Mac con otro dispositivo](/docs/using/recovery/macos#link-this-mac-to-another-device) en macOS). Los dispositivos vinculados también son una función nueva en la aplicación para Linux y Windows y aún no se han probado para estas guías; sin vincularlos, una segunda instalación no sincroniza tu historial.
- Los conectores de agentes se ejecutan en tu Mac o tu computadora Linux, separados de la app del teléfono.

Para el código fuente fijado de MDK, la cadena de herramientas de Rust y el resultado de las pruebas específicas, consulta [Guía rápida para compilar](/docs/build/quickstart).

## Encuentra tu versión

En iPhone, abre Ajustes, luego General, luego Almacenamiento del iPhone, y selecciona White Noise para ver la versión que tienes instalada. En Android, abre **Configuración > Ayuda y soporte > Ayuda > Acerca de y licencias**. **Versión** y **Compilación** muestran lo que está instalado. Compáralas con los nombres de las versiones en GitHub Releases, como `android-v2026.11.17`. Los detalles de la app White Noise en el sistema de Android también muestran la versión.

En Windows y Linux, abre **Settings > Help & about** y compara la versión con la etiqueta de la versión de escritorio en GitHub.

En macOS, abre la configuración. La versión y la compilación aparecen al final de la barra lateral, después de **White Noise ·**.

## Informa de un problema

Cuando informes de un problema, incluye tu plataforma y la versión del sistema operativo, además de la versión y la compilación de tu app. Antes, quita de las capturas de pantalla los datos de otras personas. Después sigue [Informar de un problema](/docs/troubleshooting/report-problem).
