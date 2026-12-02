# Política de privacidad

**Última actualización: 13 de octubre de 2026**

---

## 1. Descripción general

Esta Política de privacidad explica cómo la Internet Privacy Foundation («IPF», «nosotros», «nos» o «nuestro») recopila, utiliza y divulga información en relación con White Noise (el «Servicio»).

White Noise funciona como una interfaz del Protocolo Marmot, un protocolo de mensajería privada con cifrado de extremo a extremo construido sobre Nostr. A diferencia de los clientes generales de Nostr, White Noise está diseñado específicamente para la mensajería privada y cifrada en grupo. Los mensajes enviados a través del Servicio se cifran con el protocolo Messaging Layer Security (MLS) y no pueden ser leídos por IPF ni por los operadores de relés.

Esta Política de privacidad se aplica únicamente a la información tratada a través de la infraestructura controlada por IPF. A efectos de la legislación aplicable en materia de protección de datos, la Internet Privacy Foundation actúa como responsable del tratamiento de la información tratada a través de la infraestructura controlada por IPF, salvo que se especifique lo contrario. IPF es una corporación sin fines de lucro de Wyoming.

---

## 2. Definiciones

**«Cifrado de extremo a extremo»** significa el proceso criptográfico mediante el cual los mensajes se cifran en el dispositivo del remitente y solo pueden ser descifrados por los destinatarios previstos. IPF no puede leer el contenido de los mensajes cifrados transmitidos a través del Servicio.

**«Contenido alojado externamente»** significa cualquier archivo multimedia referenciado dentro de un evento de Nostr que se almacena en infraestructura de terceros.

**«Infraestructura controlada por IPF»** significa las apps de White Noise, los sitios web, las API, los relés, el almacenamiento multimedia y otros sistemas que son propiedad de IPF o están controlados por ella.

**«Protocolo Marmot»** significa el protocolo de mensajería de grupo cifrada basado en MLS y construido sobre Nostr, que el Servicio utiliza para las comunicaciones privadas.

**«MLS»** significa el protocolo Messaging Layer Security (RFC 9420), un estándar de la IETF para la mensajería de grupo con cifrado de extremo a extremo. MLS ofrece secreto hacia adelante y seguridad posterior a la vulneración, lo que significa que, si las claves actuales se ven comprometidas, los mensajes pasados no quedan expuestos y se limita la exposición de los mensajes futuros.

**«Nostr»** significa el protocolo descentralizado conocido como «Notes and Other Stuff Transmitted by Relays», que permite a los usuarios publicar, recuperar y verificar contenido mediante pares de claves criptográficas y mensajes firmados.

**«Evento de Nostr»** significa un objeto de datos firmado criptográficamente y publicado mediante el protocolo Nostr. Un evento de Nostr puede incluir una clave pública, una marca de tiempo, un tipo de evento, contenido, etiquetas, metadatos y una firma digital. Una vez difundidos, los eventos de Nostr pueden almacenarse o replicarse en varios relés independientes, incluidos relés que IPF no posee ni controla.

**«Par de claves de Nostr»** significa el par de claves criptográficas pública y privada que se utiliza para crear, firmar y autenticar eventos de Nostr. La clave pública funciona como identificador de usuario en todo el protocolo Nostr, y la clave privada es necesaria para firmar eventos y demostrar la autoría.

**«Relé»** significa un servidor que implementa el protocolo Nostr para recibir, almacenar, indexar o redistribuir eventos de Nostr. Algunos relés son operados por IPF; otros son operados por terceros independientes.

**«Contenido del usuario»** significa cualquier evento de Nostr, mensaje cifrado, archivo multimedia, metadatos, información de perfil u otro material enviado, publicado o puesto a disposición de otro modo por un usuario a través del Servicio.

**«Uso y telemetría»** significa el uso compartido opcional de analítica de producto y telemetría descrito en la Sección 6. Está desactivado de forma predeterminada y se controla con una única opción en la app.

**«Registro de diagnóstico de grupos»** significa un archivo de diagnóstico local opcional que registra operaciones de grupos y mensajes a nivel de protocolo, utilizado para investigar problemas de entrega o del estado de un grupo. El registro de diagnóstico de grupos está desactivado de forma predeterminada, tiene su propio consentimiento independiente y se describe en la Sección 7.

---

## 3. Diseño no custodial

White Noise está diseñado como una aplicación no custodial. IPF no almacena tu clave privada de Nostr y no mantiene una cuenta tradicional en tu nombre. Tus interacciones con el Servicio se asocian con tu clave pública y con los eventos de Nostr que publicas o recuperas.

Tu clave privada de Nostr se genera y se almacena localmente en tu dispositivo. Eres responsable de hacer copias de seguridad de tu clave privada y de protegerla. Si pierdes el acceso a tu clave privada, IPF no puede recuperarla.

Todos los mensajes de grupo están cifrados de extremo a extremo con el Protocolo Marmot. IPF no puede leer el contenido de tus mensajes.

---

## 4. Cómo funciona la app

White Noise se ejecuta localmente en tu dispositivo. Tus claves privadas nunca salen de tu dispositivo, y todo el cifrado y descifrado de mensajes se realiza en el propio dispositivo. La app se comunica con los siguientes sistemas externos:

**Relés de Nostr.** La app incluye un conjunto de relés predeterminados, pero puedes añadirlos, eliminarlos o reemplazarlos en cualquier momento. Los relés almacenan y reenvían eventos de Nostr. IPF opera relés que solo aceptan los tipos de evento necesarios para el funcionamiento de White Noise. Otros relés son operados por terceros independientes. Los eventos públicos publicados en relés operados por IPF son de acceso público; las comunicaciones privadas se almacenan y se transmiten como eventos cifrados. Cuando te conectas a un relé, su operador, incluida IPF en el caso de los relés que opera, puede observar tu dirección IP, la información de conexión, los metadatos de los eventos y los eventos públicos o cifrados que publicas o recuperas. El contenido de los mensajes está cifrado de extremo a extremo y los operadores de relés no pueden leerlo. Además, los eventos de mensajes de grupo se publican con pares de claves de Nostr efímeros en lugar de tu par de claves de identidad, lo que reduce la vinculación directa con tu clave pública de identidad, pero no elimina la información disponible a partir de los metadatos de conexión.

**Servidores Blossom.** La app utiliza servidores Blossom para alojar archivos multimedia (como imágenes y archivos adjuntos). Puedes configurar tu propio servidor Blossom o usar cualquiera de acceso público. IPF no opera ningún servidor Blossom. Cuando subes o recuperas archivos multimedia, el operador del servidor Blossom puede observar tu dirección IP.

Los archivos multimedia se dividen en dos categorías en lo que respecta a la privacidad. Las fotos de perfil y otros archivos multimedia públicos del perfil se suben sin cifrar, ya que están pensados para ser visibles públicamente en la red Nostr. Los archivos multimedia compartidos en conversaciones de grupo cifradas se cifran de extremo a extremo antes de subirse: los operadores de servidores Blossom que almacenan esos archivos solo ven texto cifrado y no tienen ninguna posibilidad de ver el contenido.

**Transponder (notificaciones push).** Si activas las notificaciones push, la app se conecta a Transponder, un servicio de relé de notificaciones operado por IPF. Transponder enruta eventos de notificación cifrados a tu dispositivo. Las solicitudes de notificación se envían con pares de claves de Nostr efímeros, lo que significa que IPF no puede vincular una solicitud de notificación con tu clave pública de identidad. IPF puede descifrar los tokens de notificación para obtener el token push subyacente de Apple o Google necesario para la entrega, pero no tiene forma de asociar ese token con tu identidad de Nostr. El contenido de las notificaciones está cifrado y IPF no puede leerlo.

**Uso y telemetría (solo con consentimiento).** La opción de compartir uso y telemetría está desactivada de forma predeterminada y requiere una elección explícita y afirmativa en la app. Si lo activas, la app envía dos flujos independientes a servidores operados por IPF: analítica de producto a una instancia de Aptabase alojada por IPF (`aptabase.ipf.dev`) y telemetría a un recolector de OpenTelemetry alojado por IPF (`otlp.ipf.dev`). IPF no utiliza ningún servicio de analítica, atribución o publicidad de terceros para este fin, y la app no contiene identificadores publicitarios ni ningún SDK de informes de fallos. La analítica de producto utiliza eventos predefinidos y valores agrupados en intervalos. La telemetría informa de mediciones agregadas de rendimiento e incluye un identificador de instalación restablecible, información de la app y del dispositivo, y direcciones de relés. Ninguno de los dos flujos incluye contenido de mensajes, contactos, identificadores de cuenta o de grupo, claves públicas, nombres de archivo ni términos de búsqueda. Puedes desactivar el uso compartido en cualquier momento en los ajustes de la app. La Sección 6 describe exactamente qué se recopila, qué observan nuestros servidores y durante cuánto tiempo se conserva.

**Registros de diagnóstico de grupos (solo con consentimiento).** El registro de diagnóstico de grupos está desactivado de forma predeterminada y es una opción independiente del uso y la telemetría. En iOS, **Compartir registros de diagnóstico de grupos** registra y sube automáticamente los registros de todos los perfiles del dispositivo, incluidos los registros elegibles que ya estén almacenados localmente. En Android, **Compartir registros de diagnóstico de grupos** (Share group diagnostic logs) registra archivos de diagnóstico localmente y sube automáticamente los archivos elegibles, con una confirmación adicional antes de activar el uso compartido. Ambos envían los registros al servicio Goggles de IPF; el envío automático no requiere aprobación para cada archivo. Otros clientes pueden ofrecer registro local y una exportación manual independiente; sigue los controles y la información que muestre tu cliente. Los registros de diagnóstico de grupos son más sensibles que el uso y la telemetría: registran identificadores de grupos y de mensajes, así como las direcciones de los relés implicados, pero nunca el contenido de los mensajes ni material de claves. La Sección 7 lo describe en detalle.

**Bloqueo.** White Noise oculta los mensajes y las invitaciones de los usuarios que bloqueas, y el usuario bloqueado no recibe ninguna notificación. Tus bloqueos se almacenan como entradas cifradas en tu lista de silenciados de Nostr y se publican en tus relés, de modo que los relés y otros usuarios pueden ver que tienes una lista de silenciados, pero no quién figura en ella. Las entradas añadidas públicamente por otras apps de Nostr siguen siendo públicas. El bloqueo no impide que esos usuarios publiquen eventos en los relés ni que te contacten mediante otra identidad o aplicación. Por sí solo, el bloqueo no envía nada a IPF.

**Moderación de grupos.** Las denuncias de mensajes dentro de un grupo, incluidos sus motivos e identificadores, permanecen dentro del grupo cifrado y son visibles para todos los miembros del grupo. Solo los administradores del grupo pueden actuar sobre esas denuncias mediante los controles de moderación del grupo. IPF no puede leer las denuncias dentro del grupo ni el contenido de los mensajes denunciados. La eliminación por parte de un administrador oculta un mensaje en los clientes que cooperan; no elimina el evento cifrado de los relés ni garantiza el borrado de las copias conservadas por los destinatarios.

**Denuncias a White Noise.** Cuando eliges Reportar en un chat directo, mantienes activada la opción «Enviar a White Noise» al denunciar en un grupo, o eliges Bloquear y reportar, White Noise envía a IPF una denuncia de moderación. Está cifrada de extremo a extremo para IPF y se publica en relés operados por IPF mediante una conexión que no inicia sesión como tu cuenta. La Sección 5 enumera lo que contiene una denuncia. IPF utiliza las denuncias únicamente para revisar abusos y hacer cumplir los Términos del servicio.

**Dictado y lectura en voz alta en Android.** El dictado es opcional. El servicio de reconocimiento de voz de Android que hayas seleccionado recibe el audio del micrófono y puede enviarlo a su proveedor para transcribirlo, conforme a la política de ese proveedor. White Noise muestra un aviso antes de activar el reconocimiento externo e inserta el texto devuelto en tu borrador; el envío automático es una opción explícita independiente. La lectura en voz alta de Android utiliza voces sin conexión instaladas y no selecciona voces marcadas como que requieren conexión de red. Estas funciones opcionales son independientes de la analítica de uso y del envío de registros de diagnóstico.

**Agentes de IA que conectas (opcional).** White Noise no incluye, opera ni proporciona ningún modelo de inteligencia artificial (IA), agente de IA ni función de IA, e IPF no envía tus mensajes ni otro contenido a ningún servicio de IA. White Noise puede ofrecer instrucciones de configuración o un prompt que puedes copiar para conectar un agente o un entorno de agentes que ya utilizas, por ejemplo uno que se ejecute en tu propia computadora. La única información personal del prompt copiado es tu clave pública (npub), y White Noise no envía nada al agente ni a ningún proveedor de IA por sí mismo. Un agente conectado participa en una conversación como cualquier otro miembro: los mensajes de las conversaciones que incluyen al agente son descifrados por el conector que instalas y se pasan a ese agente o entorno, que a su vez puede enviarlos al proveedor de IA que utilice. Esos agentes, entornos y proveedores de IA no son operados por IPF y tratan tu información conforme a sus propias condiciones y políticas de privacidad. IPF no recibe, revisa ni almacena nada de lo que intercambies con ellos. Si otro miembro añade un agente a un grupo al que perteneces, los mensajes de ese grupo se comparten con ese agente de la misma manera.

**Giphy (búsqueda de GIF, donde esté disponible).** Si usas el selector de GIF, la app consulta a Giphy, un servicio de terceros que IPF no opera. Tus términos de búsqueda y tu dirección IP son visibles para Giphy y se tratan conforme a la política de privacidad propia de Giphy. Un GIF que envías se entrega dentro de tu conversación cifrada como cualquier otro archivo multimedia.

**Búsqueda de imágenes en la web en iOS.** Cuando usas la búsqueda de imágenes en la web para una foto de perfil o de grupo, tus términos de búsqueda se envían a DuckDuckGo. En el selector de fotos de perfil, las búsquedas se ejecutan mientras escribes, tras una breve pausa; el selector de fotos de grupo busca cuando envías una consulta. Cargar las miniaturas de los resultados, las vistas previas o una imagen seleccionada también contacta con los proveedores que alojan esas imágenes. DuckDuckGo y los proveedores de imágenes contactados pueden ver tu dirección IP y tratan las solicitudes conforme a sus propias políticas de privacidad. Cargar la URL directa de una imagen también contacta con su servidor. Estas solicitudes son independientes del consentimiento de uso y telemetría y del envío de registros de diagnóstico.

**Donaciones con Apple Pay en iOS.** Si decides donar dentro de la app de iOS, Apple Pay presenta el pago para tu autorización y Stripe lo procesa para IPF. Este flujo de donación es opcional e independiente del uso de White Noise para la mensajería. La Sección 5 describe la información del donante implicada.

IPF no puede leer tus mensajes. Si compartes registros de diagnóstico de grupos, IPF puede ver los metadatos limitados de grupos y mensajes descritos en la Sección 7, pero no el contenido de tus mensajes ni los miembros del grupo por nombre o clave pública. Ten en cuenta que tu lista de contactos de Nostr es un evento público en la red Nostr y puede ser visible para cualquiera, incluidos los operadores de relés; esto es una propiedad del protocolo Nostr, no algo específico de White Noise. IPF tampoco tiene visibilidad de tu actividad en relés o servidores Blossom que no opera, salvo por la información que decidas compartir: la calidad de conexión agregada etiquetada por dirección de relé en la Sección 6 y los metadatos de diagnóstico de grupos, más detallados, de la Sección 7.

---

## 5. Información que recopilamos

IPF puede recopilar y tratar categorías limitadas de información en relación con el Servicio.

**Información que proporcionas directamente:** Eventos públicos que publicas en relés operados por IPF, incluidos los metadatos del perfil de Nostr (como el nombre para mostrar, la foto de perfil y la biografía), y las comunicaciones o los informes de soporte que envías directamente a IPF. Las denuncias de moderación que envías a IPF se describen más abajo. Las denuncias de mensajes dentro de un grupo son diferentes: sus motivos e identificadores permanecen dentro del grupo cifrado y no se envían a IPF.

**Denuncias de moderación:** Si denuncias a un usuario ante IPF, IPF recibe la clave pública del usuario denunciado, el motivo que elegiste, cualquier explicación que añadas (hasta 1.000 caracteres), si además bloqueaste a ese usuario, tu clave pública como denunciante y la hora en que llegó la denuncia. El relé que la recibe puede ver tu dirección IP, como en cualquier conexión a un relé. Una denuncia nunca incluye contenido de mensajes, identificadores de mensajes o de conversaciones, ni información sobre otros miembros del grupo. Una denuncia que no se puede enviar de inmediato permanece en tu dispositivo y su envío se reintenta durante un máximo de siete días.

**Información recopilada automáticamente:** IPF recopila solo la información mínima necesaria para que el Servicio funcione. Cuando te conectas a la infraestructura controlada por IPF (como relés o API), recopilamos la dirección IP y los registros de conexión necesarios para operar esos sistemas. Aparte de la analítica del sitio web descrita inmediatamente a continuación, esta información no se utiliza para el seguimiento ni para analítica más allá de lo necesario para mantener la fiabilidad y la seguridad del servicio.

**Analítica del sitio web:** El sitio web de White Noise utiliza un servicio de analítica autoalojado y sin cookies, operado por IPF (`analytics.ipf.dev`), para contar las visitas a las páginas. Registra la página visitada, la página de referencia, el navegador y el sistema operativo, el tamaño de pantalla y un país aproximado derivado de tu dirección IP. No establece cookies ni identificadores de seguimiento entre sitios, y agrupa las visitas repetidas mediante un valor rotativo derivado de tu dirección IP y tu navegador en lugar de un identificador persistente. La analítica del sitio web es independiente del uso y la telemetría dentro de la app descritos en la Sección 6 y no está vinculada a tu uso de la app.

Si activas el uso y la telemetría, recopilamos además las mediciones agrupadas de uso de funciones y de fiabilidad descritas en la Sección 6, junto con la información de la app y del dispositivo, los identificadores de sesión temporales y el identificador de instalación aleatorio que se describen allí. Nuestro servidor de analítica también obtiene un valor diario de agrupación de dispositivos y un país o región aproximados a partir de la dirección IP de la solicitud. Esta información no contiene contenido de mensajes, claves privadas ni ningún identificador que la vincule con tu identidad de Nostr, tu cuenta o tus grupos.

**Tokens de notificaciones push:** Si activas las notificaciones push, el Servicio puede transmitir un token de notificación a la infraestructura controlada por IPF (el servicio Transponder) para entregar las notificaciones. Transponder utiliza el token push de la plataforma subyacente para enrutar las notificaciones a tu dispositivo. Las solicitudes de notificación utilizan claves de protocolo efímeras en lugar de una clave pública de identidad, como se describe en la Sección 4. El contenido de las notificaciones está cifrado y IPF no puede leerlo.

**Datos de uso y telemetría (con consentimiento):** Si activas el uso y la telemetría, el Servicio recopila la información de uso y fiabilidad agrupada en intervalos descrita en la Sección 6. El Servicio no recopila informes de fallos y no contiene ningún SDK de informes de fallos.

**Datos de registros de diagnóstico de grupos (con consentimiento):** Si activas el envío automático de registros de diagnóstico de grupos en iOS o el envío de registros técnicos en Android, o envías manualmente un registro a IPF desde un cliente que admita la exportación, el Servicio transmite la información de diagnóstico a nivel de protocolo descrita en la Sección 7. El envío automático de registros técnicos es una opción independiente del uso y la telemetría.

**Información de donaciones con Apple Pay (solo iOS):** Si autorizas una donación en la app de iOS, IPF recopila el nombre y la dirección de correo electrónico que proporcionas para esa donación. IPF también recibe un registro de la donación, que incluye su importe, moneda, fecha, estado y referencia de la transacción. Stripe, nuestro proveedor de pagos, recibe la información de pago y de la transacción necesaria para procesar la donación. Esto puede incluir tu nombre y tu dirección de correo electrónico, según los datos de pago proporcionados en el flujo de donación. Stripe trata la información de pago conforme a su [Política de privacidad](https://stripe.com/privacy).

Utilizamos la información del donante para procesar y confirmar las donaciones, proporcionar recibos, responder a consultas sobre donaciones o pagos, gestionar reembolsos o disputas, y cumplir obligaciones contables y legales. No se requiere un nombre ni una dirección de correo electrónico para usar White Noise para la mensajería, y hacer una donación no crea una cuenta de mensajería ni da acceso a funciones de pago. Este flujo de donación no depende de las opciones independientes para compartir uso, telemetría o registros de diagnóstico de grupos.

Proporcionar determinada información puede ser necesario para usar funciones específicas del Servicio. Si decides no proporcionar dicha información, es posible que algunas funciones no funcionen como se espera.

---

## 6. Uso y telemetría (con consentimiento)

White Noise puede compartir, de forma opcional, información sobre cómo se usa la app y con qué fiabilidad funciona. Esta sección describe ese uso compartido por completo.

**Está desactivado de forma predeterminada.** Nada de lo descrito en esta sección se recopila ni se transmite a menos que hagas una elección explícita y afirmativa para activar el uso y la telemetría en la app. Rechazarlo no te priva de ninguna función. Si el alcance de lo que se compartiría cambia de forma sustancial, la app vuelve a preguntar en lugar de mantener una elección anterior.

**Una opción, dos flujos.** Un único ajuste de la app controla dos flujos independientes, ambos enviados a servidores operados por IPF. En iOS, este ajuste es **Compartir uso y telemetría** y se aplica a todos los perfiles del dispositivo:

- **Analítica de producto,** enviada a una instancia de Aptabase alojada por IPF (`aptabase.ipf.dev`), que registra qué funciones se usan y si tienen éxito.
- **Telemetría,** enviada a un recolector de OpenTelemetry alojado por IPF (`otlp.ipf.dev`), que registra mediciones agregadas de rendimiento y fiabilidad.

IPF no utiliza ningún servicio de analítica, atribución o publicidad de terceros para este fin. La app no contiene identificadores publicitarios ni ningún SDK de informes de fallos, y no envía informes de fallos.

**Qué contiene la analítica de producto.** La analítica de producto se limita a un catálogo fijo de nombres de eventos y valores de propiedades. Los eventos no pueden llevar texto libre: cada propiedad es un valor elegido de una lista predefinida, un indicador de verdadero o falso, un intervalo de recuento (por ejemplo `1`, `2`, `3–5`, `11–20`, `1001+`) o un intervalo de duración (por ejemplo «hasta 250 ms» o «hasta 5 segundos»). No se transmiten recuentos exactos, tiempos exactos ni texto de errores sin procesar. Un evento transmitido incluye:

- El nombre del evento y sus valores de propiedades predefinidos, por ejemplo que se abrió una pantalla de conversación, que un paso de la incorporación se completó con éxito, que falló la subida de un archivo multimedia o que el envío de un mensaje tardó menos de un segundo
- La versión de la app, el nombre del sistema operativo y su versión principal, una clase de dispositivo («teléfono» o «tableta»), la superficie de la app y si la compilación es de desarrollo
- La versión del kit de desarrollo de Marmot subyacente
- Un identificador de sesión temporal aleatorio, que caduca tras 30 minutos de inactividad y, como máximo, al cabo de una hora
- Para las mediciones agregadas, un nuevo identificador aleatorio para cada ventana de 15 minutos

**La analítica de producto nunca contiene** el contenido de los mensajes ni ninguna parte de él; tu clave pública o privada de Nostr; identificadores de cuenta, de grupo, de mensaje o de evento; listas de contactos ni miembros de grupos; direcciones de relés, servidores o archivos multimedia; nombres de archivos multimedia ni tamaños de archivo exactos; términos de búsqueda; emojis ni reacciones elegidas; tokens de notificaciones push; ni texto de errores sin procesar.

**Qué contiene la telemetría.** La telemetría consiste en contadores agregados e histogramas de intervalos fijos acumulados en tu dispositivo durante un periodo de informe, por ejemplo cuántas publicaciones de mensajes tuvieron éxito o la distribución del tiempo entre que un relé entrega un mensaje y otro relé entrega ese mismo mensaje. No contiene registros por mensaje ni por evento. Se transmite con:

- Un identificador de instalación aleatorio, creado cuando activas el uso compartido. No se deriva de tu identidad de Nostr, de tu cuenta ni de tu dispositivo, y se descarta y se reemplaza si desactivas el uso compartido y lo vuelves a activar más tarde.
- El tipo y la versión del sistema operativo, y el identificador del modelo del dispositivo (por ejemplo, el modelo de hardware de tu teléfono)
- La versión de la app y el entorno de despliegue

La telemetría también incluye **direcciones de relés**, lo que permite a IPF recibir información agregada de rendimiento sobre los relés que usas, incluidos los relés de terceros. Esto es independiente de la información de conexión y los eventos que IPF observa cuando usas sus propios relés. Para elegir buenos relés predeterminados y detectar los que fallan, las mediciones de rendimiento de los relés se etiquetan con el relé al que describen. En una instalación con el uso compartido activado, esto significa que IPF puede ver la calidad de conexión agregada de los relés que usa esa instalación, pero no qué cuentas, grupos o mensajes estuvieron implicados, ni el contenido de nada de lo enviado a través de ellos. La telemetría no lleva ningún identificador de cuenta, miembro, grupo, suscripción o mensaje, ninguna clave pública y ningún campo derivado de la IP.

**Qué observan nuestros servidores.** Como estos flujos son solicitudes de red ordinarias, nuestros servidores reciben tu dirección IP en tránsito, igual que cualquier servidor al que te conectes.

Nuestro servidor de analítica ejecuta Aptabase en su configuración estándar, lo que implica dos cosas además del contenido de los eventos descrito arriba. Deriva un valor de agrupación diario a partir de la dirección IP y el agente de usuario de la solicitud, de modo que las distintas sesiones del mismo dispositivo en el mismo día puedan contarse como un único dispositivo activo. También añade un país y una región aproximados derivados de la dirección IP. La dirección IP en sí no se almacena como campo de los eventos; como en cualquier servidor, la infraestructura de ingesta puede guardar registros de conexión, que IPF minimiza y conserva durante un periodo limitado.

El efecto práctico es que nuestro servidor de analítica puede agrupar la actividad de un día de un mismo dispositivo y puede saber de qué país o región procede. No puede vincular esa actividad con tu clave pública de Nostr, tu cuenta, tus grupos, tus contactos ni ningún mensaje, porque nunca se transmite ningún identificador de ese tipo. Estas agrupaciones son medidas aproximadas de actividad, no personas verificadas. IPF no intenta reconstruir identidades entre sesiones y no combina esta información con ningún otro conjunto de datos.

También somos deliberadamente claros sobre los límites de la anonimización: los identificadores temporales reducen, pero no eliminan, la posibilidad de que un evento poco frecuente, un patrón de tiempos inusual o los registros a nivel de infraestructura puedan distinguir un dispositivo de otro.

**Retirada del consentimiento y conservación.** Puedes desactivar el uso y la telemetría en cualquier momento en los ajustes de la app. Al hacerlo se detienen ambos flujos, se descarta todo lo que esté en cola en tu dispositivo y aún no se haya enviado, y se rota el identificador de instalación de la telemetría. Desactivar el uso compartido no elimina los datos que ya hayan recibido nuestros servidores.

Los registros de analítica de uso están programados para su eliminación automática 180 días después de su recopilación. La telemetría se conserva durante 90 días.

IPF trata esta información sobre la base de tu consentimiento. Como estos registros no contienen ningún identificador que IPF pueda vincular contigo, IPF por lo general no puede localizar tus registros individuales en respuesta a una solicitud de acceso, rectificación o supresión; desactivar el uso compartido es la forma eficaz de ejercer control sobre ellos. Puedes dirigir tus preguntas a privacy@ipf.dev.

---

## 7. Registros de diagnóstico de grupos (con consentimiento)

Por separado del uso y la telemetría, White Noise puede generar un registro de diagnóstico de grupos detallado para ayudar a investigar problemas difíciles del protocolo: mensajes que no llegan o un grupo cuyo estado criptográfico ha divergido entre dispositivos.

**El registro de diagnóstico de grupos está desactivado de forma predeterminada y tiene su propio consentimiento independiente.** Activar el uso y la telemetría no activa el registro de diagnóstico de grupos, y activar el registro de diagnóstico de grupos no activa el uso y la telemetría.

**Envío automático de registros de diagnóstico de grupos en iOS.** Al activar **Compartir registros de diagnóstico de grupos** se habilitan el registro local y las subidas automáticas al servicio Goggles de IPF para todos los perfiles del dispositivo. Puede subir registros elegibles que ya estén almacenados localmente. No apruebas cada archivo por separado. Desactivar el uso compartido detiene el registro nuevo e impide nuevos lotes de subida automática; un lote que ya esté en curso puede terminar. No elimina los registros locales ni los ya subidos.

**Envío automático de registros técnicos en Android.** El control **Compartir registros de diagnóstico de grupos** (Share group diagnostic logs) de Android registra localmente un archivo al que solo se añaden datos y envía automáticamente los archivos de registro de diagnóstico de grupos elegibles a Goggles, operado por IPF. Esto abarca todos los perfiles de esa instalación y puede incluir archivos registrados antes de la última activación. Una confirmación identifica al destinatario y los datos sensibles antes de que se active el uso compartido. Las versiones actualizadas de Android requieren una nueva confirmación en lugar de tratar una elección anterior de registro local como permiso para subidas automáticas. Cancelar deja el uso compartido desactivado. Desactivar el uso compartido detiene el registro nuevo e impide nuevos lotes de subida. Un lote que ya esté en curso puede terminar de subir sus archivos. Desactivar el uso compartido no elimina los archivos ya almacenados localmente ni los subidos.

**Exportación manual y otros clientes.** Un cliente también puede permitirte crear una copia de los registros de diagnóstico de grupos locales y elegir su destinatario mediante los controles de compartir del sistema operativo. Esa exportación es una acción independiente. En los clientes que ofrecen solo registro local, los archivos permanecen en el dispositivo hasta que los exportes de forma explícita.

**Los registros de diagnóstico de grupos son más sensibles que la información descrita en la Sección 6 y no están anonimizados.** Por cada operación de protocolo, un registro puede incluir la operación y su resultado, marcas de tiempo, identificadores de grupos, identificadores de mensajes y de eventos, números de época del grupo, las direcciones de los relés y las suscripciones implicadas, un identificador de la instalación de la app y una referencia con hash derivada del identificador de tu cuenta en lugar del propio identificador de la cuenta. Los registros también pueden describir cambios de membresía mediante referencias con hash. Las subidas desde iOS incluyen el modelo de hardware, la plataforma y la versión de la app.

**Los registros de diagnóstico de grupos no contienen** el contenido descifrado de ningún mensaje, valores del estado del grupo en texto plano, tu clave privada ni ningún otro material de claves, ni tu identidad de cuenta completa.

Cuando un registro de diagnóstico de grupos llega a IPF mediante el envío automático o la exportación manual, IPF puede ver metadatos sobre tus grupos: que existen determinados grupos y mensajes, cuándo ocurrieron operaciones sobre ellos y qué relés estuvieron implicados. IPF sigue sin poder ver lo que dijo nadie, y el registro no identifica a los miembros del grupo por nombre ni por clave pública. Los registros de diagnóstico de grupos subidos se tratan como sensibles, el acceso se restringe al personal que investiga el problema notificado y se eliminan de nuestros servidores a los 30 días.

**Borrado de registros y solicitud de eliminación.** En iOS, **Borrar registros de diagnóstico** elimina los archivos de diagnóstico locales de todos los perfiles del dispositivo. No elimina las copias subidas ni desactiva el registro y las subidas automáticas. Para solicitar la eliminación de los registros subidos que conserva IPF, escribe a [privacy@ipf.dev](mailto:privacy@ipf.dev) con el asunto «White Noise data deletion», como se describe en la [Sección 14](#section-14). Borrar localmente, desactivar el uso compartido y solicitar la eliminación en el servidor son acciones independientes.

---

## 8. Datos públicos, controlados por IPF y de terceros

Como el Servicio funciona sobre Nostr, es importante entender cómo se tratan las distintas categorías de datos.

**Datos públicos de Nostr:** Los metadatos del perfil de Nostr y ciertos eventos a nivel de protocolo (como los paquetes de llaves utilizados para configurar grupos MLS) se publican en relés de Nostr y por lo general son públicos. Una vez publicados, esos datos pueden almacenarse o replicarse en relés independientes fuera del control de IPF.

**Datos de mensajes cifrados:** El contenido de los mensajes transmitidos a través del Servicio está cifrado de extremo a extremo. Los textos cifrados pueden almacenarse en relés de Nostr, pero los operadores de relés e IPF no pueden leer su contenido.

**Datos controlados por IPF:** La información tratada o almacenada en la infraestructura controlada por IPF, como los registros, los tokens de notificación y los datos de los relés, está sujeta a esta Política.

**Datos de terceros:** El Servicio puede mostrar contenido alojado externamente almacenado en servidores, relés o proveedores de almacenamiento de terceros, o enlazar a él. IPF no posee ni controla esos sistemas y no es responsable de sus prácticas de tratamiento de datos. Por ejemplo, los resultados de la búsqueda de GIF los proporciona Giphy, que recibe tus términos de búsqueda y tu dirección IP cuando usas esa función. Del mismo modo, si conectas un agente de IA o un entorno de agentes, los mensajes que recibe son tratados por ese agente y por cualquier proveedor de IA que utilice, no por IPF, como se describe en la Sección 4.

---

## 9. Cómo usamos la información

IPF trata la información en la medida razonablemente necesaria para operar, proteger, mantener y mejorar el Servicio. Esto incluye:

- Transmitir y enrutar eventos de Nostr
- Entregar notificaciones push a tu dispositivo
- Mantener la fiabilidad, el rendimiento y la seguridad de la infraestructura controlada por IPF
- Detectar y prevenir abusos, fraudes o actividades ilegales
- Revisar las denuncias de moderación y hacer cumplir nuestros Términos del servicio, incluida la eliminación de contenido de la infraestructura controlada por IPF y la restricción del acceso a ella
- Responder a consultas de soporte
- Entender qué funciones se usan y dónde la app falla o rinde mal, cuando has activado el uso y la telemetría
- Investigar problemas de entrega o del estado de un grupo a partir de los registros de diagnóstico de grupos que aceptas compartir de forma explícita
- Procesar donaciones opcionales y proporcionar recibos y atención a los donantes
- Cumplir la legislación aplicable

La información de uso y telemetría se utiliza únicamente para entender y mejorar cómo funciona el Servicio. Nunca se utiliza para publicidad, nunca se vende ni se comparte para publicidad conductual entre contextos y nunca se utiliza para elaborar un perfil de un usuario individual.

IPF nunca tiene acceso al contenido de los mensajes. Como todos los mensajes se cifran de extremo a extremo en tu dispositivo antes de su transmisión, IPF no puede leer, usar ni tratar el contenido de los mensajes para ningún fin.

---

## 10. Bases jurídicas del tratamiento

Cuando resulte aplicable conforme a la legislación de protección de datos, IPF trata los datos personales sobre las siguientes bases jurídicas:

- **Para operar y prestar el Servicio,** incluida la transmisión de eventos de Nostr y la entrega de notificaciones: intereses legítimos
- **Para mantener la seguridad y prevenir abusos:** intereses legítimos y obligaciones legales
- **Para revisar las denuncias de moderación y hacer cumplir nuestros Términos del servicio:** intereses legítimos (mantener seguros a los usuarios y la infraestructura controlada por IPF libre de abusos) y, cuando corresponda, obligaciones legales
- **Para procesar una donación opcional que solicites y proporcionar un recibo:** ejecución de la transacción de donación
- **Para cumplir la legislación aplicable,** incluida la respuesta a solicitudes legítimas: obligaciones legales
- **Cuando sea necesario, sobre la base del consentimiento del usuario** (p. ej., activar el uso y la telemetría, habilitar el envío automático de registros técnicos o enviar manualmente un registro de diagnóstico de grupos a IPF): consentimiento

Cuando IPF se basa en intereses legítimos, lo hace tras considerar el posible impacto sobre los usuarios y sus derechos. Como el contenido de los mensajes está cifrado de extremo a extremo con MLS, IPF es técnicamente incapaz de descifrar o proporcionar el contenido en texto plano de los mensajes en ninguna circunstancia, incluso en respuesta a solicitudes legales.

---

## 11. Divulgación de información

IPF puede divulgar información a proveedores de servicios que tratan datos en nuestro nombre y conforme a nuestras instrucciones para apoyar el funcionamiento de la infraestructura controlada por IPF, para cumplir obligaciones legales o solicitudes legítimas, o para proteger los derechos, la seguridad y la integridad del Servicio y de sus usuarios.

IPF puede compartir una denuncia de moderación, y las claves públicas que contiene, con las fuerzas del orden o con el National Center for Missing & Exploited Children (NCMEC) cuando la ley lo exija. IPF no comparte de otro modo las denuncias de moderación ni informa a los usuarios denunciados de quién los denunció.

En el caso de las donaciones con Apple Pay en la app de iOS, Stripe procesa los pagos para IPF. Stripe recibe información de pago y de la transacción como se describe en la Sección 5. Stripe también puede utilizar esta información para sus propios fines de seguridad, prevención del fraude, cumplimiento normativo y gestión de disputas, como se describe en la [Política de privacidad de Stripe](https://stripe.com/privacy).

Como el contenido de los mensajes está cifrado de extremo a extremo con MLS, IPF es técnicamente incapaz de descifrar o proporcionar el contenido en texto plano de los mensajes a ningún tercero en ninguna circunstancia, incluso en respuesta a un requerimiento judicial.

Como el Servicio interactúa con sistemas descentralizados, la información contenida en los eventos de Nostr, incluidos los textos cifrados de mensajes y los eventos públicos de paquetes de llaves, puede ser accesible para relés independientes y sistemas de terceros fuera del control de IPF.

IPF no vende información personal.

---

## 12. Transferencias internacionales de datos

IPF opera a escala global y la información puede tratarse en jurisdicciones fuera de tu país de residencia, incluido Estados Unidos. Cuando sea necesario, IPF recurre a garantías adecuadas para las transferencias internacionales de datos, como cláusulas contractuales tipo u otros mecanismos lícitos.

---

## 13. Conservación de datos

IPF conserva la información durante el tiempo que sea razonablemente necesario para operar el Servicio, cumplir obligaciones legales y prevenir abusos.

Los tokens de notificación se conservan únicamente durante el tiempo necesario para la entrega. Desactivar las notificaciones o eliminar una instalación inicia su eliminación cuando es posible; desinstalar la app por sí solo no garantiza la eliminación inmediata de los registros del servidor. Los tokens también pueden caducar o ser invalidados por el proveedor de la plataforma. Los registros del servidor y otros datos de diagnóstico operativo se conservan durante un periodo limitado con fines de seguridad y operativos.

Los registros de analítica de uso están programados para su eliminación automática 180 días después de su recopilación. La telemetría se conserva durante 90 días. Los registros de diagnóstico de grupos subidos se eliminan de nuestros servidores a los 30 días. Borrar los registros locales o eliminar un perfil de tu dispositivo no elimina estos registros del servidor; puedes solicitar su eliminación como se describe en la [Sección 14](#section-14).

Las denuncias de moderación se eliminan 60 días después de que IPF las reciba, a menos que la ley exija a IPF conservar una denuncia durante más tiempo. Si IPF restringe a un usuario tras una denuncia, IPF conserva la clave pública de ese usuario y un registro de la medida mientras la restricción siga vigente, sin la clave pública ni la explicación del denunciante.

Los registros de donaciones, incluida la información de contacto del donante, se conservan durante el tiempo necesario para proporcionar recibos, gestionar reembolsos y disputas, mantener los registros financieros y cumplir las obligaciones contables y legales aplicables. Eliminar la app o un perfil local no elimina los registros de donaciones. Puedes solicitar su eliminación como se describe en la [Sección 14](#section-14), aunque es posible que tengamos que conservar los registros exigidos por la ley o necesarios para resolver una disputa de pago. Las prácticas de conservación y eliminación de Stripe se describen en su [Política de privacidad](https://stripe.com/privacy).

IPF no tiene obligación de conservar el contenido del usuario y puede eliminarlo o dejar de almacenarlo a su discreción, con sujeción a la legislación aplicable.

---

## 14. Tus derechos y la eliminación de datos

### Solicitar la eliminación de datos o eliminar un perfil

Para solicitar la eliminación de los datos de White Noise que conserva la Internet Privacy Foundation, escribe a [privacy@ipf.dev](mailto:privacy@ipf.dev) con el asunto «White Noise data deletion». Describe los datos, la donación o la interacción de soporte que quieres eliminar. Si tu solicitud se refiere a una donación, incluye la dirección de correo electrónico utilizada para ella para que podamos localizar el registro; no envíes datos de tarjetas de pago. Puedes hacer esta solicitud sin reinstalar la app. Nunca envíes tu clave privada, tu secreto de recuperación ni el contenido de tus mensajes. Te explicaremos qué información se necesita para localizar los registros y qué registros deben conservarse por motivos de seguridad o legales.

Para eliminar una identidad de la app de Android, abre los ajustes de su cuenta y elige **Cerrar sesión y borrar**, y luego sigue la confirmación. Esto elimina de esa instalación la base de datos local de mensajes, el estado criptográfico de los grupos y la clave almacenada de esa identidad, e intenta eliminar sus paquetes de llaves publicados. Guarda cualquier copia de seguridad que quieras conservar antes de borrar. Volver a iniciar sesión no restaura el historial local eliminado.

Para eliminar una identidad de la app de iOS, abre **Configuración → Cerrar sesión**, deja activada la opción **Borrar los datos de este dispositivo**, escribe exactamente el nombre del perfil que se muestra y confirma con **Cerrar sesión**. Esto elimina de forma permanente ese perfil y sus datos locales del dispositivo; los chats anteriores no volverán cuando vuelvas a iniciar sesión. Guarda antes cualquier copia de seguridad que quieras conservar. Si cierras sesión con la opción de borrado desactivada, el perfil y sus datos locales permanecen en el dispositivo. La eliminación local no solicita la eliminación de los datos ya subidos a IPF; para eso, usa el proceso por correo electrónico descrito arriba.

Una identidad de Nostr es un par de claves criptográficas que también puede usarse en otras apps. Eliminarla de White Noise no destruye las copias de la clave en otros dispositivos ni borra los eventos y archivos multimedia cifrados que conservan relés, servidores o destinatarios independientes. IPF no puede garantizar la eliminación en esos sistemas independientes. Podemos tramitar solicitudes relativas a registros identificables en la infraestructura que controlamos, incluida la correspondencia de soporte, los registros de diagnóstico de grupos enviados y las denuncias de moderación. Puedes pedir a IPF que elimine una denuncia de moderación que enviaste. IPF puede conservarla hasta que termine su periodo de conservación de 60 días si todavía es necesario para revisar la denuncia o hacer cumplir nuestros Términos del servicio. La analítica de uso caduca a los 180 días; como sus registros no están vinculados a tu identidad de Nostr, por lo general no podemos identificar registros individuales para eliminarlos. Desactivar el uso compartido detiene la recopilación futura. Los demás límites de conservación se describen en las Secciones 6, 7 y 13.

Según tu jurisdicción, puedes tener derecho a:

- Acceder a los datos personales que se conservan sobre ti
- Solicitar la rectificación de datos inexactos o incompletos
- Solicitar la supresión de datos personales
- Solicitar la limitación del tratamiento
- Oponerte al tratamiento basado en intereses legítimos
- Solicitar la portabilidad de los datos
- Retirar el consentimiento cuando el tratamiento se base en el consentimiento

Estos derechos pueden estar limitados en casos que impliquen obligaciones legales o la naturaleza descentralizada del Servicio. Como el contenido de los mensajes está cifrado de extremo a extremo, IPF no puede acceder al contenido de los mensajes, rectificarlo ni eliminarlo en tu nombre.

Los registros de uso y telemetría están sujetos a un límite similar. No contienen ningún identificador que IPF pueda vincular contigo, por lo que IPF por lo general no puede localizar «tus» registros para darte acceso a ellos, rectificarlos o eliminarlos individualmente. La propiedad que protege tu privacidad también nos impide identificar tus datos. Puedes retirar tu consentimiento en cualquier momento en los ajustes de la app, lo que detiene la recopilación futura de uso y telemetría. El envío de registros de diagnóstico de grupos tiene su propio control y su propio comportamiento de retirada, descritos en la Sección 7.

También tienes derecho a presentar una reclamación ante una autoridad de control de tu jurisdicción si crees que tus datos se han tratado infringiendo la legislación aplicable.

Las solicitudes pueden enviarse a: privacy@ipf.dev

---

## 15. Decisiones automatizadas

IPF no toma decisiones automatizadas ni elabora perfiles que produzcan efectos jurídicos sobre los usuarios o les afecten significativamente de modo similar, en el sentido de la legislación aplicable en materia de protección de datos.

---

## 16. Seguridad

IPF aplica medidas técnicas y organizativas razonables para proteger la información tratada en la infraestructura controlada por IPF. Todo el contenido de los mensajes está protegido por cifrado de extremo a extremo con el protocolo MLS (RFC 9420), que ofrece secreto hacia adelante y seguridad posterior a la vulneración. IPF no tiene capacidad para leer el contenido de los mensajes.

Sin embargo, ningún sistema es completamente seguro, e IPF no garantiza que la información a nivel de infraestructura (como los registros o los tokens de notificación) esté libre de accesos no autorizados, pérdida o alteración.

---

## 17. Menores

Debes tener al menos 13 años para usar White Noise. Los usuarios de 13 a 15 años deben contar con la participación y el consentimiento de un padre, madre o tutor legal. Todos los usuarios deben cumplir además los requisitos adicionales que establezca la legislación aplicable.

La capacidad de IPF para hacer cumplir estas restricciones está limitada por la arquitectura descentralizada y no custodial del Servicio. IPF no emite cuentas tradicionales ni verifica la edad de los usuarios. IPF puede restringir el acceso a la infraestructura que opera, incluidos sus relés, cuando sea técnicamente posible, pero no puede imponer una prohibición en toda la red ni eliminar datos conservados en infraestructura que no opera.

Cuando IPF tenga conocimiento del uso por parte de una persona menor de 13 años, o de una persona de 13 a 15 años sin la participación y el consentimiento de sus padres, IPF puede tomar medidas dentro del alcance de la infraestructura que controla, incluida la restricción del acceso a los servicios operados por IPF cuando sea técnicamente posible.

Los usuarios y los padres deben tener presente que la naturaleza descentralizada del Servicio implica que los eventos de Nostr publicados a través de la app pueden persistir en relés independientes fuera del control de IPF y que IPF no puede eliminarlos. Esta propiedad de la arquitectura se aplica por igual a todos los usuarios y es una protección de la privacidad deliberada, no una limitación específica de los menores.

---

## 18. Aviso sobre el sistema descentralizado

Como el Servicio interactúa con redes descentralizadas, ciertos datos, incluidos los metadatos del perfil de Nostr y los eventos de paquetes de llaves a nivel de protocolo, pueden persistir en relés independientes, archivos o sistemas de terceros incluso después de su eliminación de la infraestructura controlada por IPF. IPF no puede garantizar la eliminación ni el control de ese contenido.

Los textos cifrados de mensajes almacenados en relés de Nostr siguen cifrados con independencia del lugar donde se almacenen y no pueden leerse sin las claves de grupo MLS adecuadas que poseen los miembros del grupo.

---

## 19. Cambios en esta Política

IPF puede actualizar esta Política de privacidad de vez en cuando. Las versiones actualizadas se publicarán con una fecha de «Última actualización» revisada. En caso de cambios sustanciales, IPF avisará a través del Servicio o por otros medios apropiados. Las actualizaciones de esta Política no sustituyen ningún consentimiento independiente exigido para el uso y la telemetría opcionales o para el envío de registros de diagnóstico de grupos.

---

## 20. Derechos de privacidad en California

Si eres residente de California, puedes tener determinados derechos conforme a la Ley de Privacidad del Consumidor de California (CCPA), modificada por la Ley de Derechos de Privacidad de California (CPRA), con sujeción a los umbrales y limitaciones aplicables.

Estos derechos pueden incluir la posibilidad de solicitar el acceso a las categorías y a los datos concretos de información personal que hemos recopilado sobre ti, solicitar la eliminación de información personal con sujeción a ciertas excepciones, solicitar la corrección de información personal inexacta y optar por no participar en la venta o el uso compartido de información personal cuando corresponda.

IPF no vende información personal y no comparte información personal para publicidad conductual entre contextos.

Puedes enviar solicitudes relacionadas con tu información personal escribiendo a privacy@ipf.dev. IPF responderá conforme a la legislación aplicable.

Como el Servicio interactúa con sistemas descentralizados, parte de la información puede no estar bajo el control de IPF y es posible que IPF no pueda eliminarla ni modificarla.

---

## 21. Contacto

Para preguntas sobre esta Política de privacidad, contacta con:

Internet Privacy Foundation\
30 N Gould St #57037\
Sheridan, WY 82801\
privacy@ipf.dev\
https://ipf.dev
