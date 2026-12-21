# Dictar texto

Para usar el dictado, primero instala un servicio de voz.

## Configurar un servicio de voz

1. Instala [Offline Speech to Text](https://zapstore.dev/apps/naddr1qqtkzurs9ehkvenvd9hx2umsv4jkx6r5da6x27r5qyv8wumn8ghj7un9d3shjtn6v9c8xar0wfjjuer9wcpzpys5pkhzxd9dqp4ger8du6p5f6y43tcnzqktjzmwvahq5vumtay4qvzqqqr7pv8t57pf), disponible en Zapstore.
2. Después de instalarlo, ábrelo y sigue sus pasos de configuración, incluida cualquier descarga de modelos.
3. Luego vuelve a White Noise, abre **Configuración > Voz e idioma > Dictado** y elige un servicio en **Proveedor de voz**.

Los servicios que aparecen dependen de cuáles están instalados en el dispositivo. Si no encuentra ninguno, la aplicación te pide que instales y actives uno y que termines de configurarlo. Si Offline Speech to Text está instalado pero aún no está listo, la aplicación muestra **Abre Offline Speech to Text una vez para terminar la configuración y vuelve a intentarlo.** El teclado puede ofrecer su propia opción de dictado.

## Dictar un mensaje

Con Offline Speech to Text, el audio se procesa en este dispositivo. El servicio de voz de tu dispositivo puede enviar audio a su proveedor, así que comprueba qué servicio usas antes de dictar texto privado.

En un chat, toca **Dictar texto** en el cuadro de mensaje o, si no aparece en la barra de herramientas, en **Añadir adjunto**. La aplicación convierte tu voz en texto que puedes revisar y luego **Pegar** o **Enviar**. Nunca envía una grabación. Mientras el fragmento anterior aún se convierte en texto, **Dictar la siguiente parte** inicia de inmediato otra grabación y coloca primero el texto anterior. Para enviar audio, mantén pulsado el control de voz como se explica en [Mensajes de voz](/docs/using/media/android#voice-messages).

## Controles de dictado

<figure><a href="/docs/android/dictation-settings.svg"><img src="/docs/android/dictation-settings.svg" alt="Ajustes de Dictado con Obtener Offline Speech to Text, Proveedor de voz, Pausar otro audio, Terminar dictado y Abrir los ajustes de Android." loading="lazy" width="360" height="570" /></a><figcaption class="type-small">Los ajustes de Dictado definen el proveedor de voz, si se pausa otro audio y cuándo termina el dictado. Selecciona la imagen para ampliarla.</figcaption></figure>

| Control | Efecto |
|---|---|
| Obtener Offline Speech to Text | Abre la página de Zapstore de una app que transcribe voz en este dispositivo. No está en Google Play. Si la página no se puede abrir, la app lo indica. |
| Proveedor de voz | Automático o un proveedor concreto. El servicio de voz que Android tenga seleccionado tiene prioridad. Si no hay ninguno seleccionado, White Noise usa el proveedor que elijas aquí o, cuando solo hay un motor, ese motor. Cada proveedor lleva la etiqueta **Funciona dentro de White Noise**, **Abre la ventana del proveedor**, **Solo teclado** o **Compatibilidad en la app no verificada**. Elegir o cancelar no graba audio y deja tu borrador sin cambios. Después de elegir uno, toca de nuevo el dictado para empezar. |
| Pausar otro audio | Pausa la música y los pódcasts mientras dictas y los reanuda después. La voz de White Noise y los mensajes de voz siempre se pausan. |
| Terminar dictado | **Cuando elija Pegar o Enviar**, o tras un número de segundos de silencio que elijas en la lista. |
| Al terminar | Se aplica cuando el dictado termina por silencio. **Pegar en el borrador** te permite revisar o editar antes el texto. **Enviar mensaje** envía solo si el chat y el borrador no han cambiado. |
| Abrir los ajustes de Android | Abre los ajustes de entrada de voz de tu dispositivo, donde administras los servicios de voz y la escritura por voz del teclado. Si no se puede abrir, la app lo indica. |

Estos ajustes se aplican solo en este dispositivo. Si el envío se bloquea, el texto reconocido vuelve al borrador, así que revísalo antes de volver a enviar.

[Configuración de Android](/docs/settings/android)
