# Fotos, arquivos e mensagens de voz

Anexe arquivos, grave áudio e abra a mídia recebida no White Noise para Linux.

O texto segue o [código-fonte Linux revisado](/docs/compatibility#linux). As capturas de tela mostram `v2026.10.6-build.1` com dados sintéticos offline. Os controles podem variar; a troca de mensagens entre clientes diferentes e a recuperação completa não foram verificadas.

## Enviar fotos ou arquivos

1. Abra a conversa e clique no clipe de papel no campo de mensagem.
2. Escolha um ou mais arquivos no seletor de arquivos.
3. Revise os anexos preparados acima do campo de mensagem. Clique no controle de remoção de um anexo se você escolheu o arquivo errado.
4. Pressione Enter para enviar. Você pode enviar anexos sem adicionar texto.

Você também pode colar uma imagem copiada ou arquivos copiados no campo de mensagem com Ctrl+V. Uma imagem ou um arquivo compatível da área de transferência vira um anexo preparado, em vez de texto colado.

O Marmot criptografa os anexos das conversas. As fotos de perfil são publicadas e ficam visíveis para qualquer pessoa. Veja [Seu perfil](/docs/using/profiles/linux).

<figure><a href="/docs/linux/composer.svg"><img src="/docs/linux/composer.svg" alt="Campo de mensagem contendo o rascunho fictício The squirrels borrowed the meeting agenda, com controles de anexo e de microfone." loading="lazy" width="692" height="107" /></a><figcaption class="type-small">Um rascunho fictício no campo de mensagem real. O clipe de papel adiciona anexos; o microfone inicia a gravação. Nada foi enviado. Selecione a imagem para ampliá-la.</figcaption></figure>

## Gravar uma mensagem de voz

O botão de microfone inicia a gravação com o dispositivo de entrada padrão do seu sistema. Ao contrário dos controles de segurar para gravar do celular, no Linux a gravação começa com um clique.

1. Clique no microfone no campo de mensagem.
2. Observe o cronômetro de **Recording** (Gravando) e o medidor de nível de entrada enquanto fala.
3. Clique em **Send** (Enviar) ou pressione Enter para parar e enviar a gravação como um anexo WAV.
4. Para descartá-la, clique em **Cancel** (Cancelar) ou pressione Escape.

**Send** envia a gravação; ele não coloca uma prévia no rascunho para revisão. Se o White Noise não conseguir abrir o microfone, verifique o dispositivo de entrada e o acesso ao microfone nas configurações da sua área de trabalho e tente de novo.

## Reproduzir e visualizar anexos

As imagens podem aparecer como álbuns, enquanto vídeo e áudio têm controles de reprodução na conversa. Abra um anexo para usar a prévia dele. As prévias compatíveis incluem PDFs, arquivos compactados, arquivos de código-fonte com destaque de sintaxe e modelos STL, OBJ, FBX e GLB.

Os blocos e prévias de PDF oferecem **Fullscreen** (Tela cheia). Ele preenche a janela do app, não a área de trabalho. Use os controles de página para percorrer o documento; **Exit fullscreen** (Sair da tela cheia) volta à prévia, e Escape a fecha.

As prévias de GLB mostram cenas estáticas. Você pode girar a câmera, ajustar o zoom e abrir o inspetor. Animações e alguns recursos compactados ou avançados de modelos não são compatíveis, e o visualizador não busca os recursos externos de um modelo. Um arquivo que abre sem esses recursos não significa que o original não os tenha.

Um tipo de arquivo sem suporte ainda pode ser salvo. Uma prévia não garante que um arquivo seja seguro para executar em outro programa.

## Salvar um arquivo fora do White Noise

> Um anexo salvo é uma cópia legível fora do armazenamento criptografado da conversa. Outros programas e qualquer pessoa com acesso ao destino podem conseguir lê-lo. As mensagens temporárias e a exclusão posterior não removem essa cópia.

Clique em **Save** (Salvar) na prévia de um anexo, ou clique com o botão direito na mensagem e escolha **Save** seguido do nome do arquivo do anexo. Escolha um destino na caixa de diálogo de salvamento.

O controle **Files** (Arquivos) do cabeçalho da conversa abre o navegador de arquivos da conversa. As configurações do grupo também mostram a mídia compartilhada. Essas visualizações ajudam a encontrar um anexo sem percorrer a conversa manualmente.

## Transcrever áudio ou ditar um rascunho

1. Abra Settings (Configurações) e encontre **Speech to text** (Fala para texto).
2. Ative-o e selecione um **Transcription model** (Modelo de transcrição) para baixar. Aguarde até ele ficar disponível.
3. Em um anexo de áudio, use **Transcribe** (Transcrever) para converter fala em texto localmente.

Os anexos M4A usam o cartão de áudio e seu controle Transcribe, inclusive arquivos que outro cliente identifica como `video/mp4`. O download de modelos exige conexão com a rede; o reconhecimento de fala em si roda no seu dispositivo.

Quando fala para texto está ativado, **Dictate** (Ditar) aparece no campo de mensagem. Ele produz texto de rascunho em vez de enviar uma gravação de voz. Revise esse texto antes de enviá-lo. Para enviar a sua própria voz, use as etapas de gravação com microfone acima.

## Links de imagem e privacidade

> As prévias automáticas de links contatam hosts externos, que podem ver seu endereço IP. Um link para uma imagem não é o mesmo que um anexo criptografado enviado pela conversa.

Links diretos JPG, PNG, GIF e WebP podem mostrar cartões de imagem embutidos. Para interromper novas requisições automáticas de prévia, desative **Link previews** (Prévias de links) em **Settings > Advanced > Privacy** (Configurações > Avançado > Privacidade). Isso não interrompe o download de anexos da conversa.

Links de mapa também podem mostrar cartões de localização. O primeiro cartão pergunta antes de carregar os dados do mapa; revise esse aviso antes de permitir requisições externas. Receber um cartão de mapa não faz o app para Linux compartilhar sua própria localização. Veja [Controles de privacidade](/docs/using/privacy/linux).

## Se um arquivo não chegar ou não abrir

Se o download de uma imagem ou de outra mídia falhar, clique na imagem ou no aviso para tentar de novo. Em uma linha de envio com **failed · tap to retry** (falhou · toque para tentar de novo), clique nela para tentar reenviar. Verifique a conexão e leia a mensagem de status antes de enviar outra cópia.

Em caso de problemas repetidos de download, veja [Diagnósticos e logs locais do Linux](/docs/settings/linux/diagnostics). Evite incluir anexos privados ou texto descriptografado de mensagens em um relatório de bug público.

## Relacionados

- [Mensagens](/docs/using/messages/linux)
- [Controles de privacidade](/docs/using/privacy/linux)
- [Configurações do Linux](/docs/settings/linux)
