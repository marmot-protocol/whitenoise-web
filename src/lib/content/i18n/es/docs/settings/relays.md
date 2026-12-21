# Relés

Los relés permiten que tu perfil publique información, reciba invitaciones de chat y entregue mensajes. Cada perfil tiene sus propios ajustes de relés. Las apps de otras personas leen tus listas de relés publicadas para saber dónde localizarte, así que, si esas listas faltan, puede que no te puedan invitar.

## Funciones de los relés

| Función | Etiqueta en Android | Etiqueta en iOS | Finalidad |
|---|---|---|---|
| Publicación | Dónde publico (Perfil) | Retransmisiones de cuentas | Publica tu perfil y la información de conexión. Las ediciones se publican como tu lista de relés NIP-65. |
| Recepción | Dónde recibo (Bandeja de entrada) | Relés de bandeja de entrada | Donde las personas te envían invitaciones de chat y de grupo. Las ediciones se publican como tu lista de relés de bandeja de entrada. |

Los controles de relés de Android e iOS que aparecen abajo requieren URL wss://. Para los controles de relés de Windows y Linux, consulta [Configuración de Linux y Windows](/docs/settings/linux). Para macOS, consulta la [configuración en macOS](/docs/settings/macos#relays).

## Android

<figure><a href="/docs/android/relays.svg"><img src="/docs/android/relays.svg" alt="Pantalla Relés de red con las listas publicadas Dónde publico y Dónde recibo resaltadas, cinco relés del perfil y Añadir un relé." loading="lazy" width="1080" height="2160" /></a><figcaption class="type-small">Listas de relés muestra si Dónde publico y Dónde recibo están publicadas. Relés del perfil enumera cada relé que usa este perfil. Selecciona la imagen para ampliarla.</figcaption></figure>

Abre **Configuración > Perfil > Relés de red**. **Listas de relés** muestra si tus listas están publicadas, y **Relés del perfil** enumera cada relé que usa este perfil. Toca un relé para abrir **Relevo**, que muestra su dirección y sus funciones en **Usar para**.

### Añadir un relé

1. Toca **Añadir un relé**.
2. Escribe una URL única que empiece por wss://.
3. En **Usar para**, elige al menos una función y guarda.

### Quitar un relé

Abre el relé y toca **Eliminar relé**, y luego confirma. Este perfil deja de usar el relé, y los chats existentes conservan sus relés. Si es el único relé de una función, **Eliminar relé** no está disponible y la pantalla te pide que primero añadas otro relé para esa función.

### Listas de relés

El estado indica Publicado, Falta o Estado no disponible. **Actualizar listas publicadas** vuelve a comprobar el estado. **Publicar listas faltantes** publica las listas que faltan para que puedan encontrar dónde contactarte. Si la publicación falla, se conserva la configuración de los relés.

Un relé marcado como **Necesita atención** se importó con una dirección que no es una dirección wss:// segura o que no se puede usar. Sus asignaciones de funciones se conservaron durante la importación. Añade un reemplazo seguro o quita el relé importado.

Un relé .onion importado se marca como **Necesita Tor**. White Noise no se conecta a través de Tor, así que omite ese relé. Al editar aquí las listas, se vuelven a publicar sin él.

### Entrega de invitaciones

**Entrega de invitaciones** comprueba los relés en tu lista **Dónde recibo**. **Comprobar relés de entrada** solicita las invitaciones a cada relé, tal como haría alguien que te enviara una, sin cambiar nada. Entonces cada relé indica **Bandeja verificada**, **Bandeja sin verificar** o **Rechazó tu bandeja**.

Si las invitaciones podrían no llegarte, aparece una advertencia, como **Solo un relé de entrada** o **Algunos relés de entrada rechazaron tu bandeja**. **Añadir relé de entrada de respaldo**, **Añadir un relé de entrada** y **Quitar de la lista de entrada** permiten modificar tu lista de relés de entrada para corregirlo. No se publica nada hasta que confirmes. Si el relé que quitas de la lista de entrada también está en **Dónde publico**, se mantiene allí.

### Restaurar los valores predeterminados

> **Advertencia:** **Restaurar relés predeterminados** reemplaza la lista de relés y las asignaciones de funciones de este perfil por los valores predeterminados, y se eliminan tus relés personalizados.

### Chat de soporte

**Habla con el equipo de White Noise**, en **Configuración** > **Ayuda y soporte**, requiere que el perfil tenga publicado un relé de recepción. Si la pantalla de soporte muestra **Los relés del perfil requieren atención**, toca **Abrir relés**.

## iOS

La imagen muestra una compilación local anterior del simulador de iOS, no un binario de la App Store. Consulta los [detalles de la captura de iPhone](/docs/compatibility#iphone).

<figure><a href="/docs/ios/relays.svg"><img src="/docs/ios/relays.svg" alt="Pantalla Relés de iOS con Retransmisiones de cuentas y Relés de bandeja de entrada y los controles Añadir relé." loading="lazy" width="1206" height="2120" /></a><figcaption class="type-small">Retransmisiones de cuentas y Relés de bandeja de entrada tienen listas independientes. Estas son las direcciones de ejemplo de este perfil sintético, no valores predeterminados garantizados. Selecciona la imagen para ampliarla.</figcaption></figure>

Abre **Configuración > Relés**. Una lista vacía muestra No hay relevos publicados.

1. En **Retransmisiones de cuentas** o **Relés de bandeja de entrada**, toca **Añadir relé**.
2. Escribe una URL de relé que empiece por wss:// y toca **Añadir**.

Para quitar un relé, deslízalo hacia la izquierda y elimínalo, o toca **Editar** y usa los controles de eliminación. Cada lista debe conservar al menos un relé, así que White Noise muestra **Mantén al menos un relé.** si intentas quitar el último.

**Listas de retransmisión publicadas** tiene filas desplegables **NIP-65** y **Bandeja de entrada** con los relés publicados en cada lista y un recuento. El pie dice **Todas las listas de retransmisiones están publicadas.**, o nombra las listas que faltan y te pide que añadas un relé para publicarlas. Si la pantalla no se carga, toca **Reintentar**.

Al iniciar sesión, White Noise comprueba las listas de relés de este perfil y puede proponer cambios antes de que continúes. Un relé que se propone quitar puede mostrar un motivo como «Este relay requiere un pago.», «Este relay pide un inicio de sesión que White Noise no puede darle.» o «Este relay ya no está en funcionamiento.» Si la comprobación fue incompleta, al guardar la propuesta aparece **¿Guardar sin una comprobación completa?**. **Guardar de todos modos** publica el cambio, y los relés averiados que incluya podrían impedir que otras personas te encuentren o te envíen invitaciones. Si un relé limita la comprobación, espera un momento y vuelve a intentarlo.

## Claves de invitación

Las claves de invitación, también llamadas paquetes de claves, se publican en los relés para que otras personas puedan añadirte a grupos. Consulta [Identidad y claves](/docs/settings/identity) y Grupos para [Android](/docs/using/groups/android), [iOS](/docs/using/groups/ios), [macOS](/docs/using/groups/macos) o [Windows y Linux](/docs/using/groups/linux).
