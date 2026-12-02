# Configurações de privacidade e segurança

A maioria destes controles está em Configurações, em **Privacidade e segurança**.

## Segurança do app

- **Ocultar conteúdo sensível** oculta o conteúdo do app no seletor de apps e enquanto o iOS detecta gravação ou compartilhamento de tela. As capturas de tela comuns ainda são possíveis.
- **Exigir Face ID**, **Exigir Touch ID**, **Exigir Optic ID** ou **Exigir código** bloqueia o White Noise quando você sai dele. A chave tem o nome do método que o seu iPhone usa, e o código do seu iPhone serve de alternativa. Defina antes um código no iPhone, ou a chave fica indisponível.
- **Bloqueio automático** aparece quando o bloqueio está ativado e define quando o White Noise é bloqueado. Veja as [configurações do iOS](/docs/settings/ios#privacy--security) para conhecer os intervalos disponíveis.

<figure><a href="/docs/ios/privacy.svg"><img src="/docs/ios/privacy.svg" alt="Privacidade e segurança com Ocultar conteúdo sensível e Exigir Face ID desativados, além de diagnóstico e Apagar dados do app." loading="lazy" width="1206" height="2160" /></a><figcaption class="type-small">Nem Ocultar conteúdo sensível nem o bloqueio do app estão ativados neste exemplo. Selecione a imagem para ampliar.</figcaption></figure>

## Diagnóstico

Abra **Diagnóstico e melhorias** para escolher o que você compartilha, definir por quanto tempo os logs são mantidos ou limpar os logs de diagnóstico neste dispositivo. Até que uma escolha seja registrada, a janela **Ajude a melhorar o White Noise** aparece na lista de conversas. As duas opções começam desativadas, e o compartilhamento continua desativado se você tocar em **Concluído** sem alterá-las. Veja [Diagnósticos e logs locais do iOS](/docs/settings/ios/diagnostics).

## Usuários bloqueados

Bloquear oculta as mensagens de uma pessoa e impede que você envie mensagens a ela em chats diretos. O histórico existente é mantido.

1. Abra **Usuários bloqueados** em **Privacidade e segurança**.
2. Deslize a linha da pessoa e toque em **Desbloquear**.
3. Confirme **Desbloquear este usuário?** com **Desbloquear usuário**.

Resultado esperado: as mensagens dela aparecem de novo e você pode enviar mensagens a ela.

## Notificações e prévias de links

- Em **Notificações**, o **Native Push** usa um sinal genérico de ativação para verificar novas mensagens. Os detalhes das mensagens ficam neste iPhone. Se você usar apenas **Notificações locais**, elas podem chegar somente quando o White Noise estiver ativo.
- Em **Aparência**, as prévias de links mostram o título e a imagem de um link. Carregar uma prévia revela seu endereço IP ao site do link e ao site que hospeda a imagem dele.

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
