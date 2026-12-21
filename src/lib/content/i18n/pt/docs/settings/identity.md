# Identidade, chaves e saída da conta

Seu perfil é identificado por um par de chaves. Compartilhe sua **chave pública** para que as pessoas possam encontrar e se conectar com você. Quem tiver sua **chave privada** pode usar seu perfil, e o White Noise não consegue recuperá-la para você.

Os procedimentos abaixo cobrem Android e iOS. No Windows e no Linux, use [Fazer backup e recuperar sua conta](/docs/using/recovery/linux) para senhas do cofre, chaves de identidade e limites de backup, e [Seu perfil](/docs/using/profiles/linux) para sair da conta ou apagar os dados da conta. Não use o procedimento de backup do celular para recuperar um cofre do Windows ou do Linux. No macOS, veja [Fazer backup e recuperar sua conta](/docs/using/recovery/macos) e [Seu perfil](/docs/using/profiles/macos#sign-out).

> **Importante:** Sua chave privada restaura apenas sua identidade. Depois de uma limpeza, os grupos, as mensagens e a mídia anteriores somem deste dispositivo, mesmo que você entre de novo com a mesma chave, e você precisa de novos convites para voltar aos grupos. Veja Recuperação para [Android](/docs/using/recovery/android) ou [iOS](/docs/using/recovery/ios).

## Importação de backup criptografado

O White Noise exporta backups de identidade como strings NIP-49 `ncryptsec1` protegidas pela sua frase secreta. As telas de login atuais exigem uma chave privada descriptografada, mostrada como `nsec` nestes guias. Antes de excluir uma identidade ou os dados dela no app, mantenha a sessão do perfil aberta no dispositivo e deixe à mão o backup `ncryptsec1` e a frase secreta. Peça aos mantenedores do runtime ou do app um método confiável para descriptografar NIP-49 localmente e verifique se o método recupera sua chave `nsec` antes de remover qualquer coisa. Mantenha a chave e a frase secreta em dispositivos de confiança; evite conversores online e uploads na web.

## Chaves de convite

As chaves de convite, também chamadas de pacotes de chaves, são publicadas nos seus relays para que outras pessoas possam adicionar você a grupos. É preciso publicar pelo menos uma para receber novos convites. No iOS, ative **Ferramentas de desenvolvedor** primeiro, depois abra **Ferramentas de desenvolvedor > Pacotes de chaves** e toque em **Publicar novo pacote de chaves**. No Android, abra **Configurações** > **Ajuda e suporte** > **Ferramentas de desenvolvedor** > **Gerenciamento de pacotes de chaves** e use **Publicar novo pacote de chaves**; **Atualizar Pacotes de Chaves** republica o pacote atual sem substituí-lo, e **Excluir pacote de chaves** publica um evento de exclusão e remove o pacote do cache local. O Android lista os pacotes em **Este dispositivo** e **Outros pacotes de chaves**. Cada pacote aparece como **Publicado** ou **Não publicado**, e **Segurança quântica** ou **Clássico**. Quando há um pacote de chaves pós-quântico publicado para este dispositivo, a linha do perfil no topo de **Configurações** do Android mostra **Pronto para segurança quântica**. No macOS, **Ferramentas de desenvolvedor > Pacotes de chaves** mostra os espaços ativos e o histórico de eventos nos relays e permite usar **Atualizar** a partir dos relays. Veja Grupos para [Android](/docs/using/groups/android), [iOS](/docs/using/groups/ios) ou [macOS](/docs/using/groups/macos).

## Android: chaves do perfil

Abra **Configurações** > **Perfil** > **Chaves do perfil**. O cabeçalho mostra se o perfil usa **Assinatura local** ou um **Assinante externo**. Ele também mostra se a sessão da conta está em execução, junto com o status da conexão.

- **Chave pública**: **Copiar chave pública** copia sua chave pública.
- **Chave privada** (somente com assinatura local): **Mostrar chave privada** revela a chave sem copiá-la, e **Copiar chave privada** a copia. Acessar ou exportar a chave privada pede o bloqueio de tela ou a confirmação biométrica do dispositivo quando houver um configurado. O White Noise limpa essa cópia da área de transferência após cerca de 60 segundos, a menos que você copie outra coisa antes, e o Android pode executar a limpeza com atraso.
- Se você entrou com o Amber ou com um assinador remoto, esse assinador guarda a chave privada, então gerencie os backups lá.

### Exportar a chave privada

1. Em **Exportar**, na tela **Chaves do perfil**, toque em **Exportar chave privada criptografada**.
2. Digite uma senha longa e exclusiva duas vezes. O app mostra a força dela, e você precisa dessa senha para abrir o arquivo criptografado.
3. Toque em **Exportar** para salvar um arquivo, ou em **Ver backup** para copiá-lo ou exportá-lo. A prévia se oculta após 30 segundos ou quando você sai da tela.

**Exportar nsec** abre **Mantenha sua chave privada segura**, onde você compartilha ou salva a chave em claro como um arquivo de texto sem proteção. Isso expõe a chave ao app que você escolher. Um backup criptografado ou um gerenciador de senhas confiável é mais seguro. Se a exportação expirar, volte a Chaves do perfil e comece de novo; nenhum dado da chave foi gravado. Veja [Fazer backup e recuperar sua conta](/docs/using/recovery/android).

### Sair da conta

**Sair** fica na parte inferior de **Configurações** e em **Sessão da conta**, em Chaves do perfil.


- **Permanece neste dispositivo:** Seus grupos, o histórico de mensagens e os rascunhos de texto são mantidos. Mensagens de voz não enviadas são excluídas. O perfil continua disponível neste dispositivo, então você pode entrar de novo pelo seletor de contas.
- **O que muda:** As notificações desta conta param e os dados temporários do app são apagados.
- **Remover as chaves de convite dos relays**: Ativado por padrão. Tenta removê-las para que você não receba novos convites de grupo enquanto estiver fora da conta. Desative para deixá-las publicadas.

Se o app disser que algumas chaves de convite ainda podem estar nos relays, você saiu da conta, mas essas chaves ainda podem estar publicadas.

### Sair e apagar

> **Atenção:** Isso exclui permanentemente as mensagens e os dados de criptografia de grupo desta conta e remove a chave de entrada dela deste dispositivo. As chaves de convite publicadas dela também são removidas dos relays. Você pode entrar de novo com a mesma chave, mas os grupos, as mensagens e a mídia anteriores somem deste dispositivo. Faça backup da sua chave privada antes.

1. Em **Sessão da conta**, em **Chaves do perfil**, toque em **Sair & apagar** depois de fazer backup da sua chave privada com segurança.
2. Digite WIPE no campo de confirmação e toque em **Apagar**.
3. O app sai dos seus grupos e remove suas chaves de convite. Depois apaga os dados locais e informa quantos grupos foram deixados e quantas chaves foram removidas.

Se o resultado for **Limpeza dos dados locais incompleta**, alguns dados ainda podem permanecer no dispositivo.

Para remover todos os perfis e dados do White Noise de um dispositivo Android de uma vez, use [Apagar todos os dados do app](/docs/settings/android#erase-all-app-data).

## iOS: chaves do perfil

Abra **Configurações > Chaves do perfil**. **Chave pública** mostra somente seu npub, com um botão de copiar. Em **Chave privada**, **Mostrar chave privada** e **Copiar chave privada** pedem confirmação cada um e depois revelam ou copiam a chave em claro. Isso marca a chave permanentemente como tratada de forma insegura.

Em **Faça uma cópia da sua chave privada**:

- **Fazer backup com senha** abre a janela **Chave privada encriptada**. Digite em **Palavra-passe** uma senha de pelo menos 12 caracteres, repita-a em **Confirmar palavra-passe** e toque em **Exportar** para compartilhar um backup ncryptsec1. Você precisa dessa senha para abrir o backup, e o White Noise nunca a armazena. Um medidor classifica a senha como **Fraca**, **Razoável** ou **Forte**, como uma indicação aproximada. **Exportar** fica indisponível até que a senha seja longa o bastante e os dois campos sejam iguais.
- **Fazer backup sem senha** pergunta **Exportar sem palavra-passe?**. Toque em **Exportar chave** para compartilhar a chave em claro e marcá-la permanentemente como tratada de forma insegura.

## iOS: sair da conta e excluir o perfil

As duas ações ficam na parte inferior da tela principal de Configurações e se aplicam ao perfil ativo.

- **Sair** abre uma janela. Com **Apagar dados locais** desativado, este perfil e os dados locais dele permanecem neste dispositivo, e o botão **Entrar** dele, na lista **Pronto para iniciar sessão** da tela de boas-vindas, ainda exige a chave privada. **Iniciar sessão com outra conta** usa uma chave diferente. Com **Apagar dados locais** ativado, as conversas, a mídia e a chave secreta deste perfil são apagadas deste dispositivo. Se você tiver [dispositivos vinculados](/docs/settings/ios#devices), eles mantêm as conversas de que participam e terminam de remover este dispositivo delas, e você sai das demais conversas. Sem dispositivos vinculados, você sai dos seus grupos. Digite o nome do perfil e toque em **Terminar sessão e eliminar dados**.
- **Eliminar perfil** é o equivalente no iOS de Sair & apagar do Android. Ele tira você da conta e remove permanentemente deste dispositivo as conversas, a mídia, os rascunhos, a chave secreta e as configurações locais deste perfil. Se você tiver [dispositivos vinculados](/docs/settings/ios#devices), eles mantêm as conversas de que participam e terminam de remover este dispositivo delas, e você sai das demais conversas. Sem dispositivos vinculados, você sai dos seus grupos. Seus outros perfis não são afetados. Digite o nome do perfil exatamente para confirmar. Se falhar, a tela diz Não foi possível apagar o perfil.

Sair dos chats pode levar até um minuto, então mantenha o White Noise aberto até terminar. Com dispositivos vinculados, seus outros dispositivos terminam de remover este em cerca de 30 segundos. Se **Detalhes da limpeza** aparecer, alguma etapa da limpeza não terminou e a tela lista o que foi removido e o que pode ter ficado. Quando não for possível alcançar seus outros dispositivos, eles podem continuar listando este dispositivo até que você o remova em um deles.

Um dos seus outros dispositivos pode desvincular este, e então este dispositivo deixa de receber as mensagens do perfil; veja [Dispositivos](/docs/settings/ios#devices). Ao entrar de novo nesse perfil neste dispositivo, o app pergunta **Remover o perfil desvinculado?**. **Remover e entrar** exclui a cópia das conversas do perfil neste dispositivo e faz você entrar de novo. Depois, você pode vincular este dispositivo outra vez.

> **Atenção:** Depois de excluir um perfil ou apagar os dados locais dele, entrar de novo com a mesma chave mantém sua identidade, mas não restaura os grupos, as mensagens nem a mídia anteriores neste dispositivo. Sem outro dispositivo vinculado que ainda tenha essas conversas, você precisará de novos convites de grupo. As mensagens criptografadas já entregues a outros membros e as cópias mantidas por relays independentes continuam onde estão.

> **Atenção:** Faça backup da chave privada de cada perfil e confirme um método local de recuperação que funcione para cada backup criptografado antes de apagar todos os dados do app.

**Apagar dados do app**, em Privacidade e segurança, remove todos os perfis e todos os dados locais do iPhone. Veja [Configurações do iOS](/docs/settings/ios).
