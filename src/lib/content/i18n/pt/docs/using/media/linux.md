# Fotos, arquivos e mensagens de voz

Como enviar e abrir anexos e mensagens de voz no White Noise para Windows e Linux.

As instruções seguem a versão `v2026.11.27-build.2` (veja [compatibilidade](/docs/compatibility#linux-and-windows)) e se aplicam ao Windows e ao Linux, salvo quando indicado. As capturas mostram o aplicativo para Linux na versão `v2026.10.6-build.1`, com dados fictícios e sem conexão. A troca de mensagens entre clientes diferentes e a recuperação completa não foram verificadas.

## Enviar fotos ou arquivos

1. Abra a conversa e clique no clipe de papel no campo de mensagem.
2. Escolha um ou mais arquivos no seletor de arquivos.
3. Revise os anexos preparados acima do campo de mensagem. Clique no controle de remoção de um anexo se você escolheu o arquivo errado.
4. Pressione Enter para enviar. Você pode enviar anexos sem adicionar texto.

Você também pode colar uma imagem ou arquivos copiados no campo de mensagem com Ctrl+V. Se o formato for compatível, o arquivo ou a imagem será incluído no rascunho como anexo.

O Marmot criptografa os anexos das conversas. Já as fotos de perfil são publicadas e ficam visíveis para qualquer pessoa. Veja [Seu perfil](/docs/using/profiles/linux).

<figure><a href="/docs/linux/composer.svg"><img src="/docs/linux/composer.svg" alt="Campo de mensagem com o rascunho fictício Os esquilos pegaram emprestada a pauta da reunião, além dos controles de anexo e microfone." loading="lazy" width="692" height="107" /></a><figcaption class="type-small">Rascunho fictício no campo de mensagem em uma versão anterior. O clipe adiciona anexos e o microfone inicia a gravação. Nenhuma mensagem foi enviada. Selecione a imagem para ampliar.</figcaption></figure>

## Gravar uma mensagem de voz

O botão do microfone começa a gravar com o dispositivo de entrada padrão do sistema. No aplicativo para computador, basta um clique. No celular, é preciso manter o botão pressionado.

1. Clique no microfone no campo de mensagem.
2. Aguarde **Starting microphone…** dar lugar ao contador **Recording**. Depois, observe o contador e o indicador do nível de entrada enquanto fala.
3. Clique em **Send** (Enviar) ou pressione Enter para parar e enviar a gravação como um anexo WAV.
4. Para descartá-la, clique em **Cancel** (Cancelar) ou pressione Escape.

**Send** envia a gravação imediatamente, sem prévia no rascunho. Se o White Noise não conseguir acessar o microfone, confira o dispositivo de entrada e a permissão de acesso nas configurações do sistema e tente novamente. No Windows, confira se **Permitir que aplicativos da área de trabalho acessem seu microfone** está ativado em **Privacidade e segurança > Microfone** (**Privacidade > Microfone** no Windows 10).

## Reproduzir e visualizar anexos

As imagens podem aparecer como álbuns, enquanto vídeo e áudio têm controles de reprodução na conversa. Abra um anexo para usar a prévia dele. As prévias compatíveis incluem PDFs, arquivos compactados, arquivos de código-fonte com destaque de sintaxe e modelos STL, OBJ, FBX e GLB.

Os blocos e prévias de PDF oferecem **Fullscreen** (Tela cheia). Ele preenche a janela do app, não a área de trabalho. Use os controles de página para percorrer o documento; **Exit fullscreen** (Sair da tela cheia) volta à prévia, e Escape a fecha.

As prévias de GLB mostram cenas estáticas que você pode girar e ampliar, além de um inspetor. Animações e alguns recursos avançados ou comprimidos dos modelos não são compatíveis. O visualizador não busca recursos externos do modelo. O arquivo original pode conter recursos que não são exibidos na prévia.

Um tipo de arquivo sem suporte ainda pode ser salvo. Uma prévia não garante que um arquivo seja seguro para executar em outro programa.

No Linux, aplicativos webxdc (`.xdc`) funcionam em um visualizador separado. No Windows, eles aparecem como cartões e não são executados. Os outros anexos funcionam da mesma forma que no Linux.

## Salvar um arquivo fora do White Noise

> Um anexo salvo é uma cópia legível fora do armazenamento criptografado da conversa. Outros programas e qualquer pessoa com acesso ao destino podem conseguir lê-lo. As mensagens temporárias e a exclusão posterior não removem essa cópia.

Clique em **Save** (Salvar) na prévia de um anexo, ou clique com o botão direito na mensagem e escolha **Save** seguido do nome do arquivo do anexo. Escolha um destino na caixa de diálogo de salvamento.

O controle **Files** (Arquivos) do cabeçalho da conversa abre o navegador de arquivos da conversa. As configurações do grupo também mostram a mídia compartilhada. Essas visualizações ajudam a encontrar um anexo sem percorrer a conversa manualmente.

## Transcrever áudio ou ditar um rascunho

1. Abra **Settings > Language & speech** e encontre **Speech to text**.
2. Ative-o e selecione um **Transcription model** (Modelo de transcrição) para baixar. Aguarde até ele ficar disponível.
3. Em um anexo de áudio, use **Transcribe** (Transcrever) para converter fala em texto localmente.

Os anexos M4A usam o cartão de áudio e seu controle Transcribe, inclusive arquivos que outro cliente identifica como `video/mp4`. O download de modelos exige conexão com a rede; o reconhecimento de fala em si roda no seu dispositivo.

Quando a conversão de fala em texto está ativa, aparece **Dictate** no campo de mensagem. A função transforma sua fala em texto no rascunho, sem enviar a mensagem. Revise o texto antes de enviá-lo. Para enviar sua voz, siga as etapas de gravação pelo microfone acima.

## Links de imagem e privacidade

> As prévias automáticas de links contatam hosts externos, que podem ver seu endereço IP. Um link para uma imagem não é o mesmo que um anexo criptografado enviado pela conversa.

Links diretos para JPG, PNG, GIF e WebP podem mostrar um cartão com a imagem na conversa. Para impedir novas solicitações automáticas de prévia, desative **Link previews** em **Settings > Connection**. Isso não interrompe os downloads de anexos das conversas.

Links de mapas também podem mostrar cartões com a localização. O primeiro cartão pede permissão antes de carregar dados de mapa. Leia a solicitação antes de permitir requisições externas. Receber um cartão de mapa não compartilha sua localização. Para enviar uma localização, use **Send location** em **More tools**, no campo de mensagem. Veja [Controles de privacidade](/docs/using/privacy/linux#locations).

## Se um arquivo não chegar ou não abrir

Clique na imagem com falha ou no aviso para tentar novamente o download da mídia. Para uma mensagem de saída marcada como **Failed**, escolha **Retry**. Confira a conexão e leia a mensagem de status antes de enviar outra cópia.

Para problemas recorrentes de download, veja [Diagnóstico e logs locais](/docs/settings/linux/diagnostics). Evite incluir anexos privados ou o texto descriptografado de mensagens em um relatório de erro público.

## Relacionados

- [Mensagens](/docs/using/messages/linux)
- [Controles de privacidade](/docs/using/privacy/linux)
- [Configurações para Linux e Windows](/docs/settings/linux)
