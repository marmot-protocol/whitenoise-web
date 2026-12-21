# Faça backup e recupere sua conta

Faça backup de cada identidade antes de apagar os dados de uma conta, apagar um cofre, desinstalar o White Noise ou mudar de computador. A senha do cofre, a exportação da identidade e o backup das configurações protegem dados diferentes.

As instruções seguem a versão `v2026.11.27-build.2` (veja [compatibilidade](/docs/compatibility#linux-and-windows)) e se aplicam ao Windows e ao Linux. As capturas mostram o aplicativo para Linux na versão `v2026.10.6-build.1`, com dados fictícios e sem conexão. A troca de mensagens entre clientes diferentes e a recuperação completa não foram verificadas.

## Saber o que cada backup cobre

### Exportação de identidade local

A chave secreta de uma conta local, em formato nsec ou em uma exportação criptografada `ncryptsec`, permite acessar a mesma identidade Nostr. Ela não recupera o histórico de mensagens, o estado dos grupos MLS, os envios na fila ou o cache de mídia deste dispositivo.

### Backup do assinador remoto

O backup do próprio assinador remoto protege a identidade gerenciada por esse assinador, de acordo com o procedimento de recuperação dele. Ele não restaura o estado local das conversas do White Noise no dispositivo.

<a id="storage-settings-backup"></a>

### Backup das configurações

O backup das configurações `.wnbk` inclui:

- Configurações e rascunhos.
- Apelidos privados e estado de bloqueio.
- IDs de mensagens ocultas.
- Emojis personalizados e temas do usuário.

Ele não restaura as chaves secretas das contas, o estado MLS, o histórico de mensagens, a fila de envios sem conexão, as notas e fotos privadas dos contatos ou os arquivos de mídia, figurinhas e GIFs associados ao cofre. Não apague a instalação original se você salvou apenas um arquivo `.wnbk`.

### Senha do cofre

A senha do cofre desbloqueia o cofre criptografado deste dispositivo. Ela não oferece recuperação sem o cofre e os dados relacionados do app.

Uma chave pode recuperar sua identidade sem recuperar as conversas. Mantenha o dispositivo antigo e os dados do aplicativo até confirmar o que foi recuperado. Estes guias não descrevem uma migração completa dos dados ou uma recuperação de conversas entre plataformas que tenha sido verificada. Se perder o estado local de um grupo, peça um novo convite a um administrador. Não conte com a volta do histórico antigo.

## Antes de desinstalar ou reinstalar no Windows

> **Antes de desinstalar ou executar o instalador novamente no Windows:** as duas ações apagam o cofre do dispositivo, as chaves das contas locais, as conversas e as configurações deste computador. O Windows trata a pasta do instalador `%LOCALAPPDATA%\WhiteNoise` e a pasta de dados `%LOCALAPPDATA%\whitenoise` como uma só. As duas ações esvaziam essa pasta, mesmo se você tiver usado o ZIP portátil. Exporte primeiro a identidade de cada conta local e, se quiser, faça um backup das configurações. Guarde esses arquivos fora da pasta.

Para atualizar o White Noise no Windows, use o atualizador do aplicativo, descrito em [Mantenha o White Noise atualizado](/docs/get-started/install/linux#keep-white-noise-up-to-date). Executar o instalador novamente não atualiza o aplicativo.

## Exportar uma identidade local

> **Antes de exportar:** qualquer pessoa com o seu nsec pode agir como você. Qualquer pessoa com uma exportação criptografada da chave e a senha dela pode fazer o mesmo. Use um armazenamento confiável e mantenha a senha separada da exportação.

1. Mude para a conta da qual você quer fazer o backup.
2. Abra **Settings > Account & devices**.
3. Em **Device vault**, encontre **Export encrypted key (ncryptsec)** e escolha **Export**.
4. Em **Back up your key**, informe uma senha exclusiva para a exportação em **PASSWORD** e **CONFIRM PASSWORD**. Você pode usar uma senha diferente da senha do cofre.
5. Escolha **Export key** (Exportar chave).
6. Use **Save file** (Salvar arquivo) ou **Copy** (Copiar) para guardar a chave criptografada resultante e depois feche a caixa de diálogo com **Done** (Concluído).

Verifique se o destino escolhido salvou o valor completo. Repita para cada conta local; exportar a conta ativa não faz o backup das outras.

Em **Security actions**, **Reveal secret key (nsec)** oferece **Reveal**, depois **Confirm reveal**, seguido por **Show/Hide** e **Copy**. Use essa opção apenas se precisar da chave secreta sem criptografia e cole a chave diretamente em um gerenciador de senhas de sua confiança. Evite capturas de tela, mensagens em conversas e conversores de chaves online.

<figure><a href="/docs/linux/security.svg"><img src="/docs/linux/security.svg" alt="Controles para alterar a senha do cofre, exportar a chave criptografada e revelar a chave privada, em uma versão anterior. Nenhuma chave aparece." loading="lazy" width="1036" height="457" /></a><figcaption class="type-small">Controles das chaves em uma versão anterior. Na versão atual, eles ficam em Settings &gt; Account &amp; devices (renomeado para Reveal secret key (nsec)). Nenhuma chave secreta é exibida. Selecione a imagem para ampliar.</figcaption></figure>

### Importar uma exportação de identidade criptografada

O formulário de acesso **Import a secret key (nsec)** não possui um campo de senha para descriptografar uma exportação NIP-49 `ncryptsec`. **Import settings backup** aceita backups de configurações `.wnbk`. A opção não importa chaves de identidade criptografadas.

Antes de apagar a conta original ou os dados do aplicativo, encontre uma forma confiável de descriptografar a exportação NIP-49 no próprio dispositivo e confirme que você consegue recuperar o nsec correto. Mantenha a instalação original até confirmar a recuperação. Não envie a chave e a senha a um site.

Para entrar com um nsec recuperado, siga [Instalar e configurar o White Noise](/docs/get-started/install/linux). Assim, você entra com a mesma identidade. O banco de mensagens antigo não é restaurado.

### Contas com assinador remoto

O White Noise não consegue mostrar ou exportar a chave secreta da identidade de um assinador remoto. Faça o backup no próprio assinador e guarde as instruções de recuperação dele. Quando precisar, reconecte com **Connect with a bunker link** ou **Pair with a remote signer**. O backup das configurações não inclui o assinador. Reconectar o assinador não recupera o histórico de mensagens.

## Vincular outro dispositivo

Mantenha o computador original e o backup da identidade até que as conversas de que você precisa apareçam no computador novo. A vinculação não foi testada para estes guias. Algumas conversas exigem que um administrador habilite os dispositivos vinculados. Mensagens antigas podem demorar a chegar.

1. Entre com a mesma conta nos dois computadores. No novo, abra **Settings > Account & devices > Linked devices**, escolha **Link to another device** e depois **Start linking**.
2. No computador que tem suas conversas, abra a solicitação acima de **Your devices**. Se ela não tiver aparecido, escolha **Add a new device** e depois **Check now**.
3. Compare os sete emojis numerados nos dois computadores. Escolha **They match** somente se todos coincidirem e estiverem na mesma ordem.
4. No computador que tem suas conversas, **Add to all chats** e **Bring chat history** vêm ativadas. Confira as duas opções antes de aprovar a vinculação. Depois, escolha **Open chats** no computador novo para ver quais conversas estão disponíveis.

## Criar um backup de configurações

1. Abra **Settings > Privacy & storage**.
2. Em **Encrypted backups**, encontre **Back up local data** e escolha **Create backup...**.
3. Escolha uma senha para o backup, digite-a novamente e depois escolha **Create backup**.
4. Conclua a caixa de diálogo de salvamento. O nome de arquivo padrão é `whitenoise-backup.wnbk`.

O app informa **Backup created.** (Backup criado.) depois que o arquivo é gravado e atualiza **Last backup** (Último backup). Um salvamento cancelado não é um backup salvo. Guarde esta senha: nem a senha do cofre nem a senha de uma chave de identidade abrirão o arquivo, a menos que você tenha usado deliberadamente o mesmo valor.

## Importar um backup de configurações

> **Antes de importar:** o backup substitui as configurações, os rascunhos, os emojis personalizados e os temas deste dispositivo. Salve primeiro o que você quiser manter da instalação de destino. O backup não combina contas nem restaura chaves ou conversas.

1. Abra **Settings > Privacy & storage**.
2. Em **Import a backup**, escolha **Import...** e depois **Confirm import**.
3. Selecione o arquivo `.wnbk`.
4. Digite a senha escolhida quando esse arquivo foi criado e escolha **Import backup**.
5. Leia **Backup imported: … files restored.** (Backup importado: … arquivos restaurados.) e confira as configurações de que você precisava.

A tela da conta também oferece **Import settings backup** para o mesmo formato. Se você não conseguir abrir o arquivo, confira se escolheu o arquivo e a senha corretos. Após uma importação bem-sucedida, o aplicativo informa quantos arquivos foram importados. Confira se as configurações de que você precisa foram recuperadas.

## Perda de senha, saída da conta e remoção de conta

Se você souber a senha do cofre, pode alterá-la em **Settings > Account & devices > Device vault**. Escolha **Change...** ao lado de **Change vault password**, digite a senha atual, a nova senha e a confirmação, e escolha **Change password**. Isso não altera as senhas de chaves exportadas ou de arquivos `.wnbk` anteriores.

> **Antes de sair da conta:** sair da conta apaga deste dispositivo as notas e fotos privadas de contatos dessa conta.

**Sign out**, no seu perfil, mantém as chaves e as conversas desta conta no cofre do dispositivo. Assim, você pode entrar novamente sem a chave secreta. Se a conta usa um assinador remoto, será preciso reconectá-lo para entrar de novo.

> **Antes de apagar uma conta:** **Sign out and wipe**, no seu perfil, apaga as chaves e as conversas da conta neste dispositivo. Não é possível desfazer. Sem dispositivos vinculados, este dispositivo tenta sair das conversas primeiro. Os dispositivos vinculados mantêm suas conversas. Faça backup da identidade antes da exclusão. Um backup da chave não recupera as conversas deste dispositivo.

Quando aparecer **Sign out and wipe your profile?**, escolha **Sign out and wipe** para confirmar. Se quiser manter as conversas da conta neste dispositivo, escolha **Sign out**.

> **Antes de apagar um cofre:** apagar o cofre na tela de senha é uma redefinição que apaga os dados e não recupera a senha. A ação apaga todas as contas do cofre neste computador, com os dados de acesso, os envios pendentes, a mídia em cache e as figurinhas e os GIFs salvos. Um backup `.wnbk` não recupera esses dados. Outros dispositivos, perfis públicos e participação em grupos não mudam.

Se esquecer a senha, **Forgot password?** explica as opções disponíveis. **Review local data deletion** lista o que será removido. **Keep vault** mantém o cofre e **Delete vault** o apaga. Não apague o cofre para tentar resolver uma senha incorreta. Preserve os dados existentes do aplicativo e confira seus backups de identidade ou do assinador antes de redefinir qualquer coisa. Veja [Problemas de acesso](/docs/troubleshooting/access) para descrever o problema.
