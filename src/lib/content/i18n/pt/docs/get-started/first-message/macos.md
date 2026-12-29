# Enviar uma mensagem

Você e seu amigo precisam do White Noise ou de outro cliente compatível com Marmot, configurado e conectado. A chave pública Nostr, um endereço que começa com `npub`, identifica seu amigo. O app dele também precisa publicar chaves de convite para que você possa iniciar a conversa. Se isso falhar, veja [Problemas com convites](/docs/troubleshooting/invitations).

O texto segue o [código-fonte revisado do White Noise para macOS](/docs/compatibility#macos).

## Iniciar uma conversa

1. Escolha **Arquivo > Nova conversa…** ou pressione Command + N. Você também pode clicar no botão **Novo chat** acima da lista de conversas.
2. Em **Nome ou npub**, digite um nome ou cole um endereço Nostr, como name@example.com, um npub ou um link de perfil.
3. Selecione seu amigo. Quem você segue aparece em **Contatos**. As outras pessoas que o White Noise encontrar aparecem em **Pessoas**.

Enquanto o White Noise procura seu amigo, o painel mostra **Pesquisando na sua rede...**. Se aparecer **Nenhuma correspondência**, confirme o endereço com ele. Se aparecer **Não foi possível concluir a pesquisa.**, confira a conexão e clique em **Tentar novamente**.

Se você já tiver uma conversa com ele, o White Noise mostra **Conversas com** seguido do nome dele. Escolha a conversa para continuar ou clique em **Iniciar nova conversa**.

<figure><a href="/docs/macos/new-chat.svg"><img src="/docs/macos/new-chat.svg" alt="Painel de busca Novo chat no White Noise para macOS mostrando o resultado da pesquisa de contato para um perfil sintético." loading="lazy" width="1040" height="700" /></a><figcaption class="type-small">Cole um npub ou digite um nome em Novo chat para encontrar alguém. Selecione a imagem para ampliar.</figcaption></figure>

## Enviar sua primeira mensagem

1. Digite no campo **Mensagem** na parte inferior da conversa.
2. Pressione Return para enviar. Para começar uma linha nova, pressione Shift + Return.

**Resultado esperado:** Seu texto aparece na conversa. O status indica apenas o progresso neste Mac. A outra pessoa pode estar desconectada ou ainda não ter lido a mensagem.

<figure><a href="/docs/macos/conversation.svg"><img src="/docs/macos/conversation.svg" alt="White Noise para macOS mostrando uma conversa de grupo sintética com mensagens fictícias e o campo de composição de mensagens." loading="lazy" width="1040" height="700" /></a><figcaption class="type-small">Uma conversa de grupo sintética mostrando mensagens enviadas e a barra de composição. Selecione a imagem para ampliar.</figcaption></figure>

Se a mensagem mostrar **Não entregue**, clique em **Tentar novamente**. Veja [Problemas de entrega](/docs/troubleshooting/delivery) se o envio continuar falhando.

Se a conversa mostrar **Você bloqueou este usuário**, você precisa desbloquear a pessoa para enviar mensagens. Veja [Contatos](/docs/using/contacts/macos#block-someone).

## Convidar alguém novo

Se alguém que você escolher ainda não usa o White Noise, um aviso informa isso e oferece a opção **Convidar**. Clique nela e escolha como compartilhar o convite para baixar o app.

## Aceitar ou recusar um convite

Quando alguém convida você, a conversa aparece na lista com **Convite pendente**. Ao abri-la, você vê um aviso como **Alguém convidou você para uma conversa segura.** Clique em **Aceitar** para participar ou em **Recusar**. Se você recusar, a conversa desaparece da lista. Para ver só os convites, escolha **Convites** no filtro da lista de conversas.

Veja [Problemas com convites](/docs/troubleshooting/invitations) se precisar de ajuda.
