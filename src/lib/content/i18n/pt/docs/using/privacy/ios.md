# Configurações de privacidade e segurança

A maioria destes controles está em Configurações, em **Privacidade e segurança**.

## Segurança do app

- **Ocultar conteúdo sensível** oculta o conteúdo do app no seletor de apps e enquanto o iOS detecta gravação ou compartilhamento de tela. As capturas de tela comuns ainda são possíveis.
- **Exigir Face ID**, **Exigir Touch ID**, **Exigir Optic ID** ou **Exigir código** bloqueia o White Noise quando você sai dele. A chave tem o nome do método que o seu iPhone usa, e o código do seu iPhone serve de alternativa. Defina antes um código no iPhone, ou a chave fica indisponível.
- **Bloqueio automático** aparece quando o bloqueio está ativado e define quando o White Noise é bloqueado. Veja as [configurações do iOS](/docs/settings/ios#privacy--security) para conhecer os intervalos disponíveis.

<figure><a href="/docs/ios/privacy.svg"><img src="/docs/ios/privacy.svg" alt="Privacidade e segurança mostrando opções de Segurança do app, controles de Media &amp; External Content, Usuários bloqueados e Diagnóstico." loading="lazy" width="1206" height="2340" /></a><figcaption class="type-small">Privacidade e segurança controla Segurança do app, Media &amp; External Content, Usuários bloqueados e Diagnóstico. Nem Ocultar conteúdo sensível nem o bloqueio do app estão ativados neste exemplo. Selecione a imagem para ampliar.</figcaption></figure>

## Mídia e conteúdo externo

Carregar uma imagem, uma pré-visualização de link ou um GIF do servidor de outra pessoa pode revelar seu endereço IP a esse servidor. Em **Privacidade e segurança > Media & External Content** (mídia e conteúdo externo), escolha quem pode disparar o carregamento automático:

| Linha | O que ela controla |
|---|---|
| Chat Avatars (avatares nas conversas) | Fotos de perfil, e quando as fotos de perfil e de grupo aparecem sem um toque. Perfis bloqueados e convites não aceitos continuam ocultos. |
| Chat Attachments (anexos nas conversas) | De quem as fotos, os áudios, os vídeos e os arquivos seguem suas configurações de Download automático em **Data & Storage** (dados e armazenamento). |
| Link Previews (pré-visualizações de links) | De quem as pré-visualizações de links carregam automaticamente nas conversas. Uma pré-visualização compartilha seu endereço IP com o site do link e com quem hospeda a imagem. |
| Remote GIFs (GIFs remotos) | De quem os GIFs carregam automaticamente. Carregar um GIF compartilha com o GIPHY seu endereço IP e o GIF solicitado. |

Cada linha oferece **Desativado** (toque para carregar manualmente), **Contacts** (contatos: pessoas que você segue e conversas individuais aceitas) ou **Accepted Chats** (conversas aceitas: os contatos, mais todas as conversas e grupos aceitos). Os convites pendentes sempre aguardam um toque. Uma alteração vale na hora. **Reset to Defaults** (restaurar padrões) aparece depois que você altera uma linha e restaura as quatro. Se você tinha ativado ou desativado a configuração antiga de pré-visualização de links ou de GIFs remotos, essa escolha é mantida como **Accepted Chats** ou **Desativado**.

## Modo de Isolamento

Quando o Modo de Isolamento do iOS está ativado, o White Noise define o padrão das quatro linhas como **Desativado** e mostra acima delas o aviso **Lockdown Mode Is On** (Modo de Isolamento ativado). As linhas que você não alterou passam a carregar imagens, anexos, pré-visualizações de links e GIFs só quando você toca neles. Sem o Modo de Isolamento, o padrão é **Accepted Chats**.

Uma linha que você mesmo definiu mantém sua escolha com o Modo de Isolamento ativado ou desativado, então ativar o Modo de Isolamento não desfaz uma escolha que você fez antes. Enquanto o Modo de Isolamento estiver ativado, o botão de restaurar diz **Reset to Lockdown Mode Defaults** (restaurar os padrões do Modo de Isolamento). **Data & Storage** também informa que os downloads automáticos ficam desativados por padrão enquanto o Modo de Isolamento estiver ativado.

## Dispositivos vinculados

Todo dispositivo vinculado ao seu perfil pode ler e enviar mensagens como você. Aprove uma vinculação apenas se foi você quem a iniciou e o novo dispositivo está com você. O White Noise nunca entra em contato com você para pedir que vincule um dispositivo ou compare emojis. Se **Outra pessoa pode ter sua chave privada** aparecer na lista de conversas ou em **Configurações > Dispositivos**, revise **Logins para revisar** ali. Veja [Dispositivos](/docs/settings/ios#devices).

## Diagnóstico

Abra **Diagnóstico e melhorias** para escolher o que você compartilha, definir por quanto tempo os logs são mantidos ou limpar os logs de diagnóstico neste dispositivo. Até que uma escolha seja registrada, a janela **Ajude a melhorar o White Noise** aparece na lista de conversas. As duas opções começam desativadas, e o compartilhamento continua desativado se você tocar em **Concluído** sem alterá-las. Veja [Diagnósticos e logs locais do iOS](/docs/settings/ios/diagnostics).

## Usuários bloqueados

Bloquear oculta as mensagens de uma pessoa e impede que você envie mensagens a ela em conversas diretas. O histórico existente é mantido. **Usuários bloqueados** mostra apenas iniciais, então abrir essa tela não carrega as fotos de perfil das pessoas bloqueadas.

1. Abra **Usuários bloqueados** em **Privacidade e segurança**.
2. Deslize a linha da pessoa e toque em **Desbloquear**.
3. Confirme **Desbloquear este usuário?** com **Desbloquear usuário**.

Resultado esperado: as mensagens dela aparecem de novo e você pode enviar mensagens a ela.

## Notificações e pré-visualizações de links

- Em **Notificações**, o **Native Push** usa um sinal genérico de ativação para verificar novas mensagens. Os detalhes das mensagens ficam neste iPhone. Se você usar apenas **Notificações locais**, elas podem chegar somente quando o White Noise estiver ativo.
- As pré-visualizações de links mostram o título e a imagem de um link. Carregar uma pré-visualização revela seu endereço IP ao site do link e ao site que hospeda a imagem dele. Escolha de quem as pré-visualizações carregam em **Privacidade e segurança > Media & External Content**; veja [Mídia e conteúdo externo](#media-and-external-content).

## Seu perfil é público

Qualquer pessoa pode ver seu nome, sua foto e sua bio, inclusive quem usa outros apps na mesma rede. Um apelido funciona bem. As fotos podem continuar online depois que você as remover.

## Apagar dados do app

> **Aviso:** Apagar dados do app encerra a sessão de todos os perfis e remove permanentemente todos os dados do White Noise deste iPhone, incluindo chats, mídia, rascunhos, chaves e configurações. Isso é irreversível. Faça antes o backup da chave privada de cada perfil e confirme que cada backup foi salvo. As telas de login atuais exigem uma chave privada descriptografada, mostrada como `nsec` nestes guias. Antes de apagar, siga [Importação de backup criptografado](/docs/settings/identity#encrypted-backup-import). Mantenha a sessão de cada perfil aberta e verifique se um método confiável de descriptografia local recupera a chave `nsec` de cada perfil. Mantenha cada backup criptografado e a frase secreta dele à mão.

1. Em **Privacidade e segurança**, em **Dados do dispositivo**, toque em **Apagar dados do app**.
2. Digite as três palavras mostradas, exatamente como estão escritas.
3. Confirme.

Se você vir “A exclusão não foi concluída. Alguns dados podem permanecer”, mantenha essa mensagem na tela e anote os detalhes dela. Se a tela oferecer uma opção para tentar de novo ou recuperar os dados, use essa opção. Caso contrário, entre em contato com o suporte com os detalhes antes de tomar outras medidas, como excluir o app.

## Relacionados

- [Faça backup e recupere sua conta](/docs/using/recovery/ios)
