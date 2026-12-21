# Relays

Os relays permitem que seu perfil publique informações, receba convites de chat e entregue mensagens. Cada perfil tem suas próprias configurações de relays. Os apps de outras pessoas leem suas listas de relays publicadas para saber onde alcançar você; se essas listas estiverem ausentes, as pessoas talvez não consigam convidar você.

## Funções dos relays

| Função | Rótulo no Android | Rótulo no iOS | Finalidade |
|---|---|---|---|
| Publicação | Onde publico (Perfil) | Retransmissões de conta | Publica seu perfil e suas informações de conexão. As edições são publicadas como sua lista de relays NIP-65. |
| Recebimento | Onde recebo (Caixa de entrada) | Relays da caixa de entrada | Onde as pessoas enviam convites de chat e de grupo para você. As edições são publicadas como sua lista de relays da caixa de entrada. |

Os controles de relays do Android e do iOS abaixo exigem URLs wss://. Para os controles de relays do Windows e do Linux, veja [Configurações para Linux e Windows](/docs/settings/linux). No macOS, veja [Configurações do macOS](/docs/settings/macos#relays).

## Android

<figure><a href="/docs/android/relays.svg"><img src="/docs/android/relays.svg" alt="Tela de relays com as listas publicadas Onde publico e Onde recebo destacadas, cinco relays do perfil e Adicionar Relay." loading="lazy" width="1080" height="2160" /></a><figcaption class="type-small">Listas de relays mostra se Onde publico e Onde recebo estão publicadas. Relays do perfil lista cada relay que este perfil usa. Selecione a imagem para ampliar.</figcaption></figure>

Abra **Configurações > Perfil > Relays de rede**. **Listas de relays** mostra se suas listas estão publicadas, e **Relays do perfil** lista cada relay que este perfil usa. Toque em um relay para abrir **Relé**, que mostra o endereço dele e as funções em **Usar para**.

### Adicionar um relay

1. Toque em **Adicionar Relay**.
2. Digite uma URL que comece com wss:// e que ainda não esteja na lista.
3. Em **Usar para**, escolha pelo menos uma função e salve.

### Remover um relay

Abra o relay e toque em **Remover Relay?**, depois confirme. Este perfil deixa de usar o relay, e os chats existentes mantêm os relays deles. Se for o único relay de uma função, **Remover Relay?** fica indisponível e a tela pede que você adicione antes outro relay para essa função.

### Listas de relays

O status mostra Publicado, Ausente ou Status indisponível. **Atualizar listas publicadas** verifica o status novamente. **Publicar listas ausentes** publica as listas pendentes para que as pessoas saibam onde falar com você. Se a publicação falhar, as configurações de relays são mantidas.

Um relay marcado como **Precisa de atenção** foi importado com um endereço que não é um endereço wss:// seguro ou que não pode ser usado. As funções atribuídas a ele foram mantidas na importação. Adicione um substituto seguro ou remova o relay importado.

Um relay .onion importado é marcado como **Precisa do Tor**. O White Noise não se conecta pelo Tor, então ignora esse relay. Ao editar as listas aqui, o White Noise as republica sem esse relay.

### Entrega de convites

**Entrega de convites** verifica os relays da sua lista **Onde recebo**. **Verificar relays de entrada** pede a cada relay seus convites, assim como faria quem estivesse enviando um, sem fazer alterações. Cada relay então mostra **Caixa de entrada verificada**, **Caixa de entrada não verificada** ou **Recusou sua caixa de entrada**.

Se houver risco de os convites não chegarem, aparece um aviso como **Só um relay de entrada** ou **Alguns relays de entrada recusaram sua caixa**. **Adicionar relay de entrada reserva**, **Adicionar um relay de entrada** e **Remover da lista de entrada** mudam sua lista de relays de recebimento para corrigir o problema. Nada é publicado até você confirmar. Se um relay removido da lista de recebimento também estiver em **Onde publico**, ele continua lá.

### Restaurar os padrões

> **Atenção:** **Restaurar relays padrão** substitui a lista de relays e as funções atribuídas deste perfil pelos padrões, e seus relays personalizados são removidos.

### Chat de suporte

**Fale com a equipe do White Noise**, em **Configurações** > **Ajuda e suporte**, exige um relay de recebimento publicado no perfil. Se a tela de suporte mostrar **Os relés do perfil precisam de atenção**, toque em **Abrir relés**.

## iOS

A imagem mostra uma versão local anterior do Simulador do iOS, não um binário da App Store. Veja os [detalhes das capturas do iPhone](/docs/compatibility#iphone).

<figure><a href="/docs/ios/relays.svg"><img src="/docs/ios/relays.svg" alt="Tela de relays do iOS mostrando Retransmissões de conta e Relays da caixa de entrada com os controles Adicionar relé." loading="lazy" width="1206" height="2120" /></a><figcaption class="type-small">Retransmissões de conta e Relays da caixa de entrada têm listas separadas. Estes são endereços de exemplo deste perfil sintético, não padrões garantidos. Selecione a imagem para ampliar.</figcaption></figure>

Abra **Configurações > Relés**. Uma lista vazia mostra Nenhum relé publicado.

1. Em **Retransmissões de conta** ou **Relays da caixa de entrada**, toque em **Adicionar relé**.
2. Digite uma URL de relay que comece com wss:// e toque em **Adicionar**.

Para remover um relay, deslize-o para a esquerda e exclua-o, ou toque em **Editar** e use os controles de exclusão. Cada lista precisa manter pelo menos um relay, então o White Noise mostra **Mantenha pelo menos um relé.** se você tentar remover o último.

**Listas de retransmissão publicadas** tem linhas expansíveis **NIP-65** e **Caixa de entrada** com os relays publicados em cada lista e uma contagem. O rodapé diz **Todas as listas de retransmissão são publicadas.** ou nomeia as listas ausentes e pede que você adicione um relay para publicá-las. Se a tela não carregar, toque em **Tentar novamente**.

Quando você entra, o White Noise verifica as listas de relays deste perfil e pode propor alterações antes de você continuar. Um relay proposto para remoção pode mostrar um motivo como “Este relay exige pagamento.”, “Este relay pede um login que o White Noise não consegue fornecer.” ou “Este relay não está mais em funcionamento.” Quando a verificação ficou incompleta, salvar a proposta pergunta **Salvar sem uma verificação completa?**. **Salvar mesmo assim** publica a alteração, e relays com defeito nela podem impedir que outras pessoas encontrem você ou alcancem sua caixa de entrada. Se um relay limitar a verificação, aguarde um momento e tente de novo.

## Chaves de convite

As chaves de convite, também chamadas de pacotes de chaves, são publicadas nos relays para que outras pessoas possam adicionar você a grupos. Veja [Identidade e chaves](/docs/settings/identity) e Grupos para [Android](/docs/using/groups/android), [iOS](/docs/using/groups/ios), [macOS](/docs/using/groups/macos) ou [Windows e Linux](/docs/using/groups/linux).
