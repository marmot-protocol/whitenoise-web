# Controles de privacidade

Os controles de privacidade do White Noise para Windows e Linux cobrem o cofre do dispositivo, as notificações, as solicitações de rede e o bloqueio local de contatos. As conversas criptografadas protegem o conteúdo das mensagens. Seu perfil público, arquivos baixados e algumas configurações do aplicativo ficam fora dessa proteção.

As instruções seguem a versão `v2026.11.27-build.2` (veja [compatibilidade](/docs/compatibility#linux-and-windows)) e se aplicam ao Windows e ao Linux, salvo quando indicado. As capturas mostram o aplicativo para Linux na versão `v2026.10.6-build.1`, com dados fictícios e sem conexão. A troca de mensagens entre clientes diferentes e a recuperação completa não foram verificadas.

## Bloquear o cofre do dispositivo

Escolha **Lock now** na barra de status ou no menu da lista de conversas. Você também pode pressionar **Ctrl+P** e escolher essa opção na lista de comandos. O bloqueio encerra as conexões do aplicativo e limpa da memória a chave do cofre e o estado da sessão. A janela continua aberta na tela de senha. Digite a senha do cofre para se reconectar.

Uma conta com assinador remoto se desconecta ao bloquear ou reiniciar o White Noise. A chave privada da identidade permanece no assinador. O cofre do dispositivo guarda as chaves de sessão do cliente e as chaves locais.

**Close to tray** só oculta a janela. O cofre continua aberto. Estes guias não cobrem bloqueio automático por inatividade, login biométrico ou bloqueio de capturas de tela. Bloqueie também a tela do computador quando se afastar.

Guarde a senha do cofre em segurança. Se esquecê-la, para voltar a usar o aplicativo no dispositivo você precisará apagar o cofre e os segredos criptografados. Leia [Faça backup e recupere sua conta](/docs/using/recovery/linux) antes de trocar de dispositivo ou redefinir os dados.

## Entender o que fica armazenado localmente

O cofre protege os segredos da conta e uma chave usada por armazenamentos locais criptografados, como a fila de envios e o cache de mídia. A criptografia cobre esses armazenamentos, não a pasta inteira. O White Noise guarda as configurações, incluindo rascunhos, apelidos privados e o estado de bloqueio, em um arquivo separado. Os identificadores de mensagens ocultas também ficam separados. A senha do cofre não protege esses arquivos.

Os arquivos que você salva ou exporta ficam fora dessa proteção também. Proteja a conta e o armazenamento do computador e confira os backups antes de compartilhá-los. **Settings > Privacy & storage > Data folder** mostra a pasta de dados do aplicativo. No Linux, alguns arquivos de configuração podem estar em outro local.

No Windows, a pasta de dados é `%LOCALAPPDATA%\whitenoise` tanto para o instalador como para o ZIP portátil. Desinstalar o White Noise ou executar o instalador novamente apaga o conteúdo dessa pasta. Leia primeiro o aviso em [Instalar e configurar o White Noise](/docs/get-started/install/linux#windows).

## Limitar as requisições automáticas de links

Abra **Settings > Connection** e desative **Link previews** se não quiser que os links das mensagens sejam acessados automaticamente para criar prévias. A opção vem ativada. Os servidores que fornecem as prévias podem ver seu endereço IP. Desativar a opção interrompe apenas as novas solicitações automáticas de prévia. Ela não afeta solicitações anteriores nem downloads de anexos.

Abrir um link de mensagem pode mostrar **Open this link?** (Abrir este link?) com o site e a URL completa antes de entregá-lo ao seu navegador. Confira os dois antes de escolher **Open** (Abrir). Selecionar **Always open links to this site** (Sempre abrir links deste site) dispensa a confirmação futura para esse site exato. Remova um site em **Trusted link sites** (Sites de links confiáveis) ou use **Forget all** (Esquecer tudo) e depois **Confirm forget all** (Confirmar esquecer tudo) para restaurar a confirmação para a lista.

A confirmação de abertura de links ainda permite solicitações automáticas de prévia. Desative também a opção de prévias para interrompê-las.

<figure><a href="/docs/linux/privacy.svg"><img src="/docs/linux/privacy.svg" alt="Aba de privacidade em uma versão anterior, com Link previews ativado e Share usage and diagnostics desativado." loading="lazy" width="1036" height="356" /></a><figcaption class="type-small">Prévias de links e compartilhamento de diagnóstico em uma versão anterior. Na versão atual, Link previews fica em Settings &gt; Connection e o compartilhamento de diagnóstico em Settings &gt; Privacy &amp; storage. Selecione a imagem para ampliar.</figcaption></figure>

<a id="location-cards"></a>

## Localizações

O primeiro cartão de localização pede permissão para carregar dados do mapa. **Settings > Connection > Location maps** permite mudar essa opção depois. As imagens dos mapas vêm do OpenStreetMap, que vê seu endereço IP e a área visualizada. O Nominatim recebe a localização arredondada para cerca de 100 m para buscar nomes de lugares. Desativar **Link previews** também oculta esses cartões.

**Open locations in** permite escolher entre OpenStreetMap, Apple Maps, Kagi Maps e Google Maps para o link externo do cartão. Abrir o link envia a localização ao site escolhido. O cartão continua a usar o OpenStreetMap.

**Send location**, em **More tools** no campo de mensagem, envia para a conversa um ponto que você marca no mapa. O aplicativo só envia quando você escolhe **Send location**. No Linux, **Use current location** pede sua localização ao sistema. No Windows, o aplicativo informa que não conseguiu obter a localização. Marque o ponto no mapa manualmente.

## Prévias de notificações

Abra **Settings > Notifications** e desative **Message previews** para trocar o conteúdo da notificação por **New message**. O título da notificação ainda é enviado ao computador. Se quiser ocultar essa informação também, desative **Desktop notifications** e confira as configurações de notificações e da tela de bloqueio do sistema.

Remetentes bloqueados e conversas silenciadas não geram alertas. Veja as demais condições em [Notificações](/docs/using/notifications/linux).

## Bloquear um contato

1. Abra a página de contato da pessoa.
2. Escolha **Block** (Bloquear), leia **Block this contact?** (Bloquear este contato?) e confirme com **Block**.

O bloqueio é local e não é publicado. As mensagens da pessoa ficam ocultas até você mostrá-las e o campo de mensagem deixa de aparecer na conversa direta. O histórico é mantido. Escolha **Unblock** na página de contato ou na conversa direta para voltar a trocar mensagens. A pessoa continua nos grupos em comum e as cópias das mensagens continuam nos outros dispositivos.

A opção de bloquear e denunciar dos aplicativos móveis não está disponível no aplicativo para computador. Consulte [Contatos](/docs/using/contacts/linux) para localizar uma pessoa e gerenciar as informações locais dos contatos.

## Limites do proxy e dos diagnósticos

Em **Settings > Connection > SOCKS5 proxy**, use **Use a SOCKS5 proxy**. Salve as alterações e reinicie o aplicativo para aplicá-las. Os nomes dos relays são resolvidos pelo proxy, enquanto a verificação de servidores de mídia ainda utiliza o DNS local. Navegadores externos, outros aplicativos e as verificações de atualização no Windows não passam pelo proxy; portanto, a opção vale apenas para as conexões de relay e do aplicativo do White Noise.

**Share usage and diagnostics** e **Audit logs** são opções separadas e vêm desativadas. As métricas podem incluir um identificador da instalação, detalhes sobre o aplicativo e o dispositivo e rótulos dos relays. O serviço de coleta recebe seu endereço IP. Os logs de auditoria incluem atividade de diagnóstico e hashes de identificadores. A retenção no servidor e a forma como os logs são enviados ao serviço de coleta não foram verificadas. Consulte [Diagnóstico e logs locais](/docs/settings/linux/diagnostics) antes de ativar as opções ou compartilhar logs.

Seu perfil Nostr e sua foto de perfil são públicos. Use um nome e uma foto que você se sinta à vontade para publicar; os anexos dos chats criptografados seguem um caminho diferente. Veja [Seu perfil](/docs/using/profiles/linux) e a [política de privacidade](/privacy).
