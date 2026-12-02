# Instalar e configurar o White Noise

O White Noise para iOS funciona no iOS 18 ou posterior. Depois de instalá-lo, você pode criar um perfil novo ou entrar com uma identidade Nostr que já tenha.

## Obter o app

1. Acesse [Download](/download) e siga a opção para iOS listada nessa página.
2. Abra o White Noise. Na primeira vez, a tela de boas-vindas traz links para os Termos de Serviço e a Política de Uso Aceitável. Leia-os e toque em **Concordar e continuar** para aceitá-los.

**Resultado esperado:** a tela de boas-vindas mostra **Cadastrar-se** e **Entrar**.

<figure><a href="/docs/ios/welcome.svg"><img src="/docs/ios/welcome.svg" alt="Boas-vindas ao White Noise com Concordar e continuar." loading="lazy" width="1206" height="1620" /></a><figcaption class="type-small">Leia os termos indicados antes de escolher Concordar e continuar. Selecione a imagem para ampliar.</figcaption></figure>

## Criar um perfil novo

**Antes de se cadastrar, saiba que seu perfil é público.** Qualquer pessoa pode ver seu nome e sua foto junto com sua bio, inclusive quem usa outros apps na mesma rede. As fotos podem continuar online mesmo depois que você as remover, então considere um apelido e uma imagem que você se sinta à vontade para compartilhar.

1. Toque em **Cadastrar-se** na tela de boas-vindas para abrir o formulário de perfil.
2. Mantenha o **Nome** sugerido ou digite o seu. O texto em **Sobre** e uma foto são opcionais.
3. Toque em **Cadastrar-se** para criar seu perfil.

<figure><a href="/docs/ios/sign-up.svg"><img src="/docs/ios/sign-up.svg" alt="Formulário de cadastro com o nome fictício Emerald Flounder e o campo Sobre em branco." loading="lazy" width="1206" height="2340" /></a><figcaption class="type-small">Um apelido é suficiente. O botão Cadastrar-se exige um nome. Seu nome, sua foto e sua bio são públicos. Selecione a imagem para ampliar.</figcaption></figure>

Se o salvamento do progresso do seu cadastro falhar, libere espaço de armazenamento no dispositivo e tente de novo. Se a restauração de um cadastro inacabado falhar, toque em **Tentar novamente** ou **Descartar rascunho**. Descartar remove apenas o formulário de cadastro salvo deste dispositivo e mantém suas contas, junto com tudo o que já foi enviado ou publicado.

## Entrar com uma identidade existente

Para um backup criptografado, siga primeiro [Importação de backup criptografado](/docs/settings/identity#encrypted-backup-import).

Sua chave pública (npub) é o endereço que você compartilha com as pessoas, e sua chave privada (nsec) permite que você entre na conta. Mantenha seu nsec em segredo, pois qualquer pessoa que o tenha pode agir como você.

**Antes de aprovar qualquer lista de relays:** ao salvar uma lista de relays, ela passa a ser a sua lista pública e substitui a anterior. Isso remove as entradas que você deixar de fora, então confira cada endereço antes de aprová-la.

1. Toque em **Entrar** na tela de boas-vindas para abrir o formulário da chave privada.
2. Digite sua **Chave privada**, que começa com nsec. Você também pode escanear um código QR que a contenha.
3. Toque em **Entrar** e aguarde enquanto o White Noise prepara sua conta.

<figure><a href="/docs/ios/sign-in.svg"><img src="/docs/ios/sign-in.svg" alt="Painel Entrar com um campo de chave privada vazio e o controle de escaneamento de QR." loading="lazy" width="1158" height="780" /></a><figcaption class="type-small">O campo da chave privada está em branco neste exemplo. Nunca compartilhe uma captura de tela que contenha sua chave privada. Selecione a imagem para ampliar.</figcaption></figure>

Depois que você entrar, uma lista **Preparando tudo para conversar** verifica seu perfil, as pessoas que você segue, os relays, a caixa de entrada de mensagens, as conversas neste dispositivo e as mensagens seguras. Toque em **Revisar e continuar** em qualquer item que precise da sua atenção e confira cada proposta antes de aprová-la. Quando tudo estiver pronto, toque em **Abrir conversas**.

**Seu perfil.** Se o White Noise não encontrar nenhum perfil, ou encontrar um que precise da sua revisão, ele mostra um formulário **Seu perfil**. Toque em **Salvar** para publicá-lo ou em **Agora não** para pular. Se a etapa falhar, toque em **Tentar novamente**. Quando não for possível continuar, **Cancelar início de sessão** também aparece aqui.

**Relés.** Os relays da caixa de entrada recebem convites para novos chats e grupos. Se o White Noise não encontrar uma lista de relays utilizável, ele oferece relays padrão ou uma busca em um relay que você já usou com este perfil. A busca apenas lê desse relay. Se você escolher **Substituir por relays padrão**, o app pede sua confirmação. Se você já tem uma lista de relays da caixa de entrada, os relays padrão substituem essa lista e os relays que você deixar de fora param de receber seus convites. Você pode conferir a alteração antes da publicação.

**Conversas neste dispositivo.** Cada início de sessão tem seu próprio histórico de conversas. As conversas em outro app ou em outro dispositivo ficam lá e não aparecem aqui. Quando alguém inicia um novo chat com você, ele pode chegar em qualquer um dos apps. Toque em **Continuar** para aceitar isso, ou em **Continuar mesmo assim** se o White Noise encontrou chaves de mensagens de outro app ou não conseguiu verificar.

A configuração pode parar em alguns pontos:

- **Uma etapa precisa de outra olhada:** toque em **Verificar novamente** para repetir as verificações, ou em **Revisar e continuar** para corrigir o item mostrado.
- **A configuração para com um erro:** toque em **Tentar novamente**.
- **Este início de sessão não pode continuar:** toque em **Cancelar início de sessão** e confirme. Depois você entra de novo; as alterações já publicadas são mantidas.
- **Sua chave é rejeitada:** verifique se há caracteres faltando ou sobrando.
- **Um código escaneado contém algo diferente de uma chave privada:** toque em **Tentar novamente** e escaneie o código certo.

## Recuperar uma configuração inacabada

O White Noise oferece duas opções de recuperação. As duas reparam apenas a configuração, e o histórico de conversas anterior continua sem ser restaurado com qualquer uma delas.

- **Recuperar identidade** aparece quando um início de sessão anterior parou antes de a configuração terminar. Ele remove essa configuração incompleta deste dispositivo e depois tenta o início de sessão de novo. Um KeyPackage da tentativa que falhou pode continuar publicado nos relays.
- **Recuperar configuração** aparece na tela **Recuperação do início de sessão** quando o White Noise não consegue restaurar a configuração de início de sessão salva de um perfil. Ele faz o logout do perfil e redefine sua configuração, então você precisa entrar de novo por conta própria com a chave privada. Nada muda nos relays. A mesma tela tem **Remover perfil deste dispositivo**, que exclui a chave salva e as conversas locais desse perfil.

Depois que você sai normalmente, o fluxo de boas-vindas lista o perfil em **Pronto para iniciar sessão**. O botão **Entrar** dele ainda pede a chave privada do perfil. Toque em **Iniciar sessão com outra conta** para usar uma chave diferente.

Para mais ajuda, veja [Problemas de acesso](/docs/troubleshooting/access) ou siga [Relatar um problema](/docs/troubleshooting/report-problem) se o problema continuar. Quando a configuração estiver completa, continue em [Enviar uma mensagem](/docs/get-started/first-message/ios).
