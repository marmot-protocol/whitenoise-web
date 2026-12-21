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

Abra a conversa e toque no cabeçalho. **Dados do grupo** mostra **Grupo · N membros** e ações rápidas para **Silenciar**, **Temporárias** e **Pesquisar**. Abaixo ficam o [status da criptografia](#quantum-safe-encryption) e o dos [dispositivos vinculados](#linked-devices-in-a-chat) da conversa. Quem não é administrador vê **Somente administradores podem adicionar ou gerenciar membros.**

<figure><a href="/docs/ios/group-info.svg"><img src="/docs/ios/group-info.svg" alt="Dados do grupo para o grupo fictício Acorn Council mostrando Silenciar, Temporárias, Pesquisar, status Seguro contra quântica e Configurações." loading="lazy" width="1206" height="2380" /></a><figcaption class="type-small">Dados do grupo para o grupo fictício de um só membro Acorn Council, mostrando ações rápidas, status Seguro contra quântica e configurações da conversa. Selecione a imagem para ampliá-la.</figcaption></figure>

**Mídia compartilhada** mostra uma prévia das fotos e dos vídeos recentes. Toque em **Ver mídia compartilhada** para ver tudo. Se a conversa não tiver fotos nem vídeos, a linha pode mostrar uma contagem, como **3 arquivos**, **2 links** ou **4 mensagens de voz**. A seção fica oculta quando ninguém compartilhou nada.

Com as **Ferramentas de desenvolvedor** ativadas, os dados do grupo também oferecem **Ferramentas de desenvolvedor do bate-papo**. A opção **Copiar lista de membros** copia o npub, os nomes e o status de administrador de cada membro para a área de transferência em formato CSV.

## Editar os detalhes do grupo

Somente os administradores podem editar, e todos no grupo veem o nome e a descrição.

1. Toque em **Editar** ou em **Adicionar descrição**.
2. Em **Editar informações do grupo**, altere o nome ou a descrição. Deixe a descrição em branco para removê-la.
3. Toque em **Salvar**.

Para alterar a imagem, toque na foto do grupo. Se uma atualização falhar, verifique sua conexão e tente novamente.

## Gerenciar membros e administradores

> Os membros removidos perdem o acesso a novas mensagens. A remoção não apaga as mensagens que eles já receberam.

> Administradores convidados podem gerenciar membros, editar os dados do grupo e alterar as configurações do grupo.

- **Adicionar:** toque em **Adicionar pessoas**, selecione as pessoas e toque em **Avançar**. Em **Revisar convite**, defina a **Função** de cada pessoa como **Membro** ou **Administrador** e toque em **Convidar**. Para tirar alguém da lista, deslize sobre o nome da pessoa e toque em **Remover**.
- **Remover:** abra as ações de um membro e escolha **Remover**.
- **Alterar funções:** nas mesmas ações, escolha **Tornar administrador** ou **Remover administrador**.
- **Deixar o cargo:** toque em **Deixar o cargo de administrador**. Se você for o único administrador, torne outra pessoa administradora primeiro.
- **A partir de um perfil:** em **Grupos em comum**, toque em **Adicionar ao grupo**. A lista mostra os grupos que você administra e dos quais a pessoa ainda não faz parte. Escolha um grupo e uma **Função** e toque em **Convidar**.

Os administradores são identificados como **Administrador** e listados primeiro. Se uma ação falhar, verifique sua conexão e tente de novo. Quando você inicia uma segunda conversa com alguém usando **Iniciar nova conversa**, vocês dois são administradores dela.

Se a conversa ainda estiver sincronizando, ou se a última alteração do grupo não tiver chegado a todos os relays dele, o White Noise avisa antes de você alterar o grupo ou convidar pessoas. O alerta diz **Este bate-papo pode estar desatualizado** ou **Última alteração do grupo não entregue**. Toque em **Aguardar** e tente de novo mais tarde. Se você tocar em **Continuar mesmo assim**, a alteração pode dividir o grupo, ou alguns membros podem não conseguir acompanhá-la.

## Ver os relays do grupo

Nos detalhes da conversa, abra **Relés** para ver os servidores usados por esta conversa. A lista é somente leitura. Alterar a lista de relays da sua conta não muda o roteamento de um grupo existente.

<figure><a href="/docs/ios/group-relays.svg"><img src="/docs/ios/group-relays.svg" alt="Lista Relés do grupo mostrando os relays somente leitura usados pelo grupo fictício Acorn Council." loading="lazy" width="1206" height="860" /></a><figcaption class="type-small">Tela Relés somente leitura para o grupo fictício Acorn Council. Selecione a imagem para ampliá-la.</figcaption></figure>

## Revisar denúncias do grupo

Os administradores ativos do grupo podem abrir **Moderação** nos dados do grupo. Cada entrada mostra a denúncia e a mensagem, quando disponível. Toque em **Dispensar** para encerrar a denúncia sem excluir a mensagem, ou em **Excluir** para revisar a confirmação de **Eliminar mensagem**.

> A exclusão afeta os membros que usam clientes compatíveis. Clientes mais antigos podem manter a mensagem, e as cópias salvas continuam fora do seu controle.

Toque em **Tentar novamente** se a lista não carregar, ou em **Carregar mais** para ver mais denúncias. **Salvo; a confirmação de entrega está pendente.** significa que a ação ainda aguarda confirmação.

<figure><a href="/docs/ios/group-moderation.svg"><img src="/docs/ios/group-moderation.svg" alt="Tela Moderação do grupo mostrando Não há denúncias para analisar." loading="lazy" width="1206" height="660" /></a><figcaption class="type-small">Moderação para administradores do grupo quando não há denúncias pendentes. Selecione a imagem para ampliá-la.</figcaption></figure>

## Notificações e mensagens temporárias

Toque em **Notificações**. Em **Notificar sobre**, escolha **Todas as mensagens**, **Apenas menções** ou **Nada**. Toque em **Silenciar** para silenciar a conversa e em **Ativar som** para restaurá-la. Toque em **Tentar novamente** quando as configurações não carregarem.

> Os administradores definem o temporizador das mensagens temporárias para todos, e as mensagens expiradas são removidas permanentemente. O temporizador não impede cópias salvas nem capturas de tela.

1. Toque em **Mensagens temporárias**.
2. Escolha uma predefinição ou **Personalizado** e toque em **Salvar**.
3. Toque em **Definir temporizador** para confirmar.

Quem não é administrador pode apenas consultar o temporizador atual, que aparece com um cadeado e o aviso **Somente administradores podem alterar isso.**

## Sair de um grupo ou removê-lo

> Depois de sair, você não recebe mais as novas mensagens do grupo. O histórico permanece neste dispositivo até você excluí-lo.

- **Sair:** nos dados do grupo, toque em **Sair do grupo** e confirme com **Sair** em **Sair deste grupo?** Se você for o único administrador, a saída fica bloqueada até que você torne outro membro administrador. Se uma saída já estiver travada por esse motivo, toque em **Cancelar saída**. Se você for o último membro, os dados do grupo sugerem **Finalizar grupo** e depois **Excluir cópia local**, ou **Arquivar** quando não for possível finalizar o grupo. Na lista de conversas, você também pode escolher **Sair da conversa**. A linha então mostra **Conversa abandonada**, ou **Removido da conversa** se alguém removeu você. Use **Filtro** para encontrar essas conversas.
- **Arquivar:** toque em **Arquivar**. Isso oculta a conversa da sua lista principal e não notifica ninguém.

> Excluir remove permanentemente a conversa e suas mensagens deste dispositivo. Entrar de novo não as restaura.

- **Excluir:** depois que você saiu, foi removido ou o grupo foi encerrado, os dados do grupo oferecem **Excluir cópia local**; isso não envia um pedido de saída. Na lista de conversas, escolha **Excluir bate-papo**. Para excluir várias, toque em **Selecionar conversa** e escolha **Excluir bate-papos**.

> Encerrar um grupo remove todos permanentemente. Depois disso, ninguém pode enviar mensagens nem fazer alterações.

- **Encerrar (administradores):** toque em **Finalizar grupo** e confirme em **Encerrar este grupo?** Durante o processamento aparece **Terminando o grupo…**, seguido de **Grupo encerrado**. Na conversa você vê **Você finalizou o grupo**. Os outros membros veem que foi você quem finalizou.

**Finalizar grupo** fica indisponível enquanto algum membro estiver usando uma versão antiga do White Noise. Pode aparecer, por exemplo, **Membros que precisam atualizar o White Noise antes que você possa encerrar este grupo: 2**. A linha **Aguardando:** lista essas pessoas. Se aparecer **Um dos seus dispositivos precisa atualizar o White Noise.**, atualize o White Noise no outro dispositivo primeiro.

## Criptografia resistente à computação quântica

Os dados do grupo e, em uma conversa individual, os dados da conversa mostram o status da criptografia:

- **Seguro contra quântica**: a conversa usa criptografia resistente à computação quântica ou foi atualizada para usá-la.
- **Criptografia padrão**: a conversa ainda não foi atualizada. Ela é atualizada automaticamente quando todos atualizam o White Noise.
- **Atualizando para seguro contra quântica…**: a conversa aguarda a chegada da versão atualizada.
- **Atualizado para criptografia resistente à computação quântica**: esta conversa foi substituída pela conversa atualizada ou a conversa atualizada não chegou.

Após a atualização, a linha do tempo mostra **Esta conversa foi atualizada para criptografia resistente à computação quântica**. A conversa antiga fica disponível apenas para leitura e exibe **Esta conversa foi atualizada para criptografia resistente à computação quântica. Novas mensagens estão desativadas aqui.** Se a conversa atualizada não chegar, aparece **Upgraded chat didn’t arrive** (a conversa atualizada não chegou) e seu histórico salvo fica disponível apenas para leitura. Toque em **Dispensar** para ocultar o aviso.

### Avisos sobre chaves de segurança

Quando a chave resistente à computação quântica de um contato está ausente ou mudou, a conversa e o perfil exibem **A chave resistente à computação quântica de Nome está ausente** ou **Name’s security key changed** (a chave de segurança de Nome mudou). Uma chave diferente pode indicar que outra pessoa tem a chave do contato ou que ele redefiniu o dispositivo. Os convites recebidos desse contato ou enviados a ele ficam pausados até você confirmar.

> Só confirme depois de verificar com o contato por outro canal em que você confie.

1. Pergunte se o contato redefiniu o dispositivo ou perdeu a chave.
2. Toque em **Confirm Without Key** (confirmar sem chave) ou **Confirm New Key** (confirmar nova chave) e confirme.

Para fechar o aviso, toque em **Dispensar**. Se aparecer **Couldn’t update key alert** (não foi possível atualizar o aviso sobre a chave), tente novamente.

## Dispositivos vinculados em uma conversa

Quando você vincula outro dispositivo em [Configurações > Dispositivos](/docs/settings/ios#devices), ele só pode entrar nas conversas em que os dispositivos vinculados estão ativados. Nos dados do grupo, **Dispositivos vinculados** mostra o status da conversa:

- **Ativadas**: os membros podem adicionar seus outros dispositivos a esta conversa.
- **Ativando automaticamente**: o app de todos está pronto. Os dispositivos vinculados serão ativados em breve.
- **Aguardando atualizações do app**: alguns membros precisam atualizar o White Noise.
- **Um dispositivo precisa entrar novamente**: um dispositivo precisa sair da conversa e ser adicionado de novo.
- **Limite de dispositivos atingido**: um membro tem dispositivos demais nesta conversa. Remover um dispositivo excedente permite a ativação dos dispositivos vinculados.
- **Dispositivos vinculados indisponíveis**: esta conversa antiga não aceita dispositivos vinculados. Inicie uma nova conversa com contatos que atualizaram o app para usar seus dispositivos vinculados nela.

Se o problema for do seu lado, a seção mostra o motivo, por exemplo **Um dos seus dispositivos precisa atualizar o White Noise.** Administradores também veem quais membros estão impedindo a ativação, com o motivo de cada um. Se houver mais de três, toque em **Aguardando**.

> A ativação dos dispositivos vinculados é irreversível.

Enquanto o status for **Ativando automaticamente**, um administrador pode tocar em **Ativar agora** e depois em **Ativar agora** novamente em **Ativar dispositivos vinculados agora?** **Dispositivos vinculados pendentes** indica que a alteração foi salva e ainda aguarda confirmação.

Para ver todas as conversas que seus dispositivos vinculados ainda não podem acessar, abra **Configurações > Dispositivos > Conversas não prontas para dispositivos vinculados**. A tela **Conversas sem sincronização** agrupa as conversas por motivo, como **Formato de conversa antigo** ou **Limite de 20 dispositivos atingido**. Toque em uma conversa para abri-la. Toque no botão de informações para ver **Como funcionam conversas em vários dispositivos**.

Quando chegam mensagens anteriores de outro dispositivo seu, a conversa mostra **Trazendo mensagens anteriores do seu outro dispositivo…** e depois um separador, como **As mensagens acima vieram de outro dispositivo**.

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
