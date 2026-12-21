# Mídia e downloads

Envie fotos, vídeos, arquivos e mensagens de voz, veja o que você recebe e escolha o que é baixado automaticamente e por quanto tempo fica neste dispositivo.

## Antes de compartilhar

- As fotos sempre têm os dados de localização e do dispositivo removidos, mesmo na qualidade **Sem alterações**.
- Antes de anexar um vídeo, o White Noise remove detalhes privados, como a localização. Se não conseguir, ele não anexa o vídeo e mostra "Não foi possível remover os detalhes privados, como a localização, deste vídeo, por isso ele não foi anexado." O mesmo vale para arquivos de vídeo.
- Fotos e vídeos da sua galeria são enviados com nomes de arquivo aleatórios. Arquivos escolhidos em **Arquivos** mantêm seus nomes.
- Antes de enviar um PDF, o White Noise remove metadados como o autor, as datas e os apps que criaram o arquivo. PDFs assinados, protegidos por senha ou que o White Noise não consegue limpar com segurança mantêm os metadados, e o app pergunta antes do envio. Veja [Metadados de PDF](#pdf-metadata).
- Os outros arquivos, incluindo áudio importado, são enviados sem alterações, junto com qualquer dado de localização ou do dispositivo armazenado neles.
- **Compartilhar** e **Abrir em outro aplicativo** entregam ao outro app o conteúdo que você escolher.
- GIFs com a marca **via GIPHY** são carregados pelo GIPHY, que vê seu endereço IP. Eles são carregados quando você toca neles ou automaticamente se **Carregar GIFs remotos automaticamente** estiver ativado.
- **Pesquisar GIFs** envia sua busca, o idioma configurado e seu endereço IP ao GIPHY. Os celulares de quem recebe o GIF podem carregá-lo automaticamente pelo GIPHY, compartilhando o endereço IP.

## Enviar anexos pelo campo de mensagem

<figure><a href="/docs/android/attachment-menu.svg"><img src="/docs/android/attachment-menu.svg" alt="Menu de anexos com Câmara, Fotos e vídeos, Arquivos, Localização, Contato, Contacto do dispositivo e Criar enquete." loading="lazy" width="208" height="390" /></a><figcaption class="type-small">Adicionar anexo abre opções de mídia, arquivos, localização e contatos, além de Criar enquete. Selecione a imagem para ampliá-la.</figcaption></figure>

1. No campo de mensagem, toque em **Adicionar anexo**. Escolha **Câmara** para tirar uma foto ou gravar um vídeo, ou selecione conteúdo que já existe em **Fotos e vídeos** ou **Arquivos**. Na câmera, escolha **Foto** ou **Vídeo** e toque em **Tirar foto** ou **Começar a gravar**. Se o microfone estiver desativado, os vídeos são gravados sem som.
2. Revise a prévia, onde você pode:
   - Escrever uma legenda em **Adicionar uma legenda…** se quiser texto junto com a mídia.
   - Tocar em **Adicionar mais** para escolher na **Galeria de fotos** ou em **Documento**.
   - Marcar cada item como **Incluído** ou **Excluído** e conferir sua **Posição de envio**.
   - Reproduzir um vídeo com **Reproduzir**, **Voltar 10 segundos**, **Avançar 10 segundos**, **Velocidade de reprodução** e **Silenciar**.
   - Toque em **Concluído** para manter os itens no campo de mensagem sem enviá-los. Cada item tem seu próprio botão para removê-lo.
   - Tocar em um arquivo PDF, HTML, Markdown ou de texto para lê-lo antes de enviar. Essa prévia não tem ações de compartilhar nem de salvar, e ela se fecha quando você remove ou envia o arquivo.
3. Toque em **Enviar** e acompanhe o progresso de **Preparando** e **Criptografando** até **Enviando**. Se aparecer **Falha no envio**, toque em **Tentar novamente**.

Um envio comporta até 100 itens. Os itens acima de 100 ficam de fora, e o White Noise informa quantos não couberam. Seleções grandes são enviadas como várias mensagens de até 10 itens cada. Se um item não puder ser preparado, ele não é enviado e o White Noise informa quantos foram ignorados.

### Metadados de PDF

Ao anexar um PDF, o campo de mensagem mostra a primeira página, o número de páginas e o que acontece com os metadados.

- **Metadados removidos** ou **Metadados removidos ao enviar**: os metadados são removidos antes do envio.
- **Enviado com metadados**: você optou por mantê-los.
- **Assinado: mantém metadados**, **Protegido: mantém metadados** ou **Metadados não removíveis**: o White Noise não pode removê-los.

Se um PDF mantiver seus metadados, todos na conversa podem ver informações como o autor, os apps que criaram o arquivo e quando ele foi criado ou alterado. Para manter os metadados, abra **Opções de metadados do PDF** no cartão e selecione **Manter metadados**. Quando você envia um PDF cujos metadados não podem ser removidos, o White Noise pergunta **Enviar com metadados?**. Toque em **Enviar como está** ou em **Cancelar** para manter o PDF no campo de mensagem.

Um PDF que você encaminha ou compartilha com o White Noise não é enviado se os metadados não puderem ser removidos. Para decidir se quer enviá-lo como está, use o campo de mensagem.

### Enviar um GIF

A busca de GIFs passa pelo GIPHY. Confira primeiro as informações sobre o GIPHY em [Antes de compartilhar](#before-you-share). Depois, escolha **Pesquisar GIFs** em **Adicionar anexo** ou na barra de ferramentas do campo de mensagem e selecione um GIF para enviá-lo.

### Edição de fotos

Na prévia, toque em **Editar foto** para abrir o editor:

- **Recortar**: arraste as alças ou escolha **Livre**, **Original**, **1:1**, **4:3**, **3:4**, **16:9** ou **9:16**. **Ajustar o corte** define as bordas com precisão.
- **Rodar 90 graus para a direita**.
- **Desenhar**: escolha uma cor e um tamanho. **Apagar** remove apenas os traços do desenho. Os desenhos têm um limite ("Limite de desenho atingido. Desfaça ou reponha para continuar."), e um traço longo pode ser simplificado.
- **Desfazer** e **Refazer** percorrem suas edições, enquanto **Redefinir** recomeça do zero.
- **Qualidade de saída**: **Baixa**, **Padrão**, **Alta** ou **Original**. Uma foto editada definida como **Original** é enviada em **Alta**. A imagem original é mantida para você poder editá-la de novo.

Toque em **Salvar** quando terminar. Ao fechar o editor com alterações não salvas, aparece **Descartar as alterações?**, e **Continuar editando** permite prosseguir. Se o salvamento falhar, o anexo anterior permanece inalterado. Se aparecer **Esta imagem não pode ser editada em segurança.**, envie a foto sem editá-la.

## Mensagens de voz

<figure><a href="/docs/android/composer-voice.svg"><img src="/docs/android/composer-voice.svg" alt="Campo de mensagem com um campo Mensagem, um microfone para ditado e um controle de forma de onda separado para mensagens de voz." loading="lazy" width="320" height="60" /></a><figcaption class="type-small">Toque no microfone para ditar texto; mantenha pressionado o controle de forma de onda para gravar uma mensagem de voz. Selecione a imagem para ampliá-la.</figcaption></figure>

As mensagens de voz enviam áudio, enquanto **Ditar texto** envia texto (veja [Mensagens](/docs/using/messages/android)). Uma gravação para aos cinco minutos, e o White Noise avisa 30 segundos antes.

1. Toque e segure **Segure para gravar** para iniciar a gravação. Se a gravação for curta demais para ser mantida, o White Noise mostra **Segure por mais tempo**.
2. Solte para revisar, deslize para fora do botão para cancelar ou deslize para cima para travar a gravação e continuar sem segurar o botão. Um toque rápido ou **Nota de voz**, no menu **Adicionar anexo**, também inicia uma gravação travada. Quando aparecer **Bloqueado**, você pode tocar em **Pausar gravação** e **Retomar**. Quando terminar, toque em **Parar gravação**.
3. Em **Rever mensagem de voz**, toque em **Reproduzir mensagem de voz** para ouvir de novo, depois toque em **Enviar** ou **Gravar novamente**, ou em **Descartar** a gravação.

**Descartar** exclui a gravação, por isso o White Noise pergunta **Descartar mensagem de voz?** primeiro. Para enviar uma gravação assim que soltar o botão, veja [Notas de voz](/docs/settings/android#voice-notes).

A gravação continua mesmo se você sair da conversa, e os controles ficam na tela. A lista de conversas sinaliza quando uma conversa tem uma gravação em andamento ou uma mensagem de voz ainda não enviada. Só uma gravação pode ficar em andamento por vez.

Quando outro app estiver usando o microfone, feche-o lá e tente de novo. Uma interrupção que pare a gravação ainda deixa o áudio capturado para você revisar antes de enviar. **Gravação indisponível** significa que a gravação não pôde ser restaurada; toque em **Gravar novamente**.

### Transcrever uma mensagem de voz recebida

Toque em **Transcrever** ao lado de uma mensagem de voz baixada de outra pessoa ou escolha a opção nas ações da mensagem. O Offline Speech to Text processa a gravação no seu dispositivo. É necessário usar Android 13 ou posterior e Offline Speech to Text 0.21.0 ou posterior com um modelo de voz configurado. Se o app não estiver instalado, toque em **Obter Offline Speech to Text**.

A transcrição aparece abaixo da mensagem de voz com o rótulo **Transcrição gerada · não é o texto do remetente**. Ela pode ter erros. Toque em **Transcrever** de novo para ocultá-la. A transcrição é apagada quando você sai do White Noise e não fica salva com a mensagem. O White Noise não grava pelo microfone nem envia uma mensagem. Para transcrever automaticamente todas as mensagens de voz baixadas, veja [Notas de voz](/docs/settings/android#voice-notes).

## Ver e salvar a mídia recebida

- Toque em **Toque para baixar** na mídia que ainda não foi baixada e toque nela para abrir. O visualizador em tela cheia mostra **Mídia 1 de 3** e oferece **Salvar**, **Compartilhar**, **Encaminhar mensagem**, **Ir para a mensagem** e **Mais opções**. Os administradores de grupo também podem ver **Definir como foto do grupo**.
- Fotos: use **Aumentar zoom**, **Diminuir zoom**, **Ajustar imagem à tela** ou **Tamanho real (1:1)**. **Mostrar ou ocultar controles** alterna a barra de ferramentas.
- Mensagens de voz: **Reproduzir mensagem de voz**, com velocidade de reprodução ajustável.
- Arquivos: toque em **Abrir**. O White Noise não consegue verificar o que outro app faz com um arquivo, então pergunta **Abrir em outro app?** e mostra o tipo de arquivo. Toque em **Abrir** apenas se você confiar no arquivo. Se aparecer **Nenhum app instalado para abrir este arquivo**, salve o arquivo. Arquivos de texto abrem em um leitor com **Ler em voz alta**, **Copiar texto**, **Salvar** e **Abrir em outro aplicativo**.
- Os arquivos PDF e HTML abrem no leitor do próprio White Noise. Toque em **Compartilhar** ou abra **Mais opções** para **Salvar** e **Abrir em outro aplicativo**. Use o gesto de pinça ou toque duas vezes em uma página de PDF para dar zoom. O HTML abre em **Visualização**, sem imagens, estilos nem conteúdo incorporado, e **Código-fonte** mostra o código do arquivo. Um link no arquivo pede confirmação antes de abrir. Se um arquivo não puder ser visualizado, toque em **Tentar novamente** ou em **Abrir em outro aplicativo**.
- **Grande demais para pré-visualizar**: salve ou compartilhe o arquivo para vê-lo em outro app.
- Fotos e vídeos salvos vão para a sua galeria. Documentos são salvos em **Download/White Noise**, a menos que você mude **Salvar documentos em** em **Configurações** > **Dados e armazenamento** > **Gerenciar armazenamento** para **Downloads**, **Escolher pasta…** ou **Perguntar sempre**.
- Arquivos APK: instale apenas de uma fonte em que você confia. Um app instalado pode acessar seu dispositivo e seus dados, por isso o White Noise primeiro pergunta **Instalar uma app desta conversa?** ao tocar em um APK. Toque em **Continuar** para prosseguir. Se aparecer **Esta versão não pode instalar anexos APK.**, salve o arquivo e abra-o por um instalador confiável.

## Navegar pela mídia compartilhada

Abra os detalhes da conversa e procure **Compartilhado no chat**. Só aparecem as categorias que tiveram conteúdo compartilhado na conversa: **Fotos e vídeos**, **Links da web**, **Documentos** e **Voz**. Para filtrar fotos e vídeos, escolha **Todos**, **Imagens** ou **Vídeos**.

<figure><a href="/docs/android/shared-media-entry.svg"><img src="/docs/android/shared-media-entry.svg" alt="Categorias de Compartilhado no chat para fotos e vídeos, links, documentos e voz." loading="lazy" width="360" height="355" /></a><figcaption class="type-small">Abra uma categoria de conteúdo compartilhado nos detalhes da conversa. Só aparecem as categorias que tiveram conteúdo compartilhado nesta conversa. Selecione a imagem para ampliá-la.</figcaption></figure>

Somente as mensagens já carregadas neste chat são mostradas. Use **Carregar mais** para navegar por anexos mais antigos quando o botão aparecer, ou **Tentar novamente** após uma falha de carregamento. Um resultado parcial ou em carregamento significa que ainda pode haver mais histórico, e **Fim do histórico local de anexos** significa que não há mais nada neste dispositivo. Abra um item para vê-lo ou reproduzi-lo, ou toque em **Ir para a mensagem** para ir até ela. Abrir um link externo contata esse site.

Em **Fotos e vídeos**, toque em **Ir para uma data** para ir a um dia com mídia. Para compartilhar várias fotos, toque e segure uma foto para começar a seleção, toque nas outras e depois em **Compartilhar fotos selecionadas**. Não é possível selecionar vídeos.

## Encontrar arquivos e mídia em todas as conversas

<figure><a href="/docs/android/search.svg"><img src="/docs/android/search.svg" alt="Pesquisa de conversas com as opções Meus, Tudo, Fotos e vídeos e Arquivos destacadas, e Áudio cortado na borda." loading="lazy" width="1080" height="290" /></a><figcaption class="type-small">Os modos de pesquisa ficam abaixo da barra de pesquisa. Role a linha para o lado para ver Todos os anexos. Selecione a imagem para ampliá-la.</figcaption></figure>

Na lista de conversas, abra a pesquisa e escolha um modo abaixo da barra de pesquisa: **Fotos e vídeos**, **Arquivos**, **Áudio** ou **Todos os anexos**. Cada resultado mostra quem o enviou e a conversa de onde veio. Escolha **Tudo** para voltar à pesquisa de mensagens. Esses modos listam somente anexos, então alguns outros filtros não podem ser combinados com eles ("Não é possível usar esses filtros para navegar por arquivos e mídia").

## Controles de download

Enquanto um download estiver em andamento, toque em **Cancelar o download**. Depois de **Download cancelado. Toque para baixar novamente** ou **Toque para tentar novamente**, toque no item de novo. Os rótulos **Na fila para download** e **Download pausado** vêm das suas configurações de Dados e armazenamento, assim como **Download bloqueado pela política**. Tocar em um item o baixa mesmo com os downloads automáticos desativados, desde que a cópia do remetente ainda esteja disponível.

Os cartões de arquivo usam rótulos curtos, como **Na fila**, **Pausado**, **Tentando novamente**, **Removido** ou **Indisponível**. **Remetente não está em pessoas confiáveis. Baixar uma vez.** significa que os downloads automáticos estão limitados a pessoas de confiança. Toque em **Baixar uma vez** para baixar esse anexo. Os downloads automáticos também aguardam enquanto a bateria está fraca ou a economia de bateria está ativada. Em uma conexão limitada, eles aguardam enquanto a economia de dados está ativada.

## Configurações de Dados e armazenamento

<figure><a href="/docs/android/data-storage.svg"><img src="/docs/android/data-storage.svg" alt="Configurações de Dados e armazenamento com os downloads automáticos de Fotos, Vídeos, Áudio e Arquivos destacados." loading="lazy" width="1080" height="1970" /></a><figcaption class="type-small">Escolha as redes permitidas para cada tipo de mídia. Os valores mostrados são as configurações de um perfil. Selecione a imagem para ampliá-la.</figcaption></figure>

Abra **Configurações** e depois **Dados e armazenamento**.

- **Downloads automáticos**: para **Fotos**, **Áudio**, **Vídeos** e **Arquivos**, escolha quais redes são permitidas (**Wi-Fi**, **Dados móveis**, **Roaming** ou **Rede limitada**) e toque em **Concluído**. Um download só começa automaticamente se todas as regras que correspondem à sua conexão o permitirem. **Redefinir configurações de download** restaura o padrão de cada tipo de mídia.
- **Fila de downloads**: **Parar downloads automáticos** limpa os downloads automáticos em espera deste perfil, enquanto os downloads ativos e manuais continuam. **Reiniciar downloads automáticos** retoma a fila.
- **Downloads automáticos de**: **Todos os remetentes** ou **Apenas pessoas confiáveis**. Veja [Downloads e mídia](/docs/settings/android#downloads-and-media).
- **Mídia enviada**: **Qualidade da mídia** vale para novas fotos e mensagens de voz e para vídeos gravados com a câmera do White Noise. Outros vídeos e arquivos de áudio nunca são recodificados. Os tamanhos das fotos são **Baixa** (cerca de 150 KB), **Padrão** (cerca de 500 KB), **Alta** (cerca de 1,5 MB) e **Sem alterações** (resolução total, arquivos maiores).
- **Prévias de imagens na conversa** e **Carregar GIFs remotos automaticamente** vêm desativadas. Se você ativá-las, o servidor de imagens ou o GIPHY pode ver seu endereço IP.
- **Modo de economia de dados** pausa downloads automáticos, envia arquivos menores e não carrega conteúdo antecipadamente em segundo plano.

## Liberar espaço neste dispositivo

<figure><a href="/docs/android/manage-storage.svg"><img src="/docs/android/manage-storage.svg" alt="Gerenciar armazenamento com 2,4 GB usados, divididos em anexos, mensagens e dados das conversas, espaço não usado do banco de dados, fotos de perfil e de grupo e arquivos temporários, depois as opções de Liberar espaço e Manter mídia definido como Para sempre." loading="lazy" width="360" height="930" /></a><figcaption class="type-small">Gerenciar armazenamento mostra o que este perfil usa neste dispositivo e onde liberar espaço. Os tamanhos exibidos são exemplos. Selecione a imagem para ampliá-la.</figcaption></figure>

Remover anexos os exclui somente deste dispositivo. As mensagens permanecem nas conversas, e você só pode baixar um anexo de novo enquanto a cópia do remetente ainda estiver disponível. Se ela tiver sumido, não é possível recuperá-lo.

Abra **Configurações**, depois **Dados e armazenamento** e **Gerenciar armazenamento**. A tela mostra o espaço usado por este perfil no dispositivo, dividido em **Anexos**, **Mensagens e dados das conversas**, **Espaço não usado do banco de dados**, **Fotos de perfil e de grupo** e **Arquivos temporários**. Os arquivos temporários são compartilhados por todos os perfis no dispositivo. Toque em uma parte da barra de uso ou em uma categoria para ver seu tamanho e quanto ela ocupa do total.

Em **Liberar espaço**:

- **Maiores anexos**: escolha uma conversa, selecione os anexos em ordem de tamanho, começando pelos maiores, e toque em **Remover**. Toque em um anexo para abri-lo e conferir primeiro. Para selecioná-lo, toque na marca de seleção ou mantenha o anexo pressionado. Um anexo compartilhado em várias conversas é contabilizado em cada uma. Em uma conversa, **Remover todos os anexos** exclui todos os anexos de lá.
- **Remover anexos antigos**: escolha **Mais de 1 semana**, **1 mês**, **3 meses**, **6 meses** ou **1 ano** e confirme. Isso vale para todas as conversas.
- **Limpar fotos e arquivos temporários**: libera espaço de cache. As fotos são baixadas de novo quando você precisar delas.

Em **Limpeza automática**, toque em **Manter mídia** e escolha **30 dias**, **6 meses**, **1 ano** ou **Para sempre**. Anexos que já passaram do prazo são removidos deste dispositivo na hora. Os demais são removidos quando alcançam o prazo. Se baixar um anexo novamente, ele fica no dispositivo pelo prazo inteiro.

## Relacionados

- [Mensagens](/docs/using/messages/android)
- [Mídia e downloads no iOS](/docs/using/media/ios)
