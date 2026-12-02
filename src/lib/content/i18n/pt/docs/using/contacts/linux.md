# Contatos

Abra **Contacts** (Contatos) para navegar pela lista **People** (Pessoas), iniciar uma conversa ou mover uma lista de contatos entre clientes.

O texto segue a [fonte revisada do Linux](/docs/compatibility#linux). As capturas de tela mostram `v2026.10.6-build.1` com dados sintéticos offline. Os controles podem variar; a troca de mensagens entre clientes diferentes e a recuperação completa não foram verificadas.

## Abrir um contato e iniciar um chat

1. Selecione uma pessoa na lista People.
2. Revise o nome e a chave pública. A página também mostra o estado do key package, os relays em comum e os grupos em comum, quando disponíveis.
3. Clique em **Start chat** (Iniciar chat).

Você também pode usar **New chat** (Novo chat) em Chats e pesquisar no seletor de contatos. Veja [Enviar uma mensagem](/docs/get-started/first-message/linux).

Um nome de exibição não é um identificador único. Compare a chave pública da pessoa por um canal em que você já confie antes de confiar em um nome ou em uma imagem familiar.

## Dar um apelido privado a alguém

1. Abra o contato.
2. Digite um rótulo em **Nickname** (Apelido).
3. Pressione Enter para salvar.

O apelido altera seus rótulos locais, não o perfil Nostr publicado da pessoa. Apague o campo e pressione Enter para removê-lo. Os apelidos são apenas locais, mas as exportações de contatos os incluem, então não compartilhe uma exportação como se ela contivesse apenas informações públicas.

## Copiar ou mostrar a chave pública de um contato

Clique em **Copy** (Copiar) ao lado de `npub` ou em **Show as QR** (Mostrar como QR) para exibir o código da pessoa. Para compartilhar a sua própria conta, abra [Seu perfil](/docs/using/profiles/linux#share-your-public-key).

## Exportar contatos

> Um arquivo de contatos exportado pode ser lido fora do White Noise. Ele inclui nomes, chaves públicas, seus apelidos privados e o estado de bloqueio. Salve-o em um local adequado e confira-o antes de compartilhá-lo.

1. Abra Contacts.
2. Na parte inferior da barra de contatos, clique em **Export CSV** (Exportar CSV) ou **Export JSON** (Exportar JSON).
3. Escolha um destino para o arquivo na caixa de diálogo de salvamento.

Esses botões aparecem quando você tem contatos. Esta é uma exportação da lista de contatos, não um backup da sua conta, das mensagens ou do estado de criptografia dos grupos.

<figure><a href="/docs/linux/contacts.svg"><img src="/docs/linux/contacts.svg" alt="Barra People vazia com os controles Search contacts e Import contacts." loading="lazy" width="365" height="250" /></a><figcaption class="type-small">A barra People contém a pesquisa de contatos e Import contacts. Os controles de exportação aparecem depois que existem contatos. Selecione a imagem para ampliar.</figcaption></figure>

## Importar contatos

> Importar adiciona pessoas à sua lista de contatos Nostr ao passar a seguir essas pessoas. Sua lista de contatos fica pública no Nostr. Os apelidos e o estado de bloqueio são restaurados localmente para os registros recém-adicionados.

1. Abra Contacts e clique em **Import contacts** (Importar contatos) na parte inferior da barra.
2. Escolha uma exportação de contatos `.csv` ou `.json`.
3. Aguarde o resultado que informa quantos contatos foram adicionados, ignorados ou falharam.

Os contatos existentes e as chaves públicas duplicadas são ignorados em vez de sobrescritos. Os nomes importados não substituem o nome do perfil publicado da pessoa, que é obtido do Nostr.

Use uma exportação do White Noise para Linux como o formato a seguir. Os arquivos CSV precisam do cabeçalho exato `name,npub,nickname,blocked`, com `true` ou `false` na coluna blocked. Os arquivos JSON precisam de uma lista de registros contendo exatamente `name`, `npub`, `nickname` (strings) e `blocked` (um booleano). Cada chave pública precisa ser um `npub` válido.

Se uma importação falhar, corrija o registro indicado e importe de novo. Em caso de erro de relay, confira as [configurações do Linux](/docs/settings/linux) antes de tentar de novo; os contatos já adicionados serão ignorados.

## Remover ou bloquear alguém

> Remover um contato altera sua lista de contatos publicada. Isso não remove nenhum de vocês dos grupos que já compartilham.

Na página do contato, escolha **Remove contact** (Remover contato) e confirme em **Remove** (Remover).

Bloquear é uma ação local separada. Escolha **Block** (Bloquear) e confirme para ocultar as mensagens da pessoa e impedir mensagens diretas com ela. Nada é publicado por esse bloqueio. **Unblock** (Desbloquear) o desfaz. Bloquear não remove a pessoa de um grupo compartilhado nem apaga as mensagens que ela já recebeu; veja [Controles de privacidade](/docs/using/privacy/linux).

## Relacionados

- [Seu perfil](/docs/using/profiles/linux)
- [Grupos](/docs/using/groups/linux)
- [Controles de privacidade](/docs/using/privacy/linux)
