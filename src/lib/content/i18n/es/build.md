# Crea con Marmot

## Primeros pasos

Marmot es el protocolo. Una biblioteca de Marmot es tu punto de partida, y tu app aporta la interfaz para cuentas, conversaciones y mensajes.

El Marmot Development Kit (MDK) es la biblioteca en Rust que usa White Noise. La mayor parte de la investigación y el desarrollo de Marmot se dedica a MDK.

También hay bibliotecas de Marmot en otros lenguajes:

- TypeScript: [marmot-ts](https://github.com/marmot-protocol/marmot-ts)
- Kotlin: [marmot-kmp](https://github.com/vitorpamplona/marmot-kmp), extraída de Amethyst
- C#: [Scramble.Marmot](https://github.com/DavidGershony/Scramble/tree/master/src/Scramble.Marmot.Engine), el motor de Scramble
- Odin: [mdk-odin](https://gitworkshop.dev/cyberguy.fyi/relay.ngit.dev/mdk-odin)
- Common Lisp: [cl-marmot](https://github.com/modus-lisp/cl-marmot)

Los repositorios que aparecen más abajo incluyen bibliotecas y apps existentes de las que puedes aprender.

## Por qué elegir Marmot

Marmot es adecuado para apps en las que personas o agentes conversan en grupos con cifrado de extremo a extremo, se identifican con claves de Nostr e intercambian mensajes a través de relés que cualquiera puede operar.

Lo que obtienes:

- Un motor en Rust que White Noise usa en Android e iOS, con bindings para Swift y Kotlin (MarmotKit) y una interfaz en C.
- Cifrado de grupo basado en Messaging Layer Security (MLS), incluidas la incorporación y la eliminación de miembros.
- Identidad de cuenta a partir de claves de Nostr, sin número de teléfono ni correo electrónico.
- Código fuente con licencia MIT.

De qué se encarga tu app:

- Mantener a salvo la clave privada de cada cuenta y la base de datos local. Perder cualquiera de las dos puede significar perder la cuenta o su historial de conversaciones en ese dispositivo.
- Elegir los relés. Cada participante necesita llegar a los relés donde los demás publican invitaciones y mensajes.
- Explicar a las personas qué pueden ver los relés: los mensajes cifrados, cuándo se envían y la información de conexión.

Otro enfoque puede encajar mejor si necesitas que un servidor lea, busque o modere el contenido de los mensajes, o si necesitas descubrir contactos por número de teléfono.

Si tu app ya tiene mensajes directos, conserva ese flujo durante un piloto y prueba Marmot para grupos en paralelo.

[Crea un chat de dos personas](/docs/build/first-chat) para ver cómo una cuenta acepta una invitación y recibe un mensaje cifrado a través de un relé local temporal de Nostr. El tutorial también comprueba que el grupo y el mensaje siguen ahí después de reiniciar.

## MDK

El Marmot Development Kit es un workspace de Rust para crear clientes de mensajería. Incluye un entorno de ejecución de apps, gestión de cuentas y grupos, almacenamiento cifrado y transporte de red.

Para una app, empieza con `marmot-app`. Los bindings de lenguaje están disponibles a través de `marmot-uniffi`. Hay bibliotecas de más bajo nivel para cuando necesites más control.

Para explorar el workspace, instala la versión de Rust indicada en su archivo de toolchain y ejecuta:

```sh
git clone https://github.com/marmot-protocol/mdk.git
cd mdk
cargo test -p cgka-engine
```

[Documentación completa de MDK en GitHub](https://github.com/marmot-protocol/mdk/blob/master/README.md)

## TypeScript

marmot-ts ofrece interfaces de cliente, grupo, almacenamiento y red para proyectos en TypeScript.

```sh
npm install @internet-privacy/marmot-ts
```

La biblioteca está en alfa; sus responsables desaconsejan usarla en producción.

[Documentación completa de TypeScript en GitHub](https://github.com/marmot-protocol/marmot-ts/blob/master/README.md)

## Flujo del cliente

Un cliente de mensajería básico necesita:

1. Crear o cargar la identidad de una cuenta.
2. Publicar el material de claves que otras personas necesitan para invitarla.
3. Crear un grupo o aceptar una invitación.
4. Enviar y recibir mensajes cifrados a través del grupo.
5. Guardar el estado local para que las conversaciones puedan continuar después de un reinicio.

Usa las operaciones de grupo y de mensajes de MDK para implementar este flujo.

## Conceptos básicos del protocolo

Marmot usa claves públicas de Nostr para la identidad de las cuentas y Messaging Layer Security (MLS) para gestionar el cifrado dentro de un grupo. Los clientes suelen entregar los mensajes cifrados a través de relés de Nostr.

Los clientes compatibles deben ponerse de acuerdo sobre cómo se procesan las identidades, las invitaciones y los cambios de grupo. La especificación define esas reglas; MDK las implementa para tu app.

[Especificación completa del protocolo en GitHub](https://github.com/marmot-protocol/marmot/blob/master/README.md)
