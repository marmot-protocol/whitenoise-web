# Instalar e configurar o White Noise

O White Noise para macOS funciona em um Mac com Apple silicon e macOS 15.6 ou posterior. Crie um perfil ou entre com uma identidade Nostr que você já tem.

O texto segue o [código-fonte revisado do White Noise para macOS](/docs/compatibility#macos). As capturas de tela mostram uma compilação local de `v2026.12.21` (build 34) com perfis sintéticos.

## Obter o app

1. Baixe a imagem de disco notarizada (`White-Noise-macOS-arm64.dmg`) em [Download](/download) ou no [GitHub Releases](https://github.com/marmot-protocol/whitenoise-mac/releases/latest).
2. Abra o arquivo `.dmg` e arraste o **White Noise** para a pasta **Aplicativos**.
3. Abra o **White Noise** em **Aplicativos**. As compilações DMG diretas verificam se há atualizações automaticamente, e você pode verificar manualmente em **White Noise > Buscar Atualizações…**.

Se preferir compilar o app por conta própria, siga as [instruções de compilação no GitHub](https://github.com/marmot-protocol/whitenoise-mac/blob/master/README.md#building-and-running). Você precisa do Xcode com o conjunto de ferramentas do Swift 6 e de uma conexão à internet para a primeira compilação.

> **Antes de compilar a partir do código-fonte:** Ao executar o projeto pelo Xcode, você compila um app de desenvolvimento chamado **White Noise Dev**. Ele guarda os dados separados dos dados do White Noise normal. Perfis e conversas que você cria em um app ficam nele. Se for testar o login com uma identidade real, faça antes um backup da chave privada.

**Resultado esperado:** O White Noise abre na tela de boas-vindas com **Entrar** e **Cadastrar**.

<figure><a href="/docs/macos/welcome.svg"><img src="/docs/macos/welcome.svg" alt="Tela de boas-vindas do White Noise para macOS com os botões Entrar e Cadastrar." loading="lazy" width="480" height="680" /></a><figcaption class="type-small">A tela de boas-vindas no macOS com Entrar e Cadastrar. Selecione a imagem para ampliar.</figcaption></figure>

## Criar um perfil

**Seu perfil é público.** Qualquer pessoa pode ver seu nome, foto e descrição, inclusive quem usa outros apps na mesma rede. Você pode usar um apelido como nome. As fotos podem continuar na internet mesmo depois que você as remove do perfil.

1. Clique em **Cadastrar** na tela de boas-vindas.
2. Em **Crie seu perfil**, preencha **Nome**. O campo **Sobre** e a foto são opcionais.
3. Para adicionar uma foto, clique em **Adicionar foto** e escolha **Escolher arquivo…** ou **Encontrar imagem na web…**. A busca na internet envia seus termos de busca ao Openverse. A imagem que você escolher é copiada para um servidor público de mídia antes de aparecer no perfil.
4. Clique em **Criar perfil**.

Se você sair antes de concluir, o White Noise pergunta **Descartar este perfil?**. Clique em **Descartar** para apagar o que digitou ou em **Cancelar** para continuar editando.

<figure><a href="/docs/macos/sign-up.svg"><img src="/docs/macos/sign-up.svg" alt="Tela Crie seu perfil no White Noise para macOS mostrando Nome, Sobre, Adicionar foto, o aviso de visibilidade pública e Criar perfil." loading="lazy" width="480" height="680" /></a><figcaption class="type-small">Crie seu perfil com um nome sintético e um texto em Sobre. Selecione a imagem para ampliar.</figcaption></figure>

## Entrar com uma chave privada

Sua chave pública (`npub`) é o endereço que você compartilha com outras pessoas. Para entrar, use sua chave privada (`nsec`). Qualquer pessoa que tenha seu `nsec` pode usar seu perfil. Se perder a chave, o White Noise não pode recuperá-la.

1. Clique em **Entrar** na tela de boas-vindas.
2. Cole a chave em **Chave privada**. Ela começa com `nsec`.
3. Clique em **Entrar**.

Se o White Noise mostrar **Essa chave privada não é válida. Verifique-a e tente novamente.**, confira se você copiou toda a chave. A tela de login aceita um `nsec`, e não um backup criptografado `ncryptsec1`; veja [Importação de backup criptografado](/docs/settings/identity#encrypted-backup-import).

<figure><a href="/docs/macos/sign-in.svg"><img src="/docs/macos/sign-in.svg" alt="Tela Entrar no White Noise para macOS com o campo Chave privada vazio e o botão Usar um assinador remoto." loading="lazy" width="480" height="680" /></a><figcaption class="type-small">Entrar aceita uma chave privada nsec ou muda para Usar um assinador remoto. Selecione a imagem para ampliar.</figcaption></figure>

## Entrar com um assinador remoto

Com um assinador remoto, a chave privada fica no assinador e o White Noise pede que ele assine. Você precisa de um link bunker NIP-46 gerado pelo assinador.

1. Na tela **Entrar**, clique em **Usar um assinador remoto**.
2. Cole o link em **Link bunker**. Ele começa com `bunker://`. Clique em **Continuar**.
3. Em **Permitir este assinador**, revise as permissões que o White Noise solicita. A conexão só acontece depois da sua aprovação. Clique em **Aprovar e conectar**.
4. Aprove o pedido de conexão no app do assinador. Se aparecer **Aprovação do assinador necessária**, clique em **Abrir página de aprovação**, conclua a etapa no navegador e clique em **Concluí**.

## Terminar a configuração

Depois que você entra, o White Noise passa por **Seu perfil**, **Pessoas que você segue**, **Seus relays**, **Caixa de mensagens**, **Conversas neste Mac** e **Mensagens seguras**. Ao lado de cada item, aparece **Aguardando**, **Verificando…**, **Concluído** ou **Ignorado**. Se aparecer **Revisar ou pular** ou **Corrija para continuar**, clique em **Revisar e continuar** para ver o que precisa fazer.

**Antes de salvar uma lista de relays:** Ao salvar, você publica a lista como sua lista pública de relays e substitui a anterior. Os endereços que ficaram de fora são removidos. Confira cada endereço antes de aprovar.

- Em **Seu perfil**, se o White Noise não encontrar um perfil, ele pede que você crie um. Clique em **Salvar** para publicá-lo ou em **Agora não** para pular.
- Em **Seus relays** e **Caixa de mensagens**, os relays da caixa de entrada recebem convites para novas conversas e grupos. Se o White Noise não encontrar uma lista que possa usar, escolha **Usar relays padrão** ou clique em **Encontrar meus relays** para buscar em um relay que você já usou com esse perfil. A busca não publica nada. As funções de leitura e gravação são definidas por relay. Mantenha pelo menos um relay de gravação. Clique em **Revisar alterações** para conferir a lista antes de publicá-la.
- Em **Conversas neste Mac**, entrar com o perfil por si só não restaura suas conversas ou mensagens. Se usar outro dispositivo, mantenha o app e os dados nele até conferir as conversas neste Mac. Para trazer conversas de outro dispositivo, veja [Vincular este Mac a outro dispositivo](/docs/using/recovery/macos#link-this-mac-to-another-device).
- O item **Mensagens seguras** precisa estar pronto para você abrir a lista de conversas.

Quando aparecer **Tudo pronto para conversar**, clique em **Abrir conversas**. Se uma etapa falhar, clique em **Tentar novamente**. Se a configuração não conseguir restaurar uma sessão de login salva, use **Recuperar configuração de início de sessão**, conforme descrito em [Entrar com sua chave](/docs/using/recovery/macos#sign-in-with-your-key). Para interromper o processo, clique em **Cancelar início de sessão**. O perfil fica desconectado neste Mac e mantém as alterações já feitas.

## Escolher o que compartilhar

Na primeira vez que você abre a lista de conversas, **Ajude a melhorar o White Noise** mostra duas opções de compartilhamento. Ambas vêm desativadas. Se você fechar o painel sem ativar nenhuma, o app registra que você recusou. Veja [Diagnóstico e logs locais do macOS](/docs/settings/macos/diagnostics).

Antes de desinstalar o app ou mudar de Mac, [faça um backup da chave privada](/docs/using/recovery/macos). Depois, veja [Enviar uma mensagem](/docs/get-started/first-message/macos).
