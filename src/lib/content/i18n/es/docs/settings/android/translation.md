# Traducir mensajes

La traducción la gestiona **Offline Translator**, una app independiente que ejecuta la traducción en tu dispositivo. White Noise le pasa el texto del mensaje a esa app, y los paquetes de idiomas los administras dentro de ella.

> **Privacidad:** Offline Translator puede escribir el texto de los mensajes y sus traducciones en los registros del sistema de Android. White Noise no puede garantizar la seguridad del texto que gestiona otra app.

## Configurar Offline Translator

La compilación revisada actual de White Noise para Android solo funciona con Offline Translator firmado por su desarrollador original, en las versiones 0.8.3, 0.8.4 y 0.8.5. White Noise no acepta automáticamente versiones más recientes. Hay que comprobar la compatibilidad de cada versión nueva antes de que White Noise la admita.

1. Instala [Offline Translator 0.8.5](https://github.com/DavidVentura/offline-translator/releases/tag/v0.8.5) desde la versión publicada en GitHub por su editor. Si no está instalado, **Configuración > Voz e idioma > Traducir** muestra **Instalar desde Zapstore** cuando Zapstore ofrece una versión compatible y, si no, **Instalar desde GitHub**. Ahora mismo Zapstore ofrece una versión anterior, así que la app abre GitHub.
2. Abre Offline Translator e instala los paquetes de idiomas que necesites. Instala un paquete para cada idioma del que y al que quieras traducir.
3. Vuelve a White Noise. Mantén pulsado un mensaje de texto y toca **Traducir**.

La primera vez que traduces, la app muestra un aviso de privacidad. Toca **Aceptar** para continuar. El motor detecta el idioma del mensaje y lo traduce al idioma de destino del chat. Si el chat no tiene un destino utilizable, usa el idioma de tu dispositivo. No se pueden traducir mensajes de más de 16.384 caracteres.

Cuando la traducción está lista, un botón junto al mensaje alterna entre la traducción y el original. Muestra un anillo de progreso mientras la app está **Traduciendo en el dispositivo…**. Consulta [Traducir un mensaje](/docs/using/messages/android#translate-a-message) para ver los controles del mensaje.

### Traducir antes de enviar

Añade el acceso directo **Traducir** al campo de mensaje, o activa **Traducir** allí, para traducir tu propio texto. El primer uso muestra el mismo aviso de privacidad. El campo de mensaje muestra **Aquí aparece la traducción** y **Se enviará**, y envía el texto traducido, no el original. El envío se bloquea mientras la traducción falta, está pendiente o está desactualizada. El destino del texto saliente se guarda para cada chat. La traducción está desactivada mientras dictas. Si la app no puede detectar el idioma, te pide que escribas un poco más.

### Resolución de problemas

- **Instala Offline Translator para traducir en este dispositivo:** Instálalo desde el enlace de arriba.
- **Este motor no está verificado o no es compatible. No se envió texto:** Instala una versión compatible desde el enlace de arriba.
- **Elige un idioma de origen y vuelve a intentarlo:** La app no pudo detectar el idioma. Elígelo en el motor y vuelve a intentarlo.
- **Instala el paquete del idioma de origen en el motor:** Abre Offline Translator, instala el paquete de ese idioma y vuelve a intentarlo.
- **Este idioma requiere una versión más reciente de Offline Translator:** Actualiza Offline Translator a una versión compatible y vuelve a intentarlo.
- **La traducción falló. Revisa los paquetes de idiomas y vuelve a intentarlo:** Abre Offline Translator y comprueba que estén instalados los paquetes que necesitas.
- **Traducción no disponible. Toca Traducir para reintentar:** Toca **Traducir** de nuevo.
- **Ninguna app pudo abrir Offline Translator ni su página de descarga:** Instala un navegador web y vuelve a intentarlo.
- **El idioma de destino guardado no está disponible en Offline Translator:** Elige otro **Idioma de destino**.

## Ajustes globales

<figure><a href="/docs/android/translation-settings.svg"><img src="/docs/android/translation-settings.svg" alt="Ajustes de traducción con el aviso de Offline Translator, Traducir mensajes automáticamente desactivado, Idioma de destino e Instalar desde GitHub." loading="lazy" width="360" height="440" /></a><figcaption class="type-small">La pantalla Traducir indica cuál es el motor recomendado y explica dónde se procesa el texto antes de que actives la traducción automática. Selecciona la imagen para ampliarla.</figcaption></figure>

Abre **Configuración > Voz e idioma > Traducir**. La pantalla recomienda Offline Translator, que traduce en tu dispositivo, y repite la advertencia de privacidad de arriba.

| Control | Efecto |
|---|---|
| Traducir mensajes automáticamente | Activa o desactiva la traducción automática en todos los chats que usan el ajuste global. Empieza desactivada. |
| Idioma de destino | El idioma al que se traducen los mensajes. Empieza en inglés. Al elegir un idioma de la lista, su paquete de idioma sigue sin instalarse hasta que lo añadas en Offline Translator. |
| Abrir motor | Abre Offline Translator, donde instalas y administras los paquetes de idiomas. Si no está instalado, este control muestra **Instalar desde Zapstore** o **Instalar desde GitHub**. |

**Traducir** en un mensaje siempre funciona, sea cual sea este ajuste. La traducción automática se ejecuta solo donde el ajuste efectivo del chat está activado.

## Un chat

Abre los detalles de un chat y toca **Traducir mensajes automáticamente** para definirlo en ese chat. La elección se guarda por separado para cada perfil. Los cambios se aplican en cuanto los haces, y **Cerrar** cierra el cuadro de diálogo.

- **Usar ajuste global** sigue **Configuración > Voz e idioma > Traducir**. **Activado** o **Desactivado** lo anulan solo para este chat.
- **Usar idioma de destino global** empieza marcado. Desmárcalo para elegir un **Idioma de destino** distinto para este chat.
- **Abrir motor** abre Offline Translator, o muestra una acción de instalación si no está instalado.

Cambiar el modo no cambia el idioma de destino. Estos ajustes solo guardan tus elecciones. El texto de los mensajes y las traducciones no se guardan en ellos.

[Configuración de Android](/docs/settings/android)
