# Crie com o Marmot

## Primeiros passos

O Marmot é o protocolo. Uma biblioteca do Marmot é o seu ponto de partida, e o seu app fornece a interface para contas, conversas e mensagens.

O Marmot Development Kit (MDK) é a biblioteca em Rust que o White Noise usa. A maior parte da pesquisa e do desenvolvimento do Marmot acontece no MDK.

Há também bibliotecas do Marmot em outras linguagens:

- TypeScript: [marmot-ts](https://github.com/marmot-protocol/marmot-ts)
- Kotlin: [marmot-kmp](https://github.com/vitorpamplona/marmot-kmp), extraída do Amethyst
- C#: [Scramble.Marmot](https://github.com/DavidGershony/Scramble/tree/master/src/Scramble.Marmot.Engine), o motor por trás do Scramble
- Odin: [mdk-odin](https://gitworkshop.dev/cyberguy.fyi/relay.ngit.dev/mdk-odin)
- Common Lisp: [cl-marmot](https://github.com/modus-lisp/cl-marmot)

Os repositórios abaixo incluem bibliotecas e apps já existentes com os quais você pode aprender.

## Por que escolher o Marmot

O Marmot serve para apps em que pessoas ou agentes conversam em grupos com criptografia de ponta a ponta, se identificam com chaves Nostr e trocam mensagens por relays que qualquer pessoa pode operar.

O que você recebe:

- Um motor em Rust que o White Noise usa no Android e no iOS, com bindings para Swift e Kotlin (MarmotKit) e uma interface em C.
- Criptografia de grupo baseada no Messaging Layer Security (MLS), incluindo a adição e a remoção de membros.
- Identidade de conta a partir de chaves Nostr, sem número de telefone nem endereço de e-mail.
- Código-fonte sob licença MIT.

O que fica por conta do seu app:

- Manter seguras a chave privada de cada conta e o banco de dados local. Perder qualquer um dos dois pode significar perder a conta ou o histórico de conversas naquele dispositivo.
- Escolher os relays. Cada participante precisa alcançar os relays em que os outros publicam convites e mensagens.
- Informar às pessoas o que os relays conseguem ver: mensagens criptografadas, horários e informações de conexão.

Outra abordagem pode ser mais adequada se você precisa que um servidor leia, pesquise ou modere o conteúdo das mensagens, ou se precisa encontrar contatos pelo número de telefone.

Se o seu app já tem mensagens diretas, mantenha esse fluxo durante um piloto e teste o Marmot para grupos em paralelo.

[Crie um chat entre duas pessoas](/docs/build/first-chat) para ver uma conta aceitar um convite e receber uma mensagem criptografada por meio de um relay Nostr local e temporário. O tutorial também verifica se o grupo e a mensagem continuam lá depois de uma reinicialização.

## MDK

O Marmot Development Kit é um workspace em Rust para criar clientes de mensagens. Ele inclui um runtime de app, gerenciamento de contas e grupos, armazenamento criptografado e transporte de rede.

Para um app, comece pelo `marmot-app`. Os bindings de linguagem estão disponíveis pelo `marmot-uniffi`. As bibliotecas de nível mais baixo existem para quando você precisa de mais controle.

Para explorar o workspace, instale a versão do Rust indicada no arquivo de toolchain dele e execute:

```sh
git clone https://github.com/marmot-protocol/mdk.git
cd mdk
cargo test -p cgka-engine
```

[Documentação completa do MDK no GitHub](https://github.com/marmot-protocol/mdk/blob/master/README.md)

## TypeScript

O marmot-ts oferece interfaces de cliente, grupo, armazenamento e rede para projetos em TypeScript.

```sh
npm install @internet-privacy/marmot-ts
```

A biblioteca está em alfa; os mantenedores desaconselham o uso em produção.

[Documentação completa do TypeScript no GitHub](https://github.com/marmot-protocol/marmot-ts/blob/master/README.md)

## Fluxo do cliente

Um cliente de mensagens básico precisa:

1. Criar ou carregar a identidade de uma conta.
2. Publicar o material criptográfico de que as outras pessoas precisam para convidar a conta.
3. Criar um grupo ou aceitar um convite.
4. Enviar e receber mensagens criptografadas pelo grupo.
5. Guardar o estado local para que as conversas continuem depois de uma reinicialização.

Use as operações de grupo e de mensagem do MDK para implementar esse fluxo.

## Noções básicas do protocolo

O Marmot usa chaves públicas Nostr como identidade de conta e o Messaging Layer Security (MLS) para gerenciar a criptografia dentro de um grupo. Os clientes normalmente entregam as mensagens criptografadas por relays Nostr.

Clientes compatíveis precisam concordar sobre como identidades, convites e alterações de grupo são processados. A especificação define essas regras; o MDK as implementa para o seu app.

[Especificação completa do protocolo no GitHub](https://github.com/marmot-protocol/marmot/blob/master/README.md)
