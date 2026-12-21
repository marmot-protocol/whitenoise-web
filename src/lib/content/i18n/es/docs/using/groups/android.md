# Grupos

Los grupos te permiten chatear con varias personas a la vez.

## Crear un grupo

1. Toca **Nuevo mensaje** y luego **Nuevo grupo** para empezar a elegir miembros.
2. Busca personas escribiendo **Nombre, dirección de Nostr o npub**. También puedes tocar **Pegar** o **Escanear código QR**. Una dirección sin confirmar muestra **Dirección no verificada**.
3. Revisa **Personas seleccionadas** y toca **Continuar**. Para empezar a solas, toca **Crear sin otros miembros**.
4. En **Configurar grupo**, escribe un **Nombre del Grupo**, una **Descripción** opcional y un ajuste de **Mensajes temporales**. Toca **Añadir foto** para poner una imagen. Una foto o un GIF se sube a un servidor público de imágenes, y cualquiera que tenga el enlace puede verlo; White Noise te pide confirmar con **¿Usar esta foto para el grupo?** antes de subirla.
5. Toca **Crear grupo**.

Resultado esperado: aparece **Creando grupo…** y después **Chat creado**. Si la configuración falla, revisa tu conexión y toca **Reintentar**. Para omitir a una persona que está retrasando la configuración, toca **Quitar a esta persona y continuar**. Un chat nuevo puede tardar un momento en llegar a tu lista de chats; espera y toca **Abrir chat**.

<figure><a href="/docs/android/group-review.svg"><img src="/docs/android/group-review.svg" alt="Revisión de la configuración del grupo con mensajes temporales, miembros de ejemplo y Crear grupo." loading="lazy" width="360" height="480" /></a><figcaption class="type-small">Revisa el ajuste de mensajes temporales y los miembros seleccionados antes de elegir Crear grupo. Selecciona la imagen para ampliarla.</figcaption></figure>

## Abrir los detalles del grupo

Abre la conversación y toca su encabezado. Los detalles del grupo muestran **Grupo · N miembros** y acciones rápidas para **Silenciar** (**Activar el sonido** una vez silenciado), **Temporales** y **Buscar**. Los administradores también ven opciones de gestión.

Los detalles del grupo también muestran **Cifrado de seguridad cuántica** cuando el chat usa ese cifrado. **Actualizando a seguridad cuántica…** indica que White Noise está a la espera de que llegue el chat actualizado.

Toca **Relés del grupo** para ver y copiar los relés que este chat tiene configurados. La lista no indica si cada relé está conectado en este momento. Solo los administradores pueden cambiar estos relés, y editarlos aún no está disponible en White Noise.

<figure><a href="/docs/android/group-actions.svg"><img src="/docs/android/group-actions.svg" alt="Acciones rápidas del grupo para silenciar, mensajes temporales y búsqueda." loading="lazy" width="360" height="100" /></a><figcaption class="type-small">Silenciar, Temporales y Buscar abren los controles de esta conversación. Selecciona la imagen para ampliarla.</figcaption></figure>

## Editar los detalles del grupo

Solo los administradores pueden editar estos detalles, y todos los miembros ven el resultado.

> La foto de un grupo se sube a un servidor público de imágenes. Cualquiera que tenga su enlace puede verla. Un GIF se sube completo, sin recortar. El detalle **Foto del grupo** indica si la imagen actual está cifrada (solo los miembros del grupo pueden verla) o está en un servidor público de imágenes.

La búsqueda en la web envía tu consulta y tu dirección IP a DuckDuckGo y a los servidores de imágenes.

1. En los detalles del grupo, toca **Editar nombre y descripción del grupo**.
2. En **Editar grupo**, cambia el **Nombre del Grupo** o la **Descripción (opcional)**.
3. Toca **Añadir foto** o **Cambiar foto** y elige una imagen de Fotos o Archivos. También puedes tocar **Buscar imagen en la web**, que envía tu búsqueda y tu dirección IP a DuckDuckGo y a los servidores de imágenes, o tocar **Crear a partir de emoji** y elegir uno o dos emojis. **Eliminar foto** borra la imagen actual.
4. Toca **Guardar grupo**.

Si una imagen no se sube, prueba con un PNG o un JPEG.

## Gestionar miembros y administradores

> Los miembros eliminados pierden el acceso al chat y no reciben ninguna notificación. Eliminarlos no puede borrar los mensajes que ya recibieron.

- **Añadir:** toca **Añadir miembros** y elige las personas. La pantalla de revisión muestra el grupo al que las añades, las personas seleccionadas y la cuenta con la que actúas. Toca **Añadir miembro** o **Añadir miembros** para enviar las invitaciones, o **Cancelar**. En grupos de 1000 miembros o más, White Noise advierte que las invitaciones adicionales podrían no llegar. Puedes continuar.
- **Eliminar:** en un miembro, elige **Eliminar del grupo** y confirma.
- **Conceder o quitar el rol de administrador:** en un miembro, elige **Conceder admin** o **Revocar admin**.
- **Transferir la administración:** toca **Transferir la administración** y elige a un miembro. Dejas de ser administrador de inmediato.
- **Dejar de ser administrador:** toca **Dejar de ser admin**. Otro administrador puede restaurarte más tarde.

Las filas muestran **administrador** o **Miembro**, y **Actualizando miembro…** durante un cambio. El chat muestra **Invitación pendiente** o **Eliminación pendiente** hasta que se completa. Toca **Reintentar** si los miembros no se cargan. Desde el perfil de una persona, también puedes abrir **Grupos en común** y tocar **Añadir a un grupo** o **Añadir a otro grupo**.

Si algunas personas no se pueden añadir, White Noise muestra **Algunas personas no se añadieron** y enumera **Personas no añadidas**. Una persona que ya es miembro, o cuya clave de firma entra en conflicto con la de un miembro existente, no se puede volver a añadir.

### Advertencias antes de un cambio

Antes de añadir, eliminar o cambiar miembros, White Noise puede avisarte primero. Lee la advertencia, porque continuar puede dejar a algunos miembros desincronizados:

- **Puede que este chat no esté al día.** Espera a que se ponga al día, o toca **Continuar de todos modos** o **Invitar de todos modos**.
- **Tu último cambio aún se está entregando.** Toca **Esperar**, o continúa de todos modos.
- **Un relé rechazó tu último cambio.** Al menos uno de los relés del grupo lo rechazó de forma definitiva. Si continúas, los miembros que usan solo ese relé podrían no recibirlo ni poder seguir el grupo. Esperar no lo solucionará, y continuar descarta la advertencia en este chat.

También puede aparecer un banner de **Cambio en el grupo rechazado** cuando un relé rechaza un cambio que hiciste.

## Invitaciones a un grupo

Una invitación muestra quién te invitó (**Invitado al chat por**) y, si tienes varios perfiles, **Cuenta invitada** con el nombre del perfil. Toca **Aceptar** para unirte o **Rechazar** para declinar. Mientras espera, se muestra **Invitación pendiente**. Si muestra **No se pudo comprobar la invitación**, toca **Reintentar**.

> Si la invitación te convierte en administrador, al rechazarla se te pregunta **¿Dejar de ser admin y rechazar?** Los miembros del grupo verán que dejaste de ser administrador.

## Notificaciones y mensajes temporales

Toca **Sonidos y notificaciones**. En **Notificar**, elige **Todos los mensajes**, **Solo menciones** o **Nada**, y define un **Patrón de vibración** si quieres. Para silenciar el chat por un tiempo, toca **Silenciar** y elige una duración u **Hora personalizada**. Las menciones directas aún pueden notificarte. Estos ajustes se aplican a este dispositivo.

> Los administradores definen el temporizador de los mensajes temporales para todos. Los mensajes nuevos se eliminan de forma permanente pasado el tiempo elegido; en los no leídos, el tiempo empieza a contar al leerlos. El temporizador no puede impedir las copias guardadas ni las capturas de pantalla.

1. Toca **Temporales**.
2. Elige un ajuste predefinido o **Tiempo personalizado** y toca **Guardar**. Para desactivar el temporizador, elige **Desactivado** y guarda.
3. Toca **Activar** para confirmar.

## Denunciar un mensaje

Para denunciar un mensaje, elige **Denunciar este mensaje**, selecciona un motivo como **Spam o publicidad**, **Lenguaje abusivo** u **Otra cosa**, añade una nota opcional y toca **Enviar denuncia**.

> Tu denuncia llega a los administradores de este grupo, cifrada como cualquier otro mensaje. Verán quién la hizo.

Los administradores ven **Denunciado por** en el mensaje y pueden tocar **Descartar denuncia**. También puedes activar **Enviar a White Noise** para enviar una segunda copia al equipo de White Noise. Esa copia incluye tu denuncia y la clave pública del remitente. El mensaje en sí no se comparte, y el remitente no recibe ninguna notificación. Si el chat está sin conexión, la denuncia se guarda y se envía cuando el chat vuelva a estar en línea.

## Exportar la transcripción de una conversación

Puedes compartir o guardar una copia de una conversación como un archivo JSON.

> **Advertencia:** el archivo de la transcripción no está cifrado. Contiene el contenido de los mensajes de la conversación y sus identificadores en texto plano. Cualquiera que reciba o abra el archivo puede leerlo. Compártelo o guárdalo solo en un lugar de confianza.

El archivo contiene los eventos internos de Marmot/Nostr descifrados de la conversación, incluido el contenido de los mensajes, en orden cronológico. Úsalo para leer o procesar la conversación. No es una copia de seguridad. No puedes usarlo para restaurar la conversación ni el estado de cifrado del grupo.

**Para compartir la transcripción con otra app:**

1. Abre los detalles de la conversación.
2. Toca **Exportar transcripción de la conversación**.
3. Elige la app con la que quieres compartir el archivo.

**Para guardar la transcripción en la ubicación que elijas:**

1. Abre los detalles de la conversación.
2. Toca **Guardar transcripción**.
3. En el selector de archivos de Android, elige dónde guardar el archivo.

## Salir de un grupo o eliminarlo

> Al salir, dejas de ser miembro y necesitas una nueva invitación para volver a unirte. Si eres el único miembro, el grupo se elimina. Si eres el único administrador, transfiere primero la administración; White Noise puede transferirla y salir en un solo paso.

- **Salir:** toca **Salir del grupo** y luego **Salir**. Si eres el único administrador, elige un nuevo administrador cuando se te pida y toca **Transferir la administración y salir**. Si la salida no termina, puedes restablecer el grupo en este dispositivo, como se describe más abajo.
- **Archivar:** toca **Archivar** para ocultar el chat. **Desarchivar** lo restaura.
- **Salir y eliminar:** en la lista de chats, mantén pulsado un chat y elige **Salir y eliminar** para salir y borrar su historial de este dispositivo.
- **Eliminar:** **Eliminar grupo** aparece en los detalles del grupo cuando ya no eres miembro o cuando el grupo se ha disuelto. Tócalo y luego toca **Eliminar**. Esto quita el chat solo de este dispositivo; nada cambia para los demás. En un chat directo, la fila dice **Eliminar chat**.

> Disolver el grupo lo termina de forma permanente para todos. Nadie podrá enviar ni recibir mensajes nuevos. No se puede deshacer.

Los administradores pueden tocar **Permitir disolución**, luego **Disolver el grupo** y después **Disolver**. Si falla, revisa tu conexión e inténtalo de nuevo.

## Avanzado: recuperar un grupo

Usa estos pasos solo cuando un grupo deje de sincronizarse. Cuando ocurre, el chat muestra **Este chat dejó de sincronizarse. Los mensajes que envíes esperarán hasta que se ponga al día.** y vuelve a intentarlo (**Reintentando…**). Si sigue sin poder sincronizarse, dice **Este chat todavía no se sincroniza. Inténtalo de nuevo más tarde.** Para otros diagnósticos, consulta [Configuración](/docs/settings/android).

**Volver a unirte.** Después de **No se pudo restaurar la sincronización del grupo.**, algunas invitaciones se reintentan automáticamente. Vuelve a invitar desde los detalles del grupo a quien siga faltando. Cuando llegue una invitación, toca **Revisar invitación de**.

> Volver a unirte reemplaza los datos de cifrado de este dispositivo para el grupo. El historial se conserva. Vuelve a unirte solo si confías en quien te invita; que exista una versión más reciente del grupo no es, por sí solo, una prueba.

Toca **Volver a unirse al grupo** o **Rechazar invitación**, y toca **Reintentar** cuando falle la comprobación. **Cerrar** oculta un aviso sobre mensajes anteriores que faltan.

**Restablecer la copia de este dispositivo.**

> Restablecer borra el historial y el estado de cifrado de este grupo solo en este dispositivo. No se envía nada al grupo.

En los detalles del grupo, toca **Restablecer y esperar una nueva invitación** y luego **Restablecer**. Volverás a unirte cuando un administrador envíe una invitación creada después del restablecimiento.

En un chat directo, el mismo control es **Eliminar de este dispositivo** y luego **Abandonar**. Borra el historial y el estado de cifrado del chat para esta cuenta en este dispositivo. No se envía nada, así que la otra persona puede seguir viéndote en el chat, y tus otros dispositivos conservan su copia. Para volver a hablar, inicia un chat nuevo o acepta una nueva invitación.

**Grupos en cuarentena.** Un grupo queda en cuarentena cuando su estado de cifrado almacenado no se puede cargar de forma segura. Activa el modo de desarrollador tocando **Versión** siete veces en **Configuración > Ayuda y soporte > Ayuda > Acerca de y licencias**. Luego ve a **Configuración > Ayuda y soporte > Herramientas de desarrollo > Grupos en cuarentena** y toca **Reintentar recuperación**. Toca **Actualizar grupos** cuando la lista no se cargue. La recuperación vuelve a ejecutar todas las comprobaciones y conserva el historial; no te vuelve a unir al grupo. Si tiene éxito, el grupo regresa a tu lista de chats. Si sigue en cuarentena, el historial se conserva igualmente; inténtalo de nuevo más tarde.

**Reinicia White Noise.** Este aviso aparece una vez por chat cuando no se pudo restaurar un grupo tras leer su estado anterior. Fuerza la detención de White Noise en los ajustes de Android o reinicia el teléfono, y luego abre White Noise.

## Relacionado

- [Mensajes](/docs/using/messages/android)
- [Configuración](/docs/settings/android)
- [Grupos en iOS](/docs/using/groups/ios)
