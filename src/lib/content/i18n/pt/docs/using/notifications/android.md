# Notificações

Escolha o que as notificações mostram, como o White Noise as recebe em segundo plano e quais sons elas usam. Abra **Configurações** e depois **Notificações**. A tela tem uma opção **Prévia das notificações** e três links: **Sons e vibração**, **Entrega e bateria** e **Configurações de notificação do Android**.

## Permitir notificações

1. Toque em **Permitir notificações**.
2. Aceite o pedido de permissão do Android.

Se você recusar, o White Noise mostra **Permissão de notificação negada**. A tela então mostra **As notificações estão desativadas**. Toque nesse aviso para abrir as configurações do Android, ative as notificações do White Noise e volte.

<figure><a href="/docs/android/notifications.svg"><img src="/docs/android/notifications.svg" alt="Configurações de notificações com as opções de prévia Nome e mensagem, Só o nome e Oculto destacadas." loading="lazy" width="1080" height="1730" /></a><figcaption class="type-small">A prévia das notificações controla se os alertas incluem nomes e o texto das mensagens. Selecione a imagem para ampliar.</figcaption></figure>

## Escolher o que as notificações mostram

Em **Prévia das notificações**, escolha uma opção:

- **Nome e mensagem** mostra o remetente e o texto da mensagem.
- **Só o nome** mostra o remetente e a conversa, e oculta o texto da mensagem e o emoji de reação.
- **Oculto** mostra o nome White Noise e uma linha genérica **Nova notificação**.

Até você aceitar o convite para um grupo, só o convite notifica você. Ele diz **Convite para** e o nome do grupo, ou **Abra o White Noise para ver o convite** quando o grupo não tem nome, e nunca diz quem convidou você. As mensagens, as reações e as alterações administrativas nesse grupo não geram alertas até você aceitar.

A opção de prévia vale para todas as contas neste dispositivo. Se o salvamento falhar, aparece uma linha **Tentar novamente** com a nota **Alterações podem ser perdidas após reiniciar.** Toque em **Tentar novamente** até ela desaparecer. Mantenha pressionada uma configuração de notificação para ver uma breve explicação dela.

## Imagens nas notificações

Com **Nome e mensagem** ou **Só o nome**, uma notificação pode mostrar a imagem do contato ou do grupo. Quando não há imagem, aparece uma letra no lugar. Uma mensagem com foto diz "enviou uma foto" em Nome e mensagem, e **Nova mensagem** em Só o nome. Com **Oculto**, a notificação mostra apenas o nome White Noise e **Nova notificação**.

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

Abra **Sons e vibração**. O Android define som, vibração e importância para cada categoria de notificação, então toque em uma categoria para abrir as configurações dela no Android. As categorias são Mensagens diretas, Mensagens de grupo, Menções, Reações, Convites, Alterações de participação em grupos, Atividade do agente, Atualizações do app e Resumo de notificações. O Android também permite definir um som para uma conversa ou pessoa específica.

Em **Sons do White Noise**:

- **White Noise Ding** e **White Noise Pulse**: toque em um para ouvi-lo e toque de novo para parar. A prévia segue o volume de notificações, o modo Silencioso e o Não perturbe, e não altera nenhum alerta.
- **Adicionar aos sons do Android** adiciona os dois tons ao seletor de sons do Android. Depois abra uma categoria e escolha **Som**. Alguns dispositivos os listam em Meus sons. Adicionar não altera nenhum alerta. As conversas e pessoas que têm um som próprio o mantêm.

### Silêncio durante podcasts

**Silêncio durante podcasts** vem desativado por padrão, e o White Noise mantém uma escolha que você já tenha feito. Quando você o ativa, as mensagens chegam em silêncio enquanto um podcast ou audiolivro toca, para não o interromper. As menções ainda alertam.

## Relacionados

- [Mídia e downloads no Android](/docs/using/media/android)
- [Notificações no iOS](/docs/using/notifications/ios)
