# Faça backup e recupere sua conta

Faça o backup de cada identidade antes de remover uma conta, excluir um cofre ou mudar para outro computador. A senha do cofre, uma exportação de identidade e o backup de configurações do Linux protegem coisas diferentes.

O texto segue a [fonte revisada do Linux](/docs/compatibility#linux). As capturas de tela mostram `v2026.10.6-build.1` com dados sintéticos offline. Os controles podem variar; a troca de mensagens entre clientes diferentes e a recuperação completa não foram verificadas.

## Saber o que cada backup cobre

### Exportação de identidade local

A chave privada de uma conta local, como um nsec ou uma exportação `ncryptsec` criptografada, permite entrar com a mesma identidade Nostr. Ela não restaura o histórico de mensagens deste dispositivo, o estado dos grupos MLS, os envios em fila nem o cache de mídia.

### Backup do assinador remoto

O backup do próprio assinador remoto protege a identidade gerenciada por esse assinador, de acordo com o procedimento de recuperação dele. Ele não restaura o estado local das conversas do White Noise no dispositivo.

### Backup das configurações de armazenamento

O backup `.wnbk` do Storage (Armazenamento) inclui:

- Configurações e rascunhos.
- Apelidos privados e estado de bloqueio.
- IDs de mensagens ocultas.
- Emojis personalizados e temas do usuário.

Ele não restaura chaves privadas de contas, estado MLS, histórico de mensagens, a fila de envio offline nem os armazenamentos de mídia, figurinhas e GIFs vinculados ao cofre.

A opção **Back up everything** (Fazer backup de tudo), em Storage, cria um backup das configurações. O backup não abrange o cofre inteiro nem a conta. Não exclua a instalação original depois de salvar apenas um arquivo `.wnbk`.

### Senha do cofre

A senha do cofre desbloqueia o cofre criptografado deste dispositivo. Ela não oferece recuperação sem o cofre e os dados relacionados do app.

Uma chave pode recuperar sua identidade sem recuperar suas conversas. Mantenha o dispositivo antigo e os dados do app dele até saber o que foi recuperado. Estes guias não oferecem uma migração completa do estado verificada nem uma restauração de conversas entre plataformas. Se o estado local dos grupos for perdido, peça a um administrador do grupo um novo convite em vez de presumir que o histórico antigo voltará.

## Exportar uma identidade local

> **Antes de exportar:** qualquer pessoa com o seu nsec pode agir como você. Qualquer pessoa com uma exportação criptografada da chave e a senha dela pode fazer o mesmo. Use um armazenamento confiável e mantenha a senha separada da exportação.

1. Mude para a conta da qual você quer fazer o backup.
2. Abra **Settings > Keys & identity > Security** (Configurações > Chaves e identidade > Segurança).
3. Em **Export encrypted key (ncryptsec)** (Exportar chave criptografada), escolha **Export** (Exportar) e depois **Confirm** (Confirmar).
4. Digite uma senha única para esta exportação. Ela não precisa ser a senha do cofre do dispositivo.
5. Escolha **Export key** (Exportar chave).
6. Use **Save file** (Salvar arquivo) ou **Copy** (Copiar) para guardar a chave criptografada resultante e depois feche a caixa de diálogo com **Done** (Concluído).

Verifique se o destino escolhido salvou o valor completo. Repita para cada conta local; exportar a conta ativa não faz o backup das outras.

**Reveal private key (nsec)** (Revelar chave privada) oferece **Reveal** (Revelar) e depois **Confirm reveal** (Confirmar revelação), seguidos de **Show** (Mostrar) ou **Hide** (Ocultar) e **Copy** (Copiar). Use isso apenas quando precisar da chave privada em claro e coloque-a diretamente em um gerenciador de senhas de confiança. Evite capturas de tela, mensagens de chat e conversores de chaves online.

<figure><a href="/docs/linux/security.svg"><img src="/docs/linux/security.svg" alt="Controles Change vault password, Export encrypted key e Reveal private key sem nenhuma chave revelada." loading="lazy" width="1036" height="457" /></a><figcaption class="type-small">Exporte uma identidade criptografada separadamente do backup de configurações. Nenhuma chave privada é exibida. Selecione a imagem para ampliar.</figcaption></figure>

### Importar uma exportação de identidade criptografada

O formulário de entrada **I have an nsec** (Tenho um nsec) do Linux não tem um campo de senha para descriptografar uma exportação `ncryptsec` NIP-49. **Import backup** (Importar backup) serve para backups de configurações `.wnbk`, não para chaves de identidade criptografadas.

Antes de excluir a conta original ou os dados do app dela, obtenha um método local confiável para descriptografar a exportação NIP-49 e confirme que você consegue recuperar o nsec correto. Peça aos mantenedores do runtime ou do app se precisar de ajuda para escolher esse método. Mantenha a instalação original até a recuperação ser confirmada; não envie a chave e a senha a um site.

Para entrar com um nsec recuperado, siga [Instalar e configurar o White Noise](/docs/get-started/install/linux). Assim, você entra com a mesma identidade. O banco de mensagens antigo não é restaurado.

### Contas com assinador remoto

O cliente Linux não consegue revelar nem exportar a chave privada de uma identidade gerenciada por um assinador remoto. Faça o backup no próprio assinador. Mantenha as instruções de recuperação dele à mão e reconecte com **Connect with a bunker link** (Conectar com um link bunker) ou **Pair with a remote signer** (Parear com um assinador remoto) quando necessário. Um backup de configurações não é um backup do assinador, e reconectar um assinador não restaura o histórico de mensagens.

## Criar um backup de configurações

1. Abra **Settings > Storage**.
2. Em **Back up everything**, escolha **Create backup...** (Criar backup...).
3. Escolha uma senha para o backup e depois escolha **Create backup**.
4. Conclua a caixa de diálogo de salvamento. O nome de arquivo padrão é `whitenoise-backup.wnbk`.

O app informa **Backup created.** (Backup criado.) depois que o arquivo é gravado e atualiza **Last backup** (Último backup). Um salvamento cancelado não é um backup salvo. Guarde esta senha: nem a senha do cofre nem a senha de uma chave de identidade abrirão o arquivo, a menos que você tenha usado deliberadamente o mesmo valor.

## Importar um backup de configurações

> **Antes de importar:** o backup substitui as configurações e os arquivos incluídos, inclusive rascunhos e preferências locais. Salve antes o que você precisar da instalação de destino. Ele não mescla contas nem restaura chaves e conversas.

1. Abra **Settings > Storage**.
2. Escolha **Import...** (Importar...) e depois **Confirm import** (Confirmar importação).
3. Selecione o arquivo `.wnbk`.
4. Digite a senha escolhida quando esse arquivo foi criado e escolha **Import backup**.
5. Leia **Backup imported: … files restored.** (Backup importado: … arquivos restaurados.) e confira as configurações de que você precisava.

A tela de entrada também oferece **Import backup** para o mesmo formato de configurações. Se o arquivo não puder ser aberto, verifique se você selecionou o arquivo e a senha certos. Uma importação bem-sucedida informa uma contagem de arquivos, não a prova de que todas as configurações desejadas foram restauradas.

## Perda de senha, saída da conta e remoção de conta

Se você souber a senha atual do cofre, poderá alterá-la em **Keys & identity > Security > Change vault password** (Alterar senha do cofre). Digite a senha atual, uma nova senha e a confirmação dela e depois escolha **Change password** (Alterar senha). Isso não altera as senhas de chaves já exportadas nem de arquivos `.wnbk`.

**Sign out** (Sair) no seu perfil mantém as chaves desta conta no cofre do dispositivo, para que você possa entrar de novo pela tela de contas. Para um assinador remoto, ele remove a sessão salva do assinador e tenta encerrar a sessão remota; mantenha o assinador disponível para uma conexão futura.

> **Antes de remover uma conta:** o botão com o ícone de lixeira ao lado da conta exclui permanentemente as chaves e as conversas locais dela deste dispositivo. Ela não avisa os grupos de que a conta saiu. Faça antes o backup da identidade; um backup da chave não desfaz a perda do estado local das conversas.

O botão da lixeira abre **Remove this account?** (Remover esta conta?). Escolha **Remove** (Remover) para confirmar. Use **Sign out** em vez disso se você pretende manter os dados locais da conta.

> **Antes de excluir um cofre:** **Delete this vault** (Excluir este cofre) na tela da senha redefine o app e apaga dados. A senha não é recuperada. Ele remove o cofre e a fila, o cache de mídia, as figurinhas e os dados de GIFs salvos vinculados a ele. Um backup `.wnbk` não substitui esses segredos. Não existe recuperação de senha que os preserve.

Não use **Confirm: delete this vault** (Confirmar: excluir este cofre) para tentar resolver um erro de senha. Se você perdeu a senha, preserve os dados existentes do app e verifique seus backups separados de identidade ou de assinador antes de redefinir qualquer coisa. Veja [Problemas de acesso](/docs/troubleshooting/access) para saber como descrever o problema.
