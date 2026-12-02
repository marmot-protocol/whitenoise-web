# Grupos

Crie um grupo, revise convites e gerencie membros no White Noise para Linux.

O texto segue o [código-fonte Linux revisado](/docs/compatibility#linux). As capturas de tela mostram `v2026.10.6-build.1` com dados sintéticos offline. Os controles podem variar; a troca de mensagens entre clientes diferentes e a recuperação completa não foram verificadas.

## Criar um grupo

1. Em Chats, abra **New chat** (Nova conversa) e escolha **New group** (Novo grupo).
2. Digite um **Group name** (nome do grupo).
3. Se quiser, clique em **Choose image** (Escolher imagem) ou **Create from emoji** (Criar a partir de emoji) para a foto do grupo. **Remove** (Remover) apaga uma foto selecionada durante a configuração.
4. Em **First member** (Primeiro membro), pesquise seus contatos e selecione alguém, ou cole um endereço Nostr.
5. Se **Look up** (Buscar) aparecer para um endereço, conclua a busca e clique em **Create group** (Criar grupo).

O Linux exige um primeiro membro; você não pode usar este fluxo para criar um grupo vazio. Depois da criação, use Members para convidar mais pessoas.

## Aceitar um convite

Abra a conversa pendente e veja quem convidou você antes de clicar em **Accept** (Aceitar). Para recusar, clique em **Decline** (Recusar) e confirme. Recusar remove a conversa da sua lista; para entrar depois, será preciso outro convite.

## Abrir as configurações ou a lista de membros do grupo

Clique no nome ou no avatar da conversa, ou no controle **Settings** (Configurações) do cabeçalho, para abrir **Group settings** (Configurações do grupo). O botão **Members** (Membros) abre a lista de membros.

Os membros podem ver o nome, a descrição, a foto e o temporizador de mensagens temporárias do grupo. Somente os administradores veem os controles para alterar os detalhes do grupo, convidar pessoas e gerenciar direitos de administrador.

<figure><a href="/docs/linux/group-settings.svg"><img src="/docs/linux/group-settings.svg" alt="Configurações do grupo fictício Acorn expedition, mostrando a foto, a descrição e o controle Rename." loading="lazy" width="700" height="610" /></a><figcaption class="type-small">Abra Group settings para editar um grupo que você administra. A captura usa um grupo fictício de um membro; a entrega de convites não foi testada. Selecione a imagem para ampliá-la.</figcaption></figure>

## Editar os detalhes do grupo

Como administrador, abra Group settings:

- Digite um novo **Group name** (nome do grupo) e clique em **Rename** (Renomear).
- Clique em **Edit** (Editar) junto à descrição, altere-a e clique em **Save** (Salvar). **Cancel** (Cancelar) mantém a descrição atual.
- Clique em **Change photo** (Alterar foto) e depois em **From file** (De um arquivo) ou **From emoji** (De um emoji).

Essas alterações são compartilhadas com o grupo. Se uma foto não puder ser decodificada, tente um PNG ou JPEG.

**Search images** (Pesquisar imagens) é outra opção de foto. A pesquisa de imagens na Web envia solicitações a um serviço de busca externo e aos servidores que hospedam as imagens; use um arquivo local se você não quiser essas requisições.

## Convidar e gerenciar membros

1. Abra **Members** (Membros).
2. Como administrador, digite um `npub`, uma chave pública hexadecimal, `name@domain` ou um endereço `.bit` em **Add member** (Adicionar membro).
3. Use **Look up** (Buscar) quando solicitado e depois **Invite** (Convidar).

Para um membro existente, abra o menu **...** dele. Os administradores podem escolher **Promote** (Promover), **Demote** (Rebaixar) ou **Remove** (Remover) e revisar a confirmação. Tornar alguém administrador dá a essa pessoa permissão para adicionar e remover membros e alterar os detalhes do grupo. Revogar o cargo mantém a pessoa no grupo como membro comum.

> Remover um membro corta o acesso às novas mensagens do grupo. Isso não apaga mensagens, arquivos, exportações nem capturas de tela que ele já guardou.

Na sua própria linha de administrador, **Step down** (Deixar o cargo) remove seus direitos de administrador e mantém você no grupo. Outro administrador precisa devolver esses direitos.

Os membros podem usar **Nickname** (Apelido) na linha de outra pessoa sem ser administradores. Digite o apelido e pressione Enter. Isso altera um rótulo local, não o nome público da pessoa nem a participação no grupo.

## Definir mensagens temporárias

> Alterar o temporizador afeta as mensagens que já estão na conversa e também as novas. Ele vale para todos. Um temporizador não pode remover cópias que alguém salvou, exportou, encaminhou ou capturou.

Como administrador, abra Group settings e escolha **Off** (Desativado), **1h**, **1d**, **1w** ou **4w** em **Disappearing messages** (Mensagens temporárias). Revise o aviso e clique em **Change timer** (Alterar temporizador) para aplicar. Quem não é administrador vê o temporizador atual, sem controles para alterá-lo.

## Silenciar, arquivar ou sair

Para silenciar uma conversa, clique com o botão direito na linha dela na lista de conversas e escolha **Mute** (Silenciar). **Unmute** (Ativar som) reativa os alertas. Isso é separado das [configurações de notificação](/docs/using/notifications/linux) globais.

**Archive** (Arquivar), no mesmo menu, oculta a conversa da lista principal sem sair dela. A pesquisa em todas as conversas ainda pode encontrar mensagens armazenadas localmente de conversas arquivadas.

> Depois de sair, você não recebe mais as novas mensagens do grupo. Você precisa de um novo convite para voltar. Se outra pessoa precisar gerenciar o grupo, promova-a antes de sair ou deixar o cargo.

Abra Group settings, clique em **Leave group** (Sair do grupo) e confirme com **Leave** (Sair).

## Salvar uma transcrição

Group settings inclui **Export chat** (Exportar conversa) com as opções **HTML** e **Markdown**. Essas opções geram arquivos legíveis com as mensagens carregadas na janela da conversa. Os arquivos não permitem restaurar a conta. Leia o aviso e as etapas de exportação em [Mensagens](/docs/using/messages/linux#export-a-conversation).

## Relacionados

- [Mensagens](/docs/using/messages/linux)
- [Contatos](/docs/using/contacts/linux)
- [Notificações](/docs/using/notifications/linux)
