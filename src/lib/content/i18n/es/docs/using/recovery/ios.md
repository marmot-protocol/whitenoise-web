# Copia de seguridad y recuperación de tu cuenta

Tu llave privada (nsec) es lo que te permite volver a entrar en este perfil. Haz una copia de seguridad antes de cerrar sesión, eliminar el perfil o pasarte a otro iPhone.

## Qué restaura una copia de seguridad de la llave

Una copia de seguridad de la llave privada restaura tu identidad: tu perfil y la capacidad de iniciar sesión como tú. El historial de mensajes y el estado del cifrado de grupos (MLS) se quedan en el dispositivo donde se crearon, fuera de la copia. Si te pasas a un iPhone nuevo solo con tu llave, tu identidad va contigo y tus conversaciones se quedan en el dispositivo antiguo. Mientras sigas con la sesión de este perfil abierta en White Noise en el dispositivo antiguo, puedes [vincular el iPhone nuevo](/docs/get-started/install/ios#link-this-iphone) para traer los chats. Los chats que requieren una actualización se activan cuando todos sus participantes actualizan White Noise. Sin un dispositivo vinculado, pide a los miembros que te inviten de nuevo para volver a unirte a los grupos.

<figure><a href="/docs/ios/devices.svg"><img src="/docs/ios/devices.svg" alt="Ajustes de Dispositivos con Añadir un dispositivo nuevo, Vincular a otro dispositivo, Inicios de sesión por revisar y Device Group Repair." loading="lazy" width="1206" height="2200" /></a><figcaption class="type-small">Configuración &gt; Dispositivos gestiona los dispositivos vinculados y los inicios de sesión no reconocidos. No había ningún dispositivo vinculado durante la captura. Selecciona la imagen para ampliarla.</figcaption></figure>

## Importación de copias de seguridad cifradas

White Noise exporta las copias de seguridad de identidad como cadenas NIP-49 `ncryptsec1` protegidas con tu frase de contraseña. Las pantallas de inicio de sesión actuales requieren una llave privada descifrada, que se muestra como `nsec` en estas guías. Antes de eliminar una identidad o los datos de su aplicación, mantén el perfil existente con la sesión iniciada en su dispositivo y ten a mano la copia de seguridad `ncryptsec1` y su frase de contraseña. Pide a los responsables del runtime o de la aplicación un método de confianza para descifrar NIP-49 de forma local, y confirma que produce tu `nsec` antes de eliminar nada. Guarda la llave y la frase de contraseña en dispositivos de confianza; evita los convertidores en línea y las subidas a la web.

## Haz una copia de seguridad de tu llave privada

Abre **Configuración > Llaves del perfil**. En **Haz una copia de tu llave privada**, elige cómo hacer la copia de seguridad.

**Con contraseña (recomendado)**

1. Toca **Crear copia con contraseña**.
2. En la hoja **Llave privada cifrada**, escribe la contraseña en **Contraseña** y en **Confirmar contraseña** y luego toca **Exportar**.
3. Se abre la hoja de compartir con tu copia de seguridad cifrada como texto ncryptsec1. Elige un destino seguro, como un gestor de contraseñas, y termina de guardarla allí.

Resultado esperado: el texto ncryptsec1 está guardado en el lugar que elegiste. Tocar **Exportar** abre la hoja para compartir con el texto de la copia. Abre el destino y comprueba que la copia llegó. White Noise nunca guarda la contraseña. Debe tener al menos 12 caracteres, y **Exportar** no se activa hasta que ambos campos coinciden. Mientras escribes, un medidor indica de forma aproximada si la contraseña es **Débil**, **Aceptable** o **Fuerte**. Guarda la contraseña a salvo y separada de la copia de seguridad, porque necesitas ambas para restaurar.

**Sin contraseña**

> **Advertencia:** **Crear copia sin contraseña** revela tu llave privada en texto plano y la marca de forma permanente como tratada de manera insegura. Cualquiera que tenga la llave exportada puede usar tu perfil. Usa la copia con contraseña a menos que necesites el nsec sin cifrar.

Toca **Crear copia sin contraseña** y luego confirma **¿Exportar sin contraseña?** con **Exportar llave**. Se abre la hoja de compartir con tu nsec.

Llaves del perfil muestra tu **Llave pública** como un npub. Compártela para que otras personas puedan encontrarte y conectar contigo. La fila **Llave privada** tiene **Mostrar clave privada** y **Copiar llave privada**. Cada una te pide confirmar primero, y cada una revela la llave en texto plano y la marca como tratada de manera insegura, así que úsalas solo cuando lo necesites. Si un perfil no puede exportar su llave privada, la pantalla dice **Esta cuenta no puede exportar una llave privada.**

## Inicia sesión con tu llave

1. En la pantalla **Iniciar sesión**, pega tu llave en **Llave privada**. Empieza por nsec.
2. Toca **Iniciar sesión**.

Si la aplicación informa de que la llave no es válida, comprueba que copiaste la llave completa e inténtalo de nuevo.

### Si la configuración se interrumpió

Aquí pueden aparecer dos acciones de recuperación, y funcionan de forma distinta:

- **Recuperar identidad** cubre un caso heredado: un inicio de sesión anterior que se detuvo antes de terminar la configuración. Elimina esa configuración local incompleta y lo reintenta. Un paquete de llaves (KeyPackage) del intento fallido puede seguir publicado en los relays.
- **Recuperar configuración** aparece en la pantalla **Recuperación del inicio de sesión** cuando White Noise no puede restaurar la configuración de inicio de sesión guardada de un perfil. Cierra la sesión del perfil y restablece su configuración. Los datos de los relays no cambian. Luego toca **Iniciar sesión** en ese perfil e introduce su llave privada para empezar una configuración nueva.

La pantalla **Recuperación del inicio de sesión** también tiene **Eliminar perfil de este dispositivo**. Borra la llave guardada y los chats locales de ese perfil. Los datos publicados permanecen en los relays, así que conserva tu llave privada para volver a iniciar sesión más adelante.

## Cierra sesión

En Configuración, toca **Cerrar sesión**. Deja **Borrar datos locales** desactivado y toca **Cerrar sesión** para conservar este perfil y sus chats en este dispositivo. Después, el perfil aparece en **Listo para iniciar sesión**, y su botón **Iniciar sesión** sigue pidiendo la llave privada. Toca **Iniciar sesión con otra cuenta** para usar una llave distinta. Activar **Borrar datos locales** borra en cambio los chats y archivos multimedia de este perfil, además de su llave secreta, de este dispositivo, así que haz primero una copia de seguridad de tu llave. Si este perfil tiene otros dispositivos vinculados, estos conservan los chats en los que están y terminan de quitar este dispositivo de esos chats. Tú sales de los demás. Salir de los chats puede tardar hasta un minuto. Tus otros dispositivos vinculados tardan unos 30 segundos en quitar este dispositivo de sus chats. Mantén White Noise abierto hasta que termine la limpieza. Si aparece **Detalles de la limpieza**, falló parte de la limpieza y muestra lo que puede quedar. Su sección **Tus otros dispositivos** indica si no se pudo contactar con tus otros dispositivos. Puede que sigan mostrando este dispositivo hasta que lo quites desde uno de ellos.

## Elimina un perfil

> **Advertencia:** **Eliminar perfil** cierra tu sesión y elimina de forma permanente los datos de este perfil de este dispositivo. Si vuelves a iniciar sesión con una llave secreta guardada, solo conservas la misma identidad de Nostr: los chats y archivos multimedia eliminados no se restaurarán, y necesitarás invitaciones nuevas para volver a unirte a los grupos. Los mensajes y la información del perfil en poder de otras personas o de relays independientes pueden permanecer.

1. Haz una copia de seguridad de tu llave privada y confirma que está guardada.
2. En Configuración, toca **Eliminar perfil**.
3. Revisa el resumen de lo que se elimina.
4. En **Nombre del perfil**, escribe el nombre del perfil exactamente y luego toca **Eliminar perfil**. Esto puede tardar hasta un minuto, así que mantén White Noise abierto.

Resultado esperado: se cierra la sesión del perfil y sus datos locales se eliminan de este iPhone. Si aparece **Detalles de la limpieza**, falló parte de la limpieza y muestra lo que puede quedar.

Si este perfil tiene otros dispositivos vinculados, la advertencia lo indica: esos dispositivos conservan los chats en los que están y terminan de quitar este de ellos.

## Cuando otro dispositivo desvincula este

Si otro de tus dispositivos quita este iPhone, White Noise muestra **Dispositivo desvinculado**. Se cierra la sesión de ese perfil en este iPhone y deja de recibir sus mensajes. **Quitar de este dispositivo** elimina el perfil y sus chats de este iPhone. Tócalo para quitarlos, o toca **Más tarde** para conservar la copia local por ahora.

Si más adelante vuelves a iniciar sesión con la misma llave, White Noise pregunta **¿Quitar el perfil desvinculado?** Quitarlo elimina la copia de los chats del perfil que hay en este dispositivo. Toca **Quitar e iniciar sesión** para continuar y, si quieres tener tus chats aquí, vuelve a [vincular este iPhone](/docs/get-started/install/ios#link-this-iphone). Toca **Cancelar** para detenerte.

Para eliminar todos los perfiles y todos los datos de White Noise a la vez, usa **Borrar datos de la app**, descrito en Ajustes de privacidad y seguridad.

## Relacionado

- [Ajustes de privacidad y seguridad](/docs/using/privacy/ios)
