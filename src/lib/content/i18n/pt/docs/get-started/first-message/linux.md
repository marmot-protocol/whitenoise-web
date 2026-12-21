# Enviar uma mensagem

As duas pessoas precisam ter o White Noise ou outro cliente Marmot compatível, com uma conta conectada e chaves de convite publicadas. Uma chave pública Nostr, que começa com `npub`, identifica a pessoa; um perfil Nostr por si só não significa que ela esteja pronta para receber convites de chat criptografado.

As instruções seguem a versão `v2026.11.27-build.2` (veja [compatibilidade](/docs/compatibility#linux-and-windows)) e se aplicam ao Windows e ao Linux. As capturas mostram o aplicativo para Linux na versão `v2026.10.6-build.1`, com dados fictícios e sem conexão. A troca de mensagens entre clientes diferentes e a recuperação completa não foram verificadas.

## Verifique sua configuração

Antes de você iniciar a primeira conversa, a tela Chats mostra uma lista curta de etapas. Confira **Connect to relays** e **Publish your key package** primeiro. Use **Check now** para tentar conectar aos relays novamente, **Check for a key package** para procurar um pacote existente e **Publish** se ainda não houver um publicado. Quando essa etapa for concluída, aparece **Key package published**.

Mantenha um assinador remoto aberto e aprove as solicitações nele se sua conta usar um. Um assinador desconectado pode atrasar operações mesmo quando os relays estão conectados.

<a id="start-with-a-nostr-address-instead"></a>

## Iniciar um chat direto

1. Escolha **New chat** na tela Chats ou na lista de etapas.
2. Em **Search by name or Nostr address, or paste a public key...**, digite o nome de um contato ou um endereço Nostr, como `name@example.com`, ou cole a chave `npub` da pessoa.
3. Selecione a pessoa. Ao colar uma chave ou localizar um endereço, aparece **Start chat** ou, caso você já tenha uma conversa com a pessoa, **Open chat**. O White Noise cria e abre a conversa.

Se a busca mostrar **This key has a typo.**, compare cada caractere com a chave original. Você também pode abrir a página de contato da pessoa e escolher **Start chat**. Para salvar contatos, veja [Contatos](/docs/using/contacts/linux).

Confirme a chave pública por um canal de sua confiança antes de usá-la para começar uma conversa. Qualquer pessoa pode publicar um perfil com um nome e uma foto que você reconhece.

## Comece uma conversa em grupo

1. Em **New chat**, escolha **New group** (Novo grupo).
2. Digite um **Group name**. A foto, **Description** e **Disappearing messages** são opcionais.
3. Em **Members**, procure contatos ou cole uma ou mais chaves públicas e escolha **Add**. Para um endereço Nostr, escolha **Look up** e confira se a pessoa encontrada é a certa.
4. Escolha **Create group**.

Um grupo precisa ter pelo menos mais um participante além de você. Veja [Grupos](/docs/using/groups/linux) para gerenciá-lo.

Se não conseguir criar o grupo porque a pessoa não tem uma chave de convite, peça que ela abra o cliente compatível que usa, conecte-se aos relays e publique um pacote de chaves.

## Enviar sua primeira mensagem

1. Abra a conversa. Uma conversa vazia mostra **No messages yet**.
2. Digite em **Send a message...** (Enviar uma mensagem...).
3. Pressione **Enter** para enviar. Use **Shift+Enter** para uma nova linha.

O texto aparece na conversa. O estado de envio no seu dispositivo não confirma que a outra pessoa recebeu ou leu a mensagem. As mensagens escritas sem conexão ficam na fila de envios deste dispositivo até ele se reconectar. Apagar o cofre ou remover a conta não resolve um problema de conexão e elimina as mensagens que ainda aguardam envio.

Se aparecer **You can't send messages to someone you blocked.**, confira a identidade da pessoa e escolha **Unblock** somente se quiser voltar a trocar mensagens diretas. Para outras falhas, guarde os detalhes do erro e veja [Problemas de entrega](/docs/troubleshooting/delivery) e [diagnóstico](/docs/settings/linux/diagnostics).

<figure><a href="/docs/linux/composer.svg"><img src="/docs/linux/composer.svg" alt="Campo de mensagem com o rascunho fictício Os esquilos pegaram emprestada a pauta da reunião, além dos controles de anexo e microfone." loading="lazy" width="692" height="107" /></a><figcaption class="type-small">Rascunho fictício no campo de mensagem em uma versão anterior. O clipe adiciona anexos e o microfone inicia a gravação. Nenhuma mensagem foi enviada. Selecione a imagem para ampliar.</figcaption></figure>

## Responder a um convite

Uma conversa pendente mostra **You were invited to this chat.** ou **You were invited to this group.** Escolha **Accept** para participar ou **Decline** para recusar. Recusar remove a conversa da lista. Para entrar depois, você precisará de outro convite. Leia o convite antes de aceitar. Para recusar um convite, use o botão correspondente sem remover a conta.

Para compartilhar seu endereço, abra **Settings > Account & devices** e use **Copy** ao lado de **Public key (npub)**. Compartilhe a chave npub e mantenha em segredo sua chave `nsec` e a senha do backup.
