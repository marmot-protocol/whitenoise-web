# Mídia e downloads

Envie arquivos, fotos, mensagens de voz, GIFs e figurinhas e escolha onde o Mac guarda os downloads.

O texto segue o [código-fonte revisado do White Noise para macOS](/docs/compatibility#macos).

## Enviar arquivos e fotos

Em uma conversa aberta, escolha uma destas formas:

- Clique em **Adicionar anexo**, selecione **Arquivos…** e escolha os arquivos.
- Arraste os arquivos para a conversa.
- Cole uma imagem no campo **Mensagem**.

Você pode anexar até 10 arquivos por mensagem. Se um arquivo exceder o tamanho permitido, o White Noise avisa e mostra o limite. Pressione Return para enviar.

## Abrir e salvar a mídia recebida

O White Noise pode baixar automaticamente a mídia recebida dentro do limite definido em **Tamanho máximo de download automático**, em Uso de dados. Na mídia que ainda não foi baixada, clique em **Baixar** para obter o arquivo. Se falhar, clique em **Tentar download novamente**.

**Antes de abrir um arquivo:** Apps, scripts e instaladores podem executar programas ou alterar configurações no Mac. Para esses arquivos, o White Noise pergunta se você quer abrir e oferece **Abrir mesmo assim**. Só abra arquivos que você estava esperando e que vieram de alguém de confiança.

- Clique em uma foto para vê-la. Use **Imagem anterior** e **Próxima imagem** para percorrer as fotos da conversa, ou **Salvar como…** para guardar uma cópia.
- Clique em um arquivo para abri-lo. Quando um download termina, um aviso oferece **Mostrar no Finder**.

Para ver as mídias e os arquivos compartilhados em uma conversa, abra as informações com Control + Command + I e clique em **Ver mídia compartilhada**. Há abas para **Mídia** e **Arquivos**.

## Mensagens de voz

Clique em **Mensagem de voz** ao lado do campo **Mensagem** para gravar. Clique em **Concluir gravação**, ouça a gravação se quiser e clique em **Enviar**. Para descartar a gravação, use **Excluir gravação**.

Em uma mensagem de voz recebida, use **Velocidade de reprodução** para ouvir mais rápido. Quando uma mensagem de voz termina, o White Noise reproduz automaticamente a próxima mensagem de voz consecutiva na conversa. Clique em **Transcrever** para gerar o texto neste Mac. Na primeira vez, talvez você precise clicar em **Baixar modelo de fala**. Use **Mostrar transcrição** e **Ocultar transcrição** para mostrar ou ocultar o texto.

## GIFs

As versões DMG diretas incluem a pesquisa de GIFs. Se você compilar a partir do código-fonte, a pesquisa de GIFs requer uma chave de API do GIPHY na etapa opcional de configuração das [instruções de compilação para Mac](https://github.com/marmot-protocol/whitenoise-mac/blob/master/README.md#building-and-running).

**Antes de pesquisar:** Seus termos de busca e seu endereço IP são enviados ao GIPHY. Abrir um GIF recebido também faz uma requisição ao GIPHY.

Escolha **Adicionar anexo > GIFs**, use **Buscar no GIPHY** e clique em um GIF para enviá-lo. Os GIFs recebidos mostram **Carregar GIF** até você clicar neles, a menos que você ative o carregamento automático em [Configurações de privacidade e segurança](/docs/using/privacy/macos#remote-content).

## Figurinhas

**Antes de adicionar um pacote:** Os pacotes de figurinhas são públicos e o White Noise não os revisa. Os pacotes que você instala são listados publicamente nos seus relays. As figurinhas são carregadas dos servidores escolhidos pelo autor de cada pacote, e esses servidores podem ver seu endereço IP.

1. Escolha **Adicionar anexo > Figurinhas**. Se não houver pacotes instalados, clique em **Explorar pacotes de figurinhas**.
2. Em **Pacotes de figurinhas**, selecione um pacote em **Descobrir** e clique em **Adicionar**, ou cole um link de pacote do Sonar ou um naddr em **Adicionar por link** e clique em **Abrir link**.
3. Clique em uma figurinha para enviá-la.

Os pacotes instalados aparecem em **Instalados**. **Remover** desinstala um pacote e **Copiar link** copia o link para outras pessoas adicionarem o pacote. Se você receber uma figurinha de um pacote que não instalou, ela mostra **Clique para carregar a figurinha** quando o carregamento automático está desativado.

## Emojis personalizados

Escolha **Adicionar anexo > Emojis personalizados** para usar conjuntos de emojis. Em **Conjuntos de emojis**, instale um conjunto em **Descobrir**, em **Da sua lista de emojis** ou cole o endereço em **Adicionar por link**. **Remover** tira os emojis do conjunto da sua lista de seleção. As mensagens em que você já os usou mantêm os emojis.

## Local dos downloads e armazenamento

Essas configurações se aplicam ao perfil atual. Abra as configurações e selecione **Uso de dados**.

- **Salvar downloads em** mostra a pasta. Clique em **Alterar pasta…** para escolher outra pasta ou ative **Sempre perguntar onde salvar**.
- **Limite de armazenamento de downloads**, **Manter espaço livre** e **Tamanho máximo de download automático** controlam quanto o White Noise guarda. Se o armazenamento ficar cheio, os downloads são pausados e os arquivos existentes são mantidos.
- **Gerenciar armazenamento** lista os **Maiores anexos**. Você pode usar **Remover anexos antigos** ou, em uma conversa específica, **Remover todos os anexos…**. Os anexos removidos continuam nas mensagens e você pode baixá-los de novo enquanto estiverem disponíveis.
- **Cache de mídia** guarda cópias criptografadas dos anexos neste Mac. **Limpar cache…** apaga essas cópias e mantém as contas, mensagens, rascunhos e configurações. Os caches de mídia compartilhada e de pré-visualizações de links criptografadas também são limpos quando você sai, desvincula ou remove uma conta.

<figure><a href="/docs/macos/data-usage.svg"><img src="/docs/macos/data-usage.svg" alt="Configurações de Uso de dados no White Noise para macOS mostrando pasta de downloads, limites de armazenamento, Gerenciar armazenamento e Cache de mídia." loading="lazy" width="760" height="672" /></a><figcaption class="type-small">Uso de dados controla pastas de downloads, limites de armazenamento, Gerenciar armazenamento e o Cache de mídia criptografado. Selecione a imagem para ampliar.</figcaption></figure>

## Veja também

- [Mensagens](/docs/using/messages/macos)
- [Configurações de privacidade e segurança](/docs/using/privacy/macos)
- [Configurações do macOS](/docs/settings/macos)
