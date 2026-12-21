# Configurações do iOS

## Estrutura das configurações

O cartão do seu perfil fica no topo das Configurações. Toque no cartão ou no ícone de código QR ao lado dele para abrir **Compartilhar e conectar**. Um selo de cadeado aparece ao lado do cartão quando este dispositivo está pronto para conversas com criptografia resistente à computação quântica. Toque no selo para ver uma nota curta que diz isso. Veja [Criptografia resistente à computação quântica](/docs/using/groups/ios#quantum-safe-encryption).

Abaixo do cartão, **Adicionar perfil** aparece quando há só um perfil conectado. Com mais perfis, **Trocar de perfil** mostra até três dos seus outros perfis, com um selo +número quando você tem mais.

As outras linhas ficam em quatro grupos:

1. **Perfil**, **Chaves do perfil** e **Dispositivos**
2. **Notificações** e **Aparência**
3. **Privacidade e segurança**, **Data & Storage** (dados e armazenamento), **Relés** e **Agentes de IA**
4. **Conversar com o suporte**, **Doar** e **Ferramentas de desenvolvedor**

**Eliminar perfil** e **Sair** ficam na parte inferior, seguidos da versão do app (White Noise · versão). No iPad, as Configurações abrem na barra lateral, e **Compartilhar e conectar** e **Dispositivos** abrem na área principal.

<figure><a href="/docs/ios/settings.svg"><img src="/docs/ios/settings.svg" alt="Configurações do iOS mostrando o perfil sintético com o selo Seguro contra quântica e as configurações agrupadas, incluindo Dispositivos, Data &amp; Storage e Agentes de IA." loading="lazy" width="1206" height="2420" /></a><figcaption class="type-small">Configurações agrupadas por controles de conta e do app, com o selo Seguro contra quântica ao lado do perfil sintético. Selecione a imagem para ampliar.</figcaption></figure>

## Perfis

- **Trocar de perfil** permite escolher um perfil conectado ou adicionar um novo.
- **Perfil** mostra seu Nome e o texto Sobre, além de um Endereço Nostr verificado (um endereço como name@example.com). Toque em **Editar** para alterá-los e em **Concluído** para salvar. Toque em **Tentar novamente** se o salvamento falhar. Veja [Perfis](/docs/using/profiles/ios).
- Toque no **cartão do perfil no topo das Configurações**, ou no ícone de código QR ao lado dele, para abrir **Compartilhar e conectar**. **Compartilhar** mostra seu código QR e as ações de compartilhamento; **Conectar** escaneia o código QR do perfil de outra pessoa. Isso não é uma linha separada das Configurações.
- **Chaves do perfil** mostra seu `npub` público e os controles de backup da chave privada: **Fazer backup com senha** ou **Fazer backup sem senha**. Mostrar ou copiar a chave privada exige confirmação. Veja [Identidade e chaves](/docs/settings/identity).
- **Dispositivos** lista os dispositivos vinculados a este perfil e vincula novos. Veja [Dispositivos](#devices).
- **Relés** tem Retransmissões de conta e Relés da caixa de entrada. Veja [Relays](/docs/settings/relays).

## Dispositivos

Um dispositivo vinculado recebe suas conversas e pode ler e enviar mensagens como você. Vincule apenas um dispositivo que você mesmo está configurando e que está na sua frente. O White Noise nunca entra em contato com você para pedir que vincule um dispositivo ou compare emojis; então, se alguém pedir qualquer uma dessas coisas, é golpe.

Abra **Configurações > Dispositivos**. **Este dispositivo** aparece primeiro e depois **Seus outros dispositivos**. Cada linha mostra o nome do dispositivo, o app, quando ele esteve ativo pela última vez e qualquer status, como **Inativo** ou **Sem atividade há 30 dias**. Se este dispositivo ainda não estiver vinculado, a tela diz **Este dispositivo não está vinculado a nenhum outro dispositivo.**

<figure><a href="/docs/ios/devices.svg"><img src="/docs/ios/devices.svg" alt="Configurações de Dispositivos mostrando Adicionar um novo dispositivo, Vincular a outro dispositivo, Logins para revisar e Device Group Repair." loading="lazy" width="1206" height="2200" /></a><figcaption class="type-small">Dispositivos mostra ações de vinculação, Logins para revisar e Device Group Repair. Nenhum dispositivo foi vinculado durante a captura. Selecione a imagem para ampliar.</figcaption></figure>

### Vincular um novo dispositivo

Os dois dispositivos precisam de uma versão atualizada do White Noise e precisam estar online. O dispositivo que já tem suas conversas precisa de um código de acesso, senão não consegue mostrar os emojis. Um perfil pode ter até 20 dispositivos.

1. No novo dispositivo, instale o White Noise e entre com a chave privada deste perfil. Se o novo dispositivo ainda estiver na configuração inicial, ele oferece a vinculação na hora; veja [Vincular este iPhone](/docs/get-started/install/ios#link-this-iphone) e continue no passo 3.
2. No novo dispositivo, abra **Configurações > Dispositivos**, toque em **Vincular a outro dispositivo** e depois em **Iniciar vinculação**. A solicitação expira depois de 10 minutos.
3. No dispositivo que tem suas conversas, toque no aviso **Um dispositivo quer se vincular** na lista de conversas, ou na solicitação em **Solicitações de vinculação**, em **Configurações > Dispositivos**.
4. **Você iniciou isso?** pede que você confirme que iniciou a vinculação e que o novo dispositivo está na sua frente. Se as duas coisas forem verdade, toque em **O novo dispositivo está comigo**. Esse botão fica disponível depois de alguns segundos, ou depois de uma espera maior se você estiver em uma ligação.
5. Toque no botão para mostrar os emojis e autentique-se com o Face ID, o Touch ID ou seu código de acesso.
6. Confira se os dois dispositivos mostram os mesmos emojis, na mesma ordem. No novo dispositivo, toque em **Correspondem**.
7. No dispositivo que tem suas conversas, você pode alterar o nome do novo dispositivo e as opções **Adicionar a todas as minhas conversas** e **Trazer histórico de conversas**. As duas vêm ativadas. Depois confirme que os emojis correspondem para vincular o dispositivo.

O novo dispositivo então mostra **Dispositivo vinculado**, e você pode dar um nome a ele ali com **Salvar nome**. As conversas aparecem nele à medida que seu outro dispositivo o adiciona. As conversas que precisam de uma atualização são ativadas quando todos que participam delas atualizam o White Noise. Veja [Dispositivos vinculados em uma conversa](/docs/using/groups/ios#linked-devices-in-a-chat).

**Adicionar um novo dispositivo**, em **Configurações > Dispositivos**, mostra estes passos no dispositivo que tem suas conversas e aguarda a solicitação. Se este dispositivo já estiver vinculado a outros, vinculá-lo a outro dispositivo o move para a lista desse dispositivo.

Se os emojis forem diferentes, toque em **Não correspondem**. Os dispositivos não são vinculados. Se você não esperava emojis diferentes, outra pessoa pode ter sua chave privada.

Se você não iniciou uma solicitação, ou se alguém pediu que você a aprovasse, toque em **Eu não iniciei isso** ou **Alguém me pediu para fazer isso**. O White Noise interrompe a vinculação e marca esse login como não sendo seu.

Se vários dispositivos pedirem para se vincular ao mesmo tempo, nenhum deles pode ser vinculado. Cancele no novo dispositivo e tente de novo.

### Alterar um dispositivo vinculado

Toque em um dispositivo em **Configurações > Dispositivos** para abrir os detalhes dele.

- **Nome**: Seus dispositivos veem este nome. Edite-o e toque em **Salvar**.
- **Adicionar a todas as minhas conversas**: Permite que seus dispositivos adicionem este às conversas de que ele ainda não participa. Desativar não o remove de nenhuma conversa.
- **Trazer histórico de conversas**: Envia a ele as mensagens anteriores quando ele é adicionado a uma conversa.
- **Manter mesmo inativo**: Impede que seus dispositivos o removam depois de muito tempo sem atividade. Esta opção não aparece para o dispositivo que você está usando.

Seus dispositivos marcam um dispositivo como **Inativo** quando não têm notícias dele há cerca de um mês. A menos que você toque em **Manter este dispositivo**, ele é removido depois de cerca de três meses.

### Remover um dispositivo

Remover um dispositivo o tira da sua lista de dispositivos e de todas as conversas das quais ele pode ser removido, e ele deixa de receber mensagens nessas conversas. Um administrador de uma conversa pode removê-lo de qualquer conversa que ainda o inclua. Para usar esse dispositivo de novo, é preciso entrar nele e vinculá-lo outra vez.

Abra **Configurações > Dispositivos**, toque no dispositivo, toque em **Remover dispositivo** e confirme com **Remover**.

Para o dispositivo que você está usando, saia com **Apagar dados locais** ativado. Veja [Sair e eliminar o perfil](#sign-out-and-delete-profile).

Se um dos seus outros dispositivos remover este, **Dispositivo desvinculado** aparece, e este dispositivo deixa de receber as mensagens desse perfil. Toque em **Remover deste dispositivo** para excluir os dados deste perfil aqui, ou em **Mais tarde**.

### Revisar logins

**Logins para revisar** lista os logins neste perfil que este dispositivo não reconhece. Toque em **Verificar agora** para procurar de novo.

- Se um login for seu, toque nele ou escolha, no menu de ações dele, a opção para confirmar e vincular o dispositivo. Depois siga os passos nesse dispositivo.
- **Agora não** deixa para depois.
- **Não fui eu** pergunta **Marcar o login como não seu?**. Seus dispositivos passam a recusar a vinculação desse login e avisam você sobre ele. Isso é difícil de desfazer, então use apenas se você não entrou ali.
- **Não, começar do zero** deixa de perguntar sobre logins anteriores. Depois disso, só as conversas para as quais você for convidado a partir de então aparecem neste dispositivo. Você ainda pode vinculá-lo a um dos seus outros dispositivos mais tarde.

Se **Outra pessoa pode ter sua chave privada** aparecer, o White Noise detectou atividade do seu perfil que não conseguiu atribuir aos seus dispositivos. Quem tem sua chave privada pode usar seu perfil. Veja [Identidade e chaves](/docs/settings/identity).

### Corrigir problemas de vinculação

- **Este dispositivo está dessincronizado** significa que este dispositivo não consegue mais acompanhar seus outros dispositivos. Toque em **Redefinir e vincular novamente** e depois vincule-o de novo a outro dispositivo.
- Em **Device Group Repair** (reparo do grupo de dispositivos), **Reset Device Group** (redefinir o grupo de dispositivos) descarta apenas a cópia deste dispositivo do grupo oculto que conecta seus dispositivos. Isso não tira você da conta, não exclui conversas nem remove suas chaves. Depois, vincule seus dispositivos de novo.

## Aparência

| Controle | Efeito |
|---|---|
| Tema | Segue a aparência do seu dispositivo, ou usa sempre um tema claro ou escuro. |
| Densidade | Escolha o espaçamento **Compacta**, **Padrão** ou **Espaçosa**. |
| Idioma | **Sistema** segue o idioma do seu dispositivo. As outras escolhas atualizam o White Noise imediatamente. |
| Reação com toque duplo | Escolha o emoji enviado quando você toca duas vezes em uma mensagem. O padrão é 👍. |
| Manter pressionado para ditar | No iOS 26 ou posterior, mantenha pressionado o campo de mensagem com o teclado oculto e solte para enviar o texto reconhecido. Vem ativado; a seção **Ditado** também mostra o status do **Modelo de fala** e **Baixar modelo de fala** quando necessário. |

Return insere uma nova linha; não há uma opção **Return Key Sends** (Enviar com Return) nesta versão. As pré-visualizações de links foram para **Privacidade e segurança**; veja [Privacidade e segurança](#privacy--security). O ditado transcreve a fala neste dispositivo sem salvar nem enviar o áudio, mas o iOS pode baixar um modelo de fala da Apple. Veja [Manter pressionado para ditar](/docs/using/messages/ios#hold-to-dictate) para cancelamento, bloqueio, idiomas compatíveis e o comportamento de soltar para enviar.

<figure><a href="/docs/ios/appearance.svg"><img src="/docs/ios/appearance.svg" alt="Configurações de Aparência com Tema, Densidade, Idioma, Reação com toque duplo e Ditado." loading="lazy" width="1206" height="2280" /></a><figcaption class="type-small">Aparência controla Tema, Densidade, Idioma, Reação com toque duplo e Ditado. Selecione a imagem para ampliar.</figcaption></figure>

<figure><a href="/docs/ios/dictation.svg"><img src="/docs/ios/dictation.svg" alt="Configurações de ditado com Manter pressionado para ditar ativado, Modelo de fala Pronto e instruções para soltar para enviar, deslizar para cima para bloquear ou para a esquerda para cancelar." loading="lazy" width="1206" height="780" /></a><figcaption class="type-small">Aparência inclui Manter pressionado para ditar e Modelo de fala no iOS 26 ou posterior. Pronto é o status do modelo informado pelo simulador, não uma transcrição de fala verificada. Selecione a imagem para ampliar.</figcaption></figure>

## Notificações

| Controle | Efeito |
|---|---|
| Notificações locais | Em **Perfil atual**, cria notificações de mensagens neste iPhone para este perfil. Sem o Native Push, elas podem chegar apenas quando o White Noise está ativo. |
| Native Push | Em **Perfil atual**, usa um sinal genérico de despertar para verificar novas mensagens em segundo plano. Os detalhes das mensagens ficam neste iPhone. |
| Menções em chats silenciados | Você recebe notificações quando alguém menciona você em chats silenciados, inclusive nos chats definidos como Nada. Vale para todos os perfis deste dispositivo. |
| Pré-visualização de notificações | Em **Todos os perfis neste dispositivo**, controla quantas informações da mensagem uma notificação mostra. Veja os modos abaixo. |

| Modo de pré-visualização | Exemplo para uma mensagem de chat em grupo |
|---|---|
| Remetente e mensagem | Captain Acorn: Traga lanches de reserva. |
| Apenas o remetente | Captain Acorn enviou uma mensagem |
| Genérico | Texto geral que omite o remetente e a mensagem |

Se as notificações estiverem desativadas, toque em **Permitir notificações** ou em **Abrir Configurações**, conforme oferecido, e permita-as nas Configurações do iOS. Os controles de pré-visualização e de menções exigem que as Notificações locais estejam ativadas e autorizadas. **Tentar novamente**, em Native Push, tenta de novo uma configuração de push incompleta. Uma seção Desenvolvedor aparece com as Ferramentas de desenvolvedor ativadas. Veja [Notificações](/docs/using/notifications/ios).

## Uso de dados

Abra **Configurações > Data & Storage** (dados e armazenamento). Essa tela substitui as linhas separadas Uso de dados e Gerenciar armazenamento.

- **Chat Attachments** (anexos nas conversas): Escolha de quem as fotos, os áudios, os vídeos e os arquivos são baixados automaticamente: **Desativado**, **Contacts** (contatos: pessoas que você segue e conversas individuais aceitas) ou **Accepted Chats** (conversas aceitas: os contatos, mais todas as conversas e grupos aceitos). O padrão é **Accepted Chats**, ou **Desativado** enquanto o Modo de Isolamento do iOS estiver ativado. Você sempre pode tocar em uma mídia para baixá-la. A mesma configuração aparece em **Privacidade e segurança**.
- **Download automático**: Defina Fotos, Áudio, Vídeos e Arquivos como **Nunca**, **Somente Wi-Fi** ou **Wi-Fi e dados móveis**. Somente Wi-Fi exclui pontos de acesso pessoais e o Modo de Dados Reduzidos. Essas linhas mostram Desativado e não podem ser alteradas enquanto **Chat Attachments** estiver em **Desativado**. **Redefinir as configurações de download automático** aparece depois de você alterar os padrões.
- **Qualidade da mídia enviada**: Em **Mídia enviada**, escolha **Padrão** ou **Alta** para **Fotos e mensagens de voz**. Os metadados das fotos que podem revelar dados pessoais, incluindo a localização, são removidos nos dois níveis. Os vídeos mantêm a qualidade original, mas os metadados de localização, dispositivo e data são removidos deles antes do envio, mesmo que esta tela diga que os vídeos são enviados sem alterações.
- **Gerenciar armazenamento**: Em **Storage** (armazenamento). Veja [Gerenciar armazenamento](#manage-storage).

O carregamento automático de GIFs remotos agora é definido em **Privacidade e segurança**; veja [Privacidade e segurança](#privacy--security). A versão revisada não oferece mais a antiga tela de configurações de **Armazenamento de downloads**.

## Gerenciar armazenamento

Abra **Configurações > Data & Storage** e toque em **Gerenciar armazenamento**, em **Storage**. Essa tela mostra o que este perfil guarda neste dispositivo em **Armazenamento usado**. Os outros perfis são contados separadamente.

- **Manter mídia**: Mantenha os anexos **Para sempre**, ou por **1 ano**, **6 meses** ou **30 dias**. Com um prazo mais curto, os anexos que já passaram do prazo são removidos na hora. Os demais são removidos quando o prazo termina.
- **Cache**: **Limpar cache** remove as fotos de perfil e de grupo baixadas. Elas são baixadas de novo quando você precisar delas.
- **Liberar espaço**: **Maiores anexos** lista os anexos por tamanho, e **Remover anexos antigos** remove os anexos mais antigos que a idade que você escolher. Abra um chat em **Bate-papos** para tocar em **Remover todos os anexos** ou remover só os mais antigos desse chat. Deslize um anexo para a esquerda para removê-lo.

As mensagens continuam mostrando os anexos removidos do dispositivo, e você pode baixá-los de novo enquanto ainda estiverem disponíveis.

Veja [Mídia](/docs/using/media/ios).

## Privacidade e segurança

| Controle | Efeito |
|---|---|
| Ocultar conteúdo sensível | Oculta o conteúdo do app no seletor de apps e enquanto o iOS detecta gravação ou compartilhamento de tela. As capturas de tela comuns continuam funcionando. |
| Exigir Face ID / Touch ID / Optic ID / código | Bloqueia o White Noise quando você sai. O rótulo do botão indica o método disponível, e o código do seu dispositivo funciona quando a autenticação biométrica não está disponível. Defina antes um código no dispositivo. |
| Bloqueio automático | Aparece enquanto o bloqueio está ativado. Escolha imediatamente, após 1 minuto, após 5 minutos ou após 15 minutos. |
| Chat Avatars (avatares nas conversas) | Em **Media & External Content** (mídia e conteúdo externo), escolhe de quem as fotos de perfil são baixadas automaticamente e quando as fotos de perfil e de grupo aparecem sem um toque. Perfis bloqueados e convites não aceitos continuam ocultos. |
| Chat Attachments (anexos nas conversas) | Escolhe de quem as fotos, os áudios, os vídeos e os arquivos seguem suas configurações de Download automático em **Data & Storage**. |
| Link Previews (pré-visualizações de links) | Escolhe de quem as pré-visualizações de links carregam automaticamente nas conversas. Carregar uma pré-visualização compartilha seu endereço IP com o site do link e com quem hospeda a imagem. |
| Remote GIFs (GIFs remotos) | Escolhe de quem os GIFs carregam automaticamente. Carregar um GIF compartilha com o GIPHY seu endereço IP e o GIF solicitado. Quando desativado, toque em um GIF para carregá-lo. |
| Usuários bloqueados | Lista as pessoas que você bloqueou. Veja abaixo. |
| Política de privacidade | Abre a política de privacidade do White Noise. |
| Diagnóstico e melhorias | Mostra um resumo da sua escolha de compartilhamento e abre os controles de diagnóstico. Veja [Diagnóstico do iOS](/docs/settings/ios/diagnostics). |
| Apagar dados do app | Em **Dados do dispositivo**, desconecta todos os perfis e remove todos os dados do White Noise deste iPhone. |

Cada linha de **Media & External Content** oferece **Desativado**, **Contacts** ou **Accepted Chats**. Contacts são as pessoas que você segue e as conversas individuais aceitas. Os convites pendentes sempre aguardam um toque. As quatro linhas têm **Accepted Chats** como padrão, ou **Desativado** enquanto o Modo de Isolamento do iOS estiver ativado. Uma escolha sua continua valendo com o Modo de Isolamento ativado ou desativado. **Reset to Defaults** (restaurar padrões) aparece depois que você altera uma delas. Veja [Modo de Isolamento](/docs/using/privacy/ios#lockdown-mode).

> **Atenção:** Apagar dados do app é permanente. Remove todos os perfis e todos os chats, mídias, rascunhos, chaves e configurações locais deste iPhone. Para continuar, você deve digitar três palavras de confirmação exatamente. Faça antes o backup da chave privada de cada perfil. Antes de apagar, siga [Importação de backup criptografado](/docs/settings/identity#encrypted-backup-import) e confirme que você consegue recuperar cada chave. Se o apagamento parar no meio, anote o erro. Tente de novo ou inicie a recuperação somente se o app mostrar essa opção; caso contrário, entre em contato com o suporte antes de excluir o app ou tentar de novo.

**Usuários bloqueados**: Bloquear oculta as mensagens da pessoa e impede que você envie mensagens a ela em chats diretos, e o histórico existente é mantido. A lista mostra apenas iniciais e não carrega fotos de perfil. Se você desbloquear alguém, as mensagens dessa pessoa voltam a aparecer e você pode enviar mensagens a ela. Quando você bloqueia alguém pelo perfil dela, **Bloquear e denunciar** também notifica a equipe do White Noise. Veja [Privacidade](/docs/using/privacy/ios).

## Agentes de IA

Seu agente roda na sua própria máquina ou servidor como uma conta Marmot separada, e você conversa com ele aqui como com qualquer contato. Use apenas um agente que você mesmo executa e em que confia.

1. Em **Prompt de configuração**, toque em **Prompt de configuração do agente** para mostrar o prompt, ou toque no botão de copiar para copiá-lo.
2. Cole o prompt no seu agente. Ele inclui seu npub, que é sua chave pública. Sua chave privada fica fora do prompt.
3. O agente explica como funciona e pede sua aprovação antes de alterar qualquer coisa.
4. Quando o agente compartilhar o npub dele, adicione-o como contato em **Novo chat** e comece a conversar.

**Agentes suportados** lista os agentes com os quais o prompt funciona. **Configuração manual** mostra seu npub com um botão de copiar e um link para a **Documentação do conector de agentes**.

<figure><a href="/docs/ios/ai-agents.svg"><img src="/docs/ios/ai-agents.svg" alt="Configurações de Agentes de IA mostrando Sobre agentes de IA, o Prompt de configuração do agente e Agentes suportados." loading="lazy" width="1206" height="2380" /></a><figcaption class="type-small">Agentes de IA reúne o Prompt de configuração do agente e a lista Agentes suportados. Selecione a imagem para ampliar.</figcaption></figure>

## Suporte e doações

- **Conversar com o suporte** abre seu chat com o Suporte do White Noise. Se falhar, toque em **Tentar novamente**.
- **Doar** apoia a Internet Privacy Foundation (IPF). Você pode contribuir **Uma vez** ou **Mensal**. A tela pode mostrar a atividade de cobrança recente, todos os Pagamentos, as faturas e **Gerir doação mensal**, e avisa quando o Apple Pay não está disponível. Se o acesso ao histórico de doações não estiver mais disponível neste dispositivo, uma nova doação não restaura os pagamentos anteriores.

## Ferramentas de desenvolvedor

As **Ferramentas de desenvolvedor** servem apenas para desenvolvimento e testes. O botão **Ferramentas de desenvolvedor** ativa ferramentas técnicas para este perfil.

- **Demonstração para revisão do app** cria Johnny Appleseed como um segundo perfil e publica eventos reais de perfil, KeyPackage, grupo e mensagem pelos seus relays. **Limpar a configuração salva da demonstração** deixa no lugar os perfis e os eventos já publicados.
- **Modo de depuração do chat** adiciona detalhes técnicos às conversas. **Simulate Lockdown Mode** (simular o Modo de Isolamento) aplica neste dispositivo, para testes, os padrões do Modo de Isolamento para mídia, avatares, pré-visualizações de links e GIFs.
- **Pacotes de chaves** marca cada chave publicada como **Seguro contra quântica** ou **Clássica**. **Diagnóstico de inicialização** e **Grupos em quarentena** também ficam aqui. Em Grupos em quarentena, **Tentar recuperação novamente** mantém seu histórico e a validação no lugar, e a sua participação no grupo continua a mesma.
- **Registros de diagnóstico** permite exportar os registros de auditoria. Veja [Diagnóstico do iOS](/docs/settings/ios/diagnostics).

## Sair e eliminar o perfil

As duas ações ficam na parte inferior da tela principal das Configurações e se aplicam ao perfil ativo.

- **Sair** abre uma janela. Com **Apagar dados locais** desativado, seu perfil e suas conversas permanecem neste dispositivo; toque em **Sair**. Com ele ativado, as conversas, a mídia e a chave secreta deste perfil são apagadas deste dispositivo. Se você tiver dispositivos vinculados, eles mantêm as conversas de que participam e terminam de remover este dispositivo delas, e você sai das demais conversas. Sem dispositivos vinculados, você sai dos seus grupos. Digite o nome do perfil em **Nome do perfil** e toque em **Terminar sessão e eliminar dados**. Se a saída falhar, a janela diz Não foi possível sair. Tente novamente.
- **Eliminar perfil** desconecta você e remove permanentemente deste dispositivo os chats, a mídia, os rascunhos, a chave secreta e as configurações locais deste perfil. Se você tiver dispositivos vinculados, eles mantêm as conversas de que participam e terminam de remover este dispositivo delas, e você sai das demais conversas. Sem dispositivos vinculados, você sai dos seus grupos. Seus outros perfis não são afetados. Digite o nome do perfil em **Nome do perfil** para ativar o botão. Se falhar, a tela diz Não foi possível apagar o perfil.

Cópias de mensagens e de informações de perfil mantidas por outras pessoas ou por relays independentes podem permanecer. Mantenha o White Noise aberto até a limpeza terminar. Sair das conversas pode levar até um minuto; com dispositivos vinculados, seus outros dispositivos terminam de remover este em cerca de 30 segundos. Confira **Detalhes da limpeza** se alguma etapa da limpeza não puder terminar. A tela também pode dizer que não foi possível alcançar seus outros dispositivos; nesse caso, eles podem continuar listando este dispositivo até que você o remova em um deles. Se houver outros perfis conectados, escolha um para continuar; caso contrário, use **Entrar**. Um perfil salvo em **Pronto para iniciar sessão** ainda precisa da chave privada dele.

Leia [Identidade e chaves](/docs/settings/identity) antes de usar qualquer uma das duas.

## Como o iOS difere do Android

| Tópico | iOS | Android |
|---|---|---|
| Tema | Dispositivo, claro ou escuro | Acrescenta AMOLED, cor de ação e cores dos balões |
| Tecla Enter | Return insere uma nova linha | Opção Comportamento da tecla Enter, e Shift+Enter sempre insere uma nova linha |
| Ditado | Mantenha pressionado o campo de mensagem no iOS 26+; botão e status do modelo em Aparência | Configurações de ditado separadas |
| Emojis personalizados e figurinhas | Menu **+** do campo de mensagem, com conjuntos de emojis e pacotes de figurinhas | Controles e configurações separados |
| Pastas, leitura em voz alta e tradução | **Ler em voz alta** fica nas ações da mensagem (sem tela de configurações separada); sem configurações de pastas ou tradução | Telas de configurações separadas |
| Privacidade da tela | Ocultar conteúdo sensível, e as capturas de tela continuam funcionando | Segurança da tela bloqueia as capturas de tela |
| Bloqueio do app | Face ID/Touch ID/código, com atraso do Bloqueio automático | Bloqueio de tela do dispositivo, com Bloqueio automático |
| Remoção de dados | Sair (com Apagar dados locais opcional) e Eliminar perfil nas Configurações, Apagar dados do app em Privacidade e segurança | Sair e Sair & apagar em Chaves do perfil |
| Relatórios de bugs | Conversar com o suporte | Relatar um bug (GitHub público) e Conversar com o suporte |
| Doações | Única ou mensal, dentro do app | Abre uma página de doação |
