# Seu perfil

Seu perfil contém seu nome, seu endereço Nostr verificado e uma bio curta. As pessoas veem esses dados quando encontram você ou conversam com você, então trate-os como públicos.

<figure><a href="/docs/ios/profile.svg"><img src="/docs/ios/profile.svg" alt="Perfil de Emerald Flounder com Nome, Endereço Nostr verificado em branco e Sobre em branco." loading="lazy" width="1206" height="2100" /></a><figcaption class="type-small">A tela Perfil mostra seus dados públicos. Este exemplo usa um nome fictício. Selecione a imagem para ampliar.</figcaption></figure>

## Editar seus dados

1. Abra **Perfil** e toque em **Editar**.
2. Atualize **Nome**, **Endereço Nostr verificado** (um endereço como nome@exemplo.com) e **Sobre**.
3. Toque em **Concluído** para salvar suas alterações, ou toque em **Cancelar** para descartá-las.

<figure><a href="/docs/ios/edit-profile.svg"><img src="/docs/ios/edit-profile.svg" alt="Formulário de Perfil editável com Cancelar, Concluído, Adicionar foto e o aviso de perfil público." loading="lazy" width="1206" height="2340" /></a><figcaption class="type-small">Edite seus dados públicos e depois escolha Concluído para salvar ou Cancelar para descartar. Selecione a imagem para ampliar.</figcaption></figure>

Resultado esperado: a tela Perfil mostra seus dados atualizados. Se o White Noise informar **Não foi possível salvar seu perfil**, verifique sua conexão e toque em **Tentar novamente**. Se informar **Não foi possível carregar seu perfil**, toque em **Tentar novamente** para carregá-lo de novo.

## Compartilhar seu perfil

1. Em **Configurações**, toque no cartão de perfil no topo (sua foto e seu nome, com um ícone de QR) para abrir **Compartilhar e conectar**.
2. Use o seletor **Modo** para alternar entre **Compartilhar** e **Conectar**. Em **Compartilhar**, seu código QR aparece com a legenda **Escaneie para conectar.**
3. Toque no botão **Compartilhar perfil** no canto superior direito e depois escolha **Compartilhar URL do perfil** ou **Compartilhar imagem do perfil**.

<figure><a href="/docs/ios/share-profile.svg"><img src="/docs/ios/share-profile.svg" alt="Aba Compartilhar com o npub público do perfil sintético e o código QR Escaneie para conectar." loading="lazy" width="1206" height="2340" /></a><figcaption class="type-small">Mostre o código QR do seu perfil público para se conectar. A identidade da imagem é apenas um exemplo. Selecione a imagem para ampliar.</figcaption></figure>

Um indicador de progresso aparece enquanto o White Noise prepara a foto do perfil. Se o compartilhamento falhar, o White Noise pede que você tente de novo.

## Trocar de perfil ou adicionar perfis

Abra **Configurações**. A linha de gerenciamento de perfis abaixo do cartão de perfil depende de quantos outros perfis estão conectados neste dispositivo:

- Com apenas o seu perfil atual, a linha diz **Adicionar perfil**. Toque nela para adicionar outro perfil.
- Com um ou mais outros perfis, a linha mostra as fotos deles e diz **Trocar de perfil**. Toque nela e depois escolha um perfil conectado ou toque em **Adicionar perfil**.

## Sair

1. Em **Configurações**, toque em **Sair**.
2. Deixe **Apagar dados locais** desativado e toque em **Sair**.

Resultado esperado: você sai da conta, e este perfil e as conversas dele permanecem neste dispositivo. Se outros perfis estiverem conectados, escolha um para continuar ou toque em **Adicionar perfil**. Quando você abrir **Entrar** na tela de boas-vindas mais tarde, este perfil aparece em **Pronto para iniciar sessão**. O botão **Entrar** dele ainda exige a chave privada do perfil. Toque em **Iniciar sessão com outra conta** para usar uma chave diferente.

Para apagar também as conversas, a mídia e a chave secreta deste perfil neste dispositivo, ative **Apagar dados locais**, digite o nome do perfil em **Nome do perfil** e toque em **Terminar sessão e eliminar dados**. Sem outros dispositivos vinculados, você sai dos seus grupos e precisa de novos convites para voltar. Se este perfil tiver outros dispositivos vinculados, eles mantêm as conversas de que participam e terminam de remover este dispositivo delas, e você sai apenas das demais conversas. Sair das conversas pode levar até um minuto. Seus outros dispositivos vinculados levam cerca de 30 segundos para remover este dispositivo das conversas deles. Mantenha o White Noise aberto até o fim da limpeza. Se parte dos dados não puder ser removida, **Detalhes da limpeza** lista o que foi removido e o que pode restar.

## Excluir um perfil

> **Aviso:** **Eliminar perfil** faz logout e remove permanentemente deste dispositivo as conversas, a mídia, os rascunhos, a chave secreta e as configurações locais deste perfil. Entrar de novo com uma chave secreta salva mantém a mesma identidade Nostr, mas as conversas e a mídia excluídas não serão restauradas, e você precisará de novos convites para voltar aos grupos. As mensagens e as informações de perfil mantidas por outras pessoas ou por relays independentes podem permanecer.

1. Faça o backup da sua chave privada e confirme que o backup foi salvo. Para um backup criptografado, siga [Importação de backup criptografado](/docs/settings/identity#encrypted-backup-import) e confirme que você consegue recuperar sua chave antes de excluir qualquer coisa.
2. Abra **Configurações** e toque em **Eliminar perfil**.
3. Leia o resumo do que será excluído.
4. Em **Nome do perfil**, digite o nome do perfil exatamente como aparece.
5. Toque em **Eliminar perfil** e mantenha o White Noise aberto. Sair das conversas pode levar até um minuto. Seus outros dispositivos vinculados levam cerca de 30 segundos para remover este dispositivo das conversas deles.

Resultado esperado: o perfil some deste dispositivo. Se a limpeza estiver incompleta, **Detalhes da limpeza** mostra o que pode restar.

Para limpar o app inteiro, **Privacidade e segurança** tem **Apagar dados do app**. Ele faz logout de todos os perfis e remove permanentemente todos os dados do White Noise deste iPhone.

Para saber mais sobre chaves, sair da conta e apagar dados, veja [Configurações de identidade](/docs/settings/identity).

## Relacionados

- [Configurações de identidade](/docs/settings/identity)
- [Contatos no iOS](/docs/using/contacts/ios)
- [Seu perfil no Android](/docs/using/profiles/android)
