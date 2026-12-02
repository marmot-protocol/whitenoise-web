# Rota do agente

Antes de pedir a um agente que altere arquivos ou aja por você, confirme para onde suas mensagens vão. Um diretório de projeto ou uma conta errada pode enviar o trabalho para o lugar errado.

## Pré-requisitos

- Um conector instalado e aprovado para a sua conta
- A chave pública do agente, adicionada por Nova mensagem no White Noise

## Verifique a rota

1. Abra a conversa com o agente a partir da conta que você autorizou durante a configuração.
2. Escolha o local de trabalho. Com o Codex, envie uma mensagem com o caminho do diretório, como `/path/to/project`. Com o Claude Code, escolha um diretório de projeto confiável dentro da sua pasta pessoal. Com o OpenCode, escolha o diretório do projeto que você quer que ele use. Os outros ambientes seguem o próprio guia.
3. Envie um pedido de teste inofensivo, como perguntar qual ambiente e qual diretório ele está usando. A configuração do Claude Code pede uma mensagem de teste somente com texto.
4. Compare a resposta com o que você espera: ambiente, computador, conversa e projeto.
5. Repita a verificação depois de mudar o diretório, a conversa, a conta ou as configurações do conector.

## Resultado esperado

O agente responde na mesma conversa e informa o ambiente e o projeto que você escolheu.

## Se a rota estiver errada

- Pare de enviar pedidos de tarefas até corrigir a rota.
- Mantenha cada conversa e cada projeto separados. Reaproveitar o ambiente de outro grupo como solução alternativa pode expor os arquivos ou o contexto desse grupo às pessoas erradas.
- Confira de novo a configuração com o guia do ambiente no repositório do MDK.
- Se as respostas nunca chegarem, siga [Recupere um agente](/docs/agents/recovery).
