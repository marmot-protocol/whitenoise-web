# Configurações do Linux

Abra **Settings** (Configurações) na barra de navegação. A página inicial oferece tarefas e categorias; uma categoria pode ter várias páginas. Os caminhos abaixo usam os rótulos em inglês.

O texto segue o [código-fonte revisado do Linux](/docs/compatibility#linux). As capturas de tela mostram a `v2026.10.6-build.1` com dados sintéticos off-line. Os controles podem ser diferentes; a troca de mensagens entre clientes e a recuperação completa não foram verificadas.

<figure><a href="/docs/linux/settings-overview.svg"><img src="/docs/linux/settings-overview.svg" alt="Categorias de configurações do Linux, incluindo Appearance, General, Notifications, Keys and identity, Storage e Advanced." loading="lazy" width="1036" height="580" /></a><figcaption class="type-small">Escolha uma categoria de configurações e depois uma tarefa ou página. Selecione a imagem para ampliar.</figcaption></figure>

## Geral e aparência

### General > Startup

Escolha **Launch at login** (iniciar ao entrar), **Start minimized to tray** (iniciar minimizado na bandeja), **Close to tray** (fechar para a bandeja) e **Restore last selected chat on launch** (restaurar o último chat selecionado ao iniciar). Iniciar minimizado vale a partir da próxima inicialização. Fechar para a bandeja oculta a janela em vez de encerrar o app.

### General > Language

Defina **Interface language** (idioma da interface), **Time format** (formato da hora) e **Date format** (formato da data). Há inglês, italiano, alemão e japonês disponíveis.

### General > Messaging

Configure **One-tap reactions** (reações com um toque) e **Custom emoji** (emojis personalizados), incluindo a importação de conjuntos de emojis do Nostr. Ao visualizar ou importar um conjunto, o app contata os servidores que hospedam as imagens.

### Appearance > Theme

Navegue pelos temas **Dark** (escuro) e **Light** (claro). Passar o mouse mostra uma prévia de um tema; sair dele ou pressionar Escape restaura sua escolha salva. Clique para manter um tema.

### Appearance > Interface

Ajuste os controles de leitura e de conversa:

- **Interface zoom** (zoom da interface) e **Message text size** (tamanho do texto das mensagens).
- **Emoji style** (estilo de emoji) e **Scroll speed** (velocidade de rolagem).
- **Reduce motion** (reduzir movimento) e **Centred conversation** (conversa centralizada).
- **Message line limit** (limite de linhas da mensagem). Um limite de linhas igual a 0 mantém as mensagens expandidas.

### Appearance > Avatars

Altere a aparência dos avatares.

**Folders** (pastas) organiza os chats e suas regras automáticas de arquivamento. Veja [Mensagens](/docs/using/messages/linux) para os controles do dia a dia dos chats. Enter envia mensagens e Shift+Enter insere uma nova linha; estes guias não presumem que a preferência da tecla Enter do celular exista no Linux.

## Notificações

Abra **Settings > Notifications** (Configurações > Notificações):

- **Desktop notifications** (notificações da área de trabalho) avisa sobre novas mensagens fora da conversa que você está vendo no momento.
- **Play a sound** (tocar um som) controla o som das notificações.
- **Interface sounds** (sons da interface) toca tons curtos quando uma mensagem sai, chega ou falha ao ser enviada.
- **Show message preview** (mostrar prévia da mensagem) controla o corpo da notificação. Se você desativar a opção, o texto passa a ser **New message** (nova mensagem). O título da notificação continua visível.
- **Send test** (enviar teste) envia um teste com as escolhas atuais de som e de prévia, mesmo que Desktop notifications esteja desativado.

O app precisa continuar em execução e desbloqueado para receber mensagens. **Close to tray** o mantém em execução; bloquear fecha as conexões até você desbloquear. A exibição das notificações da área de trabalho também depende do serviço de notificações do seu Linux. Veja [Notificações](/docs/using/notifications/linux).

## Fala

**Speech > Dictation** (Fala > Ditado) contém os controles de fala para texto, e **Speech > Read aloud** (Fala > Ler em voz alta) contém os controles de leitura. A fala para texto processa o áudio localmente depois que você a ativa; os modelos de fala necessários podem precisar ser baixados. Veja [Fotos, arquivos e mensagens de voz](/docs/using/media/linux).

## Rede e identidade

**Network & relays > Relays** (Rede e relays > Relays) mostra a conectividade e suas listas publicadas de saída e de entrada. **Linked events** (eventos vinculados) define os relays de busca de eventos e o cliente web usado para abrir eventos do Nostr. São listas diferentes: os relays de busca de eventos não são as configurações de relays dos seus chats. Veja [Relays](/docs/settings/relays).

Os controles de **SOCKS5 proxy** (proxy SOCKS5) exigem **Save** (salvar) e a reinicialização do app. Use um endereço IP numérico e uma porta, não uma URL nem um nome de host. As credenciais, quando ativadas, são guardadas no cofre. Os nomes dos relays são resolvidos pelo proxy, mas as verificações dos hosts de mídia ainda usam o DNS local, e navegadores externos e outros apps não usam esta configuração.

**Keys & identity** (Chaves e identidade) tem três páginas:

- **Identity** (identidade): veja e copie sua **Public key (npub)** (chave pública).
- **Key packages** (pacotes de chaves): **Publish** (publicar), **Refresh** (atualizar) e **Rotate** (renovar) as chaves de convite. A renovação invalida o pacote atual; não é um backup da conta.
- **Security** (segurança): **Change vault password** (alterar a senha do cofre), além de **Export encrypted key (ncryptsec)** (exportar chave criptografada) e **Reveal private key (nsec)** (mostrar chave privada) para contas com chave local. As chaves privadas de identidades gerenciadas por assinadores remotos não podem ser reveladas nem exportadas aqui.

Leia [Fazer backup e recuperar sua conta](/docs/using/recovery/linux) antes de alterar senhas ou remover contas. A troca de conta e **Sign out** (sair) ficam nas telas de conta/perfil, e não em uma página de Chaves do perfil como no celular.

## Armazenamento

**Settings > Storage** (Configurações > Armazenamento) mostra **Cached attachments** (anexos em cache) e uma ação **Clear cache** (limpar cache), além de **Location** (local), **Create backup...** (criar backup), **Import...** (importar) e **Last backup** (último backup).

> **Antes de limpar ou importar:** Limpar o cache remove a cópia local dos anexos em cache. Importar um backup substitui as configurações salvas e outros arquivos incluídos. O backup de Storage não contém chaves de conta, o estado de criptografia dos grupos nem o histórico de mensagens, apesar do rótulo **Back up everything** (fazer backup de tudo) da linha. Mantenha um backup de identidade separado e leia antes o [guia de recuperação](/docs/using/recovery/linux).

Use **Location > Copy** (copiar) ou **Open folder** (abrir pasta) para encontrar o diretório de dados do app. O diretório de configurações é separado, então esse local não contém todos os arquivos do app.

## Avançado, agentes de IA e Sobre

**Advanced > Privacy** (Avançado > Privacidade) contém **Link previews** (prévias de links), **Location maps** (mapas de localização), **Open locations in** (abrir locais em), **Share usage and diagnostics** (compartilhar uso e diagnóstico) e **Trusted link sites** (sites de links confiáveis). **Advanced > Audit logs** (registros de auditoria) gerencia os arquivos de log gravados. O compartilhamento de diagnóstico e o registro de auditoria começam desativados. Veja [Controles de privacidade](/docs/using/privacy/linux) e [Diagnóstico e logs locais do Linux](/docs/settings/linux/diagnostics).

**Advanced > Developer > Developer mode** (modo de desenvolvedor) expõe **Debug** (depuração) e ferramentas técnicas de pacotes de chaves. Não é necessário para a troca de mensagens comum.

**AI agents** (agentes de IA) oferece prompts de configuração para conectores. Revise um prompt antes de copiá-lo para um agente que você executa e em que confia. Ele inclui o npub público da conta ativa, não a chave privada; o White Noise não instala o conector para você.

**About** (sobre) mostra a versão do app e as informações da sessão. Não presuma que os controles de atualização automática do Windows estejam disponíveis no Linux; use as instruções de versão/pacote do Linux para a sua instalação.
