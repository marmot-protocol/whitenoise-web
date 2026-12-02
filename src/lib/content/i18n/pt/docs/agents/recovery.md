# Recupere um agente

Quando um agente para de responder ou falha no meio de uma tarefa, uma ação pode já ter acontecido. Descubra o que aconteceu antes de tentar de novo.

**Antes de tentar de novo.** Repetir um pedido pode repetir os efeitos dele, como um segundo commit, uma segunda mensagem ou uma segunda compra. Confirme primeiro o resultado da primeira tentativa.

## Diagnostique

1. Guarde o pedido exato que você enviou, o horário e qualquer erro que o agente ou o conector mostrou.
2. Separe o status do White Noise da atividade do agente. O status de envio mostrado no celular é local e não confirma que o conector recebeu a mensagem.
3. No computador, confira se o ambiente do agente está rodando e ainda com login feito.
4. Se você usa o Hermes ou o OpenClaw, confirme que o gateway foi reiniciado como o guia instrui depois da instalação ou de alterações.
5. Verifique diretamente os efeitos externos: os arquivos do projeto, o repositório ou o serviço que o agente estava usando.
6. Verifique sua rede. Um relay, uma VPN ou um provedor pode bloquear ou atrasar o tráfego.

## Tente de novo com segurança

1. Anote o que foi concluído e o que não foi.
2. Envie uma mensagem de teste inofensiva e espere uma resposta. Veja [Rota do agente](/docs/agents/routing).
3. Peça apenas as etapas restantes e diga o que já foi feito.

## Resultado esperado

O agente responde à mensagem de teste, e o trabalho restante termina sem duplicações.

## Escale o problema

Se o conector continuar falhando, siga a solução de problemas do guia do ambiente no repositório do MDK. Evite reinstalar ou limpar o estado como primeiro passo. Relate o problema com os erros que você guardou e sem o conteúdo privado.
