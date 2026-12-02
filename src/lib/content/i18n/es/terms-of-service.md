# Términos del servicio

**Última actualización: 13 de octubre de 2026**

**Fecha de entrada en vigor: 13 de octubre de 2026**

---

## 1. Descripción general

Estos Términos del servicio (los «Términos») regulan tu acceso a White Noise (el «Servicio») y su uso. El Servicio es operado por la Internet Privacy Foundation, una corporación sin fines de lucro de Wyoming («IPF», «nosotros», «nos» o «nuestro»). Al descargar, instalar, acceder o usar el Servicio, aceptas estos Términos.

White Noise es una aplicación de mensajería privada no custodial, creada sobre Nostr y el Protocolo Marmot. Está diseñada para la mensajería de grupo con cifrado de extremo a extremo. White Noise es software, no una plataforma de comunicaciones custodial. IPF no crea una cuenta tradicional para ti, no conserva tus claves privadas y no puede leer el contenido de los mensajes cifrados de extremo a extremo.

Estos Términos se aplican únicamente a las apps, los sitios web, las API, los relés de Nostr y los servicios relacionados de White Noise que IPF posee o controla realmente. No se aplican a los relés de Nostr de terceros, los servidores Blossom, las tiendas de apps, los sitios web ni otra infraestructura que IPF no posea ni controle.

Si no estás de acuerdo con estos Términos, no accedas a los servicios operados por IPF conforme a ellos. Tus derechos derivados de las licencias de código abierto aplicables no se ven afectados.

---

## 2. Definiciones

**«Servidor Blossom»** significa un servidor que se usa para almacenar o recuperar archivos multimedia a los que hacen referencia eventos de Nostr.

**«Cifrado de extremo a extremo»** significa el proceso criptográfico por el cual los mensajes se cifran en el dispositivo del remitente y solo pueden ser descifrados por los destinatarios previstos.

**«Infraestructura controlada por IPF»** significa las apps de White Noise, los sitios web, las API, los relés de Nostr, los servicios de notificaciones, los servicios de analítica y telemetría, los servicios de registros de diagnóstico y otros sistemas que IPF posee o controla.

**«Protocolo Marmot»** significa el protocolo de mensajería de grupo cifrada basado en MLS, creado sobre Nostr y usado por White Noise para las comunicaciones privadas.

**«MLS»** significa el protocolo Messaging Layer Security (RFC 9420), un estándar de la IETF para la mensajería de grupo con cifrado de extremo a extremo.

**«Nostr»** significa el protocolo descentralizado conocido como «Notes and Other Stuff Transmitted by Relays», que permite a los usuarios publicar, recuperar y verificar contenido mediante pares de claves criptográficas y eventos firmados.

**«Evento de Nostr»** significa un objeto de datos firmado criptográficamente y publicado mediante el protocolo Nostr.

**«Par de claves de Nostr»** significa el par de claves criptográficas pública y privada que se usa para crear, firmar y autenticar eventos de Nostr.

**«Relé»** significa un servidor que implementa el protocolo Nostr para recibir, almacenar, indexar o redistribuir eventos de Nostr.

**«Transponder»** significa el servicio opcional de retransmisión de notificaciones push operado por IPF para White Noise.

**«Contenido del usuario»** significa cualquier mensaje, archivo multimedia, evento de Nostr, información de perfil, metadato, envío de soporte, denuncia u otro material que envíes, publiques, transmitas o pongas a disposición a través del Servicio.

---

## 3. Elegibilidad y aceptación

Solo puedes usar el Servicio si tienes capacidad para celebrar un acuerdo vinculante conforme a la ley aplicable, o si un padre, madre o tutor legal acepta estos Términos en tu nombre cuando sea necesario.

Debes tener al menos 13 años para usar White Noise. Si tienes entre 13 y 15 años, debes contar con la participación y el consentimiento de un padre, madre o tutor legal. También debes cumplir cualquier requisito adicional previsto por la ley aplicable.

Si usas el Servicio en nombre de una organización, declaras que estás autorizado para obligar a esa organización a cumplir estos Términos.

White Noise te pide que confirmes que aceptas estos Términos, incluidas las normas de Uso aceptable de la Sección 7, antes de iniciar sesión o crear un perfil.

---

## 4. Alcance del Servicio

White Noise es un software que te ayuda a crear, enviar, recibir y gestionar comunicaciones cifradas sobre una infraestructura descentralizada.

IPF proporciona el software de White Noise y opera relés de Nostr y ciertos servicios de apoyo opcionales. Los relés operados por IPF aceptan únicamente los tipos de eventos necesarios para que White Noise funcione. IPF no opera la red Nostr en su conjunto ni ningún servidor Blossom. Cuando White Noise interactúa con relés de terceros, servidores de archivos multimedia, tiendas de apps u otros servicios externos, esos sistemas se rigen por sus propios términos y prácticas de privacidad.

White Noise es de uso gratuito y seguirá siéndolo. Las donaciones son voluntarias y no compran ni generan derecho alguno a funciones de pago, almacenamiento, soporte, acceso prioritario ni a ningún nivel particular de servicio o disponibilidad.

El uso de la red Nostr en general, de relés de terceros y de servidores Blossom de terceros queda fuera del alcance de estos Términos, salvo en la medida en que tu uso también involucre infraestructura controlada por IPF.

---

## 5. Diseño no custodial y responsabilidad sobre las claves

White Noise está diseñado para ser no custodial. Tu clave privada de Nostr se genera y se almacena localmente en tu dispositivo, a menos que decidas exportarla o respaldarla en otro lugar.

Eres responsable de:

- proteger tu dispositivo;
- proteger tu clave privada, cualquier material de recuperación y las copias de seguridad;
- elegir qué relés y servidores Blossom usar; y
- verificar con quién te comunicas.

IPF no almacena tu clave privada y no puede recuperarla por ti. Recuperar o importar tu clave de identidad de Nostr no restaura por sí solo el historial de mensajes ni el estado del grupo MLS. Eliminar los datos locales de la app puede borrar de forma permanente esos registros aunque conserves tu clave de identidad.

---

## 6. Infraestructura opcional y de terceros

White Noise puede interactuar tanto con servicios opcionales operados por IPF como con infraestructura de terceros.

**Relés operados por IPF.** Los eventos públicos publicados en estos relés son de acceso público. Las comunicaciones privadas se almacenan y se transmiten como eventos cifrados que IPF no puede descifrar. IPF puede observar información de conexión y metadatos de eventos, como se describe en la [Política de privacidad](/privacy). La operación de relés no da a IPF acceso a las conversaciones de grupo cifradas.

**Transponder.** Si activas las notificaciones push, White Noise puede usar Transponder, un relé de notificaciones opcional operado por IPF. Transponder ayuda a encaminar eventos de notificación cifrados hasta tu dispositivo. No es necesario para usar la mensajería de White Noise en sí.

**Uso, telemetría y diagnósticos opcionales.** White Noise ofrece compartir de forma opcional datos de uso y telemetría, y compartir por separado registros de diagnóstico de grupo, con servicios operados por IPF, incluido Goggles. Estas opciones están desactivadas de forma predeterminada y se rigen por controles y avisos independientes dentro de la app. Aceptar estos Términos no las activa. Los detalles, incluidas las cargas automáticas cuando están activadas, la retirada del consentimiento y la conservación, se encuentran en la [Política de privacidad](/privacy).

**Otras funciones de terceros.** Funciones como la búsqueda de GIF, la búsqueda de imágenes en la web y el reconocimiento de voz pueden contactar con proveedores externos cuando se usan. La disponibilidad varía según el cliente. La Política de privacidad describe estas interacciones; los proveedores tienen sus propios términos y prácticas de privacidad.

**Agentes de IA que conectas.** White Noise no incluye ni opera ningún modelo de IA, agente de IA ni función de IA. La pantalla Agentes de IA muestra instrucciones de configuración que puedes copiar en un agente que ya ejecutas, por ejemplo uno en tu propia computadora. La única información personal del texto copiado es tu clave pública (npub), y White Noise no envía nada al agente en sí. Un agente conectado se une a las conversaciones como un miembro independiente, y los mensajes de esas conversaciones se le transmiten y pueden enviarse al proveedor de IA que use, conforme a los términos de ese proveedor. IPF no opera estos agentes ni proveedores y no es responsable de ellos. Eres responsable de los agentes que conectes, y sus mensajes son tu contenido del usuario conforme a la Sección 7.

**Relés y servidores Blossom de terceros.** White Noise está diseñado para funcionar con relés y servidores de archivos multimedia operados de forma independiente. Esos operadores pueden establecer sus propias reglas, plazos de conservación, límites técnicos y términos de uso. IPF no es responsable de su disponibilidad, sus prácticas de seguridad, sus decisiones de moderación ni su conservación de datos.

IPF no es responsable de interrupciones, pérdida de contenido, retraso de mensajes, almacenamiento duplicado ni eliminación causados por infraestructura de terceros.

---

## 7. Uso aceptable

White Noise tiene tolerancia cero con el contenido censurable y el comportamiento abusivo. No debes usar el Servicio para acosar, intimidar, amenazar, explotar ni abusar sexualmente de otras personas, distribuir material de abuso sexual infantil, incitar a la violencia ni distribuir otro contenido ilegal o abusivo. Estas normas se aplican por igual a las cuentas automatizadas y a los agentes de IA. IPF actúa ante las infracciones denunciadas como se describe en la Sección 8.

Aceptas usar el Servicio de forma lícita y de un modo que no interfiera con la infraestructura controlada por IPF ni con otros usuarios.

No puedes:

- usar la infraestructura controlada por IPF en contravención de la ley aplicable;
- intentar obtener acceso no autorizado al Servicio o a los sistemas relacionados;
- interferir con la infraestructura controlada por IPF, ni interrumpirla, degradarla, sobrecargarla o atacarla;
- distribuir malware, código malicioso u otro material dañino a través de la infraestructura controlada por IPF;
- usar la infraestructura controlada por IPF para spam, actividades de denegación de servicio, automatización abusiva o fraude;
- infringir la propiedad intelectual, la privacidad, el derecho de imagen u otros derechos de terceros mediante material que envíes intencionadamente a superficies públicas controladas por IPF, canales de soporte u otros servicios operados por IPF; o
- eludir restricciones técnicas o controles de seguridad de la infraestructura controlada por IPF.

Dado que White Noise está cifrado de extremo a extremo y es descentralizado, IPF no se arroga una autoridad general de supervisión sobre tus mensajes privados. Estos Términos se hacen cumplir solo en la medida en que sea razonablemente posible en la infraestructura que IPF controla realmente.

---

## 8. Bloqueo, denuncias y moderación de grupos

**Bloqueo.** Puedes bloquear a otro usuario desde un mensaje, su perfil o una conversación. El bloqueo surte efecto de inmediato: White Noise te oculta los mensajes y las invitaciones de ese usuario, y el usuario bloqueado no recibe ninguna notificación. En los grupos que compartes con él, sus mensajes se ocultan solo para ti. White Noise almacena tus bloqueos como entradas cifradas en tu lista de silenciados de Nostr, de modo que los relés y otros usuarios pueden ver que tienes una lista de silenciados, pero no quién figura en ella. Las entradas añadidas públicamente por otras apps de Nostr siguen siendo públicas. El bloqueo es un control de filtrado personal, no una prohibición en toda la red: no impide que el usuario bloqueado publique en la red Nostr, use otras aplicaciones o se ponga en contacto contigo mediante otra identidad. El bloqueo por sí solo no notifica a IPF. Elige Bloquear y reportar para enviar además una denuncia a IPF.

**Denuncia dentro del grupo.** Puedes denunciar un mensaje dentro de su grupo cifrado indicando un motivo concreto. La denuncia dentro del grupo, incluidos su motivo y el identificador del mensaje, permanece dentro de ese grupo cifrado y es visible para todos los miembros del grupo. IPF no puede leer las denuncias dentro del grupo ni la conversación del grupo. Cuando denuncias dentro de un grupo, también puedes enviar una denuncia independiente a IPF, como se describe a continuación. Esta opción está activada de forma predeterminada y se puede desactivar en cada denuncia.

**Denuncia a White Noise.** Puedes denunciar a otro usuario ante IPF desde un chat directo, desde un grupo o eligiendo Bloquear y reportar. Una denuncia se envía solo cuando decides enviarla. Está cifrada de extremo a extremo para IPF y contiene la clave pública del usuario denunciado, el motivo que elegiste, cualquier explicación que añadas y si además bloqueaste a ese usuario. IPF puede ver tu clave pública como denunciante. Una denuncia no incluye el contenido de los mensajes, los identificadores de mensajes o conversaciones, ni información sobre otros miembros del grupo. Si tu dispositivo no puede enviar una denuncia de inmediato, White Noise la conserva en tu dispositivo y vuelve a intentar enviarla durante un máximo de siete días.

**Cómo actúa IPF ante las denuncias.** IPF revisa las denuncias dentro de las 24 horas siguientes a su recepción y usa cada denuncia como prueba en su investigación. Si IPF concluye que un usuario ha infringido la Sección 7, elimina de los relés operados por IPF los eventos publicados con la clave pública de ese usuario y bloquea esa clave en la infraestructura controlada por IPF, sin previo aviso. IPF también puede compartir una denuncia con las fuerzas del orden o con el National Center for Missing & Exploited Children (NCMEC) cuando la ley lo exija. Dado que los mensajes están cifrados de extremo a extremo, IPF no puede leer los mensajes denunciados y no puede eliminar contenido de relés que no opera ni de los dispositivos de otros usuarios. Los administradores de grupo pueden expulsar a un usuario de sus propios grupos.

**Moderación por administradores.** Solo los administradores de grupo pueden actuar sobre las denuncias mediante los controles de moderación del grupo y decidir qué medida tomar respecto de un mensaje denunciado o de la participación de un usuario en el grupo. La eliminación por parte de un administrador oculta un mensaje en los clientes que cooperan. No elimina el evento cifrado de los relés, no borra las copias conservadas por los destinatarios ni garantiza que otros clientes respeten la eliminación. Una denuncia dentro del grupo no identifica ante IPF el evento de relé correspondiente para su eliminación.

**El papel de IPF.** IPF no revisa ni modera el contenido de las conversaciones cifradas, y las denuncias no dan a IPF acceso a mensajes descifrados. IPF hace cumplir estos Términos en la infraestructura que opera, como se describe arriba. Esto no da a IPF control sobre otros relés ni sobre los dispositivos de los destinatarios.

---

## 9. Contenido del usuario y tus derechos

Conservas la titularidad de tu contenido del usuario.

Estos Términos no transfieren a IPF la titularidad de tus mensajes, archivos multimedia, datos de perfil ni otro contenido.

Si decides transmitir, cargar o enviar contenido del usuario a través de la infraestructura controlada por IPF, otorgas a IPF una licencia limitada, no exclusiva, mundial y libre de regalías para alojar, almacenar en caché, transmitir y procesar ese contenido únicamente en la medida razonablemente necesaria para operar el servicio específico controlado por IPF que uses, mantener la seguridad, cumplir la ley y hacer cumplir estos Términos.

Esta licencia se limita a la operación del Servicio. No da a IPF el derecho de vender tu contenido, usarlo con fines publicitarios ni reclamar su titularidad.

Esta licencia no amplía la capacidad de IPF de acceder al contenido de los mensajes cifrados de extremo a extremo.

IPF puede usar las ideas y sugerencias que proporciones voluntariamente para mejorar el Servicio, sin obligación de compensarte. La información personal, los envíos de soporte y los registros de diagnóstico siguen sujetos a la Política de privacidad; este permiso no autoriza el uso ni la divulgación sin restricciones de esos registros.

Eres responsable del contenido que crees, envíes, publiques o presentes mediante el Servicio y de asegurarte de contar con los derechos necesarios para hacerlo.

---

## 10. Licencia del software y componentes de código abierto

En la medida en que White Noise o cualquiera de sus componentes se proporcionen bajo una licencia de código abierto aplicable, esa licencia rige tus derechos sobre ese código.

Estos Términos no limitan los derechos otorgados por las licencias de código abierto aplicables. Aceptar, rechazar o terminar estos Términos no revoca esos derechos.

Con sujeción a estos Términos, puedes acceder a los servicios operados por IPF para su finalidad prevista. Este permiso no otorga la titularidad de las marcas de IPF ni de materiales que no sean de código abierto, ni el derecho a usar esos materiales más allá de los permisos concedidos expresamente por IPF o por la ley aplicable.

---

## 11. Privacidad

Lee la [Política de privacidad de White Noise](/privacy) para entender cómo trata IPF la información procesada a través de la infraestructura controlada por IPF.

La Política de privacidad explica cómo trata IPF la información; no sustituye ningún consentimiento exigido por la ley aplicable. Aceptar estos Términos no supone consentir ni activar el uso y la telemetría opcionales ni el uso compartido de registros de diagnóstico de grupo. Esas funciones requieren sus propias decisiones afirmativas, como se describe en la Política de privacidad.

---

## 12. Disponibilidad del Servicio, cambios y soporte

White Noise y los servicios relacionados controlados por IPF pueden cambiar con el tiempo. IPF puede añadir, modificar, suspender o retirar funciones cuando sea razonablemente necesario por motivos de mantenimiento, seguridad, cumplimiento legal o técnicos.

Cuando sea factible, IPF avisará con una antelación razonable de los cambios sustanciales en los servicios controlados por IPF. No todos los cambios se anunciarán con antelación.

IPF no garantiza que el Servicio, o cualquier parte de él, esté siempre disponible, funcione sin interrupciones o sea compatible con todos los dispositivos, sistemas operativos, relés o servicios de terceros.

Cualquier soporte que proporcione IPF se presta en régimen de esfuerzos razonables, salvo que IPF indique expresamente otra cosa.

---

## 13. Sin servicios de emergencia

White Noise no sustituye a los servicios de emergencia y no ofrece acceso a equipos de emergencia, centros de atención de llamadas de seguridad pública, hospitales, policía ni bomberos.

No dependas de White Noise para contactar con los servicios de emergencia ni para enviar comunicaciones de emergencia urgentes.

---

## 14. Exclusión de garantías

El Servicio se proporciona «tal cual» y «según disponibilidad», en la máxima medida permitida por la ley aplicable.

IPF rechaza todas las garantías, ya sean expresas, implícitas o legales, incluidas las garantías implícitas de comerciabilidad, idoneidad para un fin determinado, titularidad y no infracción, así como cualquier garantía de que el Servicio funcionará sin interrupciones, sin errores o sin pérdidas.

IPF no garantiza que:

- los mensajes o los archivos multimedia se entreguen, almacenen o puedan recuperarse siempre;
- los relés o servidores Blossom de terceros sigan disponibles;
- las comunicaciones cifradas sigan siendo accesibles si pierdes el acceso al dispositivo, pierdes las claves, expones el material de recuperación o dependes de infraestructura maliciosa o comprometida; o
- el Servicio cumpla tus requisitos específicos.

La criptografía puede reducir el riesgo. No puede eliminar los riesgos de un dispositivo comprometido, de destinatarios malintencionados, de errores del usuario, de fallos de relés ni de fallos de servicios de terceros.

---

## 15. Limitación de responsabilidad

En la máxima medida permitida por la ley aplicable, IPF y sus administradores, directivos, empleados, contratistas y agentes no serán responsables de ningún daño indirecto, incidental, especial, consecuencial, ejemplar o punitivo, ni de ninguna pérdida de beneficios, ingresos, fondo de comercio, uso, mensajes, contenido o datos, que se derive del Servicio o de estos Términos o esté relacionada con ellos.

En la máxima medida permitida por la ley aplicable, la responsabilidad total acumulada de IPF por todas las reclamaciones derivadas del Servicio o de estos Términos, o relacionadas con ellos, no excederá la mayor de las siguientes cantidades:

- 100 USD; o
- el importe que hayas pagado directamente a IPF, si lo hubiera, por servicios relacionados con White Noise en los 12 meses anteriores al hecho que dé lugar a la reclamación.

Nada de lo dispuesto en estos Términos limita la responsabilidad que no pueda limitarse conforme a la ley aplicable, incluida la responsabilidad por fraude, conducta dolosa, negligencia grave, o muerte o lesiones personales causadas por negligencia cuando dichas limitaciones estén prohibidas.

Algunas jurisdicciones no permiten ciertas exclusiones de garantía o limitaciones de responsabilidad. En esas jurisdicciones, estas limitaciones se aplican solo en la medida permitida por la ley.

---

## 16. Suspensión y terminación

Puedes dejar de usar el Servicio en cualquier momento. Dejar de usarlo, desactivar el uso compartido opcional, eliminar perfiles o datos locales y solicitar la eliminación de los registros que conserva IPF son acciones distintas. Consulta la [Política de privacidad](/privacy#section-14) para ver las instrucciones de eliminación y los límites de la eliminación en una infraestructura descentralizada.

IPF puede suspender o restringir el acceso a la infraestructura controlada por IPF si es razonablemente necesario para:

- abordar infracciones de estos Términos;
- proteger la seguridad, la integridad o la disponibilidad del Servicio;
- cumplir la ley o un requerimiento legítimo; o
- evitar un daño sustancial a IPF, a los usuarios o a terceros.

Cuando sea razonable, IPF avisará y dará la oportunidad de resolver el problema antes de la suspensión o la restricción. IPF puede actuar sin previo aviso si una acción inmediata es razonablemente necesaria, y actúa siempre sin previo aviso cuando concluye, tras revisar una denuncia, que un usuario ha infringido la Sección 7.

IPF también puede dejar de prestar en cualquier momento todos o algunos de los servicios controlados por IPF. Si eso ocurre, IPF intentará avisar con una antelación razonable cuando sea factible.

La suspensión, la restricción o el cese de la infraestructura controlada por IPF no te impide por sí sola usar el software ya instalado en tu dispositivo ni interactuar con relés o servidores Blossom de terceros cuando sea técnicamente posible.

La suspensión o terminación por parte de IPF conforme a estos Términos se aplica únicamente a la infraestructura controlada por IPF. No da a IPF control sobre relés de terceros, servidores Blossom ni la red Nostr.

Las secciones que por su naturaleza deban sobrevivir a la terminación seguirán vigentes, incluidas las exclusiones de garantía, la limitación de responsabilidad, la ley aplicable, las disputas y las condiciones generales. La licencia operativa sobre el contenido del usuario sobrevive solo en la medida y durante el tiempo necesarios para las operaciones restantes del servicio, la seguridad o las obligaciones legales, con sujeción a la Política de privacidad y a los límites de conservación aplicables.

---

## 17. Ley aplicable y disputas

Estos Términos se rigen por las leyes del Estado de Wyoming, con exclusión de sus normas sobre conflictos de leyes, salvo en la medida en que se apliquen las normas imperativas de protección del consumidor de tu lugar de residencia.

Antes de presentar una reclamación judicial, ambas partes, tú e IPF, se comprometen a intentar de buena fe resolver la disputa de manera informal mediante notificación escrita. La parte receptora tendrá 30 días para responder.

Si una disputa no puede resolverse de manera informal, cualquiera de las partes podrá presentar una reclamación ante cualquier tribunal competente. Cualquiera de las partes también podrá solicitar una reparación ante un tribunal de reclamaciones de menor cuantía cuando exista y sea apropiado.

Nada de lo dispuesto en estos Términos exige arbitraje, renuncia por defecto a las acciones colectivas ni limita derechos irrenunciables conforme a la ley aplicable.

---

## 18. Cambios en estos Términos

IPF puede actualizar estos Términos de vez en cuando.

Publicaremos las actualizaciones de estos Términos en este sitio web con una fecha de «Última actualización» revisada y una fecha de entrada en vigor. Para los usuarios existentes, los cambios sustanciales entrarán en vigor no antes de 14 días después de su publicación. También podemos avisar dentro de White Noise cuando esté disponible. Como White Noise no requiere una dirección de correo electrónico ni una cuenta tradicional, por lo general no podemos notificar a los usuarios de forma individual.

Cuando la ley aplicable exija un aviso adicional, un plazo de aviso más largo o un consentimiento afirmativo, cumpliremos esos requisitos. Los cambios razonablemente necesarios para cumplir la ley o abordar un riesgo de seguridad urgente pueden entrar en vigor antes, con una explicación. Los cambios no se aplicarán con carácter retroactivo.

Si sigues usando el Servicio después de que entren en vigor los Términos actualizados, aceptas los Términos actualizados. Si no estás de acuerdo, debes dejar de acceder a los servicios operados por IPF conforme a estos Términos. Tus derechos derivados de las licencias de código abierto aplicables no se ven afectados. Los cambios en estos Términos no sustituyen el consentimiento independiente que se requiere para compartir datos de forma opcional.

---

## 19. Disposiciones generales

Si alguna disposición de estos Términos se considera inaplicable, las disposiciones restantes seguirán en vigor.

Que IPF no haga cumplir una disposición de estos Términos no supone una renuncia a su derecho de hacerlo más adelante.

Estos Términos, junto con cualquier término adicional que se aplique expresamente a una función específica operada por IPF, constituyen el acuerdo íntegro entre tú e IPF respecto del Servicio.

No puedes ceder ni transferir estos Términos sin el consentimiento de IPF. IPF puede ceder estos Términos en relación con una reorganización, fusión, transferencia de activos o cambio en el operador del Servicio.

---

## 20. Contacto

Para preguntas sobre estos Términos, contacta con:

Internet Privacy Foundation\
30 N Gould St #57037\
Sheridan, WY 82801\
privacy@ipf.dev\
https://ipf.dev
