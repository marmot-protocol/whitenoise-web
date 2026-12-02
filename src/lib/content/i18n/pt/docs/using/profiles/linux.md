# Seu perfil

Edite seu perfil público do Nostr e escolha qual conta você usa no White Noise para Linux.

O texto segue a [fonte revisada do Linux](/docs/compatibility#linux). As capturas de tela mostram `v2026.10.6-build.1` com dados sintéticos offline. Os controles podem variar; a troca de mensagens entre clientes diferentes e a recuperação completa não foram verificadas.

> Os dados e a foto do seu perfil são públicos. Uma foto de perfil é enviada publicamente ao Blossom, e não como um anexo de chat criptografado. Publique apenas informações que você quer que os outros vejam.

## Editar seus dados

1. Abra **Your profile** (Seu perfil) na barra de navegação.
2. Verifique a conta marcada como **ACTIVE** (ativa) na lista de contas.
3. Clique em **Edit profile** (Editar perfil).
4. Preencha **DISPLAY NAME** (Nome de exibição) e, opcionalmente, **ABOUT** (Sobre), **NIP-05** (`name@example.com`) e **LIGHTNING** (`you@wallet.com`). É necessário um nome de exibição para publicar.
5. Clique em **Publish changes** (Publicar alterações) ou pressione Enter.

Use Tab para se mover entre os campos. Selecione **Cancel** (Cancelar) ou pressione Escape para fechar o formulário sem publicar o rascunho.

<figure><a href="/docs/linux/profile.svg"><img src="/docs/linux/profile.svg" alt="Perfil fictício Tame Badger com Edit profile e um código QR da chave pública." loading="lazy" width="1050" height="758" /></a><figcaption class="type-small">Edit profile e o compartilhamento da chave pública em uma conta fictícia e offline. Isso não demonstra a publicação do perfil. Selecione a imagem para ampliar.</figcaption></figure>

## Alterar sua foto

Ao editar seu perfil, clique em **Change picture** (Alterar foto) ou no avatar do perfil e depois escolha uma imagem do seu computador. O app envia e publica a foto separadamente do formulário de texto; cancelar as edições de texto não desfaz esse envio. Aguarde o fim do envio indicado por **Uploading picture** (Enviando foto).

Se o arquivo não puder ser lido ou decodificado, escolha outra imagem. Cópias de uma foto já publicada podem continuar em outros servidores mesmo depois que você a alterar.

## Compartilhar sua chave pública

No cartão **IDENTITY** (Identidade) do perfil, clique em **Copy** (Copiar) ao lado de `npub`, ou deixe alguém escanear o código QR exibido. A chave pública identifica esta conta mesmo que você mude o nome ou a foto dela.

Compartilhe o `npub` público, não um `nsec` privado. Para os controles da chave privada, veja as [configurações do Linux](/docs/settings/linux).

## Trocar de conta

Clique em outra conta na lista de contas do perfil. Você também pode clicar no avatar na barra lateral esquerda para abrir o seletor **Accounts** (Contas) e escolher uma conta ali.

Contas com chave local e com assinador remoto podem ser usadas lado a lado. As contas conectadas continuam recebendo mensagens em segundo plano. O app normalmente abre a conta que você usou por último; se essa conta usa um assinador remoto, ele começa em uma conta local enquanto o assinador se reconecta.

Verifique a conta ativa antes de editar um perfil ou enviar uma mensagem. Ao trocar de conta, o app limpa o termo pesquisado e os resultados da busca global de conversas.

## Adicionar outra conta

1. Clique em **Add account** (Adicionar conta) na lista de contas do perfil ou no seletor Accounts.
2. Escolha **I have an nsec** (Tenho um nsec), **Generate a new key** (Gerar uma nova chave), **Connect with a bunker link** (Conectar com um link bunker) ou **Pair with a remote signer** (Parear com um assinador remoto).
3. Conclua o fluxo de entrada. Para um assinador remoto, mantenha-o aberto e aprove nele a conexão e as assinaturas solicitadas.

O [guia de configuração do Linux](/docs/get-started/install/linux) cobre a criação de conta e a entrada. A chave privada de um assinador remoto permanece nesse assinador e não pode ser revelada nem exportada do White Noise.

## Sair ou remover uma conta

**Sign out** (Sair) na página do perfil mantém as chaves de uma conta local no cofre deste dispositivo. Para um assinador remoto, ele remove a sessão salva do assinador e tenta fazer o logout remoto; mantenha o assinador disponível para conectar de novo. Leia a confirmação antes de prosseguir.

> **Remove account** (Remover conta) é diferente: o botão da lixeira exclui deste dispositivo as chaves e os chats dessa conta. Isso não pode ser desfeito. Os outros membros do grupo ainda veem a conta como membro; remover a conta do dispositivo não a retira dos grupos. Leia [Faça backup e recupere sua conta](/docs/using/recovery/linux) antes de remover qualquer coisa que você precise manter.

Para remover uma conta, clique no botão da lixeira dela na lista de contas ou no seletor Accounts e depois confirme em **Remove** (Remover).

## Relacionados

- [Contatos](/docs/using/contacts/linux)
- [Configurações do Linux](/docs/settings/linux)
- [Faça backup e recupere sua conta](/docs/using/recovery/linux)
