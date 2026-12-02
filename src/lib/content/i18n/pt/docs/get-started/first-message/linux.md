# Enviar uma mensagem

As duas pessoas precisam ter o White Noise ou outro cliente Marmot compatível, com uma conta conectada e chaves de convite publicadas. Uma chave pública Nostr, que começa com `npub`, identifica a pessoa; um perfil Nostr por si só não significa que ela esteja pronta para receber convites de chat criptografado.

O texto segue a [fonte revisada do Linux](/docs/compatibility#linux). As capturas de tela mostram `v2026.10.6-build.1` com dados sintéticos offline. Os controles podem variar; a troca de mensagens entre clientes diferentes e a recuperação completa não foram verificadas.

## Verifique sua configuração

Se Chats (Conversas) mostrar **Get started** (Começar), verifique primeiro **Connect to relays** (Conectar aos relays) e **Publish your key package** (Publicar seu key package). Use **Check now** (Verificar agora) para atualizar uma verificação em espera e, se necessário, **Publish** (Publicar). Quando a publicação termina, a linha do key package mostra **Key package published**.

Mantenha um assinador remoto aberto e aprove as solicitações nele se sua conta usar um. Um assinador desconectado pode atrasar operações mesmo quando os relays estão conectados.

## Iniciar um chat direto

1. Escolha **New chat** (Novo chat) em Chats ou na lista de verificação **Get started**.
2. Use **Search contacts...** (Pesquisar contatos...) para encontrar um contato salvo.
3. Selecione o contato. O White Noise cria e abre a conversa.

Você também pode abrir a página de contato de uma pessoa e escolher **Start chat** (Iniciar chat). Veja [Contatos](/docs/using/contacts/linux) se a pessoa não estiver na sua lista de contatos.

## Começar com um endereço Nostr

A busca de contatos do novo chat é um seletor de contatos, não a tela de entrada de endereço do celular. Para criar um grupo com alguém que não está salvo como contato:

1. Em **New chat**, escolha **New group** (Novo grupo).
2. Digite um **Group name** (Nome do grupo). A foto é opcional.
3. Em **First member** (Primeiro membro), cole o npub da pessoa ou pesquise e selecione um contato.
4. Escolha **Create group** (Criar grupo). Se você digitar um endereço que exige uma busca, o botão pode mostrar **Look up** (Procurar) primeiro. Confira se o perfil encontrado é da pessoa certa antes de criar o grupo.

Um grupo precisa de um primeiro membro além de você. Isso cria um grupo, não uma busca especial de chat direto. Veja [Grupos](/docs/using/groups/linux) para gerenciá-lo.

Se a criação falhar porque a pessoa não tem chave de convite, peça que ela abra o cliente compatível, conecte aos relays e publique um key package. Confirme a chave pública dela por um canal em que você confie antes de tentar de novo.

## Enviar sua primeira mensagem

1. Abra a conversa. Um chat vazio diz **No messages yet** (Nenhuma mensagem ainda) e convida você a enviar a primeira mensagem.
2. Digite em **Send a message...** (Enviar uma mensagem...).
3. Pressione **Enter** para enviar. Use **Shift+Enter** para uma nova linha.

Resultado esperado: seu texto aparece na conversa. Um resultado de envio local não prova que a outra pessoa recebeu ou leu a mensagem. As mensagens escritas offline entram na fila de envio do dispositivo para quando a conexão voltar; não exclua o cofre nem remova a conta para resolver um problema de conexão.

Se você vir **You can't send messages to someone you blocked** (Você não pode enviar mensagens para alguém que bloqueou), confira a identidade da pessoa e escolha **Unblock** (Desbloquear) somente se quiser retomar as mensagens diretas. Para outras falhas, guarde os detalhes do erro e veja [Problemas de entrega](/docs/troubleshooting/delivery) e [Diagnósticos do Linux](/docs/settings/linux/diagnostics).

<figure><a href="/docs/linux/composer.svg"><img src="/docs/linux/composer.svg" alt="Campo de composição de mensagem com o rascunho fictício The squirrels borrowed the meeting agenda, com controles de anexo e microfone." loading="lazy" width="692" height="107" /></a><figcaption class="type-small">Um rascunho fictício no campo de composição real. O clipe de papel adiciona anexos; o microfone inicia a gravação. Nada foi enviado. Selecione a imagem para ampliar.</figcaption></figure>

## Responder a um convite

Uma conversa pendente mostra **You were invited to this group.** (Você foi convidado para este grupo.) Escolha **Accept** (Aceitar) para entrar ou **Decline** (Recusar) para negar. Leia o convite antes de aceitar; não use a remoção da conta como forma de recusá-lo.

Para compartilhar seu próprio endereço, abra **Settings > Keys & identity > Identity** (Configurações > Chaves e identidade > Identidade) e use **Copy** (Copiar) ao lado de **Public key (npub)** (Chave pública (npub)). Compartilhe o npub, nunca sua chave privada `nsec` nem uma senha de backup.
