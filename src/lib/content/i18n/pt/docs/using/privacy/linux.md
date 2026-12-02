# Controles de privacidade

Os controles de privacidade do Linux abrangem o cofre do dispositivo, as notificações, as requisições de rede e o bloqueio local de contatos. Os chats criptografados não tornam privadas as informações públicas do perfil, os arquivos baixados nem todas as configurações do app.

O texto segue a [fonte revisada do Linux](/docs/compatibility#linux). As capturas de tela mostram `v2026.10.6-build.1` com dados sintéticos offline. Os controles podem variar; a troca de mensagens entre clientes diferentes e a recuperação completa não foram verificadas.

## Bloquear o cofre do dispositivo

Escolha **Lock now** (Bloquear agora) na barra de status, ou pressione **Ctrl+P** e escolha-o na paleta de comandos. Bloquear fecha as conexões do runtime, remove a chave do cofre da sessão, limpa o estado da sessão e volta à tela da senha sem fechar a janela. Digite a senha do cofre e escolha **Unlock** (Desbloquear) para reconectar.

Uma conta com assinador remoto se desconecta quando você bloqueia o cofre ou reinicia o app sem sair da conta. A chave privada da identidade continua no assinador; o cofre do dispositivo guarda a sessão do cliente salva e as chaves locais.

**Close to tray** (Fechar para a bandeja) apenas oculta a janela. Não é um bloqueio do cofre. Estes guias não comprovam um controle de bloqueio automático por inatividade, de desbloqueio biométrico ou de bloqueio de capturas de tela no Linux. Use também o bloqueio de tela do seu desktop quando sair do computador.

Mantenha a senha do cofre em segurança. Não existe recuperação de senha que preserve os segredos criptografados. Leia [Faça backup e recupere sua conta](/docs/using/recovery/linux) antes de trocar de dispositivo ou de usar uma redefinição que apaga os dados.

## Entender o que fica armazenado localmente

O cofre protege os segredos da conta e uma chave usada para os armazenamentos locais criptografados, como a fila de envio e o cache de mídia. Não é uma criptografia da pasta inteira. O cliente revisado grava as configurações, incluindo rascunhos, apelidos privados e estado de bloqueio, em um arquivo JSON de configurações separado; os IDs das mensagens ocultas também são armazenados à parte. Não presuma que esses arquivos estejam protegidos pela senha do cofre.

Os arquivos que você salva ou exporta deliberadamente também ficam fora dessa proteção. Proteja sua conta de usuário do Linux e o armazenamento, e revise os backups antes de compartilhá-los. **Settings > Storage > Location** (Configurações > Armazenamento > Local) mostra a pasta de dados do app, não todos os arquivos de configuração separados.

## Limitar as requisições automáticas de links

Abra **Settings > Advanced > Privacy** (Configurações > Avançado > Privacidade) e desative **Link previews** (Prévias de links) se não quiser que os links das mensagens sejam buscados automaticamente. Vem ativado por padrão. Os servidores que hospedam as prévias podem ver seu endereço IP, e desativar a opção impede novas solicitações automáticas. As solicitações anteriores já foram enviadas. Ela não impede o download de anexos.

Abrir um link de mensagem pode mostrar **Open this link?** (Abrir este link?) com o site e a URL completa antes de entregá-lo ao seu navegador. Confira os dois antes de escolher **Open** (Abrir). Selecionar **Always open links to this site** (Sempre abrir links deste site) dispensa a confirmação futura para esse site exato. Remova um site em **Trusted link sites** (Sites de links confiáveis) ou use **Forget all** (Esquecer tudo) e depois **Confirm forget all** (Confirmar esquecer tudo) para restaurar a confirmação para a lista.

A confirmação ao abrir links não impede as requisições automáticas de prévia. Desative as prévias separadamente se esse for o seu objetivo.

<figure><a href="/docs/linux/privacy.svg"><img src="/docs/linux/privacy.svg" alt="Aba Privacy mostrando Link previews ativado e Share usage and diagnostics desativado." loading="lazy" width="1036" height="356" /></a><figcaption class="type-small">As prévias de links e o compartilhamento de diagnósticos são controles separados. Os servidores que hospedam as prévias podem receber seu endereço IP. Selecione a imagem para ampliar.</figcaption></figure>

## Cartões de localização

O primeiro cartão de localização pergunta antes de carregar os dados do mapa. **Advanced > Privacy > Location maps** (Avançado > Privacidade > Mapas de localização) altera essa escolha depois. Os blocos do mapa vêm do OpenStreetMap, e o Nominatim recebe coordenadas arredondadas para três casas decimais para obter os nomes dos lugares. Desativar Link previews também oculta esses cartões.

**Open locations in** (Abrir localizações em) escolhe OpenStreetMap, Apple Maps, Kagi Maps ou Google Maps para o link externo do cartão. Abrir esse link envia a localização ao site escolhido; o cartão em si continua usando o OpenStreetMap. O app para Linux revisado exibe as localizações recebidas, mas não compartilha sua localização atual.

## Prévias de notificações

Abra **Settings > Notifications** e desative **Show message preview** (Mostrar prévia da mensagem) para substituir o corpo por **New message** (Nova mensagem). O título da notificação ainda é repassado ao desktop, então este não é um modo de notificação anônima. Desative **Desktop notifications** (Notificações da área de trabalho) se essa exposição não for adequada e revise também as configurações de notificação e de tela de bloqueio do seu desktop.

Remetentes bloqueados e conversas silenciadas não disparam as notificações comuns de nova mensagem. Veja [Notificações](/docs/using/notifications/linux) para as outras condições.

## Bloquear um contato

1. Abra a página de contato/perfil da pessoa.
2. Escolha **Block** (Bloquear), leia **Block this contact?** (Bloquear este contato?) e confirme com **Block**.

O bloqueio é local. O app não publica nada. As mensagens da pessoa continuam no histórico, ocultas até você selecionar Show (Mostrar). A conversa direta com a pessoa fica sem o campo de digitação. Você pode escolher **Unblock** (Desbloquear) na página dela ou no chat direto para voltar a enviar mensagens. Isso não remove a pessoa dos grupos compartilhados nem apaga cópias das mensagens em outros dispositivos.

O Linux não oferece nestes controles o fluxo **Block and Report** (Bloquear e denunciar) do celular. Veja [Contatos](/docs/using/contacts/linux) para encontrar uma pessoa e gerenciar seus rótulos locais.

## Limites do proxy e dos diagnósticos

**Network & relays** (Rede e relays) tem **Use a SOCKS5 proxy** (Usar um proxy SOCKS5). Salve as alterações e reinicie para aplicá-las. Os nomes dos relays são resolvidos pelo proxy, mas as verificações dos hosts de mídia ainda usam o DNS local. Navegadores externos e outros apps não usam essa configuração. Não trate a chave como uma garantia de anonimato em todo o dispositivo.

**Share usage and diagnostics** (Compartilhar uso e diagnósticos) e **Audit logs** (Logs de auditoria) são controles opcionais separados, ambos inicialmente desativados. As métricas podem incluir um identificador de instalação, detalhes do app e do dispositivo e rótulos de relays, e o coletor delas recebe seu endereço IP. Os logs de auditoria contêm atividade de diagnóstico e identificadores com hash. Estes guias não informam por quanto tempo os servidores retêm os dados do Linux nem como o sistema de auditoria os transmite; veja [Diagnósticos e logs locais do Linux](/docs/settings/linux/diagnostics) antes de ativar ou compartilhar logs.

Seu perfil Nostr e sua foto de perfil são públicos. Use um nome e uma foto que você se sinta à vontade para publicar; os anexos dos chats criptografados seguem um caminho diferente. Veja [Seu perfil](/docs/using/profiles/linux) e a [política de privacidade](/privacy).
