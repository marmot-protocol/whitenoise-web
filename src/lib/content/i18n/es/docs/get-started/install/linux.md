# Instala y configura White Noise

White Noise usa la misma aplicación de escritorio en Windows y Linux. Para Windows hay un instalador y un ZIP portátil. Para Linux hay un AppImage y un paquete Flatpak para x86-64, además de archivos tar portátiles para x86-64 y ARM64. Elige el paquete para tu sistema, crea una bóveda del dispositivo protegida con contraseña y añade una cuenta de Nostr.

El texto sigue la versión `v2026.11.27-build.2` (consulta [Compatibilidad](/docs/compatibility#linux-and-windows)). Las capturas muestran la aplicación de Linux en la versión `v2026.10.6-build.1` con datos ficticios y sin conexión, así que algunas pantallas han cambiado. Para esta guía no se han ejecutado los paquetes de Windows ni se han verificado el intercambio de mensajes entre clientes o la recuperación completa.

## Descarga la aplicación

Abre la [versión más reciente en GitHub](https://github.com/marmot-protocol/whitenoise-linux/releases/latest) y descarga solo el paquete para tu sistema.

La versión incluye `SHA256SUMS.txt`. Para comprobar un archivo descargado, compara su hash SHA-256 con la línea correspondiente del archivo.

### Windows

White Noise requiere Windows 10 o posterior en un equipo de 64 bits x86-64. No hay un paquete para Windows con procesadores ARM.

> **Antes de desinstalar o volver a ejecutar el instalador:** Al desinstalar White Noise se borran la bóveda del dispositivo, las claves de cuentas locales, los chats y la configuración de este equipo. Si el instalador te pide sustituir una instalación y lo confirmas, también se borran esos datos, incluso si antes usaste el ZIP portátil. Windows trata la carpeta de instalación `%LOCALAPPDATA%\WhiteNoise` y la carpeta de datos `%LOCALAPPDATA%\whitenoise` como una sola. Primero [exporta la identidad cifrada de cada cuenta local](/docs/using/recovery/linux#export-a-local-identity) y, si quieres, [crea una copia de seguridad de la configuración](/docs/using/recovery/linux#create-a-settings-backup). Guárdalas en otro lugar. Para actualizar, usa el actualizador integrado de White Noise.

Elige un paquete.

- [`WhiteNoise-win-Setup.exe`](https://github.com/marmot-protocol/whitenoise-linux/releases/latest/download/WhiteNoise-win-Setup.exe) instala White Noise para tu usuario de Windows. No requiere permisos de administrador. Añade accesos directos al escritorio y al menú Inicio, y una entrada en la lista de aplicaciones instaladas de Windows. Después abre White Noise.
- [`WhiteNoise-win-Portable.zip`](https://github.com/marmot-protocol/whitenoise-linux/releases/latest/download/WhiteNoise-win-Portable.zip) funciona sin instalación. Extrae todo el archivo en una carpeta donde puedas escribir y mantén juntos sus archivos. Ejecuta `White Noise.exe` desde la raíz de la carpeta que extrajiste.

Los paquetes de Windows no tienen firma de código. Al abrirlos, Microsoft Defender SmartScreen puede mostrar **Windows protegió su PC** e indicar que el editor es desconocido. Descarga el paquete solo desde la página de la versión del proyecto en GitHub. Para comprobar el archivo en PowerShell, ejecuta `Get-FileHash .\WhiteNoise-win-Setup.exe` (o usa el nombre del archivo ZIP) y compara el hash con `SHA256SUMS.txt`. Después, elige **Más información** y **Ejecutar de todas formas**.

Ambos paquetes guardan los datos en `%LOCALAPPDATA%\whitenoise`, incluida la bóveda del dispositivo, las claves de cuentas locales, los mensajes, los archivos multimedia y la configuración. El ZIP portátil guarda los datos ahí, fuera de la carpeta desde la que lo ejecutas. **Settings > Privacy & storage > Data folder** muestra la carpeta en uso.

Para quitar White Noise después de hacer esas copias de seguridad, desinstálalo desde la lista de aplicaciones instaladas de Windows. Si usas el ZIP portátil, borra la carpeta que extrajiste. Los datos se quedan en `%LOCALAPPDATA%\whitenoise` hasta que los borres.

### AppImage

El AppImage solo está disponible para x86-64 e incluye sus bibliotecas, fuentes y emojis. Para ver texto en japonés y coreano necesitas la fuente Noto Sans CJK en el sistema. Instala `noto-fonts-cjk` en Arch o `fonts-noto-cjk` en Debian y Ubuntu.

En la carpeta donde está el archivo descargado, da permisos de ejecución al AppImage y ejecútalo. Los comandos con comodín suponen que solo hay un archivo que coincide en esa carpeta.

```sh
chmod +x WhiteNoise-*-x86_64.AppImage
./WhiteNoise-*-x86_64.AppImage
```

Guarda el AppImage en una carpeta en la que solo tu usuario tenga permisos de escritura para que pueda actualizarse.

### Flatpak

El Flatpak solo está disponible para x86-64 y usa el entorno de ejecución de GNOME 50. Hay dos formas de instalarlo.

- Con [Orchard](https://github.com/Letdown2491/orchard) 0.3 o posterior, que instala White Noise desde su catálogo y lo mantiene actualizado. Orchard comprueba la firma de la versión antes de instalarla. El archivo `orchard.txt` del repositorio de White Noise indica la clave del editor que puedes comparar.
- Con el paquete independiente de la versión. Este paquete no se actualiza por sí solo. Instálalo para tu usuario y ejecútalo.

```sh
flatpak install --user WhiteNoise-*-x86_64.flatpak
flatpak run dev.ipf.whitenoise
```

Flatpak guarda los datos de la aplicación en `~/.var/app/dev.ipf.whitenoise/`. El ajuste **Launch at login** funciona fuera del entorno aislado.

### Archivo tar portátil

El archivo tar portátil requiere glibc 2.39 o posterior. Descarga el archivo que termina en `-linux-amd64.tar.gz` para x86-64 o en `-linux-arm64.tar.gz` para ARM64. Si usas ARM64, elige ese archivo tar. AppImage y Flatpak solo están disponibles para x86-64. La versión no incluye un paquete para Linux de 32 bits ni garantiza compatibilidad con musl o Alpine.

Extrae todo el archivo con tu gestor de archivos comprimidos y mantén juntos los archivos extraídos. Abre esa carpeta y ejecuta el script `whitenoise` que está en la raíz. No ejecutes un binario interno si lo has separado de los recursos incluidos.

«Portátil» se refiere al paquete; no garantiza que los datos de la cuenta se queden junto al ejecutable. **Settings > Privacy & storage > Data folder** muestra la carpeta de datos de la aplicación.

## Mantener White Noise al día

La forma de actualizar White Noise depende del paquete.

- **Instalador y ZIP portátil de Windows:** White Noise comprueba si hay nuevas versiones estables en GitHub al iniciarse y cada seis horas. Si encuentra una, la descarga en segundo plano. Aparece una barra con el aviso **White Noise *version* is ready to install.** Elige **Restart now** para aplicarla ahora o **Later** para aplicarla al volver a abrir White Noise. **Settings > Help & about > Updates** muestra el estado y ofrece **Check now**. La comprobación de actualizaciones se conecta a GitHub directamente, sin pasar por el proxy SOCKS5 de la aplicación.
- **AppImage:** Abre **Settings > Help & about > Updates** y elige **Check now**. Activa **Automatically download updates** para comprobar si hay actualizaciones al iniciar y cada seis horas. El ajuste empieza desactivado. Las actualizaciones deben estar firmadas con la misma clave que el AppImage que ejecutas. Cuando haya una actualización lista, elige **Restart now**. Si configuras un proxy SOCKS5, se desactivan las comprobaciones y tendrás que descargar las versiones nuevas manualmente.
- **Flatpak:** Orchard instala las actualizaciones. Si instalaste el paquete independiente, instala manualmente el de cada versión nueva.
- **Archivo tar portátil:** Descarga y extrae cada versión nueva manualmente.

En Windows, volver a ejecutar el instalador para actualizar borra tus datos. Lee el aviso en [Windows](#windows).

## Crear la bóveda del dispositivo

> **Antes de continuar:** White Noise no puede restablecer esta contraseña para desbloquear tu bóveda actual. Guarda la contraseña en un lugar seguro. Si la olvidas, tendrás que borrar la bóveda para seguir usando White Noise en este dispositivo. Perderás las claves, los chats y los envíos pendientes. Una copia de la configuración no permite recuperarlos.

1. Abre White Noise. En una instalación nueva aparece **First, protect your saved keys.** Elige **Continue**.
2. En **Choose a vault password**, escribe una contraseña única y elige **Continue**.
3. En **Confirm your password**, vuelve a escribirla y elige **Create vault**.

La aplicación comprueba la seguridad de la contraseña sin conexión y no exige una combinación concreta de tipos de caracteres. Si indica que es débil, elige una más larga, con palabras que no estén relacionadas entre sí, o genera una con un gestor de contraseñas. **Use this password anyway** conserva la contraseña débil.

Cada vez que inicies White Noise, te pedirá esta contraseña antes de abrir la bóveda. La contraseña de la bóveda es independiente de tu clave secreta de Nostr y de la contraseña que elijas para exportar una copia de seguridad.

<figure><a href="/docs/linux/vault-setup.svg"><img src="/docs/linux/vault-setup.svg" alt="Configuración de la contraseña de la bóveda en una versión anterior, con los dos campos de contraseña vacíos." loading="lazy" width="990" height="625" /></a><figcaption class="type-small">Una versión anterior mostraba los dos campos de contraseña juntos. La versión actual pide la contraseña primero y la confirmación después. Algunos archivos de configuración quedan fuera del cifrado. Consulta la <a href="/docs/using/privacy/linux#understand-what-is-stored-locally">guía de privacidad</a>. Selecciona la imagen para ampliarla.</figcaption></figure>

## Añadir una cuenta

Tras crear la bóveda, White Noise te pide que elijas una cuenta.

- **Create an account** crea una identidad de Nostr nueva, independiente de cualquier cuenta que ya uses. Luego White Noise muestra **Review your public profile** con un nombre y una imagen iniciales. Cambia **DISPLAY NAME** si quieres y elige **Create and publish**. Tu nombre y un enlace a tu foto se publican en relés públicos de Nostr. La foto se sube al servidor público de imágenes que se indica en la pantalla. Este paso no publica tus chats. Puedes editar el perfil más adelante desde [Tu perfil](/docs/using/profiles/linux).
- **Use an existing account** muestra las formas de iniciar sesión.
  - **Import a secret key (nsec)** guarda una clave secreta existente en la bóveda de este dispositivo. Pega el valor `nsec1...` y elige **Continue**. Un `npub` es público y no permite iniciar sesión.
  - **Connect with a bunker link** acepta un enlace `bunker://` de tu firmante remoto NIP-46. Elige **Continue**, deja abierto el firmante y aprueba allí las solicitudes.
  - **Pair with a remote signer** pide un relé para el firmante, como `wss://...`. Elige **Create pairing link** y escanea el código con tu firmante o usa **Copy pairing link** para copiar el enlace `nostrconnect://`. Aprueba la conexión y las firmas que se soliciten en el firmante.

Las cuentas locales guardan su clave secreta en la bóveda cifrada de este dispositivo. Las cuentas con firmante remoto conservan la clave secreta de la identidad en el firmante. En la bóveda, White Noise guarda las claves de sesión del cliente y las claves locales del dispositivo. White Noise no puede mostrar ni exportar la clave secreta de un firmante remoto. Guarda una copia de seguridad independiente en el propio firmante.

**Import settings backup** en la pantalla de cuenta solo restaura la configuración. Quedan fuera las cuentas, las claves secretas y los chats. Para guardar una copia cifrada `ncryptsec` de tu identidad, consulta [Copia de seguridad y recuperación de tu cuenta](/docs/using/recovery/linux) antes de quitar la instalación anterior.

Si falla el inicio de sesión, lee el error y usa **Copy error** si necesitas ayuda. Al conectar un firmante remoto, pueden aparecer **Review signer approval link** o **Cancel connection**. No crees otra cuenta para recuperar la identidad que ya usas.

<figure><a href="/docs/linux/sign-in.svg"><img src="/docs/linux/sign-in.svg" alt="Opciones de inicio de sesión con clave local o firmante remoto en una versión anterior." loading="lazy" width="990" height="548" /></a><figcaption class="type-small">Una versión anterior mostraba todos los métodos en una sola pantalla. La versión actual te pide primero que elijas Create an account o Use an existing account. Selecciona la imagen para ampliarla.</figcaption></figure>

## Terminar de conectar

Hasta que inicies tu primer chat, la página Chats muestra tres comprobaciones: conexión a los relés, paquete de claves y primer chat. Usa **Check now** si todavía no se han conectado los relés, **Check for a key package** para buscar un paquete de claves existente y **Publish** si aún no has publicado ninguno. Los paquetes de claves permiten que otras personas te inviten a chats cifrados.

Antes de cambiar de dispositivo o quitar una cuenta, [haz una copia de seguridad de su identidad](/docs/using/recovery/linux). Luego consulta [Enviar un mensaje](/docs/get-started/first-message/linux).
