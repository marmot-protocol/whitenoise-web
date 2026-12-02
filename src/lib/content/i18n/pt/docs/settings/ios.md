# Configurações do iOS

## Estrutura das configurações

O topo das Configurações mostra seu perfil e até três outros perfis conectados, com um selo +número quando você tem mais. **Trocar de perfil** e **Adicionar perfil** também ficam aqui. A parte inferior da tela tem **Eliminar perfil** e **Sair**, e a versão do app (White Noise · versão) também aparece ali.

<figure><a href="/docs/ios/settings.svg"><img src="/docs/ios/settings.svg" alt="Configurações do iOS mostrando o perfil de exemplo e as principais seções de configurações." loading="lazy" width="1206" height="2240" /></a><figcaption class="type-small">Seu perfil e Adicionar perfil aparecem acima das configurações principais. Este exemplo tem um perfil conectado. Selecione a imagem para ampliar.</figcaption></figure>

## Perfis

- **Trocar de perfil** permite escolher um perfil conectado ou adicionar um novo.
- **Perfil** mostra seu Nome e o texto Sobre, além de um Endereço Nostr verificado (um endereço como name@example.com). Toque em **Editar** para alterá-los e em **Concluído** para salvar. Toque em **Tentar novamente** se o salvamento falhar. Veja [Perfis](/docs/using/profiles/ios).
- Toque no **cartão do perfil no topo das Configurações** para abrir **Compartilhar e conectar**. **Compartilhar** mostra seu código QR e as ações de compartilhamento; **Conectar** escaneia o código QR do perfil de outra pessoa. Isso não é uma linha separada das Configurações.
- **Chaves do perfil** mostra seu `npub` público e os controles de backup da chave privada: **Fazer backup com senha** ou **Fazer backup sem senha**. Mostrar ou copiar a chave privada exige confirmação. Veja [Identidade e chaves](/docs/settings/identity).
- **Relés** tem Retransmissões de conta e Relés da caixa de entrada. Veja [Relays](/docs/settings/relays).

## Aparência

| Controle | Efeito |
|---|---|
| Tema | Segue a aparência do seu dispositivo, ou usa sempre um tema claro ou escuro. |
| Densidade | Escolha o espaçamento **Compacta**, **Padrão** ou **Espaçosa**. |
| Idioma | **Sistema** segue o idioma do seu dispositivo. As outras escolhas atualizam o White Noise imediatamente. |
| Mostrar pré-visualizações de links | Mostra o título e a imagem dos links nos chats. Carregar uma prévia revela seu endereço IP ao site do link e ao site que hospeda a imagem dele. |
| Manter pressionado para ditar | No iOS 26 ou posterior, mantenha pressionado o campo de mensagem com o teclado oculto e solte para enviar o texto reconhecido. Vem ativado; a seção **Ditado** também mostra o status do **Modelo de fala** e **Baixar modelo de fala** quando necessário. |

Return insere uma nova linha; não há uma opção **Return Key Sends** (Enviar com Return) nesta versão. O ditado transcreve a fala neste dispositivo sem salvar nem enviar o áudio, mas o iOS pode baixar um modelo de fala da Apple. Veja [Manter pressionado para ditar](/docs/using/messages/ios#hold-to-dictate) para cancelamento, bloqueio, idiomas compatíveis e o comportamento de soltar para enviar.

<figure><a href="/docs/ios/appearance.svg"><img src="/docs/ios/appearance.svg" alt="Configurações de aparência com tema Sistema, densidade Padrão, Idioma e Mostrar pré-visualizações de links desativado." loading="lazy" width="1206" height="2280" /></a><figcaption class="type-small">Escolha aqui o tema, a densidade e o idioma. As pré-visualizações de links estão desativadas; a seção Ditado vem em seguida. Selecione a imagem para ampliar.</figcaption></figure>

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

- **Download automático**: Defina Fotos, Áudio, Vídeos e Arquivos como **Nunca**, **Somente Wi-Fi** ou **Wi-Fi e dados móveis**. Somente Wi-Fi exclui pontos de acesso pessoais e o Modo de Dados Reduzidos. **Redefinir as configurações de download automático** aparece depois de você alterar os padrões.
- **Carregar GIFs remotos automaticamente**: Quando ativado, abrir uma conversa pode informar ao GIPHY seu endereço IP e qual GIF foi solicitado. Quando desativado, os GIFs recebidos só carregam quando você toca neles.
- **Qualidade da mídia enviada**: Escolha **Padrão** ou **Alta** para **Fotos e mensagens de voz**. Os metadados das fotos que podem revelar dados pessoais são removidos nos dois níveis. Os vídeos são enviados sem alterações; verifique se eles contêm detalhes que possam revelar dados pessoais.

A versão revisada não oferece mais a antiga tela de configurações de **Armazenamento de downloads**.

## Gerenciar armazenamento

**Gerenciar armazenamento** mostra o que este perfil guarda neste dispositivo em **Armazenamento usado**. Os outros perfis são contados separadamente.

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
| Diagnóstico e melhorias | Mostra um resumo da sua escolha de compartilhamento e abre os controles de diagnóstico. Veja [Diagnóstico do iOS](/docs/settings/ios/diagnostics). |
| Usuários bloqueados | Lista as pessoas que você bloqueou. Veja abaixo. |
| Apagar dados do app | Desconecta todos os perfis e remove todos os dados do White Noise deste iPhone. |
| Política de privacidade | Abre a política de privacidade do White Noise. |

> **Atenção:** Apagar dados do app é permanente. Remove todos os perfis e todos os chats, mídias, rascunhos, chaves e configurações locais deste iPhone. Para continuar, você deve digitar três palavras de confirmação exatamente. Faça antes o backup da chave privada de cada perfil. Antes de apagar, siga [Importação de backup criptografado](/docs/settings/identity#encrypted-backup-import) e confirme que você consegue recuperar cada chave. Se o apagamento parar no meio, anote o erro. Tente de novo ou inicie a recuperação somente se o app mostrar essa opção; caso contrário, entre em contato com o suporte antes de excluir o app ou tentar de novo.

**Usuários bloqueados**: Bloquear oculta as mensagens da pessoa e impede que você envie mensagens a ela em chats diretos, e o histórico existente é mantido. Se você desbloquear alguém, as mensagens dessa pessoa voltam a aparecer e você pode enviar mensagens a ela. Quando você bloqueia alguém pelo perfil dela, **Bloquear e denunciar** também notifica a equipe do White Noise. Veja [Privacidade](/docs/using/privacy/ios).

## Agentes de IA

Seu agente roda na sua própria máquina ou servidor como uma conta Marmot separada, e você conversa com ele aqui como com qualquer contato. A tela tem uma lista de **Conectores** e **Configuração manual**. A **Documentação do conector de agentes** também fica aqui. Cada prompt inclui seu npub, que é sua chave pública, e sua chave privada fica fora de todos os prompts. O agente deve explicar o conector e pedir sua aprovação antes de instalar qualquer coisa. Use apenas um agente que você mesmo executa e em que confia.

## Suporte e doações

- **Conversar com o suporte** abre seu chat com o Suporte do White Noise. Se falhar, toque em **Tentar novamente**.
- **Doar** apoia a Internet Privacy Foundation (IPF). Você pode contribuir **Uma vez** ou **Mensal**. A tela pode mostrar a atividade de cobrança recente, todos os Pagamentos, as faturas e **Gerir doação mensal**, e avisa quando o Apple Pay não está disponível. Se o acesso ao histórico de doações não estiver mais disponível neste dispositivo, uma nova doação não restaura os pagamentos anteriores.

## Ferramentas de desenvolvedor

As **Ferramentas de desenvolvedor** servem apenas para desenvolvimento e testes. O botão **Ferramentas de desenvolvedor** ativa ferramentas técnicas para este perfil.

- **Demonstração para revisão do app** cria Johnny Appleseed como um segundo perfil e publica eventos reais de perfil, KeyPackage, grupo e mensagem pelos seus relays. **Limpar a configuração salva da demonstração** deixa no lugar os perfis e os eventos já publicados.
- **Modo de depuração** adiciona detalhes técnicos às conversas. **Eventos de depuração** e **Diagnóstico de inicialização** também estão listados aqui.
- **Pacotes de chaves** e **Grupos em quarentena** também ficam aqui. Em Grupos em quarentena, **Tentar recuperação novamente** mantém seu histórico e a validação no lugar, e a sua participação no grupo continua a mesma.
- **Registros de diagnóstico** permite exportar os registros de auditoria. Veja [Diagnóstico do iOS](/docs/settings/ios/diagnostics).

## Sair e eliminar o perfil

As duas ações ficam na parte inferior da tela principal das Configurações e se aplicam ao perfil ativo.

- **Sair** abre uma janela. Com **Apagar dados locais** desativado, seu perfil e seus chats permanecem neste dispositivo; toque em **Sair**. Com ele ativado, os chats, a mídia e a chave secreta deste perfil são apagados deste dispositivo, e você sai dos seus grupos. Digite o nome do perfil em **Nome do perfil** e toque em **Terminar sessão e eliminar dados**. Se a saída falhar, a janela diz Não foi possível sair. Tente novamente.
- **Eliminar perfil** desconecta você e remove permanentemente deste dispositivo os chats, a mídia, os rascunhos, a chave secreta e as configurações locais deste perfil. Você sai dos seus grupos, e seus outros perfis não são afetados. Digite o nome do perfil em **Nome do perfil** para ativar o botão. Se falhar, a tela diz Não foi possível apagar o perfil.

Cópias de mensagens e de informações de perfil mantidas por outras pessoas ou por relays independentes podem permanecer. A limpeza pode levar até um minuto: mantenha o White Noise aberto até terminar. Confira **Detalhes da limpeza** se alguma etapa da limpeza não puder terminar. Se houver outros perfis conectados, escolha um para continuar; caso contrário, use **Entrar**. Um perfil salvo em **Pronto para iniciar sessão** ainda precisa da chave privada dele.

Leia [Identidade e chaves](/docs/settings/identity) antes de usar qualquer uma das duas.

## Como o iOS difere do Android

| Tópico | iOS | Android |
|---|---|---|
| Tema | Dispositivo, claro ou escuro | Acrescenta AMOLED, cor de ação e cores dos balões |
| Tecla Enter | Return insere uma nova linha | Opção Comportamento da tecla Enter, e Shift+Enter sempre insere uma nova linha |
| Ditado | Mantenha pressionado o campo de mensagem no iOS 26+; botão e status do modelo em Aparência | Configurações de ditado separadas |
| Emojis personalizados e figurinhas | Menu **+** do campo de mensagem, com conjuntos de emojis e pacotes de figurinhas | Controles e configurações separados |
| Pastas, leitura em voz alta e tradução | Sem configurações correspondentes no iOS | Telas de configurações separadas |
| Privacidade da tela | Ocultar conteúdo sensível, e as capturas de tela continuam funcionando | Segurança da tela bloqueia as capturas de tela |
| Bloqueio do app | Face ID/Touch ID/código, com atraso do Bloqueio automático | Bloqueio de tela do dispositivo, com Bloqueio automático |
| Remoção de dados | Sair (com Apagar dados locais opcional) e Eliminar perfil nas Configurações, Apagar dados do app em Privacidade e segurança | Sair e Sair & apagar em Chaves do perfil |
| Relatórios de bugs | Conversar com o suporte | Relatar um bug (GitHub público) e Conversar com o suporte |
| Doações | Única ou mensal, dentro do app | Abre uma página de doação |
