# Notificações

Controle os alertas da área de trabalho, os sons e as prévias de mensagens no White Noise para Linux.

O texto segue a [fonte revisada do Linux](/docs/compatibility#linux). As capturas de tela mostram `v2026.10.6-build.1` com dados sintéticos offline. Os controles podem variar; a troca de mensagens entre clientes diferentes e a recuperação completa não foram verificadas.

## Escolher o que aparece na sua área de trabalho

> As notificações da área de trabalho são mostradas fora da conversa criptografada. A central de notificações ou a tela de bloqueio do seu desktop pode expô-las. Desativar as prévias das mensagens oculta o texto da mensagem, não o título da notificação.

1. Abra **Settings > Notifications** (Configurações > Notificações).
2. Em **Incoming messages** (Mensagens recebidas), ajuste **Desktop notifications** (Notificações da área de trabalho) para ativar ou desativar os alertas de mensagens.
3. Ajuste **Play a sound** (Tocar um som) para o áudio das notificações.
4. Desative **Show message preview** (Mostrar prévia da mensagem) se quiser que o corpo diga **New message** (Nova mensagem) em vez de exibir o texto da mensagem.
5. Use **Send test** (Enviar teste) em **Send a test notification** (Enviar uma notificação de teste) para verificar as opções atuais de som e prévia.

O botão de teste envia um alerta mesmo quando Desktop notifications está desativado, para que você possa conferir um alerta antes de ativar as notificações. As prévias das mensagens e os sons das notificações começam ativados em uma configuração nova; revise-os antes de usar o White Noise em uma tela compartilhada.

**Interface sounds** (Sons da interface) é uma chave separada para tons curtos quando uma mensagem sai, chega ou falha ao ser enviada. Desative-a também se quiser silenciar esses sons do app.

<figure><a href="/docs/linux/notifications.svg"><img src="/docs/linux/notifications.svg" alt="Chaves de notificação da área de trabalho, som e prévia de mensagem com o botão Send test." loading="lazy" width="1110" height="442" /></a><figcaption class="type-small">Os alertas da área de trabalho, os sons das notificações, os sons da interface e as prévias das mensagens têm chaves separadas. Selecione a imagem para ampliar.</figcaption></figure>

## Silenciar uma conversa

1. Clique com o botão direito na linha da conversa na lista de chats.
2. Escolha **Mute** (Silenciar).
3. Para restaurar os alertas depois, clique com o botão direito na linha e escolha **Unmute** (Reativar som).

Silenciar altera sua preferência local, não a participação no grupo nem as configurações das outras pessoas. É diferente de desativar as notificações da área de trabalho para o app inteiro.

O sino no cabeçalho de uma conversa abre a caixa de menções dela; ele não é a chave de silenciar. Use o menu da lista de chats para Mute e Unmute.

## Entender quando um alerta é enviado

Uma mensagem recebida pode notificar quando você está vendo outro chat ou o app está em segundo plano. O White Noise suprime o alerta quando a janela dele está em foco e você já está vendo aquela conversa.

Chats silenciados, suas próprias mensagens e mensagens de pessoas que você bloqueou não geram alertas de área de trabalho para mensagens recebidas. Edições, reações, exclusões e avisos do sistema não geram alertas de nova mensagem. As contas conectadas podem receber mensagens em segundo plano mesmo quando você está usando outra conta.

Os alertas da área de trabalho exigem que o app e a conexão da conta estejam em execução. Bloquear o White Noise fecha o ambiente de mensagens dele até você desbloquear; este não é um serviço de notificações push como o dos celulares, que funciona independentemente do app.

## Se alertas ou sons estiverem faltando

1. Clique em **Send test**. Ele verifica a exibição na área de trabalho e as opções atuais de prévia e som sem exigir uma nova mensagem.
2. Verifique as configurações de notificação do seu desktop, o modo Não perturbe e a saída de áudio. A política do desktop pode ocultar ou silenciar um alerta mesmo quando o White Noise solicita um.
3. Verifique se a conversa não está silenciada e se Desktop notifications está ativado.
4. Para testar com uma mensagem real, saia da conversa ou mude o foco para outra janela. Uma mensagem que chega na conversa aberta e em foco é silenciosa de propósito.
5. Se a própria mensagem não chegou, verifique o estado da conexão e do assinador, e não apenas as chaves de notificação.

Se o problema continuar, use [Diagnósticos e logs locais do Linux](/docs/settings/linux/diagnostics). Remova o conteúdo das mensagens e os dados da conta que você não quer divulgar antes de compartilhar os logs.

## Relacionados

- [Configurações do Linux](/docs/settings/linux)
- [Grupos](/docs/using/groups/linux)
- [Controles de privacidade](/docs/using/privacy/linux)
