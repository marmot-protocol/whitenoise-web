# Traducir mensajes

La traducción la gestiona **Offline Translator**, una app independiente que ejecuta la traducción en tu dispositivo. White Noise le pasa el texto del mensaje a esa app, y los paquetes de idiomas los administras dentro de ella.

> **Privacidad:** Offline Translator puede guardar mensajes y traducciones en los registros del sistema Android. White Noise no puede garantizar la seguridad del texto que maneja otra aplicación.

## Configurar Offline Translator

White Noise solo funciona con Offline Translator 0.8.3 o posterior firmado por su desarrollador original. Rechaza cualquier copia con otra firma y no le envía ningún texto.

1. Abre **Configuración** > **Voz e idioma** > **Traducir** y toca **Instalar Offline Translator**. En la mayoría de los teléfonos, se abre Offline Translator en Zapstore o su ficha de Zapstore en el navegador. En otros dispositivos abre [Offline Translator 0.8.7](https://github.com/DavidVentura/offline-translator/releases/tag/v0.8.7) en la página de versiones del desarrollador en GitHub.
2. Abre Offline Translator e instala los paquetes de idiomas que necesites. Instala un paquete para cada idioma del que y al que quieras traducir.
3. Vuelve a White Noise. Mantén pulsado un mensaje de texto y toca **Traducir**.

La primera vez que traduces, la aplicación muestra un aviso de privacidad. Toca **Aceptar** para continuar. El motor detecta el idioma del mensaje y lo traduce al idioma de destino del chat. No es posible traducir mensajes de más de 16.384 caracteres.

Cuando la traducción está lista, un botón junto al mensaje alterna entre la traducción y el original. Muestra un anillo de progreso mientras la app está **Traduciendo en el dispositivo…**. Consulta [Traducir un mensaje](/docs/using/messages/android#translate-a-message) para ver los controles del mensaje.

### Traducir antes de enviar

Añade el atajo **Traducir** al cuadro de mensaje o activa **Traducir** allí para traducir lo que escribas. La primera vez aparece el mismo aviso de privacidad. El cuadro muestra **Aquí aparece la traducción** y **Se enviará**, y envía el texto traducido. El envío se bloquea mientras la traducción esté pendiente, falte o ya no corresponda al original. El idioma de destino de los mensajes salientes se guarda para cada chat. Si dictas con **Traducir** activado, el texto dictado se traduce cuando terminas. Si la aplicación no detecta el idioma, te pide que escribas un poco más.

### Resolución de problemas

- **Instala Offline Translator para traducir en este dispositivo:** Instálalo siguiendo los pasos anteriores.
- **Este motor no está verificado o no es compatible. No se envió texto**: instala Offline Translator del desarrollador original siguiendo los pasos anteriores.
- **Esta versión de Offline Translator no es compatible. Actualízala y vuelve a intentarlo**: actualiza Offline Translator a la versión 0.8.3 o posterior.
- **No se pudo conectar con Offline Translator. Ábrelo una vez y vuelve a intentarlo**: abre Offline Translator, vuelve e inténtalo de nuevo.
- **Offline Translator se detuvo o tardó demasiado. Vuelve a intentarlo**: vuelve a intentarlo. Los mensajes largos tardan más en traducirse.
- **Elige un idioma de origen y vuelve a intentarlo:** La app no pudo detectar el idioma. Elígelo en el motor y vuelve a intentarlo.
- **Instala el paquete del idioma de origen en el motor:** Abre Offline Translator, instala el paquete de ese idioma y vuelve a intentarlo.
- **Este idioma requiere una versión más reciente de Offline Translator**: actualiza Offline Translator y vuelve a intentarlo.
- **La traducción falló. Revisa los paquetes de idiomas y vuelve a intentarlo:** Abre Offline Translator y comprueba que estén instalados los paquetes que necesitas.
- **Traducción no disponible. Toca Traducir para reintentar:** Toca **Traducir** de nuevo.
- **Ninguna app pudo abrir Offline Translator ni su página de descarga:** Instala un navegador web y vuelve a intentarlo.
- **El idioma de destino guardado no está disponible en Offline Translator**: elige otro **Idioma de destino**.

## Ajustes globales

<figure><a href="/docs/android/translation-settings.svg"><img src="/docs/android/translation-settings.svg" alt="Ajustes de traducción con el aviso de Offline Translator, Traducir mensajes automáticamente desactivado, Idioma de destino e Instalar desde GitHub." loading="lazy" width="360" height="440" /></a><figcaption class="type-small">Mostrado de la versión 2026.11.17 (donde el botón de instalación decía Instalar desde GitHub; la versión 2026.12.18 usa Instalar Offline Translator). Selecciona la imagen para ampliarla.</figcaption></figure>

Abre **Configuración** > **Voz e idioma** > **Traducir**. La pantalla repite el aviso de privacidad anterior. Estos ajustes se aplican al dispositivo. Puedes cambiarlos para cada perfil en **Configuración** > **Perfil** > **Valores predeterminados de chats**, y para cada chat en **Configuración del chat**.

| Control | Efecto |
|---|---|
| **Traducir mensajes automáticamente** | Activa o desactiva la traducción automática para todos los chats que no tengan su propio ajuste. Está desactivada al principio. |
| **Idioma de destino** | Idioma al que se traducen los mensajes. Al principio es el idioma del dispositivo si Offline Translator lo admite. En los demás casos es el inglés. Elegir un idioma de la lista no instala su paquete. Añádelo en Offline Translator. |
| **Abrir Offline Translator** | Abre Offline Translator, donde puedes instalar y administrar paquetes de idiomas. Si no está instalado, el control muestra **Instalar Offline Translator**. |

**Traducir** en un mensaje siempre funciona, sea cual sea este ajuste. La traducción automática se ejecuta solo donde el ajuste efectivo del chat está activado.

## Un chat

Abre los detalles de un chat y luego **Configuración del chat**. Toca **Traducir mensajes automáticamente** o **Idioma de destino** para cambiar la opción en ese chat. La elección se guarda por separado para cada perfil. Los cambios se aplican de inmediato.

- **Predeterminado** sigue los **Valores predeterminados de chats** del perfil, que a su vez siguen el ajuste del dispositivo. Al lado aparece el valor que se aplicaría.
- **Activado**, **Desactivado** o el idioma que elijas se aplica solo a este chat.
- Debajo de estas opciones aparece **Abrir Offline Translator** o **Instalar Offline Translator** si aún no está instalado.

Cambiar el modo no cambia el idioma de destino. Estos ajustes solo guardan tus elecciones. El texto de los mensajes y las traducciones no se guardan en ellos.

[Configuración de Android](/docs/settings/android)
