# Instala y configura White Noise

White Noise para Linux tiene un AppImage y un paquete Flatpak para x86-64, además de tarballs portátiles para x86-64 y ARM64. Elige el paquete para tu procesador, crea una bóveda del dispositivo protegida con contraseña y añade una cuenta de Nostr.

El texto sigue la [fuente de Linux revisada](/docs/compatibility#linux). Las capturas muestran `v2026.10.6-build.1` con datos sintéticos sin conexión. Los controles pueden variar; no se ha verificado la mensajería entre clientes distintos ni la recuperación completa.

## Consigue la aplicación

Abre las [versiones en GitHub](https://github.com/marmot-protocol/whitenoise-linux/releases) del proyecto. Descarga un solo paquete, no los tres formatos.

Si usas ARM64, usa el tarball de ARM64, no un AppImage ni un Flatpak de x86-64. Las instrucciones de la versión revisada no ofrecen un paquete de Linux de 32 bits ni garantizan compatibilidad con musl/Alpine.

### AppImage

El AppImage es solo para x86-64 e incluye sus bibliotecas, fuentes y emojis. El texto en japonés necesita una fuente Noto Sans CJK del sistema: instala `noto-fonts-cjk` en Arch, o `fonts-noto-cjk` en Debian y Ubuntu.

En la carpeta que contiene tu descarga, haz ejecutable ese AppImage y ejecútalo. Los comandos con comodín que siguen suponen que en esa carpeta solo hay una descarga que coincida:

```sh
chmod +x WhiteNoise-*-x86_64.AppImage
./WhiteNoise-*-x86_64.AppImage
```

### Flatpak

El paquete Flatpak es solo para x86-64. Requiere Flatpak, con el runtime de GNOME 50 que usa el paquete.

Instala el paquete descargado para tu cuenta de usuario y luego ejecútalo:

```sh
flatpak install --user WhiteNoise-*-x86_64.flatpak
flatpak run dev.ipf.whitenoise
```

Flatpak guarda los datos de la aplicación en `~/.var/app/dev.ipf.whitenoise/`. El ajuste **Launch at login** funciona fuera del sandbox.

### Tarball portátil

El tarball portátil requiere glibc 2.39 o posterior. Descarga `WhiteNoise-<version>-linux-amd64.tar.gz` para x86-64 o `WhiteNoise-<version>-linux-arm64.tar.gz` para ARM64.

Extrae todo el archivo comprimido con tu gestor de archivos comprimidos y mantén juntos todos sus archivos. Abre la carpeta extraída y ejecuta su script `whitenoise` de nivel superior. No inicies un binario interno después de separarlo de los recursos incluidos.

«Portátil» describe el paquete, no es una promesa de que los datos de la cuenta se queden junto al ejecutable. **Settings > Storage > Location** muestra el directorio de datos de la aplicación.

## Crea la bóveda del dispositivo

> **Antes de continuar:** No existe un restablecimiento de la contraseña de la bóveda que conserve tus secretos. Guarda la contraseña en un lugar seguro. Si la pierdes, puedes quedarte sin poder usar las claves y los datos cifrados de este dispositivo, aunque aún tengas una copia de seguridad de los ajustes.

1. Abre White Noise. Una instalación nueva te pide que elijas una contraseña.
2. Introduce una contraseña única en **Password** y repítela en **Confirm password**.
3. Elige **Continue**. Si la comprobación de solidez la rechaza, usa palabras sin relación entre sí o una contraseña de un gestor de contraseñas.

La comprobación de solidez de la contraseña funciona sin conexión. No exige una combinación concreta de tipos de caracteres. Las siguientes veces que abras la aplicación, aparece **Unlock**, que necesita la contraseña de la bóveda de este dispositivo. La contraseña es independiente de tu clave privada de Nostr y de cualquier contraseña que elijas para una copia de seguridad exportada.

<figure><a href="/docs/linux/vault-setup.svg"><img src="/docs/linux/vault-setup.svg" alt="Configuración de la contraseña de la bóveda con los dos campos de contraseña vacíos." loading="lazy" width="990" height="625" /></a><figcaption class="type-small">La pantalla de configuración de la bóveda. A pesar de lo que dice, no todos los archivos de ajustes están cifrados; consulta la <a href="/docs/using/privacy/linux#understand-what-is-stored-locally">guía de privacidad</a>. Selecciona la imagen para ampliarla.</figcaption></figure>

## Añade una cuenta

La pantalla de inicio de sesión ofrece cuatro opciones:

- **Generate a new key** crea una identidad de Nostr y publica un perfil inicial. Los datos del perfil publicados y las fotos de perfil son públicos. Edítalos más tarde desde [Tu perfil](/docs/using/profiles/linux).
- **I have an nsec** importa una clave privada existente. Pega el valor `nsec1...` y elige **Continue**. Un `npub` es público y no sirve para iniciar sesión.
- **Connect with a bunker link** acepta un enlace `bunker://` que te proporciona tu firmante remoto NIP-46. Elige **Continue**, mantén abierto el firmante y aprueba allí sus solicitudes.
- **Pair with a remote signer** pide un relay del firmante como `wss://...`. Elige **Create pairing link** y luego escanea el código que se muestra en tu firmante o usa **Copy pairing link** para obtener su enlace `nostrconnect://`. Aprueba la conexión y las firmas solicitadas en el firmante.

Una cuenta local guarda su clave privada en la bóveda cifrada de este dispositivo. En una cuenta con firmante remoto, la clave privada de la identidad se queda en el firmante; White Noise guarda en la bóveda sus claves de sesión de cliente y las claves locales del dispositivo. Mostrar y exportar no están disponibles para la clave privada de un firmante remoto. Guarda una copia de seguridad aparte en ese firmante.

**Import backup** en la pantalla de inicio de sesión importa la copia de seguridad de ajustes de Linux, no una copia de seguridad de la cuenta ni del historial de mensajes. Para una copia de seguridad de identidad `ncryptsec` cifrada, lee [Copia de seguridad y recuperación de tu cuenta](/docs/using/recovery/linux) antes de eliminar tu instalación anterior.

Si el inicio de sesión falla, lee el error y usa **Copy error** si necesitas ayuda. Las conexiones remotas pueden ofrecer **Review signer approval link** o **Cancel connection**. No generes otra clave para recuperar la identidad que ya usas.

<figure><a href="/docs/linux/sign-in.svg"><img src="/docs/linux/sign-in.svg" alt="Opciones de inicio de sesión en Linux para claves locales y firmantes remotos." loading="lazy" width="990" height="548" /></a><figcaption class="type-small">Elige una clave local o un firmante remoto después de desbloquear la bóveda del dispositivo. Selecciona la imagen para ampliarla.</figcaption></figure>

## Termina de conectarte

En una página de Chats vacía, **Get started** comprueba la conectividad con los relays, tu paquete de claves publicado y tu primer chat. Usa **Check now** para una comprobación en espera y **Publish** si no hay ningún paquete de claves publicado. Los paquetes de claves permiten que otras personas te inviten.

Antes de cambiar de dispositivo o eliminar una cuenta, [haz una copia de seguridad de su identidad](/docs/using/recovery/linux). Después sigue [Enviar un mensaje](/docs/get-started/first-message/linux).
