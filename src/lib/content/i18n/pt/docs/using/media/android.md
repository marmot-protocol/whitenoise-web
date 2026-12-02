# Mídia e downloads

Envie fotos, vídeos, arquivos e mensagens de voz, veja o que você recebe e escolha o que é baixado automaticamente e por quanto tempo fica neste dispositivo.

## Antes de compartilhar

- As fotos sempre têm os dados de localização e do dispositivo removidos, mesmo na qualidade **Original**.
- Antes de anexar um vídeo, o White Noise remove detalhes privados, como a localização. Se não conseguir, ele não anexa o vídeo e mostra "Não foi possível remover os detalhes privados, como a localização, deste vídeo, por isso ele não foi anexado." O mesmo vale para arquivos de vídeo.
- Os outros arquivos, incluindo áudio importado, são enviados sem alterações, junto com qualquer dado de localização ou do dispositivo armazenado neles.
- **Compartilhar** e **Abrir em outro aplicativo** entregam ao outro app o conteúdo que você escolher.
- Os GIFs marcados como **GIF fornecido pelo GIPHY** são carregados do GIPHY quando você os baixa.

## Enviar anexos pelo campo de mensagem

<figure><a href="/docs/android/attachment-menu.svg"><img src="/docs/android/attachment-menu.svg" alt="Menu de anexos com Câmara, Fotos e vídeos, Arquivos, Localização, Contato, Contacto do dispositivo e Criar enquete." loading="lazy" width="208" height="390" /></a><figcaption class="type-small">Adicionar anexo abre opções de mídia, arquivos, localização e contatos, além de Criar enquete. Selecione a imagem para ampliá-la.</figcaption></figure>

1. No campo de mensagem, toque em **Adicionar anexo** e escolha **Câmara** para tirar algo novo ou selecione itens existentes em **Fotos e vídeos** ou **Arquivos**.
2. Revise a prévia, onde você pode:
   - Escrever uma legenda em **Adicionar uma legenda…** se quiser texto junto com a mídia.
   - Tocar em **Adicionar mais** para escolher na **Galeria de fotos** ou em **Documento**.
   - Marcar cada item como **Incluído** ou **Excluído** e conferir sua **Posição de envio**.
   - Reproduzir um vídeo com **Reproduzir**, **Voltar 10 segundos**, **Avançar 10 segundos**, **Velocidade de reprodução** e **Silenciar**.
   - Tocar em **Remover anexo** para descartar um item.
   - Tocar em um arquivo PDF, HTML, Markdown ou de texto para lê-lo antes de enviar. Essa prévia não tem ações de compartilhar nem de salvar, e ela se fecha quando você remove ou envia o arquivo.
3. Toque em **Enviar** e acompanhe o progresso de **Preparando** e **Criptografando** até **Enviando**. Se aparecer **Falha no envio**, toque em **Tentar novamente**.

Um envio comporta até 100 itens. Os itens acima de 100 ficam de fora, e o White Noise informa quantos não couberam. Seleções grandes são enviadas como várias mensagens de até 10 itens cada. Se um item não puder ser preparado, ele não é enviado e o White Noise informa quantos foram ignorados.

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

1. Mantenha **Segure para gravar** pressionado para começar a gravar. Se você soltar cedo demais, ele pede para **Segure por mais tempo**.
2. Solte para revisar ou deslize para o lado para cancelar. Se aparecer **Bloqueado**, toque em **Parar gravação** quando terminar.
3. Em **Rever mensagem de voz**, toque em **Reproduzir mensagem de voz** para ouvir de novo, depois toque em **Enviar** ou **Gravar novamente**, ou em **Descartar** a gravação.

Quando outro app estiver usando o microfone, feche-o lá e tente de novo. Uma interrupção que pare a gravação ainda deixa o áudio capturado para você revisar antes de enviar. **Gravação indisponível** significa que a gravação não pôde ser restaurada; toque em **Gravar novamente**.

### Transcrever uma mensagem de voz recebida

Abaixo de uma mensagem de voz que você recebeu e já baixou, toque em **Transcrever**, leia o aviso e toque em **Transcrever** de novo. O Offline Speech to Text processa a gravação no seu dispositivo. Ele exige Android 13 ou posterior e Offline Speech to Text 0.21.0 ou posterior, com um modelo de voz configurado. Se ele não estiver instalado, toque em **Obter Offline Speech to Text**.

A **Transcrição de áudio** é identificada como **Transcrição gerada · não é o texto do remetente**. Ela pode ser imprecisa e é apagada quando você a fecha ou sai da tela. Durante a transcrição, o White Noise não grava áudio pelo microfone nem envia mensagens.

## Ver e salvar a mídia recebida

- Toque em **Toque para baixar** na mídia que ainda não foi baixada e toque nela para abrir. O visualizador em tela cheia mostra **Mídia 1 de 3** e oferece **Salvar**, **Compartilhar**, **Encaminhar mensagem**, **Ir para a mensagem** e **Mais opções**. Os administradores de grupo também podem ver **Definir como foto do grupo**.
- Fotos: use **Aumentar zoom**, **Diminuir zoom**, **Ajustar imagem à tela** ou **Tamanho real (1:1)**. **Mostrar ou ocultar controles** alterna a barra de ferramentas.
- Mensagens de voz: **Reproduzir mensagem de voz**, com velocidade de reprodução ajustável.
- Arquivos: toque em **Abrir**. Se aparecer **Nenhum app instalado para abrir este arquivo**, salve o arquivo. Os arquivos de texto abrem em um leitor com **Ler em voz alta**, **Copiar texto**, **Salvar** e **Abrir em outro aplicativo**.
- Os arquivos PDF e HTML abrem no leitor do próprio White Noise. Toque em **Compartilhar** ou abra **Mais opções** para **Salvar** e **Abrir em outro aplicativo**. Use o gesto de pinça ou toque duas vezes em uma página de PDF para dar zoom. O HTML abre em **Visualização**, sem imagens, estilos nem conteúdo incorporado, e **Código-fonte** mostra o código do arquivo. Um link no arquivo pede confirmação antes de abrir. Se um arquivo não puder ser visualizado, toque em **Tentar novamente** ou em **Abrir em outro aplicativo**.
- **Grande demais para pré-visualizar**: salve ou compartilhe o arquivo para vê-lo em outro app.
- Arquivos APK: instale-os somente de uma fonte em que você confie. Se aparecer **Esta versão não pode instalar anexos APK.**, salve o arquivo e abra-o em um instalador de confiança.

## Navegar pela mídia compartilhada

Abra os detalhes de uma conversa e encontre **Compartilhado no chat**. Escolha **Fotos e vídeos**, **Documentos** ou **Voz**; **Links da web** aparece quando há links disponíveis. As fotos e os vídeos podem ser filtrados por **Tudo**, **Imagens** ou **Vídeos**.

<figure><a href="/docs/android/shared-media-entry.svg"><img src="/docs/android/shared-media-entry.svg" alt="Categorias de Compartilhado no chat para fotos e vídeos, links, documentos e voz." loading="lazy" width="360" height="355" /></a><figcaption class="type-small">Abra uma categoria de conteúdo compartilhado nos detalhes da conversa. Os links aparecem quando disponíveis. Selecione a imagem para ampliá-la.</figcaption></figure>

Somente as mensagens já carregadas neste chat são mostradas. Use **Carregar mais** para navegar por anexos mais antigos quando o botão aparecer, ou **Tentar novamente** após uma falha de carregamento. Um resultado parcial ou em carregamento significa que ainda pode haver mais histórico, e **Fim do histórico local de anexos** significa que não há mais nada neste dispositivo. Abra um item para vê-lo ou reproduzi-lo, ou toque em **Ir para a mensagem** para ir até ela. Abrir um link externo contata esse site.

## Encontrar arquivos e mídia em todas as conversas

<figure><a href="/docs/android/search.svg"><img src="/docs/android/search.svg" alt="Pesquisa de conversas com as opções Meus, Tudo, Fotos e vídeos e Arquivos destacadas, e Áudio cortado na borda." loading="lazy" width="1080" height="290" /></a><figcaption class="type-small">Os modos de pesquisa ficam abaixo da barra de pesquisa. Role a linha para o lado para ver Todos os anexos. Selecione a imagem para ampliá-la.</figcaption></figure>

Na lista de conversas, abra a pesquisa e escolha um modo abaixo da barra de pesquisa: **Fotos e vídeos**, **Arquivos**, **Áudio** ou **Todos os anexos**. Cada resultado mostra quem o enviou e a conversa de onde veio. Escolha **Tudo** para voltar à pesquisa de mensagens. Esses modos listam somente anexos, então alguns outros filtros não podem ser combinados com eles ("Não é possível usar esses filtros para navegar por arquivos e mídia").

## Controles de download

Enquanto um download estiver em andamento, toque em **Cancelar o download**. Depois de **Download cancelado. Toque para baixar novamente** ou **Toque para tentar novamente**, toque no item de novo. Os rótulos **Na fila para download** e **Download pausado** vêm das suas configurações de Dados e armazenamento, assim como **Download bloqueado pela política**. Tocar em um item o baixa mesmo com os downloads automáticos desativados, desde que a cópia do remetente ainda esteja disponível.

## Configurações de Dados e armazenamento

<figure><a href="/docs/android/data-storage.svg"><img src="/docs/android/data-storage.svg" alt="Configurações de Dados e armazenamento com os downloads automáticos de Fotos, Vídeos, Áudio e Arquivos destacados." loading="lazy" width="1080" height="1970" /></a><figcaption class="type-small">Escolha as redes permitidas para cada tipo de mídia. Os valores mostrados são as configurações de um perfil. Selecione a imagem para ampliá-la.</figcaption></figure>

Abra **Configurações** e depois **Dados e armazenamento**.

- **Downloads automáticos**: para **Fotos**, **Áudio**, **Vídeos** e **Arquivos**, escolha quais redes são permitidas (**Wi-Fi**, **Dados móveis**, **Roaming** ou **Rede limitada**) e toque em **Concluído**. Um download só começa automaticamente se todas as regras que correspondem à sua conexão o permitirem. **Redefinir configurações de download** restaura o padrão de cada tipo de mídia.
- **Fila de downloads**: **Parar downloads automáticos** limpa os downloads automáticos em espera deste perfil, enquanto os downloads ativos e manuais continuam. **Reiniciar downloads automáticos** retoma a fila.
- **Mídia enviada**: **Qualidade da mídia** vale para novas fotos e mensagens de voz. Vídeos e arquivos de áudio nunca são recodificados. Os tamanhos de foto são **Baixa** (cerca de 150 KB), **Padrão** (cerca de 500 KB), **Alta** (cerca de 1,5 MB) e **Original** (resolução total, arquivos maiores).

## Liberar espaço neste dispositivo

<figure><a href="/docs/android/manage-storage.svg"><img src="/docs/android/manage-storage.svg" alt="Gerenciar armazenamento com 2,4 GB usados, divididos em anexos, mensagens e dados das conversas, espaço não usado do banco de dados, fotos de perfil e de grupo e arquivos temporários, depois as opções de Liberar espaço e Manter mídia definido como Para sempre." loading="lazy" width="360" height="930" /></a><figcaption class="type-small">Gerenciar armazenamento mostra o que este perfil usa neste dispositivo e onde liberar espaço. Os tamanhos exibidos são exemplos. Selecione a imagem para ampliá-la.</figcaption></figure>

Remover anexos os exclui somente deste dispositivo. As mensagens permanecem nas conversas, e você só pode baixar um anexo de novo enquanto a cópia do remetente ainda estiver disponível. Se ela tiver sumido, não é possível recuperá-lo.

Abra **Configurações**, depois **Dados e armazenamento** e então **Gerenciar armazenamento**. Ele mostra o que este perfil usa neste dispositivo, dividido em **Anexos**, **Mensagens e dados das conversas**, **Espaço não usado do banco de dados**, **Fotos de perfil e de grupo** e **Arquivos temporários**. Os arquivos temporários são compartilhados por todos os perfis do dispositivo.

Em **Liberar espaço**:

- **Maiores anexos**: escolha uma conversa, selecione os anexos, do maior para o menor, e toque em **Remover**. Um anexo compartilhado em mais de uma conversa conta em cada uma. Em uma conversa, **Remover todos os anexos** limpa todos os anexos dela.
- **Remover anexos antigos**: escolha **Mais de 1 semana**, **1 mês**, **3 meses**, **6 meses** ou **1 ano** e confirme. Isso vale para todas as conversas.
- **Limpar fotos e arquivos temporários**: libera espaço de cache. As fotos são baixadas de novo quando você precisar delas.

Em **Manter mídia**, escolha **30 dias**, **6 meses**, **1 ano** ou **Para sempre**. Os anexos que já passaram do prazo escolhido são removidos do dispositivo na hora. Os demais são removidos quando esse prazo termina. Baixar um anexo de novo o mantém pelo período completo.

## Relacionados

- [Mensagens](/docs/using/messages/android)
- [Mídia e downloads no iOS](/docs/using/media/ios)
