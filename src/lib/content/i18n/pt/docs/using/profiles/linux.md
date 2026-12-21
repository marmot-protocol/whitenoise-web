# Seu perfil

Edite seu perfil público do Nostr e escolha qual conta usar no White Noise para Windows e Linux.

As instruções seguem a versão `v2026.11.27-build.2` (veja [compatibilidade](/docs/compatibility#linux-and-windows)) e se aplicam ao Windows e ao Linux. As capturas mostram o aplicativo para Linux na versão `v2026.10.6-build.1`, com dados fictícios e sem conexão. A troca de mensagens entre clientes diferentes e a recuperação completa não foram verificadas.

> Os dados e a foto do perfil são públicos. O aplicativo envia a foto do perfil para um servidor público de imagens Blossom. Os anexos de conversas são criptografados. Publique apenas informações que você quer deixar visíveis.

## Editar seus dados

1. Abra **Your profile** (Seu perfil) na barra de navegação.
2. Verifique a conta marcada como **ACTIVE** (ativa) na lista de contas.
3. Clique em **Edit profile** (Editar perfil).
4. Preencha **DISPLAY NAME** e, se quiser, **ABOUT**, **VERIFIED ADDRESS** (um endereço Nostr NIP-05, como `name@example.com`) e **LIGHTNING** (`you@wallet.com`). É necessário um nome de exibição para publicar.
5. Leia o aviso acima do botão e escolha **Publish text changes**.

> **Antes de publicar:** ao publicar, o seu nome de exibição, o texto de apresentação, o endereço verificado e o endereço Lightning ficam públicos nos relays do Nostr.

Pressione Tab para ir de um campo para outro. **Cancel text edit** descarta o rascunho do texto sem publicá-lo.

<figure><a href="/docs/linux/profile.svg"><img src="/docs/linux/profile.svg" alt="Perfil fictício de Tame Badger em uma versão anterior, com Edit profile e o código QR da chave pública." loading="lazy" width="1050" height="758" /></a><figcaption class="type-small">Edição de perfil e compartilhamento de chave pública em uma versão anterior, em uma conta fictícia sem conexão. A captura não demonstra a publicação do perfil. Selecione a imagem para ampliar.</figcaption></figure>

## Alterar sua foto

> **Antes de mudar sua foto:** assim que você escolhe uma nova foto, ela é enviada e publicada, independentemente do formulário de texto. **Cancel text edit** não desfaz o envio da foto.

Durante a edição do perfil, clique em **Change picture** ou na foto de perfil, selecione uma imagem no computador e aguarde **Uploading and publishing your picture…** terminar.

Se o arquivo não puder ser lido ou decodificado, escolha outra imagem. Cópias de uma foto já publicada podem continuar em outros servidores mesmo depois que você a alterar.

## Compartilhar sua chave pública

No cartão **IDENTITY** (Identidade) do perfil, clique em **Copy** (Copiar) ao lado de `npub`, ou deixe alguém escanear o código QR exibido. A chave pública identifica esta conta mesmo que você mude o nome ou a foto dela.

Compartilhe a chave pública `npub` e mantenha sua chave privada `nsec` em sigilo. Para as opções da chave privada, veja [Configurações para Linux e Windows](/docs/settings/linux#account--devices).

## Trocar de conta

Clique em outra conta na lista de contas do perfil. Você também pode clicar no avatar na barra lateral esquerda para abrir o seletor **Accounts** (Contas) e escolher uma conta ali.

Contas com chave local e com assinador remoto podem ser usadas lado a lado. As contas conectadas continuam recebendo mensagens em segundo plano. O app normalmente abre a conta que você usou por último; se essa conta usa um assinador remoto, o app abre primeiro uma conta local enquanto o assinador se reconecta.

Verifique a conta ativa antes de editar um perfil ou enviar uma mensagem. Ao trocar de conta, o app limpa o termo pesquisado e os resultados da busca global de conversas.

## Adicionar outra conta

1. Clique em **Add account** (Adicionar conta) na lista de contas do perfil ou no seletor Accounts.
2. Escolha **Create an account** para criar uma identidade ou **Use an existing account** para entrar com **Import a secret key (nsec)**, **Connect with a bunker link** ou **Pair with a remote signer**.
3. Conclua o fluxo de entrada. Para um assinador remoto, mantenha-o aberto e aprove nele a conexão e as assinaturas solicitadas.

Para criar uma conta ou entrar, veja [Instalar e configurar o White Noise](/docs/get-started/install/linux#add-an-account). A chave privada de um assinador remoto permanece no assinador. O White Noise não pode mostrá-la nem exportá-la.

<a id="sign-out-or-remove-an-account"></a>

## Sair da conta ou apagar os dados da conta

> **Antes de sair:** **Sign out** apaga deste dispositivo as notas e fotos privadas dos contatos desta conta.

**Sign out**, na página do perfil, pergunta **Sign out of this account?**. Uma conta local mantém a chave e as conversas no cofre deste dispositivo. Assim, você pode entrar de novo sem a chave secreta. Uma conta com assinador remoto mantém suas conversas, e você precisa reconectar o assinador para entrar novamente.

> **Antes de apagar os dados da conta:** **Sign out and wipe**, no seu perfil, apaga as chaves e as conversas da conta neste dispositivo. Não é possível desfazer. Se não houver dispositivos vinculados, este dispositivo tenta sair das conversas primeiro. Se houver dispositivos vinculados, eles mantêm suas conversas. Leia [Faça backup e recupere sua conta](/docs/using/recovery/linux) e faça primeiro o backup da identidade.

Para apagar os dados da conta deste dispositivo, escolha **Sign out and wipe** na página do perfil, leia **Sign out and wipe your profile?** e confirme em **Sign out and wipe**.

## Relacionados

- [Contatos](/docs/using/contacts/linux)
- [Configurações para Linux e Windows](/docs/settings/linux)
- [Faça backup e recupere sua conta](/docs/using/recovery/linux)
