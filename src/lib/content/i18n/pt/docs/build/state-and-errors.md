# Estado e erros

Um cliente Marmot guarda o estado local para que as conversas continuem depois de uma reinicialização. Esse estado contém os dados do grupo MLS de que o seu cliente precisa para descriptografar e enviar mensagens, então trate-o com cuidado quando algo der errado.

## O que significa estado local

- A chave de identidade identifica a conta. Sozinha, ela não consegue restaurar o histórico de mensagens nem o estado do grupo MLS.
- Limpar os dados do app ou reinstalá-lo pode remover conversas de forma permanente daquele dispositivo. Evite as duas ações ao começar a investigar um problema.
- As alterações de grupo podem chegar fora de ordem. Processe-as com as operações de grupo e de mensagem da biblioteca para que o seu estado continue consistente com o dos outros membros.

## Acompanhe os status separadamente

Mostre o status de envio local e o status do destinatário como duas coisas diferentes. Quando um relay aceita um evento, isso mostra que o seu cliente o publicou. Não mostra que o destinatário o recebeu, descriptografou ou leu. As notificações push dependem da permissão do sistema operacional e das condições em segundo plano, então também não podem provar a entrega.

## Como diagnosticar um erro

1. Antes de mudar qualquer coisa, guarde o pedido exato, o texto do erro e a versão e o commit da biblioteca.
2. Descubra qual camada falhou: identidade, convite, processamento de grupo, armazenamento ou transporte.
3. Em erros de transporte, verifique se os relays estão acessíveis. Relays, VPNs e provedores de rede podem bloquear o tráfego.
4. Se você não tem certeza de que algo chegou à rede, como uma mensagem ou uma alteração de grupo, confirme isso primeiro. Verifique os relays ou pergunte ao destinatário.
5. Tente de novo só depois de saber que a tentativa anterior falhou. Envios duplicados às cegas podem causar mensagens repetidas ou alterações de grupo conflitantes.

## Registros e capturas de tela

Os registros podem conter identificadores e conteúdo de outras pessoas. Antes de compartilhar um registro, oculte as chaves de outros participantes, os identificadores de grupos e mensagens e o texto das mensagens. Nunca inclua chaves privadas.

## Escalonamento

Se o estado ainda parecer inconsistente, abra uma issue no repositório da biblioteca com os detalhes que você guardou. Consulte os mantenedores antes de apagar qualquer dado local.
