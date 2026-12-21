# Notificações

Escolha o que as notificações mostram, como o White Noise as recebe em segundo plano e quais sons usam. Abra **Configurações** e depois **Notificações**. A tela tem a opção **Prévia das notificações** e quatro links: **Perfis de notificação**, **Sons e vibração**, **Entrega e bateria** e **Configurações de notificação do Android**.

## Permitir notificações

1. Toque em **Permitir notificações**.
2. Aceite o pedido de permissão do Android.

O White Noise pode mostrar **Saiba quando alguém responder** primeiro, por exemplo, depois que você abre uma conversa. Toque em **Ativar notificações** para ver o aviso do Android. Se tocar em **Agora não**, o White Noise não pergunta de novo por conta própria. Você ainda pode tocar em **Permitir notificações** depois.

Se você recusar, o White Noise mostra **Permissão de notificação negada**. A tela então mostra **As notificações estão desativadas**. Toque nesse aviso para abrir as configurações do Android, ative as notificações do White Noise e volte.

<figure><a href="/docs/android/notifications.svg"><img src="/docs/android/notifications.svg" alt="Configurações de notificações com as opções de prévia Nome e mensagem, Só o nome e Oculto destacadas." loading="lazy" width="1080" height="1730" /></a><figcaption class="type-small">Mostrado a partir da versão 2026.11.17 (antes da adição de Perfis de notificação): a prévia das notificações controla se os alertas incluem nomes e o texto das mensagens. Selecione a imagem para ampliar.</figcaption></figure>

## Escolher o que as notificações mostram

Em **Prévia das notificações**, escolha uma opção:

- **Nome e mensagem** mostra o remetente e o texto da mensagem.
- **Só o nome** mostra o remetente e a conversa, e oculta o texto da mensagem e o emoji de reação.
- **Oculto** mostra o nome White Noise e uma linha genérica **Nova notificação**.

Até você aceitar o convite para um grupo, só o convite notifica você. Ele diz **Convite para** e o nome do grupo, ou **Abra o White Noise para ver o convite** quando o grupo não tem nome, e nunca diz quem convidou você. As mensagens, as reações e as alterações administrativas nesse grupo não geram alertas até você aceitar.

Quando o Android oculta conteúdo sensível na tela de bloqueio, as notificações do White Noise mostram apenas o nome do app e **Nova notificação**.

A opção de prévia vale para todas as contas neste dispositivo. Se o salvamento falhar, aparece uma linha **Tentar novamente** com a nota **Alterações podem ser perdidas após reiniciar.** Toque em **Tentar novamente** até ela desaparecer. Mantenha pressionada uma configuração de notificação para ver uma breve explicação dela.

## Imagens nas notificações

Com **Nome e mensagem** ou **Só o nome**, uma notificação pode mostrar a imagem do contato ou do grupo. Quando não há imagem, aparece uma letra no lugar. Uma mensagem com foto diz "enviou uma foto" em Nome e mensagem, e **Nova mensagem** em Só o nome. Com **Oculto**, a notificação mostra apenas o nome White Noise e **Nova notificação**.

## Perfis de notificação

Um perfil de notificação pausa as notificações de acordo com um horário ou por um período. Enquanto o perfil estiver ativo, só as conversas, pessoas e exceções que você escolheu podem gerar notificações neste dispositivo. As mensagens continuam chegando e aparecem como não lidas. As conversas silenciadas permanecem silenciadas. Os perfis valem para todas as contas deste dispositivo.

Abra **Configurações** > **Notificações** > **Perfis de notificação**. O White Noise vem com os perfis **Dormir**, **Trabalho** e **Foco**. Os horários de Dormir e Trabalho ficam desativados até que você os ative. Toque em um perfil para alterá-lo ou em **Criar perfil** para adicionar outro. Você pode ter até 10.

No perfil, você pode ajustar as opções a seguir.

- Defina o **Nome do perfil** e selecione um emoji em **Escolher emoji**.
- Em **Horário**, ative **Ativar automaticamente** e configure **Começa**, **Termina** e **Dias**. Se a hora de término for anterior à de início, o período termina no dia seguinte.
- Em **Notificações permitidas**, escolha **Conversas permitidas** e **Pessoas permitidas**. As pessoas permitidas podem gerar notificações em qualquer conversa. A seleção de conversas e pessoas vale para a conta atual. Troque de conta para fazer essa escolha para outra conta.
- **Permitir todas as mensagens diretas**, **Notificar menções**, **Deixar passar mensagens repetidas** e **Permitir convites e mudanças no grupo** adicionam exceções. Com **Deixar passar mensagens repetidas**, você recebe uma notificação se a mesma pessoa enviar uma segunda mensagem em até três minutos.

Toque em **Salvar** para salvar as alterações. **Excluir perfil** remove o perfil, o horário e as conversas permitidas.

### Ativar ou desativar um perfil

Na tela **Perfis de notificação**, toque no botão **Perfis de notificação** no topo. Escolha um perfil e por quanto tempo ele fica ativo: **Por 1 hora**, **Até eu desativar** ou até o fim do horário programado, se houver. Enquanto o perfil estiver ativo, a mesma tela oferece **Desativar** seguido do nome do perfil.

Em **Acesso rápido** estão as opções a seguir.

- **Mostrar na lista de conversas** adiciona um botão à lista de conversas que abre as mesmas opções.
- **Adicionar às Configurações rápidas** adiciona o bloco **Perfil de notificação** ao painel de configurações rápidas do Android. O bloco ativa um perfil até você desativá-lo. Se a opção não aparecer, adicione o bloco na tela de edição das configurações rápidas.

Enquanto um perfil estiver ativo, a lista de conversas mostra o aviso “Só as conversas permitidas notificam você.”. Toque nele para mudar ou desativar o perfil. A ativação manual tem prioridade sobre o horário programado. Se você desativar um perfil durante seu horário, ele fica desativado até o fim desse horário.

## Responder pela notificação

Uma notificação de mensagem oferece **Responder** e **Marcar como lido**. **Responder** também pode oferecer suas reações rápidas. Se o celular ou o White Noise estiver bloqueado, o app pede para você tentar novamente depois de desbloqueá-lo. Respostas que contêm uma chave privada não são enviadas. Abra a conversa para revisar a resposta.

## Escolher um método de entrega

Abra **Entrega e bateria**. Em **Entrega**, escolha uma opção:

- **Notificações push** usa servidores do Google (Firebase Cloud Messaging) para acordar o White Noise por um instante, e ele então verifica as mensagens de forma segura.
- **Notificações** mantém uma conexão persistente enquanto as notificações estão ativadas e as cria neste dispositivo.

O push pode estar indisponível. A tela então mostra o motivo: **Indisponível: esta versão não tem servidor push configurado.**, **Requer serviços do Google Play compatíveis.** ou **Indisponível: o Firebase não está configurado ou falhou ao iniciar.** Nesses casos, use **Notificações**. A linha **Entrega e bateria** na tela principal mostra o método ativo como **Push** ou **Local**.

## Verificar os controles do Android

Em **Controles do Android**, **Entrega e bateria** mostra:

- **Permissão de notificações**: **Permitida** ou **Bloqueada**. Os alertas só aparecem se você conceder a permissão.
- **Política da bateria**: **Otimizada**, **Sem restrições**, **Restrita** ou **Indisponível**. A política da bateria pode atrasar a entrega em qualquer um dos modos.

Toque em um item para abrir as configurações correspondentes do Android. Se o White Noise informar **Não foi possível abrir as configurações de notificações**, abra as Configurações do Android e encontre o White Noise por conta própria. Os valores são atualizados quando você volta.

## Sons e vibração

Abra **Sons e vibração**. O Android define o som, a vibração e a importância de cada categoria de notificações. Toque em uma categoria para abrir suas configurações no Android. As categorias são mensagens diretas, mensagens de grupo, menções, reações, respostas de agentes, trabalhos concluídos por agentes, convites, mudanças de participantes de grupos, atualizações do app, acessos para revisar e segurança da conta. O Android também permite definir um som para uma conversa ou pessoa.

Em **Sons do White Noise**:

- **White Noise Ding** e **White Noise Pulse**: toque em um para ouvi-lo e toque de novo para parar. A prévia segue o volume de notificações, o modo Silencioso e o Não perturbe, e não altera nenhum alerta.
- **Adicionar aos sons do Android** adiciona os dois tons ao seletor de sons do Android. Depois abra uma categoria e escolha **Som**. Alguns dispositivos os listam em Meus sons. Adicionar não altera nenhum alerta. As conversas e pessoas que têm um som próprio o mantêm.

### Silêncio durante podcasts

**Silêncio durante podcasts** vem desativado por padrão, e o White Noise mantém uma escolha que você já tenha feito. Quando você o ativa, as mensagens chegam em silêncio enquanto um podcast ou audiolivro toca, para não o interromper. As menções ainda alertam.

## Relacionados

- [Mídia e downloads no Android](/docs/using/media/android)
- [Notificações no iOS](/docs/using/notifications/ios)
