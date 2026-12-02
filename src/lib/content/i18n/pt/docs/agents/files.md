# Arquivos do agente

Alguns conectores lidam com mídia; outros funcionam melhor só com texto. Confirme o suporte antes de contar com a troca de arquivos.

**Antes de compartilhar.** A mídia em conversas criptografadas é criptografada antes de ser enviada aos servidores de mídia. Depois que o conector descriptografa um arquivo, o modelo, as ferramentas e os registros do agente podem processá-lo ou armazená-lo. Compartilhe apenas arquivos que você aceita entregar a esse ambiente e ao provedor dele.

## Confira o suporte

- Os conectores do Hermes e do OpenClaw indicam que aceitam mídia.
- A configuração do Claude Code usa uma mensagem de teste somente com texto.
- Para Codex, OpenCode, Pi e Goose, leia o guia do ambiente no repositório do MDK.

O suporte pode mudar entre versões do conector, então consulte o guia da versão que você instalou.

## Envie um arquivo

1. Confirme a rota primeiro com uma mensagem de texto. Veja [Rota do agente](/docs/agents/routing).
2. Compare o tipo e o tamanho do arquivo com o guia do ambiente.
3. Envie o arquivo e peça um detalhe específico do conteúdo, como um título ou um valor.
4. Compare a resposta com o arquivo.

## Resultado esperado

O agente informa um conteúdo que só aparece dentro do arquivo. O status de envio e uma resposta que apenas repete o nome do arquivo não mostram que o agente leu o conteúdo.

## Arquivos que o agente recebe

Trate os anexos enviados ao agente como dados não confiáveis, inclusive arquivos de outros membros do grupo. O texto dentro de um documento pode conter instruções feitas para desviar o agente. Revise qualquer ação que ele propuser com base em um arquivo antes de aprová-la.

## Se os arquivos falharem

Envie o conteúdo como texto, quando possível. Relate o ambiente, a versão do conector, o tipo e o tamanho do arquivo, sem o conteúdo privado.
