# Instalar e configurar o White Noise

O White Noise para Linux tem um AppImage e um pacote Flatpak para x86-64, além de tarballs portáteis para x86-64 e ARM64. Escolha o pacote para o seu processador, depois crie um cofre do dispositivo protegido por senha e adicione uma conta Nostr.

O texto segue a [fonte revisada do Linux](/docs/compatibility#linux). As capturas de tela mostram `v2026.10.6-build.1` com dados sintéticos offline. Os controles podem variar; a troca de mensagens entre clientes diferentes e a recuperação completa não foram verificadas.

## Obter o app

Abra as [versões no GitHub](https://github.com/marmot-protocol/whitenoise-linux/releases) do projeto. Baixe um único pacote, não os três formatos.

Quem usa ARM64 deve usar o tarball para ARM64, não um AppImage ou Flatpak para x86-64. As instruções da versão revisada não oferecem um pacote Linux de 32 bits nem uma garantia de compatibilidade com musl/Alpine.

### AppImage

O AppImage é apenas para x86-64 e inclui suas bibliotecas, fontes e emojis. O texto em japonês precisa de uma fonte Noto Sans CJK do sistema: instale `noto-fonts-cjk` no Arch ou `fonts-noto-cjk` no Debian e no Ubuntu.

Na pasta que contém o arquivo baixado, dê permissão de execução ao AppImage e abra-o. Os comandos com curinga abaixo pressupõem que haja apenas um download correspondente nessa pasta:

```sh
chmod +x WhiteNoise-*-x86_64.AppImage
./WhiteNoise-*-x86_64.AppImage
```

### Flatpak

O pacote Flatpak é apenas para x86-64. Ele exige o Flatpak, com o runtime GNOME 50 usado pelo pacote.

Instale o pacote baixado para a sua conta de usuário e depois inicie-o:

```sh
flatpak install --user WhiteNoise-*-x86_64.flatpak
flatpak run dev.ipf.whitenoise
```

O Flatpak mantém os dados do app em `~/.var/app/dev.ipf.whitenoise/`. A configuração **Launch at login** (Iniciar ao fazer login) opera fora do sandbox.

### Tarball portátil

O tarball portátil exige glibc 2.39 ou mais recente. Baixe `WhiteNoise-<version>-linux-amd64.tar.gz` para x86-64 ou `WhiteNoise-<version>-linux-arm64.tar.gz` para ARM64.

Extraia o arquivo inteiro com o seu gerenciador de arquivos e mantenha os arquivos juntos. Abra a pasta extraída e execute o script `whitenoise` do nível superior. Não inicie um binário interno depois de separá-lo dos recursos incluídos.

“Portátil” descreve o pacote, não uma promessa de que os dados da conta ficam ao lado do executável. **Settings > Storage > Location** (Configurações > Armazenamento > Local) mostra o diretório de dados do app.

## Criar o cofre do dispositivo

> **Antes de continuar:** não existe redefinição da senha do cofre que preserve seus segredos. Guarde a senha em um lugar seguro. Perdê-la pode deixar você sem conseguir usar as chaves e os dados criptografados deste dispositivo, mesmo que você ainda tenha um backup das configurações.

1. Abra o White Noise. Uma instalação nova pede que você escolha uma senha.
2. Digite uma senha única em **Password** (Senha) e repita-a em **Confirm password** (Confirmar senha).
3. Escolha **Continue** (Continuar). Se a verificação de força a rejeitar, use palavras sem relação entre si ou uma senha de um gerenciador de senhas.

A verificação de força da senha roda offline. Ela não exige uma combinação específica de tipos de caracteres. Nas inicializações seguintes aparece **Unlock** (Desbloquear), que pede a senha do cofre deste dispositivo. A senha é separada da sua chave privada Nostr e de qualquer senha que você escolha para um backup exportado.

<figure><a href="/docs/linux/vault-setup.svg"><img src="/docs/linux/vault-setup.svg" alt="Configuração da senha do cofre com os dois campos de senha vazios." loading="lazy" width="990" height="625" /></a><figcaption class="type-small">A tela de configuração do cofre. Apesar do texto, nem todo arquivo de configurações é criptografado; veja o <a href="/docs/using/privacy/linux#understand-what-is-stored-locally">guia de privacidade</a>. Selecione a imagem para ampliar.</figcaption></figure>

## Adicionar uma conta

A tela de login oferece quatro opções:

- **Generate a new key** (Gerar uma nova chave) cria uma identidade Nostr e publica um perfil inicial. Os dados do perfil e as fotos de perfil publicados são públicos. Edite-os depois em [Seu perfil](/docs/using/profiles/linux).
- **I have an nsec** (Tenho um nsec) importa uma chave privada existente. Cole o valor `nsec1...` e escolha **Continue**. Um `npub` é público e não permite que você entre.
- **Connect with a bunker link** (Conectar com um link bunker) aceita um link `bunker://` fornecido pelo seu assinador remoto NIP-46. Escolha **Continue**, mantenha o assinador aberto e use-o para aprovar as solicitações.
- **Pair with a remote signer** (Parear com um assinador remoto) pede o endereço de um relay do assinador, como `wss://...`. Escolha **Create pairing link** (Criar link de pareamento) e use seu assinador para escanear o código exibido, ou use **Copy pairing link** (Copiar link de pareamento) para obter o link `nostrconnect://`. Aprove a conexão e as assinaturas solicitadas no assinador.

Uma conta local mantém sua chave privada no cofre criptografado deste dispositivo. Uma conta com assinador remoto mantém a chave privada da identidade no assinador; o White Noise guarda no cofre as chaves da sessão do cliente e as chaves locais do dispositivo. O White Noise não pode revelar nem exportar a chave privada associada ao assinador remoto. Mantenha um backup separado no assinador.

**Import backup** (Importar backup) na tela de login importa o backup de configurações do Linux, não um backup de conta ou de histórico de mensagens. Para um backup de identidade `ncryptsec` criptografado, leia [Faça backup e recupere sua conta](/docs/using/recovery/linux) antes de remover sua instalação antiga.

Se o login falhar, leia o erro e use **Copy error** (Copiar erro) se precisar de ajuda. As conexões remotas podem oferecer **Review signer approval link** (Revisar link de aprovação do assinador) ou **Cancel connection** (Cancelar conexão). Não gere outra chave para recuperar a identidade que você já usa.

<figure><a href="/docs/linux/sign-in.svg"><img src="/docs/linux/sign-in.svg" alt="Opções de login do Linux para chaves locais e assinadores remotos." loading="lazy" width="990" height="548" /></a><figcaption class="type-small">Escolha uma chave local ou um assinador remoto depois de desbloquear o cofre do dispositivo. Selecione a imagem para ampliar.</figcaption></figure>

## Concluir a conexão

Em uma página de Chats vazia, **Get started** (Começar) verifica a conectividade com os relays, seu pacote de chaves publicado e sua primeira conversa. Se uma verificação estiver pendente, use **Check now** (Verificar agora). Se não houver um pacote de chaves publicado, use **Publish** (Publicar). Os pacotes de chaves permitem que outras pessoas convidem você.

Antes de trocar de dispositivo ou remover uma conta, [faça backup da identidade dela](/docs/using/recovery/linux). Depois siga [Enviar uma mensagem](/docs/get-started/first-message/linux).
