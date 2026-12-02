# Início rápido da compilação

Este guia rápido mostra como baixar o Marmot Development Kit (MDK) em um commit específico e executar um pequeno conjunto de testes locais. Ele confirma que a sua toolchain consegue compilar e testar parte do motor antes de você começar um cliente.

## Pré-requisitos

- git
- Rust 1.97.1, a versão definida no arquivo de toolchain no commit fixado

## Passos

1. Clone o MDK e faça o checkout do commit fixado:

```sh
git clone https://github.com/marmot-protocol/mdk.git
cd mdk
git checkout d20329e9ac6337294a9b4414a55f97bc76b6581d
```

2. Execute os testes de armazenamento focados:

```sh
cargo test --locked -p cgka-engine --lib message_processor::store::tests
```

A flag `--locked` faz o Cargo usar as versões das dependências do lockfile versionado.

## Resultado esperado

Nesse commit, o comando executou 3 testes, com 0 falhas. Esse resultado cobre um pequeno grupo de testes de armazenamento do motor e nada além disso. Ele não verifica o restante da suíte de testes, a entrega pela rede nem o funcionamento em dispositivos.

## Se falhar

1. Execute `git rev-parse HEAD` e confira se ele mostra o commit completo indicado acima.
2. Execute `rustc --version` e compare o resultado com 1.97.1.
3. Guarde a saída completa do comando, sem editá-la.
4. Abra uma issue no repositório do MDK. Inclua o commit, a sua versão do Rust, o seu sistema operacional e a saída. A página Contribua lista o que remover antes de publicar.

## Próximos passos

Para um app, comece pelo `marmot-app`. Os bindings de linguagem estão no `marmot-uniffi`. Leia o fluxo do cliente na página Crie com o Marmot e depois siga Crie um chat entre duas pessoas para enviar a primeira mensagem criptografada.
