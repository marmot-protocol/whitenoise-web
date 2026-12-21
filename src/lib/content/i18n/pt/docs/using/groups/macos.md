# Grupos

Um grupo é uma conversa criptografada com vários membros. Para você adicionar alguém, essa pessoa já precisa usar o White Noise ou outro cliente compatível com Marmot.

O texto segue o [código-fonte revisado do White Noise para macOS](/docs/compatibility#macos).

## Criar um grupo

1. Escolha **Arquivo > Nova conversa…** ou pressione Command + N. Depois clique em **Novo grupo**.
2. Escolha os membros e clique em **Continuar**.
3. Em **Configurar grupo**, preencha **Nome do grupo (obrigatório)**. Se quiser, configure **Mensagens temporárias**.
4. Clique em **Criar**.

Se alguém que você escolheu ainda não usa o White Noise, o app avisa que essa pessoa não será adicionada ao grupo e oferece **Convidar**. Envie o convite e adicione a pessoa depois que ela configurar o app.

O grupo abre e o White Noise envia convites às pessoas que você escolheu.

<figure><a href="/docs/macos/new-group.svg"><img src="/docs/macos/new-group.svg" alt="Painel Configurar grupo no White Noise para macOS com o nome do grupo, seletor de Mensagens temporárias, membro selecionado e botão Criar." loading="lazy" width="1040" height="700" /></a><figcaption class="type-small">Configurar grupo com um nome de grupo, temporizador de mensagens temporárias e um membro sintético selecionado. Selecione a imagem para ampliar.</figcaption></figure>

## Abrir as informações do grupo

Selecione o grupo e escolha **Visualizar > Mostrar Inspetor** ou pressione Control + Command + I. Você também pode escolher **Conversa > Mostrar informações da conversa**. O painel mostra o nome e a descrição do grupo, ações rápidas, membros e o status.

As ações rápidas são:

- **Silenciar**, com a opção de escolher por quanto tempo silenciar.
- **Temporárias**, que define um temporizador para mensagens novas. Escolha **Desativado**, um período fixo ou **Personalizado…**. Quem estiver desconectado durante todo o período entre o envio de uma mensagem e o fim do temporizador pode deixar de recebê-la.
- **Arquivar**, que retira o grupo da lista de conversas ativas. Use o filtro **Arquivados** para encontrá-lo novamente.
- **Editar**, que aparece se você tem permissão para alterar os dados do grupo.

<figure><a href="/docs/macos/group-info.svg"><img src="/docs/macos/group-info.svg" alt="Inspetor de informações do grupo no White Noise para macOS mostrando ações rápidas, status Quanticamente seguro, Ver mídia compartilhada, Membros e Denúncias." loading="lazy" width="1040" height="700" /></a><figcaption class="type-small">As informações do grupo mostram ações rápidas, status de criptografia, Ver mídia compartilhada, Membros e Denúncias. Selecione a imagem para ampliar.</figcaption></figure>

## Editar nome, descrição ou foto

1. Nas informações do grupo, clique em **Editar**.
2. Em **Editar informações do grupo**, altere o **Nome do Grupo**, a **Descrição** ou a foto.
3. Clique em **Salvar**.

Todos os membros veem o nome e a descrição. Para remover a descrição, deixe o campo em branco.

## Gerenciar membros

- Para adicionar pessoas, clique em **Adicionar membros…** em **Membros**, selecione as pessoas em **Nome ou npub** e clique em **Convidar**.
- Para encontrar alguém em um grupo grande, use **Pesquisar membros** ou clique em um botão como **Ver todos os 9 membros** para abrir a lista completa.
- Clique em um membro para abrir as informações dele. Os administradores também veem **Tornar administrador**, **Remover administrador** e **Remover do grupo…**.

## Deixar de administrar ou sair

**Renunciar como administrador…** permite deixar de ser administrador e continuar no grupo. Para recuperar a função, outro administrador precisa concedê-la a você. Torne outro membro administrador antes de renunciar.

**Sair do grupo…** faz com que esta conta pare de receber mensagens do grupo. Se você for o único administrador, selecione alguém em **Escolha um novo administrador** e clique em **Tornar administrador e sair**. Depois de sair, você ainda pode ler o histórico, mas não pode enviar mensagens novas.

## Encerrar um grupo

> **Aviso:** **Finalizar grupo…** remove todos os membros e encerra o grupo de forma permanente. Depois disso, ninguém pode enviar novas mensagens. Essa ação é irreversível.

Os administradores encontram **Finalizar grupo…** no fim das informações do grupo.

## Remover um grupo deste Mac

Quando um grupo é encerrado, **Remover deste dispositivo…** aparece nas informações do grupo. Essa opção apaga deste Mac o histórico local do grupo.

Os administradores também veem **Excluir grupo local…**. Essa opção apaga o histórico e o estado local do grupo neste Mac. Você continua como membro e o grupo continua para as outras pessoas. Para voltar a acessá-lo neste Mac, você vai precisar de um novo convite.

## Denúncias

Quando alguém denuncia uma mensagem em um grupo, a denúncia é compartilhada dentro do grupo e os membros podem lê-la. Veja [Mensagens](/docs/using/messages/macos#report-a-message). Os administradores revisam denúncias em **Denúncias**, nas informações do grupo. **Arquivar denúncia** retira uma denúncia da lista.

## Veja também

- [Mensagens](/docs/using/messages/macos)
- [Contatos](/docs/using/contacts/macos)
- [Problemas com convites](/docs/troubleshooting/invitations)
