# Contatos

**People**, na barra de navegação, lista seus contatos. Nessa tela, você pode iniciar uma conversa com alguém ou transferir a lista de contatos entre clientes.

As instruções seguem a versão `v2026.11.27-build.2` (veja [compatibilidade](/docs/compatibility#linux-and-windows)) e se aplicam ao Windows e ao Linux. As capturas mostram o aplicativo para Linux na versão `v2026.10.6-build.1`, com dados fictícios e sem conexão. A troca de mensagens entre clientes diferentes e a recuperação completa não foram verificadas.

## Abrir um contato e iniciar uma conversa

1. Selecione uma pessoa na lista People.
2. Revise o nome e a chave pública. A página também mostra o estado do pacote de chaves, os relays em comum e os grupos em comum, quando disponíveis.
3. Clique em **Start chat** (Iniciar chat).

Você também pode usar **New chat** (Nova conversa) em Chats e pesquisar no seletor de contatos. Veja [Enviar uma mensagem](/docs/get-started/first-message/linux).

Um nome de exibição não é um identificador único. Compare a chave pública da pessoa por um canal em que você já confie antes de se basear em um nome ou em uma imagem familiar.

## Dar um apelido privado a alguém

1. Abra o contato.
2. Digite um rótulo em **Nickname** (Apelido).
3. Pressione Enter para salvar.

O apelido muda o nome que você vê no dispositivo. O perfil público da pessoa no Nostr permanece igual. Limpe o campo e pressione Enter para remover o apelido. Os apelidos ficam neste dispositivo, mas fazem parte das exportações de contatos. Mantenha os arquivos exportados em um local privado.

## Adicionar uma nota e uma foto privadas

> **Antes de sair da conta:** sair da conta apaga as notas e fotos privadas deste dispositivo. Os backups das configurações não as incluem.

1. Abra a página do contato e encontre **PRIVATE NOTE AND PHOTO**.
2. Escolha **Edit private note and photo**.
3. Escreva em **Private note** e use **Choose photo** ou **Change photo** para escolher uma foto que só você vê. **Remove private photo** remove a foto.
4. Escolha **Save**.

A nota e a foto ficam criptografadas no cofre do dispositivo. Elas nunca são publicadas nem incluídas em exportações de contatos.

## Copiar ou mostrar a chave pública de um contato

Em **IDENTITY**, clique em **Copy** ao lado de `npub` ou deixe a pessoa escanear o código QR exibido. Para compartilhar sua própria conta, abra [Seu perfil](/docs/using/profiles/linux#share-your-public-key).

## Exportar contatos

> Um arquivo de contatos exportado pode ser lido fora do White Noise. Ele inclui nomes, chaves públicas, seus apelidos privados e o estado de bloqueio. Salve-o em um local adequado e confira-o antes de compartilhá-lo.

1. Abra **People**.
2. Na parte inferior da barra de contatos, clique em **Export CSV** (Exportar CSV) ou **Export JSON** (Exportar JSON).
3. Escolha um destino para o arquivo na caixa de diálogo de salvamento.

Esses botões aparecem quando você tem contatos. A exportação contém a lista de contatos e deixa de fora a conta, as mensagens, as notas privadas e o estado de criptografia de grupos.

<figure><a href="/docs/linux/contacts.svg"><img src="/docs/linux/contacts.svg" alt="Painel People vazio em uma versão anterior, com a busca de contatos e o controle Import contacts." loading="lazy" width="365" height="250" /></a><figcaption class="type-small">O painel People em uma versão anterior, com a busca de contatos e Import contacts. Os controles de exportação aparecem quando há contatos. Selecione a imagem para ampliar.</figcaption></figure>

## Importar contatos

> Importar adiciona pessoas à sua lista de contatos Nostr ao passar a seguir essas pessoas. Sua lista de contatos fica pública no Nostr. Os apelidos e o estado de bloqueio são restaurados localmente para os registros recém-adicionados.

1. Abra **People** e clique em **Import contacts** no fim do painel.
2. Escolha uma exportação de contatos `.csv` ou `.json`.
3. Aguarde **Contacts imported:** com o número de contatos adicionados, ignorados e com falha.

A importação ignora contatos existentes e chaves públicas duplicadas, que ficam como estavam. Os nomes importados não substituem o nome público do perfil da pessoa, obtido no Nostr.

Use um arquivo exportado pelo White Noise para computador como modelo. Arquivos CSV precisam do cabeçalho exato `name,npub,nickname,blocked`, com `true` ou `false` na coluna de bloqueio. Arquivos JSON precisam de um array de registros com exatamente `name`, `npub`, `nickname` (strings) e `blocked` (um booleano). Cada chave pública precisa ser um `npub` válido.

Se a importação falhar, corrija o registro indicado e tente novamente. Se houver erro de relay, confira **Settings > Connection** em [Configurações para Linux e Windows](/docs/settings/linux#connection) antes de tentar de novo. Os contatos que já foram adicionados serão ignorados.

## Remover ou bloquear alguém

> Remover um contato altera sua lista de contatos publicada. Isso não remove nenhum de vocês dos grupos que já compartilham.

Na página do contato, escolha **Remove contact**, leia **Remove this contact?** e confirme em **Remove**.

Bloquear é uma ação local e separada. Escolha **Block** e confirme para ocultar as mensagens da pessoa e interromper a troca de mensagens diretas com ela. A ação não é publicada. **Unblock** desfaz o bloqueio. Bloquear não remove a pessoa de um grupo compartilhado nem apaga mensagens que ela já recebeu. Veja [Controles de privacidade](/docs/using/privacy/linux).

## Relacionados

- [Seu perfil](/docs/using/profiles/linux)
- [Grupos](/docs/using/groups/linux)
- [Controles de privacidade](/docs/using/privacy/linux)
