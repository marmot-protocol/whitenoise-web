# Contribua

O trabalho no Marmot está distribuído em vários repositórios públicos. Escolha o que corresponde à sua alteração e leia primeiro o README dele para ver as notas de compilação e de contribuição.

| Área | Repositório |
|---|---|
| Especificação do protocolo | [marmot-protocol/marmot](https://github.com/marmot-protocol/marmot) |
| MDK em Rust e integrações de agentes | [marmot-protocol/mdk](https://github.com/marmot-protocol/mdk) |
| Biblioteca TypeScript | [marmot-protocol/marmot-ts](https://github.com/marmot-protocol/marmot-ts) |
| Conteúdo do site | [marmot-protocol/whitenoise-web](https://github.com/marmot-protocol/whitenoise-web) |

Se você encontrar um problema ao usar o app, comece por [Relate um problema](/docs/troubleshooting/report-problem).

## Antes de compartilhar qualquer coisa

As issues são públicas. Remova estes dados antes de publicar:

- Chaves privadas e tokens
- Chaves públicas de outras pessoas
- Identificadores de grupos e mensagens, além do texto das mensagens
- Capturas de tela que mostrem conversas de outras pessoas

Se você acha que encontrou uma vulnerabilidade de segurança, procure uma política de segurança no repositório antes de publicar qualquer detalhe.

## Como escrever um relato útil

1. Informe o repositório e o SHA completo do commit.
2. Inclua a versão da sua toolchain e o sistema operacional, além do comando exato que você executou e da saída completa dele.
3. Descreva o que você esperava e, depois, o que aconteceu em vez disso.
4. Registre quaisquer efeitos externos, como mensagens que talvez já tenham sido enviadas.

## Como alterar código ou documentação

- Mantenha cada alteração focada em um único problema.
- Relate apenas os resultados que você mesmo viu. Identifique os testes que cobrem apenas a parte em questão e apresente os resultados deles separadamente dos testes da suíte completa ou em dispositivos.
- Na documentação, aponte o link da fonte pública por trás de cada afirmação e diga o que ainda não foi testado.

## Resultado esperado

Os mantenedores conseguem reproduzir o problema usando apenas os dados públicos do seu relato.
