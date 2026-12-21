# Mensagens

Como escrever, buscar e exportar mensagens no White Noise para Windows e Linux.

As instruções seguem a versão `v2026.11.27-build.2` (veja [compatibilidade](/docs/compatibility#linux-and-windows)) e se aplicam ao Windows e ao Linux. As capturas mostram o aplicativo para Linux na versão `v2026.10.6-build.1`, com dados fictícios e sem conexão. A troca de mensagens entre clientes diferentes e a recuperação completa não foram verificadas.

## Escrever e enviar

Digite no campo de mensagem da conversa e pressione Enter para enviar. Shift+Enter insere uma nova linha. O aplicativo aceita formatação Markdown, incluindo links e blocos de fórmulas com `$$`. Use **Read more** para expandir uma mensagem longa que esteja recolhida.

Para uma nova conversa, veja [Enviar uma mensagem](/docs/get-started/first-message/linux). Para anexos e gravação, veja [Fotos, arquivos e mensagens de voz](/docs/using/media/linux).

Quando uma falha de conexão coloca uma mensagem na fila, o estado dela mostra **Will retry automatically**. O White Noise envia a mensagem depois que a conexão volta. A fila ou o estado de envio não confirmam a entrega. Se aparecer **Failed**, escolha **Retry**. Se estiver disponível em uma mensagem pendente, **Delete for me** descarta a mensagem.

<figure><a href="/docs/linux/composer.svg"><img src="/docs/linux/composer.svg" alt="Campo de mensagem com o rascunho fictício Os esquilos pegaram emprestada a pauta da reunião, além dos controles de anexo e microfone." loading="lazy" width="692" height="107" /></a><figcaption class="type-small">Rascunho fictício no campo de mensagem em uma versão anterior. O clipe adiciona anexos e o microfone inicia a gravação. Nenhuma mensagem foi enviada. Selecione a imagem para ampliar.</figcaption></figure>

## Responder e reagir

Clique com o botão direito em uma mensagem para abrir as ações dela.

- Escolha **Reply** (Responder) para citá-la na sua próxima mensagem. Confira o banner de resposta acima do campo de mensagem e envie. **Cancel** (Cancelar) retira a referência à mensagem a que você está respondendo.
- Escolha **Reply in thread** (Responder em tópico) para abrir um tópico separado para a mensagem.
- Escolha um emoji na faixa de reações ou abra o seletor de emojis para outra reação.
- Escolha **Copy text** (Copiar texto) para colocar o corpo da mensagem na área de transferência.

O menu depende da mensagem. As suas mensagens e as mensagens com anexos ou emojis personalizados oferecem ações diferentes.

## Editar uma mensagem

1. Clique com o botão direito em uma mensagem que você enviou e escolha **Edit message** (Editar mensagem).
2. Edite o texto no campo de mensagem. A barra **Editing message** confirma que você está editando uma mensagem existente.
3. Pressione Enter para enviar ou use **Cancel** para deixar a mensagem inalterada.

Clique no indicador de mensagem editada para abrir **Edit history** (Histórico de edições). Ele mostra o texto **Original**, as edições intermediárias quando disponíveis e o texto **Current** (Atual). Editar não é uma forma de apagar informações que alguém já leu ou salvou.

## Encaminhar uma mensagem

> Encaminhar envia uma cópia para outra conversa. Verifique o destino e se os participantes da conversa original esperariam que esse conteúdo fosse compartilhado ali.

1. Clique com o botão direito na mensagem e escolha **Forward** (Encaminhar).
2. Em **Forward to** (Encaminhar para), use **Filter chats** (Filtrar conversas) se necessário.
3. Clique na conversa de destino para encaminhar a mensagem.

Os anexos são baixados e preparados em segundo plano. Uma faixa de status informa o destino e permanece visível se você trocar de conversa. Se o encaminhamento falhar, abra a conversa de destino e tente reenviar pela linha da mensagem que falhou.

## Pesquisar mensagens

Na conversa aberta, clique em **Search** (Pesquisar) no cabeçalho dela, digite em **Search messages** (Pesquisar mensagens) e pressione Enter. Escape volta à linha do tempo normal.

Para pesquisar em várias conversas:

1. Pressione Ctrl+K para abrir **Search all chats** (Pesquisar em todas as conversas).
2. Digite o texto literal da mensagem. Esta é uma pesquisa de texto, não uma pesquisa por expressão regular.
3. Se quiser, filtre por conversa, tipo de anexo ou remetente. Você pode digitar o nome ou a chave pública hexadecimal de um remetente, ou usar **Known senders** (Remetentes conhecidos).
4. Para buscar por datas, preencha **Start day** e **End day (inclusive)** usando o seu **Date format** ou `YYYY-MM-DD`. As datas acompanham o fuso horário do seu computador.
5. Clique em um resultado para abrir a conversa nessa mensagem. Use **More results** (Mais resultados) para outra página de correspondências.

A pesquisa em todas as conversas inclui conversas arquivadas, mas só pesquisa o histórico armazenado localmente. Ela não encontra mensagens que não foram sincronizadas com este dispositivo. Abrir um resultado mais antigo carrega o histórico conforme necessário; abrir um resultado arquivado não o desarquiva.

Fechar a pesquisa mantém a consulta e os resultados da conta atual. Trocar de conta os limpa. **Search again** (Pesquisar novamente) tenta de novo uma pesquisa que falhou.

## Exportar uma conversa

> Os arquivos HTML e Markdown exportados não são criptografados pelo White Noise. Eles expõem o texto da conversa e identificadores, e o HTML pode incorporar imagens. Qualquer pessoa que consiga abrir o arquivo pode lê-lo. Escolha o destino e os destinatários com cuidado.

1. Abra a conversa e carregue a parte do histórico de que você precisa.
2. Abra **Group settings**, ou **Chat details** no caso de uma conversa direta, pelo nome da conversa ou pelo controle de configurações do cabeçalho.
3. Em **Export chat** (Exportar conversa), escolha **HTML** ou **Markdown**. Você também pode clicar com o botão direito na linha da lista de conversas e escolher **Export as HTML** (Exportar como HTML) ou **Export as Markdown** (Exportar como Markdown).
4. Aguarde a preparação e escolha um destino na caixa de diálogo de salvamento.

A exportação pela conversa aberta inclui o histórico carregado nela. A exportação pela lista de conversas inclui a página mais recente de mensagens. As duas opções podem incluir apenas parte do histórico. Mensagens ocultas e mensagens de pessoas bloqueadas ficam de fora. A opção HTML prepara imagens incorporadas em segundo plano e mostra o progresso. Se uma imagem não puder ser obtida, o arquivo informa que ela está indisponível. Sair da conversa ou trocar de conta cancela uma exportação em andamento.

Uma transcrição serve para leitura, não para restaurar chaves da conta nem o estado de criptografia do grupo. Veja [Fazer backup e recuperar sua conta](/docs/using/recovery/linux) para os controles de recuperação separados e seus limites.

## Excluir uma mensagem

> A exclusão não pode remover capturas de tela, exportações, mensagens encaminhadas nem cópias mantidas por outro cliente. Não a use como promessa de que todas as cópias sumiram.

Clique com o botão direito em uma mensagem e escolha **Delete for me** (Excluir para mim) para ocultá-la neste dispositivo, mantendo-a para todos os outros. Em suas próprias mensagens, **Delete for everyone** (Excluir para todos) também está disponível. Revise a confirmação antes de excluir; a exclusão para todos não pode ser desfeita por este controle.

## Relacionados

- [Fotos, arquivos e mensagens de voz](/docs/using/media/linux)
- [Grupos](/docs/using/groups/linux)
- [Controles de privacidade](/docs/using/privacy/linux)
