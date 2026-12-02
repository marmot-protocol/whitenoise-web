# Configurações do Android

Abra **Configurações** na tela principal. As linhas ficam em três grupos sem título. O primeiro contém **Perfil**, o segundo **Notificações**, **Conversas**, **Aparência**, **Voz e idioma**, **Privacidade e segurança** e **Dados e armazenamento**, e o terceiro **Agentes de IA** e **Ajuda e suporte**. Cada configuração diz se vale para o perfil ativo ou para todos os perfis deste dispositivo.

## Estrutura das configurações

Seu perfil e seu avatar aparecem no topo, com **Editar foto de perfil** e **Abrir Compartilhar e conectar**. O mesmo grupo contém **Perfil** e **Adicionar perfil**, que vira **Trocar de perfil** quando você tem dois ou mais perfis. As outras configurações vêm em grupos, depois **Sair** e a versão do app. Para pesquisar, toque no ícone **Pesquisar configurações** na barra de ferramentas.

<figure><a href="/docs/android/settings.svg"><img src="/docs/android/settings.svg" alt="Linhas de configurações de Perfil e Trocar de perfil até Ajuda e suporte, com Perfil destacado." loading="lazy" width="1080" height="1600" /></a><figcaption class="type-small">As configurações abrem com Perfil primeiro, depois uma linha para cada área. Selecione a imagem para ampliar.</figcaption></figure>

### Pesquisar configurações

<figure><a href="/docs/android/settings-search.svg"><img src="/docs/android/settings-search.svg" alt="Busca de configurações por fonte mostrando Tamanho da fonte e Fonte do aplicativo, ambos em Aparência." loading="lazy" width="360" height="235" /></a><figcaption class="type-small">Pesquise as configurações pelo nome. Cada resultado indica a tela a que pertence. Selecione a imagem para ampliar.</figcaption></figure>

Digite em **Pesquisar configurações** para encontrar uma configuração pelo nome. Ao escolher um resultado, a tela correspondente se abre. Se nada corresponder, o app mostra **Nenhuma configuração encontrada. Tente outra palavra.**

### Atualizações do app

Em versões instaladas fora de uma loja de apps, a linha **Atualizações do app** mostra **Atualizado**, um aviso de que há uma versão mais nova na Zapstore, ou **Procurar atualizações**. Se uma verificação falhar, a linha mostra **Não foi possível verificar atualizações. Toque para tentar novamente.** Quando há uma versão mais nova, a linha sobe para logo abaixo do grupo do seu perfil. Caso contrário, fica perto da versão, na parte inferior.

### Adicionar ou trocar de perfil

**Adicionar perfil** conecta outro perfil neste dispositivo. Com dois ou mais perfis, a linha vira **Trocar de perfil**, que muda o perfil ativo. Veja [Perfis](/docs/using/profiles/android).

### Sair

Sair da conta mantém seus grupos, o histórico de mensagens e os rascunhos neste dispositivo. **Sair & apagar** é diferente. Ele exclui permanentemente as mensagens e os dados de criptografia de grupo deste perfil e remove a chave dele deste dispositivo. Também remove as chaves de convite dele dos relays. Faça backup da sua chave privada antes. Veja [Identidade e chaves](/docs/settings/identity).

## Perfil

<figure><a href="/docs/android/settings-account.svg"><img src="/docs/android/settings-account.svg" alt="Configurações do perfil com Perfil, Chaves do perfil e Relays de rede." loading="lazy" width="1080" height="700" /></a><figcaption class="type-small">Perfil contém Perfil, Chaves do perfil e Relays de rede. Selecione a imagem para ampliar.</figcaption></figure>

**Perfil** contém **Perfil**, **Chaves do perfil** e **Relays de rede**.

### Perfil

Edite seu nome, sua foto e outros detalhes do perfil. Veja [Perfis](/docs/using/profiles/android).

### Compartilhar e conectar

**Compartilhar e conectar** tem estes controles.

| Controle | Efeito |
|---|---|
| Compartilhar URL do perfil | Abre o compartilhamento do Android com um link para o seu perfil. |
| Compartilhar imagem do perfil | Compartilha um cartão em imagem que diz: Está no White Noise? Me mande uma mensagem aqui. |
| Salvar na galeria | Salva a imagem do cartão do perfil. Em caso de falha, o app mostra: Não foi possível salvar a imagem. |
| Copiar chave pública | Copia sua chave pública. |
| Código QR do perfil | Alguém pode escanear este código para se conectar com você. |
| Escanear código QR | Escaneia o código de outra pessoa. Só são aceitos códigos que contenham um perfil do White Noise. |

### Chaves do perfil

**Chaves do perfil** mostra suas chaves pública e privada junto com o status da sessão da conta. As linhas da chave privada abaixo só aparecem para um perfil que assina com a própria chave. Um perfil conectado com o Amber mantém a chave no Amber.

- **Copiar chave privada** coloca a chave na área de transferência. Qualquer app que leia a área de transferência pode vê-la, e o app a limpa após cerca de 60 segundos, embora o Android possa executar a limpeza com atraso.
- **Exportar chave privada criptografada** e **Exportar nsec** salvam um backup. A exportação em texto simples mostra primeiro um aviso, porque quem tiver a chave controla sua conta.
- **Sair** e **Sair & apagar**, descritos em [Sair](#sign-out).

Algumas dessas ações são permanentes, então leia [Identidade e chaves](/docs/settings/identity) antes de usá-las.

### Relays

Esta tela controla onde seu perfil publica informações e recebe convites. Veja [Relays](/docs/settings/relays).

## Conversas

**Conversas** contém **Pastas**, **Ações de deslizar**, **Campo de mensagem**, **Atalhos no cabeçalho da conversa**, **Comportamento da tecla Enter**, **Emoji personalizados** e **Troca rápida de conta**.

| Controle | Efeito |
|---|---|
| Comportamento da tecla Enter | **Enviar mensagem** ou **Nova linha**. Em um teclado físico, Shift+Enter sempre insere uma nova linha. |
| Troca rápida de conta | Mostra seus outros perfis ao lado do seu avatar para você trocar com um toque. |

### Campo de mensagem

**Campo de mensagem** é descrito como "Atalhos, ordem e disposição". Ele define o que os botões ao lado da caixa de mensagem fazem.

- **Disposição** é **Automática** ou **Sempre expandido**.
- Cada lado tem seus próprios atalhos. Use **Mover para antes**, **Mover para depois**, **Adicionar atalho** e **Remover atalho** para organizá-los.
- Os atalhos disponíveis são Emoji, Colar, Ditado, Traduzir, Nota de voz, Câmara, Galeria, Arquivos, Localização, Pessoa, Contato, Enquete e Figurinha. Localização envia sua posição uma única vez, como um link de mapa.
- **Nota de voz** define onde fica o controle de voz.
- **Redefinir padrões** restaura a disposição.

### Atalhos no cabeçalho da conversa

**Atalhos no cabeçalho da conversa** adiciona botões ao lado do nome da conversa, no topo de cada chat. Nenhum vem ativado no início. Marque qualquer um entre **Pesquisar na conversa**, **Silenciar / ativar som**, **Ler mensagens em voz alta**, **Mensagens temporárias**, **Membros** e **Adicionar membros**. O cabeçalho mostra quantos couberem ao lado do nome da conversa, na ordem em que você os marcar.

Um botão só aparece nas conversas em que se aplica. **Membros** aparece em grupos, **Mensagens temporárias** e **Adicionar membros** aparecem onde você tem permissão para alterá-los, e **Ler mensagens em voz alta** precisa de um motor de fala no dispositivo. Silenciar pergunta por quanto tempo, enquanto reativar o som vale na hora. A escolha vale somente neste dispositivo.

### Emoji personalizados

As imagens que você adiciona aqui viram emojis :shortcode: que você pode usar em mensagens e reações, e ficam guardadas neste dispositivo.

1. Abra **Configurações > Conversas > Emoji personalizados**, depois toque em **Escolher das Fotos** ou **Escolher dos Arquivos** para selecionar a imagem que quer adicionar.
2. Digite um atalho formado por letras, números e o símbolo _ e toque em **Salvar**. Se o atalho já estiver em uso, o app avisa que a nova imagem vai substituir a atual. Os emojis nativos têm prioridade nos atalhos deles.

A imagem deve ser PNG, GIF, WebP ou JPEG e ter 1 MB ou menos. Quando uma mensagem, resposta ou reação usa um emoji personalizado, a imagem é criptografada e enviada para esse chat, para que os membros possam vê-la. Uma edição envia apenas o atalho. Remover um emoji o exclui deste dispositivo, enquanto as mensagens que você já enviou mantêm a imagem que foi enviada com elas. Um emoji marcado como **Apenas exibição, não pode ser enviado** pode ser tocado para remover.

Os conjuntos de emojis podem adicionar muitos emojis de uma vez. Carregar a prévia de um conjunto ou instalar um conjunto compartilha seu endereço IP com os servidores que hospedam as imagens. Use **Instalar conjunto**, **Atualizar conjunto** e **Verificar atualização** para gerenciá-los.

### Ações de deslizar

As seções **Mensagens** e **Conversas** têm, cada uma, uma linha **Deslizar à esquerda** e uma **Deslizar à direita**. Esquerda e direita descrevem a direção em que seu dedo se move, então uma escolha explícita continua igual quando você muda o idioma do app. **Padrão** segue a direção de resposta do seu idioma, e a linha mostra a ação para a qual ele se resolve no momento, como Padrão: Responder. Os deslizes em conversas vêm desativados.

As opções são Padrão, Desativado, Responder, Reagir, Encaminhar, Silenciar / ativar som, Fixar / desafixar e Lida / não lida. A ação escolhida só fica disponível para as mensagens ou conversas a que ela se aplica. **Puxe para baixo para mostrar conversas não lidas** vem ativado. Quando está ativado, puxar a lista de conversas para baixo mostra só as não lidas, e **Mostrar todas** volta à lista completa. **Redefinir padrões** restaura os padrões.

### Pastas

<figure><a href="/docs/android/chat-folders.svg"><img src="/docs/android/chat-folders.svg" alt="Tela de pastas com as pastas Não lidas, Arquivado, Grupos e Work, alças de reordenação, menus das linhas e Restaurar pastas padrão." loading="lazy" width="360" height="505" /></a><figcaption class="type-small">Reordene, edite ou adicione pastas. Restaurar pastas padrão traz de volta as pastas nativas que estiverem faltando. Selecione a imagem para ampliar.</figcaption></figure>

As pastas organizam sua lista de conversas em grupos de chats, e excluir uma pasta deixa seus chats onde estão.

- **Nova pasta** cria uma pasta.
- **Mover para cima** e **Mover para baixo** mudam a ordem das pastas.
- **Restaurar pastas padrão** adiciona de volta as pastas padrão que estiverem faltando (Conversas, Não lidas, Arquivado e Grupos) e mantém suas alterações nas pastas que você já tem.

### Editar uma pasta

| Campo | Efeito |
|---|---|
| Nome da pasta, Descrição | Rótulos da pasta. |
| Incluir todas as conversas ativas | Inclui todas as conversas ativas. |
| Sempre incluir conversas / Conversas incluídas | Os chats que você adiciona aqui permanecem na pasta mesmo quando ficam fora das regras. |
| Regras automáticas ou Filtros | Os chats são correspondidos automaticamente. Veja abaixo. |
| Mostrar quando vazia | Mantém a pasta visível quando nenhum chat corresponde. |
| Ordenar conversas por | Atividade mais recente, Nome A–Z ou Não lidas primeiro. Convites e chats fixados sempre aparecem primeiro, e os fixados mantêm a ordem que você definiu. |
| Pré-visualização | Mostra quais chats correspondem antes de você salvar. |
| Excluir pasta | Remove a pasta e mantém seus chats. |

Se você sair com alterações não salvas, o app pergunta se quer **Descartar alterações** ou **Continuar editando**. Se o salvamento falhar, suas edições continuam na tela para você tentar de novo.

Os **Filtros** podem usar status de leitura, menções não lidas, pessoas (qualquer uma, todas ou excluídas), rascunho, mensagens pendentes de envio, silenciado, arquivado, chats aceitos, tipo de conversa, título contém e fixado. Você também pode adicionar chaves públicas como npub ou hex. As condições podem ser agrupadas com **Atender a todos** ou **Atender a qualquer um**, e **NÃO** exclui os chats que correspondem a um grupo. Um conjunto de regras pode ter até 4 níveis e 64 condições ou grupos. As predefinições incluem **Tudo lido** e **Menções não lidas**. Tudo lido significa que todas as mensagens foram lidas, o que não diz nada sobre se um agente terminou o trabalho dele.

Algumas pastas usam regras salvas mais antigas. Nelas, os chats que correspondem a qualquer pessoa ou palavra-chave também precisam atender a todas as categorias selecionadas, e um chat removido que ainda corresponde volta. Se um conjunto de regras não puder ser lido, a correspondência automática é desativada até você substituir as regras. **Substituir regras** mantém o nome da pasta e os chats incluídos.

## Aparência

**Aparência** tem as seções **Tema e cores** e **Texto e idioma**, com **Data e hora** em Texto e idioma, e uma pré-visualização da legibilidade.

| Controle | Opções | Escopo e efeito |
|---|---|---|
| Tema | Padrão do sistema, Claro, Escuro, AMOLED | Padrão do sistema segue seu dispositivo. AMOLED usa fundos totalmente pretos com contornos de balões personalizáveis. |
| Cor de ação | Um destaque por tema | Vale para o perfil ativo e deixa os fundos e as superfícies neutras como estão. Fica oculta no AMOLED, onde os botões de ação são sempre brancos. **Redefinir padrões** desfaz sua alteração. |
| Cores dos balões | Suas mensagens, Outras mensagens | Vale para o perfil ativo e define as cores padrão dos balões para o tema atual. No AMOLED, essas cores se aplicam aos contornos, e o interior dos balões continua totalmente preto. Um chat específico pode substituir essas cores em todos os temas, e **Redefinir para as cores globais** remove essa substituição. |
| Fonte do aplicativo | Fonte do sistema e outras fontes | Define a fonte do app. |
| Tamanho da fonte | Pequeno, Padrão, Grande, Muito grande | Aplicado sobre a configuração de tamanho de fonte do seu dispositivo. |
| Data e hora | Automática, Data, Hora; 12 horas ou 24 horas | **Automático segue o idioma do app e sua região.** |

O seletor de cores tem controles deslizantes de Matiz, Saturação e Brilho e um campo de Cor hexadecimal que aceita seis dígitos hexadecimais, por exemplo 1D4ED8 depois do sinal #.

A pré-visualização da legibilidade mostra um texto de exemplo. Os botões dela para layout da direita para a esquerda e texto maior mudam apenas a pré-visualização, e **Repor pré-visualização** os limpa.

<figure><a href="/docs/android/appearance.svg"><img src="/docs/android/appearance.svg" alt="Configurações de aparência com Tema destacado, depois Cor de ação, Cores dos balões, Fonte do aplicativo, Tamanho da fonte, Data e hora e Pré-visualização da legibilidade." loading="lazy" width="1080" height="1740" /></a><figcaption class="type-small">Tema abre a escolha entre Padrão do sistema, Claro, Escuro ou AMOLED. Selecione a imagem para ampliar.</figcaption></figure>

## Voz e idioma

**Voz e idioma** contém **Idioma**, **Ler em voz alta**, **Ditado** e **Traduzir**.

### Idioma

**Idioma** muda o idioma do White Noise neste dispositivo, e a mudança vale imediatamente. **Sistema** segue o idioma definido nas configurações do seu Android.

### Ler em voz alta

> **Privacidade:** Um motor de fala separado pode enviar o texto descriptografado das mensagens ao provedor dele. Para fala no dispositivo, o app recomenda o [RHVoice](https://f-droid.org/en/packages/com.github.olga_yakovleva.rhvoice.android/) ou o [eSpeak NG](https://f-droid.org/packages/com.reecedunn.espeak/).

1. Abra **Configurações > Voz e idioma > Ler em voz alta** e escolha um **Motor**.
2. Escolha uma **Voz** off-line instalada, ou use **Voz off-line automática**. **Abrir as configurações do Android** leva você às configurações de fala do sistema quando precisar configurar o motor.
3. Volte a uma conversa, toque e segure uma mensagem e escolha **Ler em voz alta**. Veja os [controles de reprodução](/docs/using/messages/android#read-a-message-aloud).

<figure><a href="/docs/android/read-aloud-settings.svg"><img src="/docs/android/read-aloud-settings.svg" alt="Padrões de leitura em voz alta, Falar sobre mídia em reprodução e volume da fala sobre a mídia." loading="lazy" width="360" height="308" /></a><figcaption class="type-small">A leitura automática e as preferências de mistura de áudio são controles separados. Revise-os antes de ativar a leitura por padrão. Selecione a imagem para ampliar.</figcaption></figure>

**Ler em voz alta** tem estes controles.

| Controle | Efeito |
|---|---|
| Motor | O motor de fala instalado, identificado como **Motor no dispositivo** ou **Pode usar fala em rede**. |
| Voz | **Voz off-line automática** usa a melhor voz off-line instalada para o idioma da mensagem. Você pode selecionar uma voz quando ela estiver instalada e funcionar off-line. Se a voz que você salvou não estiver disponível, o app informa qual voz está usando no lugar. |
| Velocidade da fala | **Sistema** segue a configuração do seu dispositivo. Você também pode escolher uma predefinição, ou escolher **Personalizada** e digitar uma velocidade de 0,1× a 10,0×. |
| Ler mensagens em voz alta por padrão | Quando um chat abre, as mensagens não lidas são lidas em voz alta, a menos que esse chat tenha uma configuração própria. |
| Falar sobre mídia em reprodução | A fala toca por cima de outro áudio que esteja tocando. |
| Volume da fala sobre a mídia | Disponível só enquanto **Falar sobre mídia em reprodução** está ativado. Baixo, Médio ou Alto: 35, 60 ou 85 por cento do volume do motor de fala. |
| Atualizar | Procura motores e vozes de novo. |

### Traduzir

Use [Traduzir mensagens](/docs/settings/android/translation) para instalar o Offline Translator, escolher idiomas e gerenciar a tradução automática.

### Ditado

Use [Ditar texto](/docs/settings/android/dictation) para configurar um serviço de voz e escolher como o texto reconhecido entra no seu rascunho.

## Notificações

Se a permissão de notificações estiver desativada, toque em **Permitir notificações**. Você também pode ativar as notificações nas configurações do Android.

- **Entrega e bateria** escolhe **Notificações push** ou **Notificações**. O push usa servidores do Google (Firebase Cloud Messaging) para despertar o White Noise por alguns instantes. Em seguida, o app verifica com segurança se há novas mensagens. O modo local mantém uma conexão persistente aberta enquanto as notificações estão ativadas. A política de bateria (Otimizada, Sem restrições, Restrita ou Indisponível) pode atrasar a entrega nas duas opções. O push fica indisponível quando a versão não tem servidor de push, quando o Firebase não está configurado ou não consegue iniciar, e em dispositivos sem serviços do Google Play compatíveis.
- **Sons e vibração** permite ouvir uma prévia dos tons **White Noise Ding** e **White Noise Pulse** e tem **Adicionar aos sons do Android**. Escolha o som de cada categoria no Android. **Silêncio durante podcasts** vem desativado em instalações novas, e sua escolha salva é mantida. Quando está ativado, as mensagens chegam em silêncio enquanto um podcast ou audiolivro toca. As menções ainda alertam você.
- As **Categorias de notificações** são Mensagens diretas, Mensagens de grupo, Menções, Reações, Convites, Alterações de participação em grupos, Atividade do agente, Atualizações do app e Resumo de notificações. O Android controla o som, a vibração e a importância de cada uma. **Configurações de notificação do Android** as abre.

As prévias de mensagens e as outras opções de notificação estão em [Notificações](/docs/using/notifications/android).

## Privacidade e segurança

**Privacidade e segurança** tem estes controles.

| Controle | Efeito |
|---|---|
| Segurança da tela | Bloqueia capturas de tela e prévias em Recentes. Desative para permitir capturas de tela. |
| Teclado anônimo | Pede ao seu teclado que não aprenda com o que você digita. Alguns teclados ignoram isso, então não há garantia. |
| Exigir autenticação do dispositivo | Pede que você se autentique com o método de desbloqueio do seu dispositivo ao voltar ao White Noise. Configure antes um bloqueio de tela, usando **Abrir as configurações de segurança do Android**. |
| Bloqueio automático | Define por quanto tempo o White Noise pode ficar em segundo plano antes de pedir a autenticação de novo, de imediato até 15 minutos. |
| Pessoas bloqueadas | Lista as pessoas que você bloqueou. Você pode desbloqueá-las ali. |
| Mensagens temporárias predefinidas | Vale para novos chats e grupos que este perfil iniciar. As conversas existentes mantêm a configuração delas, e você pode alterar cada uma depois. |
| Diagnóstico e melhorias | Compartilhamento opcional de uso e logs técnicos. Veja [Diagnóstico do Android](/docs/settings/android/diagnostics). |

Segurança da tela, Teclado anônimo e autenticação do dispositivo são configurações do dispositivo. Veja [Privacidade](/docs/using/privacy/android).

## Dados e armazenamento

**Dados e armazenamento** controla os downloads, a qualidade da mídia enviada e o espaço que os anexos ocupam neste dispositivo.

### Gerenciar armazenamento

**Gerenciar armazenamento** mostra quanto espaço cada tipo de dado usa e tem uma seção **Liberar espaço**.

- **Maiores anexos** lista os maiores arquivos para você removê-los.
- **Remover anexos antigos** remove anexos com mais de 1 semana, 1 mês, 3 meses, 6 meses ou 1 ano.
- **Limpar fotos e arquivos temporários** remove cópias em cache.
- **Manter mídia** é **Para sempre**, **1 ano**, **6 meses** ou **30 dias**. Escolher um período mais curto pede que você confirme antes.
- Cada chat tem **Remover todos os anexos**. Um anexo compartilhado em vários chats conta em cada um.

As mensagens continuam mostrando os anexos removidos do dispositivo, e você pode baixá-los de novo enquanto a cópia de quem enviou ainda estiver disponível.

### Downloads e mídia

Os **Downloads automáticos** permitem definir uma regra separada para cada tipo de mídia: Fotos, Áudio, Vídeos e Arquivos. Cada regra cobre Wi-Fi, Dados móveis, Roaming e Rede limitada, ou você pode escolher Nunca. Um download automático só começa se todas as regras que se aplicam à rede o permitirem. Você sempre pode iniciar o download manualmente.

- **Fila de downloads**: **Parar downloads automáticos** limpa os downloads automáticos em espera deste perfil, enquanto os downloads ativos e os que você iniciou continuam. **Reiniciar downloads automáticos** os reativa.
- **Redefinir configurações de download** restaura a regra padrão de cada tipo de mídia.
- **Prévias de imagens na conversa** vem desativado. Quando ativado, links diretos JPEG do Blossom em um chat mostram uma prévia da imagem. Carregar uma prévia pode revelar seu endereço IP ao host da imagem. Quando desativado, o link continua sendo um link comum.
- **Qualidade da mídia** da mídia enviada: Baixa (cerca de 150 KB por foto), Padrão (cerca de 500 KB), Alta (cerca de 1,5 MB) ou Original. A qualidade vale para novas fotos e mensagens de voz.

As fotos sempre têm a localização e os detalhes do dispositivo removidos, mesmo em Original. Os vídeos perdem as etiquetas do arquivo, e o áudio importado é enviado sem alterações. Veja [Mídia](/docs/using/media/android).

## Agentes de IA

Use **Agentes de IA** para conectar um assistente que roda em um computador ou servidor que você controla. Cada agente tem a própria conta, e você conversa com ele como em qualquer outro chat com criptografia de ponta a ponta. **Conectores** lista as opções.

1. Escolha um conector e toque em **Copiar prompt**. Nada é copiado até você tocar.
2. Cole o prompt nesse agente. Ele compartilha apenas sua chave pública e pede que o agente obtenha sua aprovação antes de instalar. Use-o somente com um agente em que você confia.
3. Quando o agente lhe der o npub dele, adicione-o como contato e inicie um chat. **Copiar chave pública** copia a sua.

**Documentação do conector de agentes** abre no navegador os scripts de instalação, as verificações de integridade e a solução de problemas. Use um grupo separado para cada projeto.

## Ajuda e suporte

| Linha | Efeito |
|---|---|
| Ajuda > Relatar um bug | Abre uma tela de revisão. Nada é anexado, e as issues do GitHub são públicas, então revise o que você adicionar. Toque em **Abrir o GitHub** para abrir o formulário da issue no navegador. Veja [Informar um problema](/docs/troubleshooting/report-problem#android-bug-report-screen). |
| Ajuda > Sobre e licenças | Mostra a versão, a compilação e a versão do MarmotKit, as licenças de código aberto e a política de privacidade. |
| Conversar com o suporte | Inicia um chat com o Suporte do White Noise. Só aparece enquanto um perfil está ativo, e esse perfil precisa antes de um relay de recebimento publicado. Se ele não tiver um, toque em **Abrir relés**. |
| Doar | Abre a página de doação no navegador. Doar é opcional, e o app não envia nenhum dado a essa página. |
| Ferramentas de desenvolvedor | Veja abaixo. |

## Ferramentas de desenvolvedor

As **Ferramentas de desenvolvedor** servem apenas para desenvolvimento e testes, porque podem expor informações técnicas e mudar o comportamento do app. Abra **Configurações > Ajuda e suporte > Ferramentas de desenvolvedor**. Para mostrar a linha **Desenvolvedor** em **Sobre e licenças**, toque em **Versão** sete vezes. O app confirma que as ferramentas foram desbloqueadas.

- **Modo de desenvolvedor** é um botão. Ao ativá-lo, são adicionados **Grupos em quarentena**, **Depuração de streaming** e **Diagnóstico**.
- **Gerenciamento de pacotes de chaves** é sempre exibido. Ele lista suas chaves de convite publicadas. Veja [Identidade e chaves](/docs/settings/identity).
- **Grupos em quarentena** lista os grupos que não puderam ser carregados com segurança. **Tentar recuperação novamente** mantém seu histórico e deixa a participação no grupo como está.
- **Depuração de streaming** mostra eventos de fluxo de agentes e de sinalização MLS dentro das conversas.
- **Diagnóstico** mostra a integridade dos relays e os logs de desempenho. Veja [Diagnóstico do Android](/docs/settings/android/diagnostics).
