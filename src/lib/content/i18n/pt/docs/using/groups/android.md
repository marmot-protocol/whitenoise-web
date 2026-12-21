# Grupos

Os grupos permitem conversar com várias pessoas ao mesmo tempo.

## Criar um grupo

1. Toque em **Nova mensagem** e depois em **Novo grupo** para começar a escolher os membros.
2. Procure pessoas pesquisando por **Nome, endereço Nostr ou npub**. Você também pode tocar em **Colar** ou **Escanear código QR**. Um endereço não confirmado mostra **Endereço não verificado**.
3. Revise **Pessoas selecionadas** e toque em **Continuar**. Para começar sozinho, toque em **Criar sem outros membros**.
4. Em **Configurar grupo**, digite um **Nome do Grupo**, uma **Descrição** opcional e uma configuração de **Mensagens temporárias**. Toque em **Adicionar foto** para incluir uma imagem. Uma foto ou GIF é enviada a um servidor de imagens público, e qualquer pessoa com o link pode vê-la; o White Noise pede que você confirme com **Usar esta foto para o grupo?** antes de enviar.
5. Toque em **Criar grupo**.

Resultado esperado: aparece **A criar grupo…** e depois **Chat criado**. Se a configuração falhar, verifique sua conexão e toque em **Tentar novamente**. Para pular uma pessoa que está atrasando a configuração, toque em **Remover esta pessoa e continuar**. A nova conversa pode demorar um pouco para aparecer na lista. Aguarde e toque em **Abrir conversa**.

<figure><a href="/docs/android/group-review.svg"><img src="/docs/android/group-review.svg" alt="Revisão da configuração do grupo com mensagens temporárias, membros de exemplo e Criar grupo." loading="lazy" width="360" height="480" /></a><figcaption class="type-small">Revise a configuração de mensagens temporárias e os membros selecionados antes de escolher Criar grupo. Selecione a imagem para ampliá-la.</figcaption></figure>

## Abrir os detalhes do grupo

Abra a conversa e toque no cabeçalho. Os detalhes do grupo mostram **Grupo · N membros** e ações rápidas para **Silenciar** (**Ativar som** depois de silenciado), **Temporárias** e **Pesquisar**. Os administradores também veem opções de gerenciamento.

Os detalhes do grupo também mostram **Criptografia com segurança quântica** quando a conversa usa essa criptografia. **Atualizando para segurança quântica…** indica que o White Noise está esperando a chegada da conversa atualizada.

Toque em **Relays do grupo** para ver e copiar os relays configurados para esta conversa. A lista não mostra se cada relay está conectado no momento. Somente os administradores podem alterar esses relays, e a edição ainda não está disponível no White Noise.

<figure><a href="/docs/android/group-actions.svg"><img src="/docs/android/group-actions.svg" alt="Ações rápidas do grupo para silenciar, mensagens temporárias e pesquisa." loading="lazy" width="360" height="100" /></a><figcaption class="type-small">Silenciar, Temporárias e Pesquisar abrem controles desta conversa. Selecione a imagem para ampliá-la.</figcaption></figure>

## Editar os detalhes do grupo

Somente os administradores podem editar estes detalhes, e todos os membros veem o resultado.

> A foto do grupo é enviada a um servidor de imagens público. Qualquer pessoa com o link pode vê-la. Um GIF é enviado inteiro, sem recorte. O detalhe **Foto do grupo** informa se a imagem atual é criptografada (somente os membros do grupo podem vê-la) ou se está em um servidor de imagens público.

A pesquisa na Web envia sua consulta e seu endereço IP ao DuckDuckGo e aos hosts de imagens.

1. Nos detalhes do grupo, toque em **Editar nome e descrição do grupo**.
2. Em **Editar grupo**, altere o **Nome do Grupo** ou a **Descrição (opcional)**.
3. Toque em **Adicionar foto** ou **Alterar foto** e escolha uma imagem em Fotos ou Arquivos. Você também pode tocar em **Buscar imagem na Web**, que envia sua busca e seu endereço IP ao DuckDuckGo e aos hosts de imagens, ou em **Criar a partir de emoji** e escolher um ou dois emojis. **Remover foto** apaga a imagem atual.
4. Toque em **Salvar grupo**.

Se o envio de uma imagem falhar, tente um PNG ou JPEG.

## Gerenciar membros e administradores

> Os membros removidos perdem o acesso à conversa e não são notificados. A remoção não apaga as mensagens que eles já receberam.

- **Adicionar:** toque em **Adicionar membros** e escolha as pessoas. A tela de revisão mostra o grupo, as pessoas selecionadas e a conta que você está usando. Toque em **Adicionar membro** ou **Adicionar membros** para enviar os convites, ou toque em **Cancelar**. Em grupos de 1.000 participantes ou mais, o White Noise avisa que os novos convites podem falhar. Você ainda pode continuar.
- **Remover:** no menu do membro, escolha **Remover do grupo** e confirme.
- **Tornar ou remover um administrador:** no menu do membro, escolha **Conceder admin** ou **Revogar admin**.
- **Transferir a administração:** toque em **Transferir a administração** e escolha um membro. Você deixa de ser administrador imediatamente.
- **Deixar de ser administrador:** toque em **Deixar de ser administrador**. Outro administrador pode devolver o cargo a você depois.

As linhas mostram **Administrador** ou **Membro**, e **Atualizando membro…** durante uma alteração. A conversa mostra **Convite pendente** ou **Remoção pendente** até a conclusão. Toque em **Tentar novamente** quando os membros não carregarem. No perfil de uma pessoa, você também pode abrir **Grupos em comum** e tocar em **Adicionar a um grupo** ou **Adicionar a outro grupo**.

Se algumas pessoas não puderem ser adicionadas, o White Noise mostra **Algumas pessoas não foram adicionadas** e lista **Pessoas não adicionadas**. Uma pessoa que já é membro, ou cuja chave de assinatura entra em conflito com a de um membro existente, não pode ser adicionada novamente.

### Avisos antes de uma alteração

Antes de você adicionar, remover ou alterar membros, o White Noise pode avisar primeiro. Leia o aviso, porque continuar pode deixar alguns membros dessincronizados:

- **Esta conversa pode estar desatualizada**. Aguarde até que ela se atualize ou toque em **Continuar mesmo assim** ou **Convidar mesmo assim**.
- **Sua última alteração ainda está sendo entregue**. Toque em **Aguardar** ou continue mesmo assim.
- **Um relay recusou sua última alteração**. Pelo menos um dos relays do grupo a recusou em definitivo. Se você continuar, os membros que usam somente esse relay podem não recebê-la nem conseguir acompanhar o grupo. Esperar não resolve isso, e continuar dispensa o aviso nesta conversa.

Um banner **Alteração do grupo recusada** também pode aparecer depois que um relay recusa uma alteração feita por você.

## Convites para um grupo

Um convite mostra quem convidou você (**Convidado para o chat por**) e, quando você tem vários perfis, **Conta convidada:** com o nome do perfil. Toque em **Aceitar** para entrar ou em **Recusar** para recusar. **Convite pendente** aparece enquanto o convite estiver em aberto. Se aparecer **Não foi possível verificar o convite**, toque em **Tentar novamente**.

> Se o convite torna você administrador, ao recusar aparece **Deixar de ser administrador e recusar?** Os membros do grupo veem que você deixou de ser administrador.

## Notificações e mensagens temporárias

Toque em **Sons e notificações**. Em **Notificar**, escolha **Todas as mensagens**, **Apenas menções** ou **Nada**, e defina um **Padrão de vibração** se quiser. Para silenciar a conversa por um tempo, toque em **Silenciar** e escolha uma duração ou **Tempo personalizado**. Você ainda pode receber notificações de menções diretas. Essas configurações valem para este dispositivo.

> Os administradores definem o temporizador das mensagens temporárias para todos. As novas mensagens são excluídas permanentemente quando o temporizador acaba. Para mensagens não lidas, a contagem começa no momento da leitura. O temporizador não impede cópias salvas nem capturas de tela.

1. Toque em **Temporárias**.
2. Escolha uma predefinição ou **Tempo personalizado** e toque em **Salvar**. Para desativar o temporizador, escolha **Desativado** e salve.
3. Toque em **Definir** para confirmar.

## Denunciar uma mensagem

Para denunciar uma mensagem, escolha **Denunciar esta mensagem**, selecione um motivo como **Spam ou publicidade**, **Linguagem abusiva** ou **Outra coisa**, adicione uma observação opcional e toque em **Enviar denúncia**.

> Sua denúncia vai para os administradores deste grupo, criptografada como qualquer outra mensagem. Eles verão quem a fez.

Os administradores veem **Denunciado por** na mensagem e podem tocar em **Dispensar denúncia**. Você também pode ativar **Enviar ao White Noise** para mandar uma segunda cópia à equipe do White Noise. Essa cópia inclui sua denúncia e a chave pública do remetente. A mensagem em si não é compartilhada, e o remetente não é notificado. Se a conversa estiver offline, a denúncia é salva e enviada quando ela voltar a ficar online.

## Exportar a transcrição de uma conversa

Você pode compartilhar ou salvar uma cópia de uma conversa como arquivo JSON.

> **Aviso:** o arquivo de transcrição não é criptografado. Ele contém o conteúdo das mensagens da conversa e os identificadores em claro. Qualquer pessoa que receba ou abra o arquivo pode lê-lo. Compartilhe-o ou salve-o somente em um local de confiança.

O arquivo contém os eventos internos Marmot/Nostr descriptografados da conversa, incluindo o conteúdo das mensagens, em ordem cronológica. Use-o para ler ou processar a conversa. Ele não é um backup. Você não pode usá-lo para restaurar a conversa nem o estado de criptografia do grupo.

**Para compartilhar a transcrição com outro app:**

1. Abra os detalhes da conversa.
2. Toque em **Exportar transcrição da conversa**.
3. Escolha o app com o qual deseja compartilhar o arquivo.

**Para salvar a transcrição em um local de sua escolha:**

1. Abra os detalhes da conversa.
2. Toque em **Salvar transcrição**.
3. No seletor de arquivos do Android, escolha onde salvar o arquivo.

## Sair de um grupo ou removê-lo

> Ao sair, você deixa de fazer parte do grupo. Para voltar, precisa de um novo convite. Se você for o único membro, o grupo é excluído. Se você for o único administrador, transfira a administração primeiro; o White Noise permite transferir a administração e sair em uma só etapa.

- **Sair:** toque em **Sair do grupo** e depois em **Sair**. Se você for o único administrador, escolha um novo administrador quando solicitado e toque em **Transferir a administração e sair**. Se a saída não for concluída, você pode redefinir o grupo neste dispositivo, como descrito abaixo.
- **Arquivar:** toque em **Arquivar** para ocultar a conversa. **Desarquivar** a restaura.
- **Sair e excluir:** na lista de conversas, mantenha uma conversa pressionada e escolha **Sair e excluir** para sair e remover o histórico dela deste dispositivo.
- **Excluir:** **Excluir grupo** aparece nos detalhes do grupo depois que você deixa de ser membro, ou quando o grupo foi dissolvido. Toque nele e depois em **Excluir**. Isso remove a conversa somente deste dispositivo; nada muda para as outras pessoas. Em uma conversa direta, a linha diz **Excluir conversa**.

> Dissolver encerra o grupo permanentemente para todos. Ninguém pode enviar nem receber novas mensagens. Isso não pode ser desfeito.

Os administradores podem tocar em **Ativar dissolução**, depois em **Dissolver o grupo** e então em **Dissolver**. Se falhar, verifique sua conexão e tente novamente.

## Avançado: recuperar um grupo

Use estas etapas somente quando um grupo parar de sincronizar. Quando isso acontece, a conversa mostra **Esta conversa parou de sincronizar. As mensagens que você enviar vão aguardar até ela se atualizar.** e tenta de novo (**Tentando novamente…**). Se ela ainda não conseguir sincronizar, mostra **Esta conversa ainda não está sincronizando. Tente novamente mais tarde.** Para outros diagnósticos, consulte [Configurações](/docs/settings/android).

**Voltar a entrar.** Depois de **Não foi possível restaurar a sincronização do grupo.**, o app tenta reenviar alguns convites automaticamente. Nos detalhes do grupo, convide de novo quem ainda não retornou. Quando um convite chegar, toque em **Revisar convite de**.

> Voltar a entrar substitui os dados de criptografia do grupo neste dispositivo. O histórico permanece. Só volte a entrar se confiar em quem convidou; uma versão mais recente do grupo, por si só, não garante que o convite seja confiável.

Toque em **Voltar a entrar no grupo** ou **Recusar convite**, e toque em **Tentar novamente** quando a verificação falhar. **Fechar** encerra um aviso sobre mensagens anteriores ausentes.

**Redefinir a cópia deste dispositivo.**

> Redefinir apaga o histórico e o estado de criptografia deste grupo somente neste dispositivo. Nada é enviado ao grupo.

Nos detalhes do grupo, toque em **Redefinir e aguardar um novo convite** e depois em **Redefinir**. Você volta a entrar quando um administrador enviar um convite criado depois da redefinição.

Em uma conversa direta, o controle equivalente é **Excluir deste dispositivo** e depois **Abandonar**. Ele apaga o histórico e o estado de criptografia da conversa para esta conta neste dispositivo. Nada é enviado, então a outra pessoa ainda pode ver você na conversa, e seus outros dispositivos mantêm a cópia deles. Para conversar de novo, inicie uma nova conversa ou aceite um novo convite.

**Grupos em quarentena.** Um grupo fica em quarentena quando seu estado de criptografia armazenado não pode ser carregado com segurança. Ative o modo de desenvolvedor tocando em **Versão** sete vezes em **Configurações > Ajuda e suporte > Ajuda > Sobre e licenças**. Depois vá a **Configurações > Ajuda e suporte > Ferramentas de desenvolvedor > Grupos em quarentena** e toque em **Tentar recuperação novamente**. Toque em **Atualizar grupos** quando a lista não carregar. A recuperação executa todas as verificações de novo e mantém o histórico; ela não faz você voltar a entrar. Se der certo, o grupo volta à sua lista de conversas. Se continuar em quarentena, o histórico continua preservado; tente novamente mais tarde.

**Reinicie o White Noise.** Este aviso aparece uma vez por conversa quando um grupo não pôde ser restaurado após a leitura do estado anterior. Force a parada do White Noise nas configurações do Android ou reinicie o celular e depois abra o White Noise.

## Relacionados

- [Mensagens](/docs/using/messages/android)
- [Configurações](/docs/settings/android)
- [Grupos no iOS](/docs/using/groups/ios)
