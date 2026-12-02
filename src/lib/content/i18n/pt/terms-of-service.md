# Termos de Serviço

**Última atualização: 13 de outubro de 2026**

**Data de vigência: 13 de outubro de 2026**

---

## 1. Visão geral

Estes Termos de Serviço (os “Termos”) regem o seu acesso e o seu uso do White Noise (o “Serviço”), operado pela Internet Privacy Foundation, uma corporação sem fins lucrativos de Wyoming (“IPF”, “nós”, “nos” ou “nosso”). Ao baixar, instalar, acessar ou usar o Serviço, você concorda com estes Termos.

O White Noise é um aplicativo de mensagens privadas não custodial, criado sobre o Nostr e o Protocolo Marmot. Ele foi projetado para mensagens em grupo com criptografia de ponta a ponta. O White Noise é um software, não uma plataforma de comunicação custodial. A IPF não cria uma conta tradicional para você, não guarda as suas chaves privadas e não consegue ler o conteúdo de mensagens com criptografia de ponta a ponta.

Estes Termos se aplicam apenas aos apps, sites, APIs, relays Nostr e serviços relacionados do White Noise que a IPF de fato possui ou controla. Eles não se aplicam a relays Nostr de terceiros, servidores Blossom, lojas de aplicativos, sites ou outras infraestruturas que a IPF não possui nem controla.

Se você não concorda com estes Termos, não acesse os serviços operados pela IPF sob estes Termos. Os seus direitos sob as licenças de código aberto aplicáveis permanecem inalterados.

---

## 2. Definições

**“Servidor Blossom”** significa um servidor usado para armazenar ou recuperar arquivos de mídia referenciados por eventos Nostr.

**“Criptografia de ponta a ponta”** significa o processo criptográfico pelo qual as mensagens são criptografadas no dispositivo do remetente e só podem ser descriptografadas pelos destinatários pretendidos.

**“Infraestrutura controlada pela IPF”** significa os apps, sites, APIs, relays Nostr, serviços de notificação, serviços de análise e telemetria, serviços de registros de diagnóstico e outros sistemas do White Noise que a IPF possui ou controla.

**“Protocolo Marmot”** significa o protocolo de mensagens em grupo criptografadas, baseado em MLS e construído sobre o Nostr, usado pelo White Noise para comunicações privadas.

**“MLS”** significa o protocolo Messaging Layer Security (RFC 9420), um padrão da IETF para mensagens em grupo com criptografia de ponta a ponta.

**“Nostr”** significa o protocolo descentralizado conhecido como “Notes and Other Stuff Transmitted by Relays”, que permite aos usuários publicar, recuperar e verificar conteúdo usando pares de chaves criptográficas e eventos assinados.

**“Evento Nostr”** significa um objeto de dados assinado criptograficamente e publicado por meio do protocolo Nostr.

**“Par de chaves Nostr”** significa o par de chaves criptográficas pública e privada usado para criar, assinar e autenticar eventos Nostr.

**“Relay”** significa um servidor que implementa o protocolo Nostr para receber, armazenar, indexar ou redistribuir eventos Nostr.

**“Transponder”** significa o serviço opcional de relay de notificações push operado pela IPF para o White Noise.

**“Conteúdo do usuário”** significa qualquer mensagem, mídia, evento Nostr, informação de perfil, metadado, solicitação de suporte, denúncia ou outro material que você envie, publique, transmita ou disponibilize por meio do Serviço.

---

## 3. Elegibilidade e aceitação

Você só pode usar o Serviço se puder firmar um contrato vinculante nos termos da lei aplicável ou se um dos pais ou um responsável legal concordar com estes Termos em seu nome, quando exigido.

Você precisa ter pelo menos 13 anos de idade para usar o White Noise. Se você tem de 13 a 15 anos, é necessário ter a participação e o consentimento de um dos pais ou de um responsável legal. Você também precisa cumprir quaisquer requisitos adicionais previstos na lei aplicável.

Se você usa o Serviço em nome de uma organização, você declara que tem autoridade para vincular essa organização a estes Termos.

O White Noise pede que você confirme que concorda com estes Termos, incluindo as regras de Uso Aceitável da Seção 7, antes de você entrar ou criar um perfil.

---

## 4. Escopo do Serviço

O White Noise é um software que ajuda você a criar, enviar, receber e gerenciar comunicações criptografadas em uma infraestrutura descentralizada.

A IPF fornece o software White Noise e opera relays Nostr e certos serviços de apoio opcionais. Os relays operados pela IPF aceitam apenas os tipos de evento necessários para o funcionamento do White Noise. A IPF não opera a rede Nostr como um todo nem qualquer servidor Blossom. Quando o White Noise interage com relays de terceiros, serviços de hospedagem de mídia, lojas de aplicativos ou outros serviços externos, esses sistemas são regidos pelos próprios termos e pelas próprias práticas de privacidade.

O White Noise é gratuito e continuará gratuito. As doações são voluntárias e não compram nem criam qualquer direito a recursos pagos, armazenamento, suporte, acesso prioritário ou a qualquer nível específico de serviço ou disponibilidade.

O uso da rede Nostr em sentido mais amplo, de relays de terceiros e de servidores Blossom de terceiros está fora do escopo destes Termos, exceto na medida em que o seu uso também envolva a infraestrutura controlada pela IPF.

---

## 5. Design não custodial e responsabilidade pelas chaves

O White Noise foi projetado para ser não custodial. Sua chave privada Nostr é gerada e armazenada localmente no seu dispositivo, a menos que você escolha exportá-la ou fazer backup dela em outro lugar.

Você é responsável por:

- proteger o seu dispositivo;
- proteger a sua chave privada, qualquer material de recuperação e os backups;
- escolher quais relays e servidores Blossom usar; e
- verificar com quem você está se comunicando.

A IPF não guarda a sua chave privada e não consegue recuperá-la para você. Recuperar ou importar a chave de identidade Nostr não restaura, por si só, o histórico de mensagens nem o estado dos grupos MLS. Remover os dados locais do app pode apagar esses registros de forma permanente, mesmo que você mantenha a sua chave de identidade.

---

## 6. Infraestrutura opcional e de terceiros

O White Noise pode interagir tanto com serviços opcionais operados pela IPF quanto com infraestrutura de terceiros.

**Relays operados pela IPF.** Os eventos públicos publicados nesses relays são acessíveis ao público. As comunicações privadas são armazenadas e transmitidas como eventos criptografados que a IPF não consegue descriptografar. A IPF pode observar informações de conexão e metadados de eventos, conforme descrito na [Política de Privacidade](/privacy). A operação de relays não dá à IPF acesso às conversas em grupo criptografadas.

**Transponder.** Se você ativar as notificações push, o White Noise pode usar o Transponder, um relay de notificações opcional operado pela IPF. O Transponder ajuda a encaminhar eventos de notificação criptografados para o seu dispositivo. Ele não é necessário para usar as próprias mensagens do White Noise.

**Uso, telemetria e diagnósticos opcionais.** O White Noise oferece o compartilhamento opcional de uso e telemetria e, separadamente, o compartilhamento de registros de diagnóstico de grupos com serviços operados pela IPF, incluindo o Goggles. Essas opções vêm desativadas por padrão e são regidas por controles e avisos separados dentro do app. Aceitar estes Termos não as ativa. Os detalhes, incluindo os envios automáticos quando ativados, a retirada do consentimento e a retenção, estão na [Política de Privacidade](/privacy).

**Outros recursos de terceiros.** Recursos como a busca de GIFs, a busca de imagens na web e o reconhecimento de fala podem contatar provedores terceiros quando usados. A disponibilidade varia conforme o cliente. A Política de Privacidade descreve essas interações; os provedores têm os próprios termos e as próprias práticas de privacidade.

**Agentes de IA que você conecta.** O White Noise não inclui nem opera nenhum modelo de IA, agente de IA ou recurso de IA. A tela Agentes de IA mostra instruções de configuração que você pode copiar para um agente que você já executa, como um no seu próprio computador. A única informação pessoal no texto copiado é a sua chave pública (npub), e o White Noise não envia nada ao agente em si. Um agente conectado entra nas conversas como um membro separado, e as mensagens dessas conversas são repassadas a ele e podem ser enviadas ao provedor de IA que ele usa, sob os termos desse provedor. A IPF não opera esses agentes nem esses provedores e não é responsável por eles. Você é responsável pelos agentes que conecta, e as mensagens deles são o seu conteúdo do usuário nos termos da Seção 7.

**Relays e servidores Blossom de terceiros.** O White Noise foi criado para funcionar com relays e serviços de hospedagem de mídia operados de forma independente. Esses operadores podem definir as próprias regras, prazos de retenção, limites técnicos e termos de uso. A IPF não é responsável pela disponibilidade, pelas práticas de segurança, pelas decisões de moderação nem pela retenção de dados deles.

A IPF não é responsável por interrupções, perda de conteúdo, atraso de mensagens, armazenamento duplicado ou exclusão causados por infraestrutura de terceiros.

---

## 7. Uso aceitável

O White Noise tem tolerância zero com conteúdo inadequado ou comportamento abusivo. Você não pode usar o Serviço para assediar, intimidar, ameaçar, explorar ou abusar sexualmente de outras pessoas, distribuir material de abuso sexual infantil, incitar violência ou distribuir outros conteúdos ilegais ou abusivos. Essas regras se aplicam igualmente a contas automatizadas e a agentes de IA. A IPF age sobre as violações denunciadas conforme descrito na Seção 8.

Você concorda em usar o Serviço de forma lícita e de modo que não interfira na infraestrutura controlada pela IPF nem em outros usuários.

Você não pode:

- usar a infraestrutura controlada pela IPF em violação da lei aplicável;
- tentar obter acesso não autorizado ao Serviço ou a sistemas relacionados;
- interferir na infraestrutura controlada pela IPF, nem a interromper, degradar, sobrecarregar ou atacar;
- distribuir malware, código malicioso ou outro material nocivo por meio da infraestrutura controlada pela IPF;
- usar a infraestrutura controlada pela IPF para spam, atividade de negação de serviço, automação abusiva ou fraude;
- violar a propriedade intelectual, a privacidade, os direitos de imagem ou outros direitos de terceiros por meio de material que você envie intencionalmente a áreas públicas controladas pela IPF, a canais de suporte ou a outros serviços operados pela IPF; ou
- contornar restrições técnicas ou controles de segurança da infraestrutura controlada pela IPF.

Como o White Noise tem criptografia de ponta a ponta e é descentralizado, a IPF não reivindica autoridade geral para monitorar as suas mensagens privadas. Estes Termos são aplicados apenas na medida do razoavelmente possível, na infraestrutura que a IPF de fato controla.

---

## 8. Bloqueio, denúncias e moderação de grupos

**Bloqueio.** Você pode bloquear outro usuário a partir de uma mensagem, do perfil dele ou de uma conversa. O bloqueio tem efeito imediato: o White Noise oculta de você as mensagens e os convites desse usuário, e o usuário bloqueado não é notificado. Nos grupos que você compartilha com ele, as mensagens dele ficam ocultas apenas para você. O White Noise guarda os seus bloqueios como entradas criptografadas na sua lista de silenciados do Nostr, de modo que os relays e outros usuários podem ver que você tem uma lista de silenciados, mas não quem está nela. As entradas adicionadas publicamente por outros apps Nostr continuam públicas. O bloqueio é um controle pessoal de filtragem, não um banimento em toda a rede: ele não impede o usuário bloqueado de publicar na rede Nostr, de usar outros aplicativos ou de entrar em contato com você por outra identidade. O bloqueio, por si só, não notifica a IPF. Escolha Bloquear e denunciar para também enviar uma denúncia à IPF.

**Denúncia dentro do grupo.** Você pode denunciar uma mensagem dentro do próprio grupo criptografado, indicando um motivo. A denúncia dentro do grupo, incluindo o motivo e o identificador da mensagem, permanece nesse grupo criptografado e fica visível para todos os membros do grupo. A IPF não consegue ler as denúncias dentro do grupo nem a conversa do grupo. Ao denunciar em um grupo, você também pode enviar uma denúncia separada à IPF, conforme descrito abaixo. Essa opção vem ativada por padrão e pode ser desativada em cada denúncia.

**Denúncia ao White Noise.** Você pode denunciar outro usuário à IPF a partir de uma conversa direta, de um grupo ou escolhendo Bloquear e denunciar. Uma denúncia só é enviada quando você escolhe enviá-la. Ela é criptografada de ponta a ponta para a IPF e contém a chave pública do usuário denunciado, o motivo que você escolheu, qualquer explicação que você acrescentar e se você também bloqueou esse usuário. A IPF consegue ver a sua chave pública como denunciante. Uma denúncia não inclui o conteúdo das mensagens, identificadores de mensagens ou de conversas, nem informações sobre outros membros do grupo. Se o seu dispositivo não conseguir enviar uma denúncia imediatamente, o White Noise a mantém no seu dispositivo e tenta de novo por até sete dias.

**Como a IPF age sobre as denúncias.** A IPF analisa as denúncias em até 24 horas após recebê-las e usa cada denúncia como prova na sua investigação. Se a IPF concluir que um usuário violou a Seção 7, ela remove dos relays operados pela IPF os eventos publicados com a chave pública desse usuário e impede que essa chave acesse a infraestrutura controlada pela IPF, sem aviso prévio. A IPF também pode compartilhar uma denúncia com as autoridades policiais ou com o National Center for Missing & Exploited Children (NCMEC) quando a lei exigir. Como as mensagens têm criptografia de ponta a ponta, a IPF não consegue ler as mensagens denunciadas e não consegue remover conteúdo de relays que não opera nem dos dispositivos de outros usuários. Os administradores de grupo podem remover um usuário dos próprios grupos.

**Moderação por administradores.** Somente os administradores do grupo podem agir sobre as denúncias por meio dos controles de moderação do grupo e decidir que medida tomar em relação a uma mensagem denunciada ou à participação de um usuário no grupo. A exclusão por um administrador oculta uma mensagem nos clientes que cooperam. Ela não remove o evento criptografado dos relays, não apaga as cópias mantidas pelos destinatários nem garante que outros clientes respeitarão a exclusão. Uma denúncia dentro do grupo não identifica à IPF o evento de relay correspondente para remoção.

**O papel da IPF.** A IPF não analisa nem modera o conteúdo das conversas criptografadas, e as denúncias não dão à IPF acesso a mensagens descriptografadas. A IPF aplica estes Termos na infraestrutura que opera, conforme descrito acima. Isso não dá à IPF controle sobre outros relays nem sobre os dispositivos dos destinatários.

---

## 9. Conteúdo do usuário e seus direitos

Você mantém a propriedade do seu conteúdo do usuário.

Estes Termos não transferem à IPF a propriedade das suas mensagens, mídias, dados de perfil ou outros conteúdos.

Se você optar por transmitir, enviar ou submeter conteúdo do usuário por meio da infraestrutura controlada pela IPF, você concede à IPF uma licença limitada, não exclusiva, mundial e isenta de royalties para hospedar, armazenar em cache, transmitir e processar esse conteúdo apenas na medida razoavelmente necessária para operar o serviço específico controlado pela IPF que você usa, manter a segurança, cumprir a lei e fazer valer estes Termos.

Essa licença se limita à operação do Serviço. Ela não dá à IPF o direito de vender o seu conteúdo, de usá-lo em publicidade nem de reivindicar a propriedade dele.

Essa licença não amplia a capacidade da IPF de acessar o conteúdo de mensagens com criptografia de ponta a ponta.

A IPF pode usar ideias e sugestões que você fornecer voluntariamente para melhorar o Serviço, sem obrigação de compensá-lo. As informações pessoais, as solicitações de suporte e os registros de diagnóstico continuam sujeitos à Política de Privacidade; essa permissão não autoriza o uso ou a divulgação irrestrita desses registros.

Você é responsável pelo conteúdo que cria, envia, publica ou submete usando o Serviço e por garantir que tem os direitos necessários para isso.

---

## 10. Licença de software e componentes de código aberto

Na medida em que o White Noise ou qualquer um dos seus componentes seja fornecido sob uma licença de código aberto aplicável, essa licença rege os seus direitos sobre esse código.

Estes Termos não limitam os direitos concedidos por licenças de código aberto aplicáveis. Aceitar, rejeitar ou encerrar estes Termos não revoga esses direitos.

Sujeito a estes Termos, você pode acessar os serviços operados pela IPF para a finalidade a que se destinam. Essa permissão não concede a propriedade de marcas da IPF nem de materiais que não sejam de código aberto, nem o direito de usar esses materiais além das permissões expressamente concedidas pela IPF ou pela lei aplicável.

---

## 11. Privacidade

Leia a [Política de Privacidade do White Noise](/privacy) para entender como a IPF trata as informações processadas por meio da infraestrutura controlada pela IPF.

A Política de Privacidade explica como a IPF trata as informações; ela não substitui nenhum consentimento exigido pela lei aplicável. Aceitar estes Termos não significa consentir com o uso e a telemetria opcionais nem com o compartilhamento de registros de diagnóstico de grupos, nem os ativa. Cada opção exige consentimento explícito, conforme descrito na Política de Privacidade.

---

## 12. Disponibilidade do Serviço, alterações e suporte

O White Noise e os serviços relacionados controlados pela IPF podem mudar com o tempo. A IPF pode adicionar, modificar, suspender ou descontinuar recursos quando razoavelmente necessário por motivos de manutenção, segurança, conformidade legal ou técnicos.

Quando for viável, a IPF dará aviso razoável de alterações relevantes nos serviços controlados pela IPF. Nem toda alteração será anunciada com antecedência.

A IPF não garante que o Serviço, ou qualquer parte dele, estará sempre disponível, ininterrupto ou compatível com todos os dispositivos, sistemas operacionais, relays ou serviços de terceiros.

Qualquer suporte prestado pela IPF é feito com esforços razoáveis, a menos que a IPF declare expressamente o contrário.

---

## 13. Sem serviços de emergência

O White Noise não substitui os serviços de emergência e não dá acesso a socorristas, centrais de atendimento de segurança pública, hospitais, polícia ou bombeiros.

Não conte com o White Noise para contatar serviços de emergência nem para enviar comunicações de emergência urgentes.

---

## 14. Exclusões de garantias

O Serviço é fornecido “no estado em que se encontra” e “conforme a disponibilidade”, na máxima extensão permitida pela lei aplicável.

A IPF se isenta de todas as garantias, expressas, implícitas ou legais, incluindo as garantias implícitas de comerciabilidade, adequação a uma finalidade específica, titularidade e não violação de direitos, e qualquer garantia de que o Serviço será ininterrupto, livre de erros ou livre de perdas.

A IPF não garante que:

- as mensagens ou mídias serão sempre entregues, armazenadas ou recuperáveis;
- relays ou servidores Blossom de terceiros continuarão disponíveis;
- as comunicações criptografadas continuarão acessíveis se você perder o acesso ao dispositivo, perder as chaves, expor o material de recuperação ou depender de infraestrutura maliciosa ou comprometida; ou
- o Serviço atenderá aos seus requisitos específicos.

A criptografia pode reduzir riscos. Ela não consegue eliminar o comprometimento do dispositivo, destinatários mal-intencionados, erros do usuário, falhas de relays ou falhas de serviços de terceiros.

---

## 15. Limitação de responsabilidade

Na máxima extensão permitida pela lei aplicável, a IPF e os seus diretores, executivos, funcionários, prestadores de serviços e agentes não serão responsáveis por quaisquer danos indiretos, incidentais, especiais, consequenciais, exemplares ou punitivos, nem por qualquer perda de lucros, receitas, reputação, uso, mensagens, conteúdo ou dados, decorrentes do Serviço ou destes Termos, ou a eles relacionados.

Na máxima extensão permitida pela lei aplicável, a responsabilidade total agregada da IPF por todas as reclamações decorrentes do Serviço ou destes Termos, ou a eles relacionadas, não excederá o maior dos seguintes valores:

- USD 100; ou
- o valor que você pagou diretamente à IPF, se houver, por serviços relacionados ao White Noise nos 12 meses anteriores ao evento que deu origem à reclamação.

Nada nestes Termos limita a responsabilidade que não possa ser limitada nos termos da lei aplicável, incluindo a responsabilidade por fraude, dolo, negligência grave, ou por morte ou lesão corporal causadas por negligência, quando tais limites forem proibidos.

Algumas jurisdições não permitem certas exclusões de garantias ou limitações de responsabilidade. Nessas jurisdições, estas limitações se aplicam apenas na medida permitida por lei.

---

## 16. Suspensão e encerramento

Você pode deixar de usar o Serviço a qualquer momento. Deixar de usar, desativar o compartilhamento opcional, remover perfis ou dados locais e solicitar a exclusão de registros mantidos pela IPF são ações separadas. Veja a [Política de Privacidade](/privacy#section-14) para as instruções de exclusão e os limites da exclusão em infraestrutura descentralizada.

A IPF pode suspender ou restringir o acesso à infraestrutura controlada pela IPF se razoavelmente necessário para:

- tratar violações destes Termos;
- proteger a segurança, a integridade ou a disponibilidade do Serviço;
- cumprir a lei ou atender a uma solicitação amparada por lei; ou
- evitar dano significativo à IPF, aos usuários ou a terceiros.

Quando for razoável, a IPF dará aviso e uma oportunidade de resolver a questão antes da suspensão ou da restrição. A IPF pode agir sem aviso prévio se uma ação imediata for razoavelmente necessária e sempre age sem aviso prévio quando conclui, após analisar uma denúncia, que um usuário violou a Seção 7.

A IPF também pode descontinuar alguns ou todos os serviços controlados pela IPF a qualquer momento. Se isso acontecer, a IPF tentará dar aviso razoável, quando for viável.

A suspensão, a restrição ou a descontinuação da infraestrutura controlada pela IPF não impede, por si só, que você use o software já instalado no seu dispositivo nem que interaja com relays ou servidores Blossom de terceiros, quando tecnicamente possível.

A suspensão ou o encerramento pela IPF nos termos destes Termos se aplica apenas à infraestrutura controlada pela IPF. Isso não dá à IPF controle sobre relays de terceiros, servidores Blossom ou a rede Nostr.

As seções que, por sua natureza, devam subsistir ao encerramento subsistirão, incluindo as exclusões de garantias, a limitação de responsabilidade, a lei aplicável, as disputas e as disposições gerais. A licença operacional de conteúdo do usuário subsiste apenas na medida e pelo tempo necessários para as operações de serviço restantes, a segurança ou as obrigações legais, sujeita à Política de Privacidade e aos limites de retenção aplicáveis.

---

## 17. Lei aplicável e disputas

Estes Termos são regidos pelas leis do Estado de Wyoming, excluindo as suas regras de conflito de leis, exceto na medida em que se apliquem leis de proteção ao consumidor irrenunciáveis do seu local de residência.

Antes de ajuizar uma ação, você e a IPF concordam em tentar de boa-fé resolver a disputa de modo informal, por notificação escrita. A parte que a receber terá 30 dias para responder.

Se uma disputa não puder ser resolvida de modo informal, qualquer das partes poderá apresentar uma reclamação em qualquer tribunal competente. Qualquer das partes também poderá buscar tutela judicial em juizado de pequenas causas, onde houver e for adequado.

Nada nestes Termos exige arbitragem ou impõe renúncia automática a ações coletivas, nem limita direitos que não possam ser renunciados nos termos da lei aplicável.

---

## 18. Alterações a estes Termos

A IPF pode atualizar estes Termos de tempos em tempos.

Publicaremos as atualizações destes Termos neste site, com uma data de “Última atualização” revisada e uma data de vigência. Para os usuários existentes, as alterações relevantes entrarão em vigor no mínimo 14 dias após a publicação. Também poderemos dar aviso dentro do White Noise, quando disponível. Como o White Noise não exige endereço de e-mail nem uma conta tradicional, em geral não conseguimos notificar os usuários individualmente.

Quando a lei aplicável exigir aviso adicional, um prazo de aviso maior ou concordância afirmativa, seguiremos esses requisitos. As alterações razoavelmente necessárias para cumprir a lei ou tratar um risco de segurança urgente poderão entrar em vigor mais cedo, com uma explicação. As alterações não se aplicarão retroativamente.

Se você continuar usando o Serviço depois que os Termos atualizados entrarem em vigor, você concorda com os Termos atualizados. Se não concordar, você deve deixar de acessar os serviços operados pela IPF sob estes Termos. Os seus direitos sob as licenças de código aberto aplicáveis permanecem inalterados. As alterações a estes Termos não substituem o consentimento separado exigido para o compartilhamento opcional de dados.

---

## 19. Disposições gerais

Se qualquer disposição destes Termos for considerada inexequível, as demais disposições continuarão em vigor.

A falha da IPF em fazer cumprir uma disposição destes Termos não é uma renúncia ao direito de fazê-lo mais tarde.

Estes Termos, juntamente com quaisquer termos adicionais que se apliquem expressamente a um recurso específico operado pela IPF, constituem o acordo integral entre você e a IPF a respeito do Serviço.

Você não pode ceder nem transferir estes Termos sem o consentimento da IPF. A IPF pode ceder estes Termos em conexão com uma reorganização, fusão, transferência de ativos ou mudança do operador do Serviço.

---

## 20. Contato

Em caso de dúvidas sobre estes Termos, entre em contato:

Internet Privacy Foundation\
30 N Gould St #57037\
Sheridan, WY 82801\
privacy@ipf.dev\
https://ipf.dev
