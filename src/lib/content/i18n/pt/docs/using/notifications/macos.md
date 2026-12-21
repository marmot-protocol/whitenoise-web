# Notificações

O White Noise para macOS mostra notificações de mensagens no Mac enquanto o app está aberto. Quando você fecha o White Noise, os avisos param porque o app não oferece notificações push. Abra as configurações e selecione **Notificações**.

O texto segue o [código-fonte revisado do White Noise para macOS](/docs/compatibility#macos).

## Permitir notificações

Se o macOS ainda não tiver pedido autorização, a página mostra **As notificações ainda não estão permitidas** e o botão **Permitir notificações**.

1. Clique em **Permitir notificações**.
2. Clique em **Permitir** no aviso do macOS.

Se a página mostrar **As notificações estão desativadas**, clique em **Abrir Ajustes do Sistema**, permita as notificações do White Noise e volte ao app.

## Ativar notificações de mensagens

Cada perfil tem sua própria configuração. Ative **Notificações locais** para receber as notificações desse perfil no Mac enquanto o White Noise estiver aberto.

Para continuar recebendo notificações depois de reiniciar o Mac, ative **Abrir o White Noise ao fazer login** em [Preferências](/docs/settings/macos#preferences).

## Escolher o que as notificações mostram

**Antes de escolher:** O macOS mostra o texto das notificações nos banners, guarda esse texto na Central de Notificações e pode exibi-lo na tela bloqueada.

Em **Pré-visualização**, escolha:

- **Mostrar pré-visualização da mensagem**: mostra o remetente, o nome do grupo e o texto da mensagem.
- **Apenas o remetente**: mostra quem enviou a mensagem, sem o texto.
- **Ocultar tudo**: mostra um aviso genérico, sem remetente ou texto.

<figure><a href="/docs/macos/notifications.svg"><img src="/docs/macos/notifications.svg" alt="Configurações de Notificações no White Noise para macOS mostrando Permitir notificações, Notificações locais e opções de Pré-visualização." loading="lazy" width="760" height="672" /></a><figcaption class="type-small">Configurações de Notificações mostrando status de permissão, Notificações locais e opções de Pré-visualização. Selecione a imagem para ampliar.</figcaption></figure>

## Agir a partir de uma notificação

As notificações de mensagens incluem **Responder** (digite o texto em **Mensagem** e clique em **Enviar**) e **Marcar como lida** para que você possa responder sem trazer o White Noise para o primeiro plano. Ambas as ações exigem desbloquear o Mac antes de serem executadas.

## Quando não há notificações

- A conversa que você está vendo.
- Conversas silenciadas. Para silenciar, clique com o botão direito na conversa da lista e escolha **Silenciar**, ou use **Silenciar** nas informações da conversa.
- Conversas arquivadas.
- Mensagens de um convite que você ainda não aceitou. O convite em si gera uma única notificação.

Quando as notificações são permitidas, o ícone do White Noise no Dock mostra a contagem de mensagens não lidas.

## Se as notificações não aparecerem

1. Confirme nos Ajustes do Sistema que as notificações do White Noise estão permitidas.
2. Verifique se a opção **Notificações locais** está ativada para o perfil atual.
3. Veja se a conversa está silenciada ou arquivada.
4. Mantenha o White Noise aberto. O app verifica se há mensagens quando você o abre.

## Veja também

- [Mensagens](/docs/using/messages/macos)
- [Configurações do macOS](/docs/settings/macos)
- [Problemas de notificações](/docs/troubleshooting/notifications)
