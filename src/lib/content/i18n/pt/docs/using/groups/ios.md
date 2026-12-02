# Grupos

Os grupos permitem conversar com várias pessoas ao mesmo tempo.

## Criar um grupo

<figure><a href="/docs/ios/new-group.svg"><img src="/docs/ios/new-group.svg" alt="Seletor de membros de Novo grupo sem ninguém ainda, com campo de pesquisa e Continuar." loading="lazy" width="1206" height="2340" /></a><figcaption class="type-small">Escolha as pessoas antes de tocar em Continuar. Este perfil sintético não tem contatos, por isso o seletor está vazio. Selecione a imagem para ampliá-la.</figcaption></figure>

1. Na lista de conversas, toque em **Nova mensagem** e depois em **Novo grupo**.
2. Escolha as pessoas que você quer e toque em **Continuar**. Suas escolhas aparecem em **Selecionado**.
3. Em **Configurar grupo**, você pode adicionar uma foto, um nome e uma descrição ao grupo, e definir **Mensagens temporárias**. A foto e a descrição são opcionais. O nome é obrigatório quando você começa sozinho; se você selecionar membros e deixar o grupo sem nome, o app mostra os membros.
4. Toque em **Criar**.

Se o White Noise não conseguir convidar alguém, por exemplo porque a pessoa ainda não configurou o White Noise ou porque o app dela precisa de uma atualização, o grupo é criado mesmo assim para os demais e um aviso **Não foi possível adicionar** cita as pessoas que ficaram de fora. Se nenhuma das pessoas escolhidas puder ser adicionada, nenhum grupo é criado e **Não foi possível criar o bate-papo** explica o motivo.

Resultado esperado: o novo grupo aparece em suas conversas. Toque nele para abri-lo. Um grupo só com você mostra **Só você está aqui**; toque em **Adicionar membros** para convidar pessoas. Toque em **Tentar novamente** quando a conversa não iniciar. **Bate-papo indisponível** pode significar que a conversa ainda está sincronizando; aguarde um momento e toque em **Tentar novamente**.

<figure><a href="/docs/ios/group-setup.svg"><img src="/docs/ios/group-setup.svg" alt="Configurar grupo com nome e descrição vazios, mensagens temporárias desativadas e Criar desativado." loading="lazy" width="1206" height="2340" /></a><figcaption class="type-small">Aqui, Configurar grupo é um formulário incompleto. Um grupo iniciado sozinho precisa de um nome; nenhum grupo foi criado durante a captura. Selecione a imagem para ampliá-la.</figcaption></figure>

## Abrir as informações do grupo

Abra a conversa e toque no cabeçalho. **Dados do grupo** mostra **Grupo · N membros** e ações rápidas para **Sobre**, **Silenciar**, **Temporárias** e **Pesquisar**. Quem não é administrador vê **Somente administradores podem adicionar ou gerenciar membros.**

## Editar os detalhes do grupo

Somente os administradores podem editar, e todos no grupo veem o nome e a descrição.

1. Toque em **Editar** ou em **Adicionar descrição**.
2. Em **Editar informações do grupo**, altere o nome ou a descrição. Deixe a descrição em branco para removê-la.
3. Toque em **Salvar**.

Para alterar a imagem, toque na foto do grupo. Se uma atualização falhar, verifique sua conexão e tente novamente.

## Gerenciar membros e administradores

> Os membros removidos perdem o acesso a novas mensagens. A remoção não apaga as mensagens que eles já receberam.

- **Adicionar:** toque em **Adicionar pessoas** e, depois de selecionar as pessoas, toque em **Convidar**.
- **Remover:** abra as ações de um membro e escolha **Remover**.
- **Alterar funções:** nas mesmas ações, escolha **Tornar administrador** ou **Remover administrador**.
- **Deixar o cargo:** toque em **Deixar o cargo de administrador**. Se você for o único administrador, torne outra pessoa administradora primeiro.
- **A partir de um perfil:** em **Grupos em comum**, toque em **Adicionar ao grupo**. A lista mostra os grupos que você administra e dos quais a pessoa ainda não faz parte.

Os administradores são identificados como **Administrador** e listados primeiro. Se uma ação falhar, verifique sua conexão e tente de novo.

Se a conversa ainda estiver sincronizando, ou se a última alteração do grupo não tiver chegado a todos os relays dele, o White Noise avisa antes de você alterar o grupo ou convidar pessoas. O alerta diz **Este bate-papo pode estar desatualizado** ou **Última alteração do grupo não entregue**. Toque em **Aguardar** e tente de novo mais tarde. Se você tocar em **Continuar mesmo assim**, a alteração pode dividir o grupo, ou alguns membros podem não conseguir acompanhá-la.

## Ver os relays do grupo

Nos detalhes da conversa, abra **Relés** para ver os servidores usados por esta conversa. A lista é somente leitura. Alterar a lista de relays da sua conta não muda o roteamento de um grupo existente.

## Revisar denúncias do grupo

Os administradores ativos do grupo podem abrir **Moderação** nos dados do grupo. Cada entrada mostra a denúncia e a mensagem, quando disponível. Toque em **Dispensar** para encerrar a denúncia sem excluir a mensagem, ou em **Excluir** para revisar a confirmação de **Eliminar mensagem**.

> A exclusão afeta os membros que usam clientes compatíveis. Clientes mais antigos podem manter a mensagem, e as cópias salvas continuam fora do seu controle.

Toque em **Tentar novamente** se a lista não carregar, ou em **Carregar mais** para ver mais denúncias. **Salvo; a confirmação de entrega está pendente.** significa que a ação ainda aguarda confirmação.

## Notificações e mensagens temporárias

Toque em **Notificações**. Em **Notificar sobre**, escolha **Todas as mensagens**, **Apenas menções** ou **Nada**. Toque em **Silenciar** para silenciar a conversa e em **Ativar som** para restaurá-la. Toque em **Tentar novamente** quando as configurações não carregarem.

> Os administradores definem o temporizador das mensagens temporárias para todos, e as mensagens expiradas são removidas permanentemente. O temporizador não impede cópias salvas nem capturas de tela.

1. Toque em **Mensagens temporárias**.
2. Escolha uma predefinição ou **Personalizado** e toque em **Salvar**.
3. Toque em **Definir temporizador** para confirmar.

## Sair de um grupo ou removê-lo

> Depois de sair, você não recebe mais as novas mensagens do grupo. O histórico permanece neste dispositivo até você excluí-lo.

- **Sair:** nos dados do grupo, toque em **Sair do grupo** e confirme com **Sair** em **Sair deste grupo?** Se você for o único administrador, a saída fica bloqueada até que você torne outro membro administrador; se uma saída já estiver travada por esse motivo, toque em **Cancelar saída**. Na lista de conversas, você também pode escolher **Sair da conversa**. A linha então mostra **Conversa abandonada**, ou **Removido da conversa** se alguém removeu você. **Filtro** encontra essas conversas.
- **Arquivar:** toque em **Arquivar**. Isso oculta a conversa da sua lista principal e não notifica ninguém.

> Excluir remove permanentemente a conversa e suas mensagens deste dispositivo. Entrar de novo não as restaura.

- **Excluir:** depois que você saiu, foi removido ou o grupo foi encerrado, os dados do grupo oferecem **Excluir cópia local**; isso não envia um pedido de saída. Na lista de conversas, escolha **Excluir bate-papo**. Para excluir várias, toque em **Selecionar conversa** e escolha **Excluir bate-papos**.

> Encerrar um grupo remove todos permanentemente. Depois disso, ninguém pode enviar mensagens nem fazer alterações.

- **Encerrar (administradores):** toque em **Finalizar grupo** e confirme. **Terminando o grupo…** aparece durante o processamento e depois **Grupo encerrado**.

## Avançado: recuperar um grupo

Use estas etapas somente quando um grupo parar de sincronizar. Para outros diagnósticos, consulte [Configurações](/docs/settings/ios).

**Voltar a entrar.** Depois de **Não foi possível restabelecer a sincronização do grupo.**, o app tenta reenviar alguns convites automaticamente. Nos dados do grupo, convide de novo quem ainda não retornou. Depois toque em **Rever convite para voltar a entrar**; **Convidado por** indica quem convidou.

> Voltar a entrar substitui o estado do grupo neste dispositivo pela cópia do convite. O histórico salvo é mantido. Só volte a entrar se confiar em quem convidou; uma versão mais recente do grupo, por si só, não garante que o convite seja confiável.

Toque em **Voltar a entrar no grupo** ou **Recusar convite**, ou em **Cancelar** para decidir depois. Se a verificação falhar, toque em **Tentar novamente**.

**Excluir o grupo local.**

> Isso exclui o histórico local, o estado, o rascunho e as mídias baixadas do grupo neste dispositivo. Os outros membros não são afetados. Para voltar a entrar, é preciso um novo convite de alguém que ainda esteja no grupo.

Nos dados do grupo, abra **Ferramentas de desenvolvedor do bate-papo**, toque em **Excluir grupo local** e confirme.

**Grupos em quarentena.** O White Noise coloca um grupo armazenado em quarentena quando não consegue carregar com segurança o estado de criptografia. Abra **Configurações > Ferramentas de desenvolvedor**, ative **Ferramentas de desenvolvedor** e depois abra **Grupos em quarentena**. Na maioria dos casos, toque em **Tentar recuperação novamente**. Toque em **Tentar carregar novamente** quando aparecer **Falha ao carregar**. Uma nova tentativa mantém seu histórico, e o estado de validação e a participação no grupo permanecem iguais. Se aparecer **Falha ao tentar a recuperação novamente**, tente mais tarde. Para **Falha ao restaurar após retroceder**, não há nova tentativa. Reinicie o app para restaurar o grupo. A tela informa quando todos os grupos armazenados são carregados.

## Relacionados

- [Mensagens](/docs/using/messages/ios)
- [Configurações](/docs/settings/ios)
- [Grupos no Android](/docs/using/groups/android)
