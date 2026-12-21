# Configurações para Linux e Windows

Abra **Settings** na barra de navegação. As páginas de configurações são agrupadas por categoria. Use **Search settings** para encontrar uma opção pelo nome. Os caminhos abaixo usam os nomes em inglês que aparecem no aplicativo.

As instruções seguem a versão `v2026.11.27-build.2` (veja [compatibilidade](/docs/compatibility#linux-and-windows)) e se aplicam ao Windows e ao Linux, salvo quando indicado. As capturas mostram o aplicativo para Linux na versão `v2026.10.6-build.1`, com dados fictícios e sem conexão. A troca de mensagens entre clientes diferentes e a recuperação completa não foram verificadas.

<figure><a href="/docs/linux/settings-overview.svg"><img src="/docs/linux/settings-overview.svg" alt="Categorias das configurações em uma versão anterior, incluindo Appearance, General, Notifications, Keys and identity, Storage e Advanced." loading="lazy" width="1036" height="580" /></a><figcaption class="type-small">Configurações em uma versão anterior. Na versão atual, as categorias se chamam Account &amp; devices, Appearance, Notifications, Chats, Language &amp; speech, Privacy &amp; storage, Connection, Advanced e Help &amp; about. Selecione a imagem para ampliar.</figcaption></figure>

<a id="linux-settings"></a>
<a id="network-and-identity"></a>

## Conta e dispositivos

- **Profile & devices**: **Edit profile** e **Linked devices**. Veja [Seu perfil](/docs/using/profiles/linux).
- **Keys & identity**: copie ou mostre sua **Public key (npub)**.
- **Device vault**: **Change vault password** e, para contas com chave local, **Export encrypted key (ncryptsec)**.
- **Key packages**: use **Publish** e **Refresh** para publicar e atualizar as chaves de convite que permitem que outras pessoas adicionem você às conversas.
- **Security actions**: **Rotate key package now** invalida o pacote de chaves atual e envia um novo. Essa ação não é um backup da conta. **Reveal secret key (nsec)** mostra a chave secreta de uma conta local.

Esta tela não mostra nem exporta chaves secretas de assinadores remotos. Leia [Faça backup e recupere sua conta](/docs/using/recovery/linux) antes de mudar senhas, vincular dispositivos ou remover contas. No seu perfil, você pode trocar de conta ou usar **Sign out** e **Sign out and wipe**.

<a id="general-and-appearance"></a>
<a id="appearance--theme"></a>
<a id="appearance--interface"></a>
<a id="appearance--avatars"></a>

## Aparência

- **Theme**: escolha **System**, **Light**, **Dark** ou **Browse themes**. Passe o cursor sobre um tema para ver a prévia. Afaste o cursor ou pressione Esc para voltar ao tema salvo.
- **Text & size**: **Message text size** e **Interface zoom**.
- **Accent color** define a cor de destaque.
- **Interface**: **Hand-drawn filter**, **Theme font**, **Emoji style** e **Scroll speed**.
- **Layout**: **Center the conversation**, **Message line limit** e formatos das fotos de perfil. **Never** mantém as mensagens expandidas.
- **Sharing**: **Share this theme** envia um tema personalizado para uma conversa.
- **Accessibility**: **Reduce motion** e **Increase contrast**.

## Notificações

Em **Desktop alerts**, você encontra **Desktop notifications**, **Desktop alert sound**, **Message previews** e **Send a test notification**. Os controles de som, prévia e teste exigem que **Desktop notifications** esteja ativado. Em **In-app sounds**, você encontra **Message tones**. Veja [Notificações](/docs/using/notifications/linux).

<a id="general--messaging"></a>

## Conversas

- **Customize composer** permite escolher os atalhos que aparecem ao lado do seu rascunho.
- **Quick reactions** permite configurar até 16 **One-tap reactions**.
- **Custom emoji** gerencia os emojis enviados e oferece **Browse emoji sets**. Ao visualizar ou importar conjuntos, o aplicativo se conecta aos servidores das imagens.
- **GM button** define o que o botão GM envia.
- **Folders** organiza as conversas e as regras para adicioná-las automaticamente às pastas. Veja [Mensagens](/docs/using/messages/linux).

Pressione Enter para enviar uma mensagem ou Shift+Enter para inserir uma nova linha.

<a id="general--language"></a>
<a id="speech"></a>

## Idioma e fala

- **Language and formats**: **Interface language**, **Time format** e **Date format**. O texto do aplicativo está disponível em inglês, italiano, alemão, japonês e coreano.
- **Message translation** traduz as mensagens recebidas no seu dispositivo após um download de cerca de 2,5 GB. Ativar **Enable local translation** aceita os termos e a política de usos proibidos do Gemma. A opção está disponível apenas nas versões nativas para Linux, como AppImage e Flatpak. No Windows e nos tarballs portáteis, a página mostra **Message translation is available in native Linux builds.**
- **On this device**: **Speech to text** e **Read aloud**. Ativar **Speech to text** adiciona **Transcription model**, e ativar **Read aloud** adiciona **Speech model**. Cada recurso funciona no seu dispositivo depois que você baixa o modelo correspondente nele. Veja [Fotos, arquivos e mensagens de voz](/docs/using/media/linux).

<a id="storage"></a>

## Privacidade e armazenamento

- **Disappearing messages**: **Default disappearing messages** define a duração das mensagens nas novas conversas que você cria na conta atual. As conversas existentes mantêm suas durações.
- **Usage reporting**: **Share usage and diagnostics** vem desativado. Veja [Diagnóstico](/docs/settings/linux/diagnostics).
- **Media cache**: **Cached attachments** com **Clear cache**.
- **Data folder**: **Location** com **Copy** e **Open folder**. No Windows, a pasta é `%LOCALAPPDATA%\whitenoise`.
- **Encrypted backups**: **Back up local data**, **Import a backup** e **Last backup**.

> **Antes de limpar o cache ou importar um backup:** limpar o cache apaga os anexos em cache no dispositivo. Importar um backup substitui configurações, rascunhos, emojis personalizados e temas neste dispositivo. Os backups não incluem chaves de contas, o estado de criptografia dos grupos ou o histórico de mensagens. Mantenha um backup separado da identidade e leia primeiro o [guia de recuperação](/docs/using/recovery/linux).

No Linux, a pasta de dados pode conter apenas parte dos arquivos do aplicativo. As configurações podem estar em uma pasta separada.

## Conexão

**Relay status** mostra o estado da conexão. **Published outbox relays** e **Published inbox relays** são suas listas de relays publicadas. Use **Republish relay lists** para publicá-las novamente. Os **Event fetch relays** são usados para abrir eventos Nostr vinculados e não são os relays das suas conversas. Veja [Relays](/docs/settings/relays).

Esta página também inclui **Link previews**, **Trusted link sites**, **Location maps**, **Open locations in**, **Open events in** e **Open git patches in**. Veja [Controles de privacidade](/docs/using/privacy/linux).

**SOCKS5 proxy**: ative **Use a SOCKS5 proxy**, digite um endereço IP numérico e uma porta, escolha **Save** e reinicie o White Noise. **Use username and password** guarda as credenciais no cofre. Os nomes dos relays são resolvidos pelo proxy, enquanto a verificação de servidores de mídia ainda utiliza o DNS local. Navegadores externos e outros aplicativos não usam essa opção. No Windows, a verificação de atualizações também não a usa. No Linux, o AppImage deixa de verificar atualizações enquanto houver um proxy configurado.

<a id="general--startup"></a>
<a id="advanced-ai-agents-and-about"></a>

## Avançado

- **Audit logs** grava arquivos de auditoria dos grupos neste dispositivo e vem desativado. Veja [Diagnóstico](/docs/settings/linux/diagnostics).
- **Graphics**: **Renderer**. Se a janela não for exibida corretamente, experimente OpenGL ou CPU e reinicie o White Noise.
- **Startup**: **Launch at login**, **Start minimized to tray**, **Close to tray** e **Restore last selected chat on launch**. Iniciar minimizado tem efeito na próxima vez que você abrir o aplicativo. Com **Close to tray**, fechar a janela mantém o White Noise em execução na área de notificação.
- **AI agents** oferece instruções para configurar conectores de agentes. Leia as instruções antes de colá-las em um agente que você executa e em que confia. Elas incluem o npub público da conta ativa e não incluem a chave secreta. O White Noise não instala o conector para você.
- **Developer**: **Developer mode** adiciona **Debug** e **KP inspector**. O modo não é necessário para trocar mensagens.

No Windows, **Launch at login** adiciona uma entrada `WhiteNoise` aos programas de inicialização da sua conta de usuário. Se mover a pasta portátil, desative e reative a opção para atualizar o caminho.

## Ajuda e informações

- **Support**: **Reach out to support** abre uma conversa privada com o suporte do White Noise. **Keyboard shortcuts** lista os atalhos de teclado.
- **Troubleshooting** aponta para instruções sobre problemas comuns.
- Versão do aplicativo e **Updates**. No Windows e no AppImage, **Updates** mostra o estado das atualizações e oferece **Check now**. O AppImage também inclui **Automatically download updates**. Os outros pacotes para Linux não exibem controles de atualização. Veja [Mantenha o White Noise atualizado](/docs/get-started/install/linux#keep-white-noise-up-to-date).
