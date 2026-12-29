# Instalar e configurar o White Noise

O White Noise para Android funciona no Android 11 ou posterior. Depois de instalá-lo, você pode criar um perfil novo ou entrar com uma identidade Nostr que já tenha.

## Obter o app

1. Baixe o White Noise pela [Zapstore](https://zapstore.dev/apps/dev.ipf.whitenoise.android), opção que recomendamos, pelo [Google Play](https://play.google.com/store/apps/details?id=dev.ipf.whitenoise.android) ou pelo [GitHub](https://github.com/marmot-protocol/whitenoise-android/releases/latest).
2. Zapstore e Google Play: instale pela página do White Noise. Se a loja não tiver uma versão para o seu celular, use outra opção.
3. GitHub: baixe e abra o arquivo que termina em `.apk`. O Android pode pedir que você permita instalações a partir do seu navegador.
4. Abra o White Noise.

**Resultado esperado:** na primeira vez que você usa o app, ele abre em uma tela acolhedora que já mostra um nome aleatório, como “Scarlet Penguin”. Veja [Ao abrir o White Noise pela primeira vez](#first-time-opening-white-noise). Se você ainda estiver com a sessão iniciada, suas conversas abrem direto. Se você já usou o app ou se o seu celular já tem dados do White Noise, mas você saiu da conta, aparece uma tela de boas-vindas com **Cadastrar** e **Entrar**. Se o app mostrar um problema de conexão, conecte-se ao Wi-Fi ou ative os dados móveis e toque em **Tentar novamente**.

<figure><a href="/docs/android/welcome.svg"><img src="/docs/android/welcome.svg" alt="Tela de boas-vindas com as opções Entrar e Cadastrar." loading="lazy" width="360" height="160" /></a><figcaption class="type-small">Escolha Cadastrar para um perfil novo ou Entrar para uma identidade existente. Selecione a imagem para ampliar.</figcaption></figure>

## Ao abrir o White Noise pela primeira vez

Quando você abre o White Noise pela primeira vez, o app já traz um nome aleatório, como “Scarlet Penguin”. A tela mostra **Já pode conversar. Foi rápido, né?** Ainda não foi criado nem publicado nada.

**O nome passa a fazer parte do seu perfil público assim que o White Noise cria sua conta.** Para mudá-lo antes, toque na saudação para abrir **Mudar nome**, edite **Nome** ou peça outra sugestão e toque em **Salvar**. Até que a conta seja criada, o nome fica salvo só neste dispositivo.

Estas opções criam sua conta, publicam o nome e continuam com a ação que você escolheu.

- **Compartilhar seu contato**
- **Novo grupo**
- **Conversar com a equipe**
- **Pesquisar por nome** na tela **Encontrar pessoas**
- Abrir um contato que você colou ou escaneou na tela **Encontrar pessoas**

**Encontrar pessoas**, **Fazer um tour rápido**, o botão de configurações e **Usar uma conta existente** não criam nada. Em **Encontrar pessoas**, digite um npub ou link de contato em **Link do contato ou chave pública** ou toque em **Escanear código QR**. O campo recusa chaves privadas e mostra **Mantenha seus dados de acesso em sigilo. Use uma chave pública ou um link de contato.**

Enquanto cria a conta, o White Noise mostra **Configurando sua conta…**. Se houver uma falha, mostra **Não foi possível criar sua conta. Tente novamente ou entre em uma conta que você já tem.** Toque em **Tentar novamente** para concluir a ação que escolheu ou entre na sua conta.

Para usar uma conta que você já tem, toque em **Usar uma conta existente**. Veja [Entrar com uma identidade existente](#sign-in-with-an-existing-identity).

## Criar um perfil novo

**Antes de se cadastrar, saiba que seu perfil é público.** Todos na rede podem ver os dados que você publica, inclusive sua foto, então considere usar um apelido em vez do seu nome real.

1. Toque em **Cadastrar** na tela de boas-vindas para abrir o formulário **Cadastrar**.
2. Confira o **Nome** gerado que as pessoas verão. Edite-o ou toque em **Sugerir nome** para outro. Se você apagar o campo, o White Noise publica um nome gerado.
3. Se quiser, adicione um texto em **Sobre** ou toque em **Adicionar foto** e escolha **Escolher das fotos** ou **Escolher dos arquivos**. **Buscar imagem na Web** envia sua pesquisa e seu endereço IP ao DuckDuckGo e aos hospedeiros das imagens; para evitar isso, escolha uma imagem do seu dispositivo. Use **Alterar foto** ou **Remover foto** para ajustá-la.
4. Toque em **Cadastrar** e aguarde enquanto o White Noise mostra **Criando identidade**, **Enviando…** e **Publicando perfil…**.

<figure><a href="/docs/android/sign-up.svg"><img src="/docs/android/sign-up.svg" alt="O formulário de cadastro mostra Adicionar foto, um campo Nome preenchido com “Scarlet Penguin” e um botão Sugerir nome." loading="lazy" width="1080" height="1400" /></a><figcaption class="type-small">O White Noise sugere um nome aleatório. Você pode mantê-lo ou digitar qualquer nome que quiser. O que você escolher será o nome que as pessoas verão. Selecione a imagem para ampliar.</figcaption></figure>

Se a criação da identidade parar, verifique sua conexão e toque em **Cadastrar** de novo. Se a identidade foi criada, mas o envio da foto ou a publicação do perfil parou no meio, toque em **Tentar novamente**, o que mantém a mesma identidade. Você também pode escolher **Continuar sem estas alterações**, que mantém a identidade; edite seu perfil depois em [Perfis](/docs/using/profiles/android).

## Entrar com uma identidade existente

Para um backup criptografado, siga primeiro [Importação de backup criptografado](/docs/settings/identity#encrypted-backup-import).

Uma identidade Nostr tem duas chaves: sua chave pública (npub) é o endereço que você compartilha com as pessoas, e sua chave privada (nsec) permite que você entre na conta. Mantenha seu nsec em segredo, pois qualquer pessoa que o tenha pode agir como você.

1. Toque em **Entrar** na tela de boas-vindas, ou em **Usar uma conta existente** se acabou de instalar o app, para abrir o formulário da chave privada.
2. Cole ou digite seu nsec em **Digite a chave privada**. Para escaneá-lo, toque em **Escanear código QR** e permita o acesso à câmera.
3. Toque em **Entrar** e aguarde enquanto aparece **Entrando…**. Em seguida, o White Noise termina de configurar sua conta. Quando você consegue entrar, o White Noise limpa o campo da chave e a área de transferência.

<figure><a href="/docs/android/sign-in.svg"><img src="/docs/android/sign-in.svg" alt="Formulário de entrada com um campo de chave privada vazio e o botão do leitor de QR." loading="lazy" width="360" height="235" /></a><figcaption class="type-small">O campo da chave privada aceita seu nsec. O botão de QR abre o leitor. Selecione a imagem para ampliar.</figcaption></figure>

**Entrar com Amber** aparece apenas quando o app assinador Amber está instalado. Toque nele, aprove a solicitação de identidade no seu assinador (etapa 1 de 2) e depois assine a prova de identidade (etapa 2 de 2). Se o Amber informar que a entrada foi cancelada, comece de novo pela tela de boas-vindas.

A tela de boas-vindas oferece **Continuar como** ou **Escolher perfil** quando há um perfil salvo no dispositivo.

Se outro dispositivo seu desvinculou um perfil salvo neste dispositivo, a tela de boas-vindas oferece a opção de removê-lo daqui. A remoção exclui as conversas e os dados desse perfil apenas deste dispositivo. Os outros mantêm seus dados. Se você digitar a chave privada desse perfil para entrar, o White Noise pede confirmação e oferece **Remover e entrar**. Veja [Dispositivos vinculados](/docs/using/devices/android#when-this-device-is-unlinked).

### Entrar com um assinador remoto

Um assinador remoto mantém sua chave privada em um app de assinatura ou em outro dispositivo, e o White Noise pede que ele aprove cada ação. Um link `bunker://` funciona como uma senha. Mantenha-o em segredo. O White Noise não o exibe nem o armazena.

1. No formulário da chave privada, toque em **Usar um assinador remoto**. Se digitar um link `bunker://` no campo da chave e tocar em **Entrar**, o White Noise abre **Assinador remoto** com esse link.
2. Escolha **Usar um link Bunker** para colar ou escanear o link do seu assinador e toque em **Continuar**. Você também pode escolher **Mostre um código de conexão** para que o assinador escaneie o código nessa tela. O código de conexão chega ao seu assinador pelos relays `relay.nsec.app` e `nos.lol`.
3. Em **Permitir esta aplicação de assinatura**, confira as permissões que o White Noise vai solicitar ao assinador. Toque em **Mostre todas as permissões** para ver cada uma. Todas são necessárias e ainda precisam da aprovação do assinador. Toque em **Aprova e conecta**.
4. Aprove a solicitação no assinador. Com um link bunker, o White Noise mostra **Conectar-se ao seu aplicativo de assinatura...** e pode demorar até 90 segundos. Com um código de conexão, escaneie o código em **Escanar com o seu aplicativo de assinatura** ou toque em **Código de conexão** e cole no assinador. O White Noise limpa o código copiado da área de transferência depois de um minuto.
5. Se o White Noise mostrar **Seu assinador precisa de uma verificação adicional**, toque em **Página de aprovação aberta**, conclua a verificação no navegador e toque em **Acabei.**

**Resultado esperado:** o White Noise mostra **Entrando…** e segue com a configuração da conta.

Se o assinador recusar a solicitação, não responder a tempo ou estiver inacessível, toque em **Tenta outra vez.** Se responder por outra conta, não puder fazer o que o White Noise precisa ou encerrar a conexão, nada é salvo. Toque em **Comece de novo .** Em seguida, vincule novamente.

Mensagens de entrada e o que fazer:

- **Essa é uma chave pública. Insira sua chave secreta (nsec) para entrar.** Troque o npub pelo seu nsec.
- **Isso não parece uma chave nsec ou npub válida.** Verifique se há erros de digitação ou caracteres faltando.
- **Não foi possível entrar com essa chave. Verifique-a e tente novamente.** Isso também aparece para uma chave criptografada que começa com `ncryptsec1`, que esta tela não consegue importar.
- **A configuração da conta não foi concluída. Toque em entrar novamente para retomá-la.** ou **A configuração da conta ainda está sendo concluída. Toque em entrar novamente para finalizá-la.** Toque em **Entrar** de novo.
- **Estado de conta inesperado, então a entrada foi interrompida. Nada foi alterado.** Veja [Problemas de acesso](/docs/troubleshooting/access).

Sem conexão, o White Noise diz **Sem conexão com a internet** e pede que você reconecte e tente novamente.

## Concluir a configuração da conta

Se aparecer **Configurar conta** depois que você entrar, o White Noise está verificando sua conta em etapas. A barra de progresso mostra a etapa atual, e a página mostra uma decisão por vez. As verificações cobrem seu perfil, lista de pessoas seguidas, relays de leitura e escrita, relays da caixa de entrada, uso do dispositivo e chaves de mensagens. Você vê **Verificando sua conta…**, a etapa atual (**Etapa X de Y**) e quantas etapas estão concluídas. Algumas verificações demoram mais. Toque em **Detalhes** para ver cada verificação em **Verificações de configuração**, com um estado como **Aguardando**, **Verificando**, **Pronto**, **Precisa de atenção**, **Tentar novamente**, **Aguardando o app de assinatura** ou **Pulado**. **Outras opções** lista mais ações.

Se aparecer uma decisão sobre relays, toque em **Revisar as alterações sugeridas** ou **Editar relés**, e depois inspecione as listas de leitura e escrita propostas. As recomendações mantêm as entradas de relay existentes, enquanto uma lista personalizada remove as entradas que você deixar de fora. As alterações podem afetar seus outros apps Nostr, então revise as listas antes de escolher **Salvar**. Escolha **Descartar proposta** se não quiser publicá-las. Se alguns relays não puderem ser usados, **Remover relays que não podem ser usados** os tira da lista. Nada é publicado até você salvar.

<figure><a href="/docs/android/setup-relays.svg"><img src="/docs/android/setup-relays.svg" alt="Configuração da conta, etapa 3 de 6, Relays de leitura e escrita, com listas de relays de exemplo, Salvar e Descartar proposta." loading="lazy" width="360" height="665" /></a><figcaption class="type-small">Revise os relays de leitura e escrita propostos e depois salve-os ou descarte suas alterações. Selecione a imagem para ampliar.</figcaption></figure>

Ao ver **Adicionar um perfil?**, escolha **Editar perfil** ou **Continuar sem perfil**. Adicionar um perfil atualiza seu perfil em outros apps Nostr.

<figure><a href="/docs/android/setup-checklist.svg"><img src="/docs/android/setup-checklist.svg" alt="Configuração da conta na etapa 1 de 6, Perfil, com Continuar sem perfil e Editar perfil." loading="lazy" width="360" height="380" /></a><figcaption class="type-small">A configuração da conta pergunta se você quer adicionar um perfil. Você pode continuar sem um e adicioná-lo depois. Selecione a imagem para ampliar.</figcaption></figure>

Em seguida, aparece **Conversas neste dispositivo**. A tela informa se o White Noise encontrou sinais de que você já entrou nessa conta em outro dispositivo ou app. Nesse caso, você pode vincular este dispositivo depois de entrar para receber conversas dos outros dispositivos. Veja [Dispositivos vinculados](/docs/using/devices/android). Se o White Noise não conseguiu terminar a verificação, ele avisa que as conversas em outro app não aparecem aqui automaticamente. Confirme que entendeu para continuar.

<figure><a href="/docs/android/setup-device.svg"><img src="/docs/android/setup-device.svg" alt="Configuração da conta, etapa 5 de 6, Conversas neste dispositivo, explicando que as conversas do outro app continuam lá, com botões para confirmar e continuar ou ver Detalhes." loading="lazy" width="360" height="500" /></a><figcaption class="type-small">Mostrado a partir da versão 2026.11.17: a configuração informa que as conversas de outro app não aparecem automaticamente; na versão 2026.12.18, você pode vincular este dispositivo depois. Selecione a imagem para ampliar.</figcaption></figure>

Se não for possível alcançar um relay ou se for necessário um assinador, escolha **Tentar outro relay de descoberta** ou **Reconectar o app de assinatura**. Se a configuração parar, toque em **Retomar verificações**. Para parar, escolha **Cancelar configuração**.

Quando todas as verificações estiverem prontas, o White Noise mostra **Abrindo suas conversas…**; toque em **Abrir conversas** se ele esperar. Para sair antes, escolha **Concluir mais tarde**: seu progresso é salvo, e você escolhe esta conta de novo para terminar. Tudo o que já foi publicado continua nos relays.

<figure><a href="/docs/android/setup-ready.svg"><img src="/docs/android/setup-ready.svg" alt="Mensagem Abrindo suas conversas com um botão Abrir conversas." loading="lazy" width="360" height="135" /></a><figcaption class="type-small">Depois das seis etapas, a configuração abre suas conversas. Selecione a imagem para ampliar.</figcaption></figure>

Se o White Noise encontrou essa conta em outro dispositivo, ele pergunta **Vincular este dispositivo?** depois da configuração. Veja [Vincular um novo dispositivo](/docs/using/devices/android#link-a-new-device).

## Escolher se deseja compartilhar diagnósticos

Depois que você começa a usar o White Noise, aparece **Ajude a corrigir bugs mais rápido** na lista de conversas. Toque em **Revisar e compartilhar** para abrir **Ajude a melhorar o White Noise**, onde as duas opções vêm desativadas.

- **Compartilhar dados de uso**: quais recursos são usados e com que rapidez respondem.
- **Compartilhar registros de diagnóstico**: registros de envio, recebimento e sincronização que ajudam a corrigir falhas na entrega.

Não há botão de confirmação. Ao fechar o painel, o app salva suas escolhas. Sem nenhuma escolha, as duas opções ficam desativadas. Em uma instalação nova, o White Noise mantém os registros de diagnóstico locais por até 24 horas sem enviá-los até você responder, e ativar **Compartilhar registros de diagnóstico** pode enviar registros qualificados que já estejam no dispositivo (veja [Quando o White Noise pergunta pela primeira vez](/docs/settings/android/diagnostics#when-white-noise-first-asks)). Você pode mudar isso depois em **Configurações** > **Privacidade e segurança** > **Diagnóstico e melhorias**; veja [Privacidade](/docs/using/privacy/android#diagnostics).

## Recuperar uma configuração inacabada

O White Noise oferece duas opções de recuperação, e nenhuma delas restaura o histórico de conversas anterior.

- **Recuperar** aparece no aviso **Recuperar esta conta?** quando uma entrada anterior parou no meio. Recuperar limpa a configuração inacabada e tenta entrar de novo. As chaves de convite que já foram publicadas podem continuar nos relays. **Cancelar** fecha o aviso e não altera nada.
- **Recuperar configuração** aparece em **Recuperar a configuração para entrar?** em um perfil salvo cuja configuração precisa de reparo. Ele faz o logout desse perfil e limpa a configuração que não terminou, então você precisa entrar de novo por conta própria com a chave privada do perfil. Tudo o que já foi publicado nos relays continua lá, e nada novo é publicado. Em seguida, o White Noise diz **Configuração apagada. Entre novamente com a chave privada deste perfil.**

Se a entrada parar por causa de um estado de conta inesperado, o White Noise informa que nada foi alterado. Veja [Problemas de acesso](/docs/troubleshooting/access) para mais ajuda.
