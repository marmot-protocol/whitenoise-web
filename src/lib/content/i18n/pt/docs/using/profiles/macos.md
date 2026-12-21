# Seu perfil

Seu perfil contém nome, foto, endereço Nostr e uma descrição curta. Outras pessoas veem essas informações quando encontram seu perfil ou conversam com você. Trate esses dados como públicos. Qualquer pessoa na mesma rede pode vê-los, inclusive quem usa outros apps. As fotos podem continuar na internet mesmo depois que você as remove do perfil.

O texto segue o [código-fonte revisado do White Noise para macOS](/docs/compatibility#macos). Para abrir as configurações, escolha **White Noise > Configurações…** ou pressione Command + vírgula.

## Editar suas informações

1. Nas configurações, clique em **Perfil**.
2. Atualize **Nome**, **Sobre** e **Endereço Nostr**. O endereço Nostr é opcional e tem o formato name@example.com. O White Noise mostra **Verificado** ou **Não verificado** ao lado dele.
3. Para definir uma foto, clique em **Adicionar foto** ou **Alterar foto** e escolha **Escolher arquivo…** ou **Encontrar imagem na web…**. A busca na internet envia seus termos de busca ao Openverse.
4. Clique em **Salvar** ou em **Cancelar** para descartar as alterações.

O perfil mostra as informações atualizadas.

<figure><a href="/docs/macos/profile.svg"><img src="/docs/macos/profile.svg" alt="Configurações de Perfil no White Noise para macOS mostrando a barra lateral de configurações, o cartão de perfil e os campos Nome, Endereço Nostr e Sobre." loading="lazy" width="760" height="672" /></a><figcaption class="type-small">Configurações de Perfil com Nome, Endereço Nostr, Sobre e Adicionar perfil na barra lateral. Selecione a imagem para ampliar.</figcaption></figure>

## Compartilhar sua chave pública

As pessoas usam sua chave pública (npub) para encontrar você. Nas configurações, abra **Chaves do perfil**. Em **Chave pública**, clique em **Copiar npub** ou em **Mostrar o código QR do npub** para exibir um código que outra pessoa pode escanear.

## Trocar ou adicionar perfis

O White Noise permite manter vários perfis conectados neste Mac. Cada perfil tem suas próprias conversas e configurações.

- Clique no seu nome abaixo da lista de conversas. O painel mostra os perfis conectados. Selecione um para trocar de perfil ou clique em **Adicionar perfil…** para entrar ou criar outro.
- Nas configurações, o cartão de perfil no topo da barra lateral oferece as mesmas opções em **Mudar de perfil** ou **Adicionar perfil…**.

## Sair

1. Nas configurações, clique em **Sair…** na parte inferior da barra lateral.
2. Deixe **Apagar os dados deste Mac** desativado e clique em **Sair**.

Você sai do perfil. A conta e os dados locais permanecem neste Mac. Você pode entrar novamente com sua chave privada.

> **Aviso:** Ativar **Apagar os dados deste Mac** remove de forma permanente a conta e todos os dados dela que estão neste Mac. Faça antes um backup da chave privada e confirme se você consegue recuperá-la; veja [Importação de backup criptografado](/docs/settings/identity#encrypted-backup-import).

Para apagar os dados ao sair, ative **Apagar os dados deste Mac**, digite o nome do perfil em **Nome do perfil** e clique em **Sair e apagar dados**. Se este Mac estiver vinculado a outros dispositivos seus, eles mantêm as conversas de que participam e concluem a remoção deste Mac das conversas. Isso pode levar cerca de 30 segundos.

## Excluir um perfil

> **Aviso:** Excluir um perfil remove deste Mac as conversas, mídias e rascunhos do perfil e sua chave privada. Esses dados não voltam ao entrar novamente. Se este Mac for o seu único dispositivo para o perfil, você sai dos grupos e precisa de novos convites para retornar; se houver outros dispositivos vinculados, eles mantêm essas conversas e removem este Mac delas. Mensagens e informações do perfil podem permanecer com outras pessoas ou em relays independentes.

1. Faça um backup da chave privada e confirme se você tem uma cópia utilizável ou um método local confiável de descriptografia. Veja [Faça backup e recupere sua conta](/docs/using/recovery/macos) e [Importação de backup criptografado](/docs/settings/identity#encrypted-backup-import).
2. Nas configurações, clique em **Eliminar perfil** na barra lateral e depois em **Eliminar perfil…**.
3. Leia a lista do que será removido.
4. Digite o nome do perfil exatamente como aparece e clique em **Eliminar perfil**.

O perfil é removido deste Mac. Seus outros perfis permanecem.

Para remover todos os perfis e dados do White Noise de uma vez, veja **Apagar os dados do app** em [Configurações de privacidade e segurança](/docs/using/privacy/macos#erase-app-data).

## Veja também

- [Configurações de identidade](/docs/settings/identity)
- [Contatos](/docs/using/contacts/macos)
- [Configurações do macOS](/docs/settings/macos)
