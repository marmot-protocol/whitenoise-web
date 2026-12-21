# Instalar e configurar o White Noise

O White Noise é o mesmo aplicativo para computador no Windows e no Linux. No Windows, você pode usar um instalador ou um arquivo ZIP portátil. No Linux, há um AppImage e um pacote Flatpak para x86-64, além de tarballs portáteis para x86-64 e ARM64. Escolha o pacote para o seu sistema, crie um cofre protegido por senha no dispositivo e adicione uma conta Nostr.

As instruções seguem a versão `v2026.11.27-build.2` (veja [compatibilidade](/docs/compatibility#linux-and-windows)). As capturas mostram o aplicativo para Linux na versão `v2026.10.6-build.1`, com dados fictícios e sem conexão. Algumas telas têm outra aparência na versão atual. Os pacotes para Windows não foram executados para este guia. A troca de mensagens entre clientes diferentes e a recuperação completa não foram verificadas.

## Obter o app

Abra a [versão mais recente do projeto no GitHub](https://github.com/marmot-protocol/whitenoise-linux/releases/latest). Baixe apenas o pacote para o seu sistema.

A versão também inclui o arquivo `SHA256SUMS.txt`. Para conferir um download, compare o hash SHA-256 do arquivo com a linha correspondente nessa lista.

### Windows

O White Noise exige o Windows 10 ou uma versão mais recente em um computador x86-64 de 64 bits. Não há pacote para Windows com processador ARM.

> **Antes de desinstalar ou executar o instalador novamente:** desinstalar o White Noise apaga o cofre do dispositivo, as chaves das contas locais, as conversas e as configurações deste computador. Se o instalador pedir para substituir uma instalação, confirmar também apaga esses dados, mesmo que você tenha usado antes o ZIP portátil. O Windows trata a pasta de instalação `%LOCALAPPDATA%\WhiteNoise` e a pasta de dados `%LOCALAPPDATA%\whitenoise` como a mesma pasta. Primeiro, [exporte a identidade criptografada de cada conta local](/docs/using/recovery/linux#export-a-local-identity) e, se quiser, [faça um backup das configurações](/docs/using/recovery/linux#create-a-settings-backup). Guarde os arquivos em outro local. Para atualizar, use o atualizador do próprio White Noise.

Escolha um pacote:

- [`WhiteNoise-win-Setup.exe`](https://github.com/marmot-protocol/whitenoise-linux/releases/latest/download/WhiteNoise-win-Setup.exe) instala o White Noise na sua conta de usuário do Windows. Ele não exige privilégios de administrador. Cria atalhos na Área de Trabalho e no menu Iniciar, adiciona o White Noise à lista de aplicativos instalados e abre o aplicativo.
- [`WhiteNoise-win-Portable.zip`](https://github.com/marmot-protocol/whitenoise-linux/releases/latest/download/WhiteNoise-win-Portable.zip) funciona sem instalação. Extraia todo o arquivo para uma pasta em que você possa gravar, mantenha os arquivos juntos e execute `White Noise.exe` na raiz da pasta extraída.

Os pacotes para Windows não têm assinatura de código. Ao abrir um deles, o Microsoft Defender SmartScreen pode mostrar **O Windows protegeu o computador** e indicar um editor desconhecido. Baixe os pacotes apenas da página de versões do projeto no GitHub. Para conferir um arquivo no PowerShell, execute `Get-FileHash .\WhiteNoise-win-Setup.exe` (ou use o nome do ZIP) e compare o hash com o de `SHA256SUMS.txt`. Em seguida, escolha **Mais informações** e **Executar assim mesmo**.

Os dois pacotes guardam seus dados em `%LOCALAPPDATA%\whitenoise`: o cofre do dispositivo, as chaves das contas locais, as mensagens, os arquivos de mídia e as configurações. O ZIP portátil não guarda os dados junto ao aplicativo. **Settings > Privacy & storage > Data folder** mostra a pasta em uso.

Para remover o White Noise depois de fazer esses backups, desinstale-o pela lista de aplicativos instalados do Windows. Se você usa o ZIP portátil, exclua a pasta extraída. Seus dados ficam em `%LOCALAPPDATA%\whitenoise` até você apagá-los.

### AppImage

O AppImage é exclusivo para x86-64 e inclui bibliotecas, fontes e emojis. Para exibir textos em japonês e coreano, o sistema precisa de uma fonte Noto Sans CJK. Instale `noto-fonts-cjk` no Arch ou `fonts-noto-cjk` no Debian e no Ubuntu.

Na pasta que contém o arquivo baixado, dê permissão de execução ao AppImage e abra-o. Os comandos com curinga abaixo pressupõem que haja apenas um download correspondente nessa pasta:

```sh
chmod +x WhiteNoise-*-x86_64.AppImage
./WhiteNoise-*-x86_64.AppImage
```

Guarde o AppImage em uma pasta em que apenas sua conta de usuário tenha permissão para gravar. Assim, ele pode se atualizar.

### Flatpak

O Flatpak é exclusivo para x86-64 e usa o ambiente de execução GNOME 50. Você pode instalá-lo de duas formas:

- Pelo [Orchard](https://github.com/Letdown2491/orchard) 0.3 ou mais recente, que instala o White Noise pelo catálogo e mantém o aplicativo atualizado. O Orchard verifica a assinatura da versão antes de instalá-la. O arquivo `orchard.txt` no repositório do White Noise informa a chave do publicador para comparação.
- Pelo pacote independente da versão. Esse pacote não se atualiza sozinho. Instale-o para sua conta de usuário e depois abra o aplicativo:

```sh
flatpak install --user WhiteNoise-*-x86_64.flatpak
flatpak run dev.ipf.whitenoise
```

O Flatpak mantém os dados do app em `~/.var/app/dev.ipf.whitenoise/`. A configuração **Launch at login** (Iniciar ao fazer login) opera fora do sandbox.

### Tarball portátil

O tarball portátil exige glibc 2.39 ou mais recente. Baixe o arquivo que termina em `-linux-amd64.tar.gz` para x86-64 ou `-linux-arm64.tar.gz` para ARM64. Em ARM64, use o tarball para ARM64, e não o AppImage ou o Flatpak para x86-64. A versão não inclui um pacote para Linux de 32 bits e não garante compatibilidade com musl ou Alpine.

Extraia o arquivo inteiro com o seu gerenciador de arquivos compactados e mantenha os arquivos juntos. Abra a pasta extraída e execute o script `whitenoise` do nível superior. Não inicie um binário interno depois de separá-lo dos recursos incluídos.

O termo “portátil” descreve o pacote e não garante que os dados da conta fiquem junto ao executável. **Settings > Privacy & storage > Data folder** mostra a pasta de dados do aplicativo.

## Mantenha o White Noise atualizado

A forma de atualizar o White Noise depende do pacote:

- **Instalador e ZIP portátil para Windows:** o White Noise verifica as versões do projeto no GitHub ao abrir e a cada seis horas. Caso encontre uma versão estável mais recente, ele a baixa em segundo plano. Em seguida, uma barra mostra **White Noise *version* is ready to install.** Escolha **Restart now** ou, para aplicar a atualização na próxima vez que o White Noise for aberto, **Later**. Em **Settings > Help & about > Updates**, você pode ver o estado da atualização e usar **Check now**. As verificações de atualização se conectam diretamente ao GitHub, sem passar pelo proxy SOCKS5 do aplicativo.
- **AppImage:** abra **Settings > Help & about > Updates** e escolha **Check now**. Para verificar ao abrir e a cada seis horas, ative **Automatically download updates**. A opção vem desativada. As atualizações precisam ser assinadas com a mesma chave do AppImage em uso. Quando uma atualização estiver pronta, escolha **Restart now**. A verificação de atualizações fica desativada se houver um proxy SOCKS5 configurado. Nesse caso, baixe a nova versão manualmente.
- **Flatpak:** o Orchard instala as atualizações. O pacote independente não se atualiza. Instale manualmente o pacote da próxima versão.
- **Tarball portátil:** baixe e extraia manualmente cada nova versão.

No Windows, executar o instalador novamente apaga seus dados. Leia o aviso em [Windows](#windows).

## Criar o cofre do dispositivo

> **Antes de continuar:** o White Noise não consegue redefinir essa senha para desbloquear o cofre existente. Guarde a senha em um local seguro. Se esquecê-la, para voltar a usar o aplicativo neste dispositivo você precisará apagar o cofre, o que apaga as chaves, as conversas e os envios pendentes. Um backup das configurações não recupera esses dados.

1. Abra o White Noise. Uma instalação nova mostra **First, protect your saved keys.** Escolha **Continue**.
2. Em **Choose a vault password**, digite uma senha exclusiva e escolha **Continue**.
3. Em **Confirm your password**, digite a senha novamente e escolha **Create vault**.

A verificação da força da senha funciona sem conexão. Ela não exige uma combinação específica de tipos de caracteres. Se a senha for considerada fraca, escolha uma mais longa, como uma sequência de palavras sem relação entre si ou uma senha gerada por um gerenciador de senhas. **Use this password anyway** mantém a senha fraca.

Sempre que você abrir o White Noise, ele pedirá essa senha antes de abrir o cofre. A senha do cofre é independente da chave secreta do Nostr e da senha que você escolher para um backup exportado.

<figure><a href="/docs/linux/vault-setup.svg"><img src="/docs/linux/vault-setup.svg" alt="Configuração da senha do cofre em uma versão anterior, com os dois campos de senha vazios." loading="lazy" width="990" height="625" /></a><figcaption class="type-small">Configuração do cofre em uma versão anterior, que mostrava os dois campos de senha juntos. A versão atual pede primeiro a senha e depois a confirmação. Alguns arquivos de configuração não são criptografados. Veja o <a href="/docs/using/privacy/linux#understand-what-is-stored-locally">guia de privacidade</a>. Selecione a imagem para ampliar.</figcaption></figure>

## Adicionar uma conta

Depois de criar o cofre, o White Noise pede que você escolha uma conta:

- **Create an account** cria uma identidade Nostr separada das contas que você já usa. O White Noise mostra **Review your public profile** com um nome e uma foto iniciais. Se quiser, altere **DISPLAY NAME** e depois escolha **Create and publish**. Seu nome e um link para a foto são enviados aos relays públicos do Nostr. A foto é enviada ao servidor de imagens público indicado na tela. Suas conversas não são publicadas. Para editar seu perfil depois, veja [Seu perfil](/docs/using/profiles/linux).
- **Use an existing account** mostra as formas de acesso:
  - **Import a secret key (nsec)** guarda uma chave secreta existente no cofre deste dispositivo. Cole o valor `nsec1...` e escolha **Continue**. Um `npub` é público e não permite entrar na conta.
  - **Connect with a bunker link** aceita um link `bunker://` do seu assinador remoto NIP-46. Escolha **Continue**, mantenha o assinador aberto e aprove as solicitações nele.
  - **Pair with a remote signer** pede um relay do assinador, como `wss://...`. Escolha **Create pairing link** e use o assinador para escanear o código exibido, ou use **Copy pairing link** para copiar o link `nostrconnect://`. Aprove a conexão e as assinaturas solicitadas no assinador.

Uma conta local guarda a chave secreta no cofre criptografado deste dispositivo. Em uma conta com assinador remoto, a chave secreta da identidade fica no assinador. O White Noise guarda no cofre as chaves de sessão do cliente e as chaves locais do dispositivo. Este dispositivo não consegue mostrar ou exportar a chave do assinador remoto. Faça um backup separado no assinador.

Na tela da conta, **Import settings backup** restaura apenas as configurações. O backup não restaura contas, chaves secretas ou conversas. Para fazer um backup criptografado da identidade no formato `ncryptsec`, leia [Faça backup e recupere sua conta](/docs/using/recovery/linux) antes de remover a instalação antiga.

Se o login falhar, leia o erro e use **Copy error** caso precise de ajuda. Conexões remotas podem oferecer **Review signer approval link** ou **Cancel connection**. Não crie outra conta para recuperar a identidade que você já usa.

<figure><a href="/docs/linux/sign-in.svg"><img src="/docs/linux/sign-in.svg" alt="Formas de entrar com uma chave local ou um assinador remoto em uma versão anterior." loading="lazy" width="990" height="548" /></a><figcaption class="type-small">Tela de acesso de uma versão anterior, que mostrava todas as opções na mesma tela. A versão atual pede primeiro que você escolha Create an account ou Use an existing account. Selecione a imagem para ampliar.</figcaption></figure>

## Concluir a conexão

Antes de você iniciar a primeira conversa, a tela Chats mostra três etapas: a conexão com os relays, a publicação do pacote de chaves e a primeira conversa. Se os relays não estiverem conectados, use **Check now**. Use **Check for a key package** para procurar um pacote existente e **Publish** se ainda não houver um publicado. Pacotes de chaves permitem que outras pessoas convidem você para conversas criptografadas.

Antes de trocar de dispositivo ou remover uma conta, [faça backup da identidade dela](/docs/using/recovery/linux). Depois siga [Enviar uma mensagem](/docs/get-started/first-message/linux).
