# Notificações

Gerencie as notificações do computador, os sons e as prévias de mensagens no White Noise para Windows e Linux.

As instruções seguem a versão `v2026.11.27-build.2` (veja [compatibilidade](/docs/compatibility#linux-and-windows)) e se aplicam ao Windows e ao Linux, salvo quando indicado. As capturas mostram o aplicativo para Linux na versão `v2026.10.6-build.1`, com dados fictícios e sem conexão. A troca de mensagens entre clientes diferentes e a recuperação completa não foram verificadas.

## Escolher o que aparece na sua área de trabalho

> As notificações da área de trabalho são mostradas fora da conversa criptografada. A central de notificações ou a tela de bloqueio do seu computador pode expô-las. Desativar as prévias das mensagens oculta o texto da mensagem, não o título da notificação.

1. Abra **Settings > Notifications** (Configurações > Notificações).
2. Em **Desktop alerts**, use **Desktop notifications** para ativar ou desativar os alertas de mensagens.
3. Use **Desktop alert sound** para configurar o som das notificações.
4. Desative **Message previews** para mostrar **New message** no lugar do texto da mensagem.
5. Escolha **Send test** ao lado de **Send a test notification** para conferir as opções de som e prévia escolhidas.

Os controles de som, prévia e teste só funcionam com **Desktop notifications** ativado. Em uma instalação nova, notificações, sons e prévias começam ativados. Confira essas opções antes de usar o White Noise em uma tela compartilhada.

**Message tones**, em **In-app sounds**, controla separadamente os sons curtos para mensagens enviadas, recebidas ou com falha de envio. Desative essa opção se quiser silenciar esses sons também.

No Windows, o alerta aparece como uma notificação de um ícone temporário do White Noise na área de notificação. O som do alerta é o som de sistema Asterisco. No Linux, o serviço de notificações do ambiente de trabalho recebe os alertas.

<figure><a href="/docs/linux/notifications.svg"><img src="/docs/linux/notifications.svg" alt="Controles de notificações do computador, sons e prévia de mensagens, com o botão Send test em uma versão anterior." loading="lazy" width="1110" height="442" /></a><figcaption class="type-small">Configurações de notificações em uma versão anterior. A versão atual as agrupa em Desktop alerts e In-app sounds. Selecione a imagem para ampliar.</figcaption></figure>

## Silenciar uma conversa

1. Clique com o botão direito na linha da conversa na lista de conversas.
2. Escolha **Mute** (Silenciar).
3. Para restaurar os alertas depois, clique com o botão direito na linha e escolha **Unmute** (Reativar som).

Silenciar altera sua preferência local, não a participação no grupo nem as configurações das outras pessoas. É diferente de desativar as notificações da área de trabalho para o app inteiro.

O sino no cabeçalho da conversa abre a caixa de **Mentions**. Para silenciar a conversa ou reativar as notificações, use Mute ou Unmute no menu da lista de conversas.

## Entender quando um alerta é enviado

Uma mensagem que chega pode gerar uma notificação enquanto você vê outra conversa ou quando o aplicativo está em segundo plano. O White Noise não exibe uma notificação quando a janela está em foco e a conversa já está aberta.

Conversas silenciadas, suas próprias mensagens e mensagens de pessoas bloqueadas não geram alertas. Edições, reações, exclusões e avisos do sistema não geram alertas de novas mensagens. Contas conectadas podem receber mensagens em segundo plano enquanto você usa outra conta.

As notificações exigem que o White Noise esteja em execução e que a conta esteja conectada. **Lock now** interrompe o envio e o recebimento de mensagens até você digitar a senha do cofre novamente. Não há um serviço push que emita alertas enquanto o aplicativo estiver fechado.

## Se alertas ou sons estiverem faltando

1. Confira se **Desktop notifications** está ativado e escolha **Send test**. No Linux, o aplicativo informa se o serviço de notificações aceitou o teste. No Windows, ele pede que você confira se o alerta de teste apareceu.
2. Confira as configurações de notificações, o modo Não Perturbe ou Foco e a saída de áudio do sistema. Essas opções podem ocultar ou silenciar alertas mesmo quando o White Noise os solicita.
3. Confira se a conversa não está silenciada.
4. Para testar com uma mensagem real, saia da conversa ou mude o foco para outra janela. Uma mensagem que chega na conversa aberta e em foco é silenciosa de propósito.
5. Se a mensagem ainda não chegou, confira o estado da conexão e do assinador, além das opções de notificação.

Se o problema continuar, consulte [Diagnóstico e logs locais](/docs/settings/linux/diagnostics). Antes de compartilhar logs, remova o conteúdo de mensagens e os detalhes da conta que você quer manter em sigilo.

## Relacionados

- [Configurações para Linux e Windows](/docs/settings/linux)
- [Grupos](/docs/using/groups/linux)
- [Controles de privacidade](/docs/using/privacy/linux)
