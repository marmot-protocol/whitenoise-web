# Faça backup e recupere sua conta

Sua chave privada (nsec) é o que permite voltar a este perfil. Faça o backup dela antes de sair da conta, excluir o perfil ou mudar para outro iPhone.

## O que um backup da chave restaura

Um backup da chave privada restaura sua identidade: seu perfil e a capacidade de entrar como você mesmo. O histórico de mensagens e o estado da criptografia dos grupos (MLS) ficam no dispositivo onde foram criados e não entram no backup. Se você mudar para um iPhone novo só com a sua chave, sua identidade vai com você e suas conversas permanecem no dispositivo antigo. Enquanto o dispositivo antigo ainda tiver o White Noise com a sessão deste perfil aberta, você pode [vincular o novo iPhone](/docs/get-started/install/ios#link-this-iphone) a ele para trazer as conversas. As conversas que precisam de uma atualização são ativadas quando todos atualizam o White Noise. Sem um dispositivo vinculado, peça aos membros que convidem você de novo para voltar aos grupos.

<figure><a href="/docs/ios/devices.svg"><img src="/docs/ios/devices.svg" alt="Configurações de Dispositivos mostrando Adicionar um novo dispositivo, Vincular a outro dispositivo, Logins para revisar e Device Group Repair." loading="lazy" width="1206" height="2200" /></a><figcaption class="type-small">Configurações &gt; Dispositivos gerencia dispositivos vinculados e logins não reconhecidos. Nenhum dispositivo foi vinculado durante a captura. Selecione a imagem para ampliar.</figcaption></figure>

## Importação de backup criptografado

O White Noise exporta backups de identidade como strings `ncryptsec1` NIP-49 protegidas pela sua frase secreta. As telas de login atuais exigem uma chave privada descriptografada, mostrada como `nsec` nestes guias. Antes de excluir uma identidade ou os dados dela no app, mantenha a sessão do perfil aberta no dispositivo e deixe à mão o backup `ncryptsec1` e a frase secreta. Peça aos mantenedores do runtime ou do app um método confiável para descriptografar NIP-49 localmente e verifique se o método recupera sua chave `nsec` antes de remover qualquer coisa. Mantenha a chave e a frase secreta em dispositivos de confiança; evite conversores online e envios para a web.

## Fazer backup da sua chave privada

Abra **Configurações > Chaves do perfil**. Em **Faça uma cópia da sua chave privada**, escolha como fazer o backup.

**Com uma senha (recomendado)**

1. Toque em **Fazer backup com senha**.
2. Na janela **Chave privada encriptada**, digite a senha em **Palavra-passe**, repita em **Confirmar palavra-passe** e toque em **Exportar**.
3. A painel de compartilhamento abre com seu backup criptografado no formato de texto ncryptsec1. Escolha um destino seguro, como um gerenciador de senhas, e conclua o salvamento ali.

Resultado esperado: o texto ncryptsec1 fica armazenado no local que você escolheu. Tocar em **Exportar** apenas entrega o texto ao painel de compartilhamento, então abra o destino e confira se o backup chegou. O White Noise nunca guarda a senha. Ela precisa ter pelo menos 12 caracteres, e **Exportar** fica desativado até que os dois campos sejam iguais. Um medidor **Fraca**, **Razoável** ou **Forte** aparece enquanto você digita; ele é apenas uma indicação aproximada. Guarde a senha em segurança e separada do backup, porque você precisa dos dois para restaurar.

**Sem uma senha**

> **Aviso:** **Fazer backup sem senha** revela sua chave privada em claro e a marca permanentemente como tratada de forma insegura. Qualquer pessoa com a chave exportada pode usar seu perfil. Use o backup com senha, a menos que você precise da chave nsec em claro.

Toque em **Fazer backup sem senha** e confirme **Exportar sem palavra-passe?** com **Exportar chave**. A painel de compartilhamento abre com sua chave nsec.

Chaves do perfil mostra sua **Chave pública** como um npub. Compartilhe-a para que as pessoas possam encontrar e se conectar com você. A linha **Chave privada** tem **Mostrar chave privada** e **Copiar chave privada**. As duas ações pedem confirmação, expõem a chave em claro e a marcam como tratada de forma insegura. Use-as só quando necessário. Se um perfil não puder exportar a chave privada, a tela diz **Esta conta não pode exportar uma chave privada.**

## Entrar com sua chave

1. Na tela **Entrar**, cole sua chave em **Chave privada**. Ela começa com nsec.
2. Toque em **Entrar**.

Se o app informar que a chave é inválida, verifique se você copiou a chave inteira e tente de novo.

### Se a configuração foi interrompida

Duas ações de recuperação podem aparecer aqui, e elas funcionam de maneiras diferentes:

- **Recuperar identidade** se aplica a um caso de versões anteriores: uma tentativa de login interrompida durante a configuração. O app remove a configuração local incompleta e tenta o login de novo. Um pacote de chaves da tentativa que falhou pode continuar publicado nos relays.
- **Recuperar configuração** aparece na tela **Recuperação do início de sessão** quando o White Noise não consegue restaurar a configuração de login salva de um perfil. O app encerra a sessão do perfil e redefine a configuração. Os dados nos relays continuam iguais. Depois toque em **Entrar** nesse perfil e digite a chave privada dele para começar uma configuração nova.

A tela **Recuperação do início de sessão** também tem **Remover perfil deste dispositivo**. Essa opção exclui a chave salva e as conversas locais do perfil. Os dados publicados continuam nos relays, então guarde sua chave privada para entrar de novo mais tarde.

## Sair

Em Configurações, toque em **Sair**. Deixe **Apagar dados locais** desativado e toque em **Sair** para manter este perfil e as conversas dele neste dispositivo. Depois disso, o perfil aparece em **Pronto para iniciar sessão**, e o botão **Entrar** dele ainda pede a chave privada. Toque em **Iniciar sessão com outra conta** para usar uma chave diferente. Ativar **Apagar dados locais** apaga deste dispositivo as conversas e a mídia deste perfil, além da chave secreta dele, então faça antes o backup da sua chave. Se este perfil tiver outros dispositivos vinculados, eles mantêm as conversas de que participam e terminam de remover este dispositivo delas, e você sai das demais conversas. Sair das conversas pode levar até um minuto. Seus outros dispositivos vinculados levam cerca de 30 segundos para remover este dispositivo das conversas deles. Mantenha o White Noise aberto até o fim da limpeza. Se **Detalhes da limpeza** aparecer, a exclusão foi parcial. A tela mostra quais dados podem ter ficado. A seção **Seus outros dispositivos** dela informa se não foi possível alcançar seus outros dispositivos. Eles podem continuar listando este dispositivo até que você o remova em um deles.

## Excluir um perfil

> **Aviso:** **Eliminar perfil** encerra a sessão e remove permanentemente os dados deste perfil deste dispositivo. Entrar de novo com uma chave secreta salva mantém apenas a mesma identidade Nostr: as conversas e a mídia excluídas não serão restauradas, e você precisará de novos convites para voltar aos grupos. As mensagens e as informações de perfil mantidas por outras pessoas ou por relays independentes podem permanecer.

1. Faça o backup da sua chave privada e confirme que o backup foi salvo.
2. Em Configurações, toque em **Eliminar perfil**.
3. Revise o resumo do que será excluído.
4. Em **Nome do perfil**, digite o nome do perfil exatamente e depois toque em **Eliminar perfil**. Isso pode levar até um minuto, então mantenha o White Noise aberto.

Resultado esperado: o perfil fica desconectado e os dados locais dele são removidos deste iPhone. Se **Detalhes da limpeza** aparecer, a exclusão foi parcial. A tela mostra quais dados podem ter ficado.

Se este perfil tiver outros dispositivos vinculados, o aviso informa isso: esses dispositivos mantêm as conversas de que participam e terminam de remover este delas.

## Quando outro dispositivo desvincula este

Se um dos seus outros dispositivos remover este iPhone, o White Noise mostra **Dispositivo desvinculado**. Este iPhone é desconectado desse perfil e deixa de receber as mensagens dele. **Remover deste dispositivo** exclui o perfil e as conversas dele deste iPhone. Toque nessa opção para removê-los, ou em **Mais tarde** para manter a cópia local por enquanto.

Se depois você entrar de novo com a mesma chave, o White Noise pergunta **Remover o perfil desvinculado?** Remover exclui a cópia das conversas do perfil neste dispositivo. Toque em **Remover e entrar** para continuar e, em seguida, [vincule este iPhone](/docs/get-started/install/ios#link-this-iphone) de novo se quiser suas conversas aqui. Toque em **Cancelar** para parar.

Para remover todos os perfis e todos os dados do White Noise de uma só vez, use **Apagar dados do app**, descrito em Configurações de privacidade e segurança.

## Relacionados

- [Configurações de privacidade e segurança](/docs/using/privacy/ios)
