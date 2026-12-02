# Guía rápida para compilar

Esta guía rápida te da una copia fija del Marmot Development Kit (MDK) y ejecuta un pequeño grupo de prueba local. Confirma que tu toolchain puede compilar y probar una parte del motor antes de que empieces con un cliente.

## Requisitos previos

- git
- Rust 1.97.1, la versión fijada en el archivo de toolchain del commit indicado

## Pasos

1. Clona MDK y cambia al commit indicado:

```sh
git clone https://github.com/marmot-protocol/mdk.git
cd mdk
git checkout d20329e9ac6337294a9b4414a55f97bc76b6581d
```

2. Ejecuta las pruebas de almacenamiento acotadas:

```sh
cargo test --locked -p cgka-engine --lib message_processor::store::tests
```

La opción `--locked` hace que Cargo use las versiones de dependencias del lockfile incluido en el commit.

## Resultado esperado

En este commit, el comando ejecutó 3 pruebas y ninguna falló. Ese resultado cubre un pequeño grupo de pruebas de almacenamiento del motor y nada más. No sirve para validar la suite de pruebas completa, la entrega por red ni ningún dispositivo.

## Si falla

1. Ejecuta `git rev-parse HEAD` y comprueba que imprime el commit completo indicado arriba.
2. Ejecuta `rustc --version` y compara el resultado con 1.97.1.
3. Guarda la salida completa del comando sin editarla.
4. Abre una incidencia en el repositorio de MDK. Incluye el commit, tu versión de Rust, tu sistema operativo y la salida. La página Contribuir enumera lo que debes eliminar antes de publicar.

## Próximos pasos

Para una app, empieza con `marmot-app`. Los bindings de lenguaje están en `marmot-uniffi`. Lee el flujo del cliente en la página Crea con Marmot y luego sigue Crea un chat de dos personas para enviar un primer mensaje cifrado.
