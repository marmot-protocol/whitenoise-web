# Política de Privacidade

**Última atualização: 13 de outubro de 2026**

---

## 1. Visão geral

Esta Política de Privacidade explica como a Internet Privacy Foundation (“IPF”, “nós”, “nos” ou “nosso”) coleta, usa e divulga informações em conexão com o White Noise (o “Serviço”).

O White Noise funciona como uma interface para o Protocolo Marmot — um protocolo de mensagens privadas com criptografia de ponta a ponta, construído sobre o Nostr. Ao contrário dos clientes Nostr de uso geral, o White Noise foi projetado especificamente para mensagens em grupo privadas e criptografadas. As mensagens enviadas pelo Serviço são criptografadas com o protocolo Messaging Layer Security (MLS) e não podem ser lidas pela IPF nem pelos operadores de relays.

Esta Política de Privacidade se aplica apenas às informações processadas por meio da infraestrutura controlada pela IPF. Para os fins da lei de proteção de dados aplicável, a Internet Privacy Foundation atua como controladora dos dados em relação às informações processadas por meio da infraestrutura controlada pela IPF, salvo indicação em contrário. A IPF é uma corporação sem fins lucrativos de Wyoming.

---

## 2. Definições

**“Criptografia de ponta a ponta”** significa o processo criptográfico pelo qual as mensagens são criptografadas no dispositivo do remetente e só podem ser descriptografadas pelos destinatários pretendidos. A IPF não consegue ler o conteúdo das mensagens criptografadas transmitidas pelo Serviço.

**“Conteúdo hospedado externamente”** significa qualquer mídia referenciada em um evento Nostr que esteja armazenada em infraestrutura de terceiros.

**“Infraestrutura controlada pela IPF”** significa os apps, sites, APIs, relays, armazenamento de mídia e outros sistemas do White Noise que a IPF possui ou controla.

**“Protocolo Marmot”** significa o protocolo de mensagens em grupo criptografadas, baseado em MLS e construído sobre o Nostr, usado pelo Serviço para comunicações privadas.

**“MLS”** significa o protocolo Messaging Layer Security (RFC 9420), um padrão da IETF para mensagens em grupo com criptografia de ponta a ponta. O MLS oferece sigilo de encaminhamento (forward secrecy) e segurança pós-comprometimento, o que significa que o comprometimento das chaves atuais não expõe as mensagens passadas e limita a exposição das mensagens futuras.

**“Nostr”** significa o protocolo descentralizado conhecido como “Notes and Other Stuff Transmitted by Relays”, que permite aos usuários publicar, recuperar e verificar conteúdo usando pares de chaves criptográficas e mensagens assinadas.

**“Evento Nostr”** significa um objeto de dados assinado criptograficamente e publicado por meio do protocolo Nostr. Um evento Nostr pode incluir uma chave pública, um carimbo de data e hora, o tipo de evento, conteúdo, tags, metadados e uma assinatura digital. Depois de transmitidos, os eventos Nostr podem ser armazenados ou replicados em vários relays independentes, inclusive relays que a IPF não possui nem controla.

**“Par de chaves Nostr”** significa o par de chaves criptográficas pública e privada usado para criar, assinar e autenticar eventos Nostr. A chave pública funciona como um identificador de usuário em todo o protocolo Nostr, e a chave privada é necessária para assinar eventos e provar a autoria.

**“Relay”** significa um servidor que implementa o protocolo Nostr para receber, armazenar, indexar ou redistribuir eventos Nostr. Alguns relays são operados pela IPF; outros são operados por terceiros independentes.

**“Conteúdo do usuário”** significa qualquer evento Nostr, mensagem criptografada, mídia, metadado, informação de perfil ou outro material enviado, publicado ou de outro modo disponibilizado por um usuário por meio do Serviço.

**“Uso e telemetria”** significa o compartilhamento opcional de análises de produto e telemetria descrito na Seção 6. Ele vem desativado por padrão e é controlado por uma única escolha no app.

**“Registro de diagnóstico de grupo”** significa um arquivo de diagnóstico local opcional que registra operações de grupo e de mensagem no nível do protocolo, usado para investigar problemas de entrega ou de estado do grupo. O registro de diagnóstico de grupo vem desativado por padrão, tem consentimento próprio e separado e é descrito na Seção 7.

---

## 3. Design não custodial

O White Noise foi projetado como um aplicativo não custodial. A IPF não guarda a sua chave privada Nostr e não mantém uma conta tradicional em seu nome. As suas interações com o Serviço estão associadas à sua chave pública e aos eventos Nostr que você publica ou recupera.

Sua chave privada Nostr é gerada e armazenada localmente no seu dispositivo. Você é responsável por fazer backup da sua chave privada e por protegê-la. Se você perder o acesso à sua chave privada, a IPF não consegue recuperá-la.

Todas as mensagens de grupo têm criptografia de ponta a ponta com o Protocolo Marmot. A IPF não consegue ler o conteúdo das suas mensagens.

---

## 4. Como o app funciona

O White Noise roda localmente no seu dispositivo. Suas chaves privadas nunca saem do seu dispositivo, e toda a criptografia e a descriptografia das mensagens acontecem nele. O app se comunica com os seguintes sistemas externos:

**Relays Nostr.** O app vem com um conjunto de relays padrão, mas você pode adicionar, remover ou substituir esses relays a qualquer momento. Os relays armazenam e encaminham eventos Nostr. A IPF opera relays que aceitam apenas os tipos de evento necessários para o funcionamento do White Noise. Os demais relays são operados por terceiros independentes. Os eventos públicos publicados nos relays operados pela IPF são acessíveis ao público; as comunicações privadas são armazenadas e transmitidas como eventos criptografados. Quando você se conecta a um relay, o operador dele, inclusive a IPF nos relays que opera, pode observar o seu endereço IP, informações de conexão, metadados de eventos e os eventos públicos ou criptografados que você publica ou recupera. O conteúdo das mensagens tem criptografia de ponta a ponta e não pode ser lido pelos operadores de relays. Além disso, os eventos de mensagens de grupo são publicados com pares de chaves Nostr efêmeros, e não com o par de chaves da sua identidade, o que reduz a ligação direta com a chave pública da sua identidade, mas não elimina as informações disponíveis nos metadados de conexão.

**Servidores Blossom.** O app usa servidores Blossom para hospedar arquivos de mídia (como imagens e anexos). Você pode configurar o seu próprio servidor Blossom ou usar qualquer um disponível publicamente. A IPF não opera nenhum servidor Blossom. Quando você envia ou recupera mídia, o operador do servidor Blossom pode observar o seu endereço IP.

Os arquivos de mídia se dividem em duas categorias quanto à privacidade. As fotos de perfil e outras mídias públicas de perfil são enviadas sem criptografia, pois se destinam a ser visíveis publicamente na rede Nostr. A mídia compartilhada em conversas de grupo criptografadas tem criptografia de ponta a ponta antes do envio — os operadores de servidores Blossom que armazenam esses arquivos veem apenas texto cifrado e não têm como ver o conteúdo.

**Transponder (notificações push).** Se você ativar as notificações push, o app se conecta ao Transponder, um serviço de relay de notificações operado pela IPF. O Transponder encaminha eventos de notificação criptografados para o seu dispositivo. As solicitações de notificação são enviadas com pares de chaves Nostr efêmeros, o que significa que a IPF não consegue associar uma solicitação de notificação à chave pública da sua identidade. A IPF consegue descriptografar os tokens de notificação para obter o token de push da Apple ou do Google necessário para a entrega, mas não tem como associar esse token à sua identidade Nostr. O conteúdo das notificações é criptografado e não pode ser lido pela IPF.

**Uso e telemetria (somente com adesão).** O compartilhamento de uso e telemetria vem desativado por padrão e exige uma escolha explícita e afirmativa no app. Se você ativá-lo, o app envia dois fluxos independentes para servidores que a IPF opera: análises de produto para uma instância do Aptabase hospedada pela IPF (`aptabase.ipf.dev`) e telemetria para um coletor OpenTelemetry hospedado pela IPF (`otlp.ipf.dev`). A IPF não usa nenhum serviço de análise, atribuição ou publicidade de terceiros para essa finalidade, e o app não contém identificadores de publicidade nem SDK de relatório de falhas. As análises de produto usam eventos predefinidos e valores agrupados em faixas. A telemetria reporta medições agregadas de desempenho e inclui um identificador de instalação que pode ser redefinido, informações do app e do dispositivo e endereços de relays. Nenhum dos fluxos inclui conteúdo de mensagens, contatos, identificadores de conta ou de grupo, chaves públicas, nomes de arquivos nem termos de busca. Você pode desativar o compartilhamento a qualquer momento nas configurações do app. A Seção 6 descreve exatamente o que é coletado, o que os nossos servidores observam e por quanto tempo é mantido.

**Registros de diagnóstico de grupo (somente com adesão).** O registro de diagnóstico de grupo vem desativado por padrão e é uma escolha separada do uso e telemetria. No iOS, **Compartilhar registros de diagnóstico de grupos** registra e envia automaticamente os registros de todos os perfis do dispositivo, inclusive os registros elegíveis já armazenados localmente. No Android, **Compartilhar logs de diagnóstico de grupos** registra arquivos de diagnóstico localmente e envia automaticamente os arquivos elegíveis, com uma confirmação adicional antes de ativar o compartilhamento. Os dois enviam os registros ao serviço Goggles da IPF; o compartilhamento automático não exige aprovação para cada arquivo. Outros clientes podem oferecer o registro local e uma exportação manual separada; siga os controles e os avisos exibidos no seu cliente. Os registros de diagnóstico de grupo são mais sensíveis do que o uso e telemetria: eles registram identificadores de grupos e de mensagens e os endereços dos relays envolvidos, mas nunca o conteúdo das mensagens nem material de chave. A Seção 7 descreve isso em detalhes.

**Bloqueio.** O White Noise oculta as mensagens e os convites dos usuários que você bloqueia, e o usuário bloqueado não é notificado. Seus bloqueios são guardados como entradas criptografadas na sua lista de silenciados do Nostr e publicados nos seus relays, de modo que os relays e outros usuários podem ver que você tem uma lista de silenciados, mas não quem está nela. As entradas adicionadas publicamente por outros apps Nostr continuam públicas. O bloqueio não impede que esses usuários publiquem eventos nos relays nem que entrem em contato com você por outra identidade ou outro aplicativo. O bloqueio, por si só, não envia nada à IPF.

**Moderação de grupo.** As denúncias de mensagens dentro do grupo, incluindo os motivos e os identificadores, permanecem dentro do grupo criptografado e são visíveis para todos os membros do grupo. Somente os administradores do grupo podem agir sobre essas denúncias por meio dos controles de moderação do grupo. A IPF não consegue ler as denúncias dentro do grupo nem o conteúdo das mensagens denunciadas. A exclusão por um administrador oculta uma mensagem nos clientes que cooperam; ela não remove o evento criptografado dos relays nem garante o apagamento das cópias mantidas pelos destinatários.

**Denúncias ao White Noise.** Quando você escolhe Denunciar em uma conversa direta, mantém “Enviar ao White Noise” ativado ao denunciar em um grupo ou escolhe Bloquear e denunciar, o White Noise envia uma denúncia de moderação à IPF. Ela é criptografada de ponta a ponta para a IPF e publicada em relays operados pela IPF por meio de uma conexão que não entra com a sua conta. A Seção 5 lista o que uma denúncia contém. A IPF usa as denúncias apenas para analisar abusos e aplicar os Termos de Serviço.

**Ditado e leitura em voz alta no Android.** O ditado é opcional. O serviço de reconhecimento de fala do Android que você selecionou recebe o áudio do microfone e pode enviá-lo ao provedor dele para transcrição, sob a política desse provedor. O White Noise mostra um aviso antes de ativar o reconhecimento externo e insere o texto retornado no seu rascunho; o envio automático é uma opção explícita separada. A leitura em voz alta no Android usa vozes offline instaladas e não seleciona vozes marcadas como dependentes de conexão de rede. Esses recursos opcionais são separados da análise de uso e do compartilhamento de registros de diagnóstico.

**Agentes de IA que você conecta (opcional).** O White Noise não inclui, opera nem fornece nenhum modelo de inteligência artificial (IA), agente de IA ou recurso de IA, e a IPF não envia as suas mensagens nem outro conteúdo a nenhum serviço de IA. O White Noise pode oferecer instruções de configuração ou um prompt que você pode copiar para conectar um agente ou uma estrutura de agente que você já usa, como um executado no seu próprio computador. A única informação pessoal no prompt copiado é a sua chave pública (npub), e o White Noise não envia nada ao agente nem a nenhum provedor de IA em si. Um agente conectado participa de uma conversa como qualquer outro membro: as mensagens das conversas que incluem o agente são descriptografadas pelo conector que você instala e repassadas a esse agente ou estrutura, que por sua vez pode enviá-las ao provedor de IA que usa. Esses agentes, estruturas e provedores de IA não são operados pela IPF e tratam as suas informações sob os próprios termos e políticas de privacidade. A IPF não recebe, não analisa nem armazena nada do que você troca com eles. Se outro membro adicionar um agente a um grupo do qual você participa, as mensagens desse grupo são compartilhadas com esse agente da mesma forma.

**Giphy (busca de GIFs, quando disponível).** Se você usar o seletor de GIFs, o app consulta o Giphy, um serviço de terceiros que a IPF não opera. Seus termos de busca e o seu endereço IP ficam visíveis para o Giphy e são tratados sob a política de privacidade do próprio Giphy. Um GIF que você envia é entregue dentro da sua conversa criptografada, como qualquer outra mídia.

**Busca de imagens na web no iOS.** Quando você usa a busca de imagens na web para uma foto de perfil ou de grupo, os seus termos de busca são enviados ao DuckDuckGo. No seletor de foto de perfil, as buscas são feitas enquanto você digita, após uma breve pausa; o seletor de foto de grupo busca quando você envia uma consulta. Carregar miniaturas de resultados, prévias ou uma imagem selecionada também contata os provedores que hospedam essas imagens. O DuckDuckGo e quaisquer provedores de imagens contatados podem ver o seu endereço IP e tratam as solicitações sob as próprias políticas de privacidade. Carregar o URL direto de uma imagem também contata o host dela. Essas solicitações são separadas do consentimento de uso e telemetria e do compartilhamento de registros de diagnóstico.

**Doações com Apple Pay no iOS.** Se você optar por doar dentro do app para iOS, o Apple Pay apresenta o pagamento para a sua autorização e o Stripe o processa para a IPF. Esse fluxo de doação é opcional e separado do uso do White Noise para mensagens. A Seção 5 descreve as informações do doador envolvidas.

A IPF não consegue ler as suas mensagens. Se você compartilhar registros de diagnóstico de grupo, a IPF pode ver os metadados limitados de grupos e mensagens descritos na Seção 7, mas não o conteúdo das suas mensagens nem a participação em grupos por nome ou chave pública. Observe que a sua lista de contatos do Nostr é um evento público na rede Nostr e pode ser visível para qualquer pessoa, inclusive os operadores de relays — isso é uma propriedade do protocolo Nostr, não algo específico do White Noise. A IPF também não tem visibilidade da sua atividade em relays ou servidores Blossom que não opera, exceto pelas informações que você optar por compartilhar: a qualidade agregada da conexão, rotulada por endereço de relay, na Seção 6, e os metadados de diagnóstico de grupo mais detalhados na Seção 7.

---

## 5. Informações que coletamos

A IPF pode coletar e processar categorias limitadas de informações em conexão com o Serviço.

**Informações que você fornece diretamente:** Os eventos públicos que você publica nos relays operados pela IPF, incluindo os metadados de perfil Nostr (como nome de exibição, foto de perfil e bio), e as comunicações ou os relatos de suporte que você envia diretamente à IPF. As denúncias de moderação que você envia à IPF são descritas abaixo. As denúncias de mensagens dentro do grupo são diferentes: os motivos e os identificadores delas permanecem dentro do grupo criptografado e não são enviados à IPF.

**Denúncias de moderação:** Se você denunciar um usuário à IPF, a IPF recebe a chave pública do usuário denunciado, o motivo que você escolheu, qualquer explicação que você acrescentar (até 1.000 caracteres), se você também bloqueou esse usuário, a sua chave pública como denunciante e o horário em que a denúncia chegou. O relay que a recebe pode ver o seu endereço IP, como em qualquer conexão com um relay. Uma denúncia nunca inclui o conteúdo das mensagens, identificadores de mensagens ou de conversas, nem informações sobre outros membros do grupo. Uma denúncia que não possa ser enviada imediatamente permanece no seu dispositivo e o app tenta enviá-la de novo por até sete dias.

**Informações coletadas automaticamente:** A IPF coleta apenas o mínimo de informações necessário para o funcionamento do Serviço. Quando você se conecta à infraestrutura controlada pela IPF (como relays ou APIs), coletamos o endereço IP e os registros de conexão necessários para operar esses sistemas. Além da análise do site descrita logo abaixo, essas informações não são usadas para rastreamento nem para análises além do necessário para manter a confiabilidade e a segurança do serviço.

**Análise do site:** O site do White Noise usa um serviço de análise próprio, hospedado pela IPF e sem cookies (`analytics.ipf.dev`), para contar as visualizações de página. Ele registra a página visitada, a página de origem, o navegador e o sistema operacional, o tamanho da tela e um país aproximado, derivado do seu endereço IP. Ele não define cookies nem identificadores de rastreamento entre sites e agrupa visitas repetidas usando um valor rotativo derivado do seu endereço IP e do navegador, em vez de um identificador persistente. A análise do site é separada do uso e telemetria no app descritos na Seção 6 e não está vinculada ao seu uso do app.

Se você ativar o uso e telemetria, coletamos também as medições de uso de recursos e de confiabilidade, agrupadas em faixas, descritas na Seção 6, junto com as informações do app e do dispositivo, os identificadores de sessão temporários e o identificador de instalação aleatório descritos ali. O nosso servidor de análise também deriva um valor diário de agrupamento de dispositivos e um país ou região aproximados a partir do endereço IP da solicitação. Essas informações não contêm conteúdo de mensagens, chaves privadas nem identificador que as vincule à sua identidade Nostr, à sua conta ou aos seus grupos.

**Tokens de notificação push:** Se você ativar as notificações push, o Serviço pode transmitir um token de notificação à infraestrutura controlada pela IPF (o serviço Transponder) para entregar as notificações. O Transponder usa o token de push da plataforma subjacente para encaminhar as notificações ao seu dispositivo. As solicitações de notificação usam chaves de protocolo efêmeras, e não uma chave pública de identidade, conforme descrito na Seção 4. O conteúdo das notificações é criptografado e não pode ser lido pela IPF.

**Dados de uso e telemetria (com adesão):** Se você ativar o uso e telemetria, o Serviço coleta as informações de uso e de confiabilidade, agrupadas em faixas, descritas na Seção 6. O Serviço não coleta relatórios de falhas e não contém SDK de relatório de falhas.

**Dados de registros de diagnóstico de grupo (com adesão):** Se você ativar o compartilhamento automático de registros de diagnóstico de grupo no iOS ou o compartilhamento de logs técnicos no Android, ou enviar manualmente um registro à IPF a partir de um cliente que ofereça exportação, o Serviço transmite as informações de diagnóstico no nível do protocolo descritas na Seção 7. O compartilhamento automático de logs técnicos é uma escolha separada do uso e telemetria.

**Informações de doação com Apple Pay (somente iOS):** Se você autorizar uma doação no app para iOS, a IPF coleta o nome e o endereço de e-mail que você fornecer para essa doação. A IPF também recebe um registro da doação, incluindo valor, moeda, data, status e referência da transação. O Stripe, nosso provedor de pagamentos, recebe as informações de pagamento e de transação necessárias para processar a doação. Isso pode incluir o seu nome e o seu endereço de e-mail, dependendo dos dados de pagamento fornecidos no fluxo de doação. O Stripe trata as informações de pagamento sob a sua [Política de Privacidade](https://stripe.com/privacy).

Usamos as informações do doador para processar e confirmar as doações, fornecer recibos, responder a dúvidas sobre doações ou pagamentos, tratar reembolsos ou contestações e cumprir obrigações contábeis e legais. Nome e endereço de e-mail não são necessários para usar o White Noise para mensagens, e fazer uma doação não cria uma conta de mensagens nem dá acesso a recursos pagos. Esse fluxo de doação não depende das escolhas separadas de compartilhar uso, telemetria ou registros de diagnóstico de grupo.

Fornecer certas informações pode ser necessário para usar recursos específicos do Serviço. Se você optar por não fornecer essas informações, alguns recursos podem não funcionar como o esperado.

---

## 6. Uso e telemetria (com adesão)

O White Noise pode, opcionalmente, compartilhar informações sobre como o app é usado e com que confiabilidade ele funciona. Esta seção descreve esse compartilhamento por completo.

**Vem desativado por padrão.** Nada do que é descrito nesta seção é coletado nem transmitido, a menos que você faça uma escolha explícita e afirmativa de ativar o uso e telemetria no app. Se você não consentir, pode continuar usando todos os recursos. Se o escopo do que seria compartilhado mudar de forma relevante, o app pede o consentimento de novo, em vez de manter a escolha anterior sem confirmação.

**Uma escolha, dois fluxos.** Uma única configuração no app controla dois fluxos independentes, ambos enviados para servidores que a IPF opera. No iOS, ela é **Compartilhar uso e telemetria** e vale para todos os perfis do dispositivo:

- **Análises de produto,** enviadas para uma instância do Aptabase hospedada pela IPF (`aptabase.ipf.dev`), registrando quais recursos são usados e se têm sucesso.
- **Telemetria,** enviada para um coletor OpenTelemetry hospedado pela IPF (`otlp.ipf.dev`), registrando medições agregadas de desempenho e de confiabilidade.

A IPF não usa nenhum serviço de análise, atribuição ou publicidade de terceiros para essa finalidade. O app não contém identificadores de publicidade nem SDK de relatório de falhas e não envia relatórios de falhas.

**O que as análises de produto contêm.** As análises de produto se limitam a um catálogo fixo de nomes de eventos e valores de propriedades. Os eventos não podem conter texto livre: cada propriedade é um valor escolhido em uma lista predefinida, um indicador verdadeiro ou falso, uma faixa de contagem (por exemplo `1`, `2`, `3–5`, `11–20`, `1001+`) ou uma faixa de duração (por exemplo “até 250 ms” ou “até 5 segundos”). Contagens exatas, tempos exatos e texto bruto de erros não são transmitidos. Um evento transmitido contém:

- O nome do evento e os valores predefinidos das propriedades dele — por exemplo, que uma tela de conversa foi aberta, que uma etapa da configuração inicial foi concluída com sucesso, que o envio de uma mídia falhou ou que o envio de uma mensagem levou menos de um segundo
- A versão do app, o nome e a versão principal do sistema operacional, uma classe de dispositivo (“celular” ou “tablet”), a área do app em questão e se a compilação é de desenvolvimento
- A versão do kit de desenvolvimento do Marmot subjacente
- Um identificador de sessão temporário aleatório, que expira após 30 minutos de inatividade e, no máximo, após uma hora
- Para medições agregadas, um novo identificador aleatório para cada janela de 15 minutos

**As análises de produto nunca contêm** conteúdo de mensagens nem qualquer parte dele; a sua chave pública ou privada Nostr; identificadores de conta, grupo, mensagem ou evento; listas de contatos ou participação em grupos; endereços de relays, servidores ou mídia; nomes de arquivos de mídia ou tamanhos exatos de arquivos; termos de busca; escolhas de emojis ou reações; tokens de notificação push; nem texto bruto de erros.

**O que a telemetria contém.** A telemetria consiste em contadores agregados e histogramas de faixas fixas acumulados no seu dispositivo durante um intervalo de relatório — por exemplo, quantas publicações de mensagens tiveram sucesso ou a distribuição do tempo entre um relay entregar uma mensagem e outro relay entregar a mesma mensagem. Ela não contém registros por mensagem nem por evento. Ela é transmitida com:

- Um identificador de instalação aleatório, criado quando você ativa o compartilhamento. Ele não é derivado da sua identidade Nostr, da sua conta nem do seu dispositivo, e é descartado e substituído se você desativar o compartilhamento e ativá-lo de novo mais tarde.
- O tipo e a versão do sistema operacional e o identificador do modelo do dispositivo (por exemplo, o modelo de hardware do seu celular)
- A versão do app e o ambiente de implantação

A telemetria também inclui **endereços de relays**, o que permite à IPF receber informações agregadas de desempenho dos relays que você usa, inclusive relays de terceiros. Isso é separado das informações de conexão e dos eventos que a IPF observa quando você usa os relays dela. Para escolher bons relays padrão e detectar os que falham, as medições de desempenho dos relays são rotuladas com o relay que descrevem. Para uma instalação com o compartilhamento ativado, isso significa que a IPF pode ver a qualidade agregada da conexão dos relays que essa instalação usa — mas não quais contas, grupos ou mensagens estiveram envolvidos, nem o conteúdo de qualquer coisa enviada por eles. A telemetria não carrega identificador de conta, membro, grupo, inscrição no protocolo ou mensagem, nem chave pública, nem campo derivado do IP.

**O que os nossos servidores observam.** Como esses fluxos são solicitações de rede comuns, os nossos servidores recebem o seu endereço IP em trânsito, assim como qualquer servidor ao qual você se conecta.

O nosso servidor de análise executa o Aptabase na configuração padrão, o que significa duas coisas além do conteúdo dos eventos descrito acima. Ele deriva um valor diário de agrupamento a partir do endereço IP e do user agent da solicitação, para que sessões separadas do mesmo dispositivo no mesmo dia possam ser contadas como um único dispositivo ativo. Ele também acrescenta um país e uma região aproximados, derivados do endereço IP. O endereço IP em si não é armazenado como um campo nos eventos; como em qualquer servidor, a infraestrutura de ingestão pode registrar logs de conexão, que a IPF minimiza e mantém por um período limitado.

O efeito prático é que o nosso servidor de análise consegue agrupar a atividade de um dia de um mesmo dispositivo e dizer de que país ou região ela veio. Ele não consegue vincular essa atividade à sua chave pública Nostr, à sua conta, aos seus grupos, aos seus contatos nem a nenhuma mensagem, porque nenhum desses identificadores é transmitido. Esses agrupamentos estimam a atividade sem verificar a identidade das pessoas. A IPF não tenta reconstruir identidades entre sessões e não combina essas informações com nenhum outro conjunto de dados.

Também somos deliberadamente claros sobre os limites da anonimização: os identificadores temporários reduzem, mas não eliminam, a possibilidade de que um evento raro, um padrão de tempo incomum ou logs no nível da infraestrutura possam distinguir um dispositivo de outro.

**Retirada do consentimento e retenção.** Você pode desativar o uso e telemetria a qualquer momento nas configurações do app. Isso interrompe os dois fluxos, descarta tudo o que estiver na fila do seu dispositivo e ainda não tenha sido enviado, e troca o identificador de instalação da telemetria. Desativar o compartilhamento não exclui os dados já recebidos pelos nossos servidores.

Os registros de análise de uso estão programados para exclusão automática 180 dias após a coleta. A telemetria é mantida por 90 dias.

A IPF processa essas informações com base no seu consentimento. Como esses registros não contêm nenhum identificador que a IPF possa vincular a você, a IPF em geral não consegue localizar os seus registros individuais para atender a uma solicitação de acesso, correção ou exclusão; desativar o compartilhamento é a forma eficaz de exercer controle sobre ele. Dúvidas podem ser enviadas para privacy@ipf.dev.

---

## 7. Registros de diagnóstico de grupo (com adesão)

Independentemente do compartilhamento de uso e telemetria, o White Noise pode gravar registros detalhados de diagnóstico de grupo para ajudar a investigar problemas difíceis de protocolo — mensagens que não chegam ou um grupo cujo estado criptográfico divergiu entre dispositivos.

**O registro de diagnóstico de grupo vem desativado por padrão e tem consentimento próprio e separado.** Ativar o uso e telemetria não ativa o registro de diagnóstico de grupo, e ativar o registro de diagnóstico de grupo não ativa o uso e telemetria.

**Compartilhamento automático de registros de diagnóstico de grupo no iOS.** Ativar **Compartilhar registros de diagnóstico de grupos** habilita o registro local e os envios automáticos ao serviço Goggles da IPF para todos os perfis do dispositivo. Ele pode enviar registros elegíveis já armazenados localmente. Você não aprova cada arquivo separadamente. Desativar o compartilhamento interrompe novos registros e impede novos lotes de envio automático; um lote já em andamento pode terminar. Isso não exclui registros locais nem enviados já existentes.

**Compartilhamento automático de logs técnicos no Android.** O controle **Compartilhar logs de diagnóstico de grupos** do Android grava em um arquivo local ao qual só acrescenta entradas, sem alterar as anteriores e envia automaticamente os arquivos de registro de diagnóstico de grupo elegíveis ao Goggles, operado pela IPF. Isso abrange todos os perfis dessa instalação e pode incluir arquivos registrados antes da última adesão. Uma confirmação identifica o destinatário e os dados sensíveis antes de o compartilhamento ser ativado. As versões atualizadas do app para Android exigem uma nova confirmação, em vez de tratar uma escolha anterior de registro local como permissão para envios automáticos. Cancelar mantém o compartilhamento desativado. Desativar o compartilhamento interrompe novos registros e impede novos lotes de envio. Um lote já em andamento pode terminar de enviar os arquivos dele. Desativar o compartilhamento não exclui os arquivos já armazenados localmente nem os já enviados.

**Exportação manual e outros clientes.** Um cliente também pode permitir que você crie uma cópia dos registros de diagnóstico de grupo locais e escolha o destinatário pelos controles de compartilhamento do sistema operacional. Essa exportação é uma ação separada. Nos clientes que oferecem apenas o registro local, os arquivos permanecem no dispositivo até você exportá-los explicitamente.

**Os registros de diagnóstico de grupo são mais sensíveis do que as informações descritas na Seção 6 e não são anonimizados.** Para cada operação de protocolo, um registro pode conter a operação e o resultado dela, carimbos de data e hora, identificadores de grupos, identificadores de mensagens e de eventos, números de época do grupo, os endereços dos relays e as inscrições no protocolo usados na operação, um identificador da instalação do app e uma referência com hash derivada do identificador da sua conta, em vez do identificador da conta em si. Os registros também podem descrever mudanças de participação usando referências com hash. Os envios do iOS incluem o modelo de hardware, a plataforma e a versão do app.

**Os registros de diagnóstico de grupo não contêm** o conteúdo descriptografado de nenhuma mensagem, valores de estado do grupo em texto claro, a sua chave privada ou qualquer outro material de chave, nem a identidade completa da sua conta.

Quando um registro de diagnóstico de grupo chega à IPF por compartilhamento automático ou exportação manual, a IPF pode ver metadados sobre os seus grupos: que determinados grupos e mensagens existem, quando ocorreram operações sobre eles e quais relays estiveram envolvidos. A IPF continua sem conseguir ver o que alguém disse, e o registro não identifica os membros do grupo por nome nem por chave pública. Os registros de diagnóstico de grupo enviados são tratados como sensíveis, o acesso é restrito à equipe que investiga o problema relatado, e eles são excluídos dos nossos servidores após 30 dias.

**Como limpar registros e solicitar a exclusão.** No iOS, **Limpar registros de diagnóstico** exclui os arquivos de diagnóstico locais de todos os perfis do dispositivo. Isso não exclui as cópias enviadas nem desativa o registro e os envios automáticos. Para solicitar a exclusão dos registros enviados mantidos pela IPF, envie um e-mail para [privacy@ipf.dev](mailto:privacy@ipf.dev) com o assunto “White Noise data deletion”, conforme descrito na [Seção 14](#section-14). Limpar localmente, desativar o compartilhamento e solicitar a exclusão no servidor são ações separadas.

---

## 8. Dados públicos, controlados pela IPF e de terceiros

Como o Serviço opera no Nostr, é importante entender como as diferentes categorias de dados são tratadas.

**Dados públicos do Nostr:** Os metadados de perfil Nostr e certos eventos no nível do protocolo (como os key packages usados na configuração de grupos MLS) são publicados em relays Nostr e, em geral, são públicos. Depois de publicados, esses dados podem ser armazenados ou replicados em relays independentes fora do controle da IPF.

**Dados de mensagens criptografadas:** O conteúdo das mensagens transmitidas pelo Serviço tem criptografia de ponta a ponta. Os textos cifrados podem ser armazenados em relays Nostr, mas o conteúdo não pode ser lido pelos operadores de relays nem pela IPF.

**Dados controlados pela IPF:** As informações processadas ou armazenadas na infraestrutura controlada pela IPF, como logs, tokens de notificação e dados de relays, estão sujeitas a esta Política.

**Dados de terceiros:** O Serviço pode exibir conteúdo hospedado em servidores, relays ou provedores de armazenamento de terceiros ou incluir links para esse conteúdo. A IPF não possui nem controla esses sistemas e não é responsável pelas práticas de tratamento de dados deles. Por exemplo, os resultados da busca de GIFs são fornecidos pelo Giphy, que recebe os seus termos de busca e o seu endereço IP quando você usa esse recurso. Da mesma forma, se você conectar um agente de IA ou uma estrutura de agente, as mensagens que ele recebe são tratadas por esse agente e por qualquer provedor de IA que ele use, e não pela IPF, conforme descrito na Seção 4.

---

## 9. Como usamos as informações

A IPF processa informações na medida razoavelmente necessária para operar, proteger, manter e melhorar o Serviço. Isso inclui:

- Transmitir e encaminhar eventos Nostr
- Entregar notificações push ao seu dispositivo
- Manter a confiabilidade, o desempenho e a segurança da infraestrutura controlada pela IPF
- Detectar e prevenir abuso, fraude ou atividade ilegal
- Analisar denúncias de moderação e aplicar os nossos Termos de Serviço, inclusive removendo conteúdo da infraestrutura controlada pela IPF e restringindo o acesso a ela
- Responder a consultas de suporte
- Entender quais recursos são usados e onde o app falha ou tem desempenho ruim, quando você tiver ativado o uso e telemetria
- Investigar problemas de entrega ou de estado do grupo a partir de registros de diagnóstico de grupo que você aceitou explicitamente compartilhar
- Processar doações opcionais e fornecer recibos e suporte ao doador
- Cumprir a lei aplicável

As informações de uso e telemetria são usadas apenas para entender e melhorar o funcionamento do Serviço. Elas nunca são usadas para publicidade, nunca são vendidas nem compartilhadas para publicidade comportamental entre contextos e nunca são usadas para criar o perfil de um usuário individual.

A IPF nunca tem acesso ao conteúdo das mensagens. Como todas as mensagens têm criptografia de ponta a ponta no seu dispositivo antes da transmissão, a IPF não consegue ler, usar nem processar o conteúdo das mensagens para nenhuma finalidade.

---

## 10. Bases legais do tratamento

Quando aplicável nos termos da lei de proteção de dados, a IPF processa dados pessoais com base nos seguintes fundamentos legais:

- **Para operar e fornecer o Serviço,** incluindo transmitir eventos Nostr e entregar notificações: interesses legítimos
- **Para manter a segurança e prevenir abusos:** interesses legítimos e obrigações legais
- **Para analisar denúncias de moderação e aplicar os nossos Termos de Serviço:** interesses legítimos (manter os usuários seguros e a infraestrutura controlada pela IPF livre de abusos) e, quando aplicável, obrigações legais
- **Para processar uma doação opcional que você solicita e fornecer um recibo:** execução da transação de doação
- **Para cumprir a lei aplicável,** incluindo responder a solicitações legítimas: obrigações legais
- **Quando exigido, com base no consentimento do usuário** (por exemplo, ativar o uso e telemetria, ativar o compartilhamento automático de logs técnicos ou enviar manualmente um registro de diagnóstico de grupo à IPF): consentimento

Quando a IPF se baseia em interesses legítimos, ela o faz depois de considerar o possível impacto sobre os usuários e os seus direitos. Como o conteúdo das mensagens tem criptografia de ponta a ponta com o MLS, a IPF é tecnicamente incapaz de descriptografar ou fornecer o conteúdo em texto claro das mensagens em qualquer circunstância, inclusive em resposta a solicitações legais.

---

## 11. Divulgação de informações

A IPF pode divulgar informações a prestadores de serviços que processam dados em nosso nome e sob as nossas instruções para apoiar a operação da infraestrutura controlada pela IPF, para cumprir obrigações legais ou solicitações amparadas por lei, ou para proteger os direitos, a segurança e a integridade do Serviço e dos seus usuários.

A IPF pode compartilhar uma denúncia de moderação, e as chaves públicas nela contidas, com as autoridades policiais ou com o National Center for Missing & Exploited Children (NCMEC) quando a lei exigir. A IPF não compartilha as denúncias de moderação de outra forma nem informa aos usuários denunciados quem os denunciou.

Nas doações com Apple Pay no app para iOS, o Stripe processa os pagamentos para a IPF. O Stripe recebe as informações de pagamento e de transação conforme descrito na Seção 5. O Stripe também pode usar essas informações para os próprios fins de segurança, prevenção de fraudes, conformidade e tratamento de contestações, conforme descrito na [Política de Privacidade do Stripe](https://stripe.com/privacy).

Como o conteúdo das mensagens tem criptografia de ponta a ponta com o MLS, a IPF é tecnicamente incapaz de descriptografar ou fornecer o conteúdo em texto claro das mensagens a qualquer terceiro em qualquer circunstância, inclusive em resposta a um processo legal.

Como o Serviço interage com sistemas descentralizados, as informações contidas em eventos Nostr — incluindo textos cifrados de mensagens criptografadas e eventos públicos de key package — podem ser acessíveis a relays independentes e a sistemas de terceiros fora do controle da IPF.

A IPF não vende informações pessoais.

---

## 12. Transferências internacionais de dados

A IPF opera globalmente, e as informações podem ser processadas em jurisdições fora do seu país de residência, inclusive nos Estados Unidos. Quando exigido, a IPF se baseia em salvaguardas adequadas para as transferências internacionais de dados, como cláusulas contratuais padrão ou outros mecanismos legais.

---

## 13. Retenção de dados

A IPF retém informações pelo tempo razoavelmente necessário para operar o Serviço, cumprir obrigações legais e prevenir abusos.

Os tokens de notificação são retidos apenas pelo tempo necessário para a entrega. Desativar as notificações ou remover uma instalação inicia a remoção, quando houver suporte; desinstalar apenas o app não garante a remoção imediata dos registros no servidor. Os tokens também podem expirar ou ser invalidados pelo provedor da plataforma. Os logs de servidor e outros dados de diagnóstico operacional são retidos por um período limitado, para fins de segurança e operação.

Os registros de análise de uso estão programados para exclusão automática 180 dias após a coleta. A telemetria é mantida por 90 dias. Os registros de diagnóstico de grupo enviados são excluídos dos nossos servidores após 30 dias. Limpar os registros locais ou remover um perfil do seu dispositivo não exclui esses registros no servidor; você pode solicitar a exclusão conforme descrito na [Seção 14](#section-14).

As denúncias de moderação são excluídas 60 dias depois de a IPF recebê-las, a menos que a lei exija que a IPF mantenha uma denúncia por mais tempo. Se a IPF restringir um usuário após uma denúncia, ela mantém a chave pública desse usuário e um registro da medida pelo tempo em que a restrição permanecer em vigor, sem a chave pública nem a explicação de quem denunciou.

Os registros de doação, incluindo as informações de contato do doador, são mantidos pelo tempo necessário para fornecer recibos, tratar reembolsos e contestações, manter registros financeiros e cumprir as obrigações contábeis e legais aplicáveis. Excluir o app ou um perfil local não exclui os registros de doação. Você pode solicitar a exclusão conforme descrito na [Seção 14](#section-14), embora possamos precisar reter registros exigidos por lei ou necessários para resolver uma contestação de pagamento. As práticas de retenção e exclusão do Stripe estão descritas na [Política de Privacidade](https://stripe.com/privacy) dele.

A IPF não tem obrigação de reter conteúdo do usuário e pode remover ou deixar de armazenar conteúdo a seu critério, sujeito à lei aplicável.

---

## 14. Seus direitos e a exclusão de dados

### Solicite a exclusão de dados ou remova um perfil

Para solicitar a exclusão de dados do White Noise mantidos pela Internet Privacy Foundation, envie um e-mail para [privacy@ipf.dev](mailto:privacy@ipf.dev) com o assunto “White Noise data deletion”. Descreva os dados, a doação ou a interação de suporte que você quer que sejam excluídos. Se a sua solicitação for sobre uma doação, inclua o endereço de e-mail usado nela para que possamos localizar o registro; não envie dados de cartão de pagamento. Você pode fazer essa solicitação sem reinstalar o app. Nunca envie a sua chave privada, o segredo de recuperação nem o conteúdo de mensagens. Explicaremos quais informações são necessárias para localizar os registros e quais registros precisam ser mantidos por motivos de segurança ou legais.

Para remover uma identidade do app para Android, abra as configurações da conta dela e escolha **Sair & apagar**; depois, siga a confirmação. Isso remove da instalação o banco de dados local de mensagens dessa identidade, o estado criptográfico dos grupos e a chave armazenada, e tenta remover os key packages publicados por ela. Salve qualquer backup que você pretenda manter antes de apagar. Entrar de novo não restaura o histórico local excluído.

Para remover uma identidade do app para iOS, abra **Configurações → Sair**, deixe **Apagar os dados deste dispositivo** ativado, digite exatamente o nome do perfil exibido e confirme **Sair**. Isso remove permanentemente esse perfil e os dados locais dele do dispositivo; as conversas anteriores não voltarão quando você entrar de novo. Salve antes qualquer backup que você pretenda manter. Sair com a opção de apagar desativada mantém o perfil e os dados locais dele no dispositivo. A remoção local não solicita a exclusão de dados já enviados à IPF; use o processo por e-mail acima para isso.

Uma identidade Nostr é um par de chaves criptográficas que também pode ser usado em outros apps. Removê-la do White Noise não destrói cópias da chave em outros dispositivos nem apaga eventos e mídia criptografada mantidos por relays, servidores ou destinatários independentes. A IPF não consegue garantir a exclusão dos dados desses sistemas independentes. Podemos processar solicitações sobre registros identificáveis na infraestrutura que controlamos, incluindo a correspondência de suporte, os registros de diagnóstico de grupo enviados e as denúncias de moderação. Você pode pedir à IPF que exclua uma denúncia de moderação que enviou. A IPF pode mantê-la até o fim do prazo de retenção de 60 dias, se ela ainda for necessária para analisar a denúncia ou aplicar os nossos Termos de Serviço. A análise de uso expira após 180 dias; como os registros dela não estão vinculados à sua identidade Nostr, em geral não conseguimos identificar registros individuais para exclusão. Desativar o compartilhamento de uso interrompe a coleta futura. Os demais limites de retenção estão descritos nas Seções 6, 7 e 13.

Dependendo da sua jurisdição, você pode ter o direito de:

- Acessar os dados pessoais mantidos sobre você
- Solicitar a correção de dados imprecisos ou incompletos
- Solicitar a exclusão de dados pessoais
- Solicitar a restrição do tratamento
- Opor-se ao tratamento baseado em interesses legítimos
- Solicitar a portabilidade dos dados
- Retirar o consentimento quando o tratamento se basear nele

Esses direitos podem ser limitados em casos que envolvam obrigações legais ou a natureza descentralizada do Serviço. Como o conteúdo das mensagens tem criptografia de ponta a ponta, a IPF não consegue acessar, corrigir nem excluir o conteúdo das mensagens em seu nome.

Os registros de uso e telemetria estão sujeitos a um limite semelhante. Eles não contêm nenhum identificador que a IPF possa vincular a você, então a IPF em geral não consegue localizar “os seus” registros para dar acesso a eles, corrigi-los ou excluí-los individualmente. A mesma propriedade que protege a sua privacidade também nos impede de identificar os seus dados. Você pode retirar o consentimento a qualquer momento nas configurações do app, o que interrompe a coleta futura de uso e telemetria. O compartilhamento de registros de diagnóstico de grupo tem controle e comportamento de retirada próprios, descritos na Seção 7.

Você também tem o direito de apresentar uma reclamação a uma autoridade supervisora da sua jurisdição se acreditar que os seus dados foram tratados em violação da lei aplicável.

As solicitações podem ser enviadas para: privacy@ipf.dev

---

## 15. Decisões automatizadas

A IPF não realiza decisões automatizadas nem perfilamento que produzam efeitos legais ou igualmente significativos sobre os usuários, no sentido da lei de proteção de dados aplicável.

---

## 16. Segurança

A IPF adota medidas técnicas e organizacionais razoáveis para proteger as informações processadas na infraestrutura controlada pela IPF. Todo o conteúdo das mensagens é protegido por criptografia de ponta a ponta com o protocolo MLS (RFC 9420), que oferece sigilo de encaminhamento (forward secrecy) e segurança pós-comprometimento. A IPF não tem nenhuma capacidade de ler o conteúdo das mensagens.

No entanto, nenhum sistema é completamente seguro, e a IPF não garante que informações no nível da infraestrutura (como logs ou tokens de notificação) estarão livres de acesso não autorizado, perda ou alteração.

---

## 17. Crianças

Você precisa ter pelo menos 13 anos de idade para usar o White Noise. Os usuários de 13 a 15 anos devem ter a participação e o consentimento de um dos pais ou de um responsável legal. Todos os usuários também devem cumprir quaisquer requisitos adicionais previstos na lei aplicável.

A capacidade da IPF de fazer cumprir essas restrições é limitada pela arquitetura descentralizada e não custodial do Serviço. A IPF não emite contas tradicionais nem verifica a idade dos usuários. A IPF pode restringir o acesso à infraestrutura que opera, incluindo os seus relays, quando tecnicamente possível, mas não pode impor um banimento em toda a rede nem excluir dados mantidos em infraestrutura que não opera.

Quando a IPF tomar conhecimento do uso por alguém com menos de 13 anos, ou por alguém de 13 a 15 anos sem a participação e o consentimento dos pais, a IPF pode tomar medidas no âmbito da infraestrutura que controla, incluindo restringir o acesso aos serviços operados pela IPF, quando tecnicamente possível.

Usuários e pais devem ter ciência de que a natureza descentralizada do Serviço significa que os eventos Nostr publicados pelo app podem persistir em relays independentes fora do controle da IPF e não podem ser excluídos pela IPF. Essa propriedade arquitetural se aplica igualmente a todos os usuários e é uma proteção de privacidade deliberada, não uma limitação específica para menores.

---

## 18. Aviso sobre sistema descentralizado

Como o Serviço interage com redes descentralizadas, certos dados — incluindo os metadados de perfil Nostr e os eventos de key package no nível do protocolo — podem persistir em relays independentes, arquivos ou sistemas de terceiros, mesmo depois de removidos da infraestrutura controlada pela IPF. A IPF não pode garantir a exclusão nem o controle desse conteúdo.

Os textos cifrados das mensagens criptografadas armazenados em relays Nostr continuam criptografados, independentemente de onde estejam armazenados, e não podem ser lidos sem as chaves de grupo MLS apropriadas, mantidas pelos membros do grupo.

---

## 19. Alterações a esta Política

A IPF pode atualizar esta Política de Privacidade de tempos em tempos. As versões atualizadas serão publicadas com uma data de “Última atualização” revisada. Em caso de alterações relevantes, a IPF dará aviso por meio do Serviço ou por outros meios apropriados. As atualizações desta Política não substituem nenhum consentimento separado exigido para o uso e telemetria opcionais ou para o compartilhamento de registros de diagnóstico de grupo.

---

## 20. Direitos de privacidade na Califórnia

Se você é residente da Califórnia, pode ter certos direitos nos termos da Lei de Privacidade do Consumidor da Califórnia (CCPA), conforme alterada pela Lei de Direitos de Privacidade da Califórnia (CPRA), sujeitos a limites e restrições aplicáveis.

Esses direitos podem incluir a possibilidade de solicitar acesso às categorias e aos itens específicos de informações pessoais que coletamos sobre você, solicitar a exclusão de informações pessoais, sujeita a certas exceções, solicitar a correção de informações pessoais imprecisas e optar por não permitir a venda ou o compartilhamento de informações pessoais, quando aplicável.

A IPF não vende informações pessoais e não compartilha informações pessoais para publicidade comportamental entre contextos.

Você pode enviar solicitações relacionadas às suas informações pessoais entrando em contato com privacy@ipf.dev. A IPF responderá de acordo com a lei aplicável.

Como o Serviço interage com sistemas descentralizados, algumas informações podem estar fora do controle da IPF e podem não poder ser excluídas nem modificadas por ela.

---

## 21. Contato

Em caso de dúvidas sobre esta Política de Privacidade, entre em contato:

Internet Privacy Foundation\
30 N Gould St #57037\
Sheridan, WY 82801\
privacy@ipf.dev\
https://ipf.dev
