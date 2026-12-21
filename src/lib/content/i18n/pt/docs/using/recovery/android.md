# Faça backup e recupere sua conta

Sua chave privada é o que permite entrar de novo neste perfil, e só você a possui. O White Noise não tem como recuperá-la por você, então faça o backup antes de sair da conta, apagar uma conta ou trocar de celular.

## O que um backup da chave restaura

Um backup da chave privada restaura sua identidade: seu perfil e a capacidade de entrar como você mesmo. O histórico de mensagens e o estado da criptografia dos grupos (MLS) ficam no dispositivo onde foram criados e não entram no backup. Se você mudar para um celular novo só com a sua chave, sua identidade vai com você e suas conversas permanecem no dispositivo antigo. Para voltar aos grupos a partir de um dispositivo novo, peça aos membros que convidem você de novo.

Se a conta ainda estiver conectada no celular antigo, vincule o novo. Entre no celular novo, escolha **Vincular este dispositivo agora** e confirme os emojis no antigo. Seus dispositivos então adicionam o novo celular às conversas de que essa conta já participa. Veja [Dispositivos vinculados](/docs/using/devices/android). Com os [Backups do histórico](/docs/settings/android#history-backups) ativados, você também pode restaurar mensagens anteriores nas conversas em que o celular novo já entrou usando palavras de recuperação separadas.

## Importação de backup criptografado

O White Noise exporta backups de identidade como strings `ncryptsec1` NIP-49 protegidas pela sua frase secreta. As telas de login atuais exigem uma chave privada descriptografada, mostrada como `nsec` nestes guias. Antes de excluir uma identidade ou os dados dela no app, mantenha a sessão do perfil aberta no dispositivo e deixe à mão o backup `ncryptsec1` e a frase secreta. Peça aos mantenedores do runtime ou do app um método confiável para descriptografar NIP-49 localmente e verifique se o método recupera sua chave `nsec` antes de remover qualquer coisa. Mantenha a chave e a frase secreta em dispositivos de confiança; evite conversores online e envios para a web.

## Fazer backup da sua chave privada

<figure><a href="/docs/android/backup-dialog.svg"><img src="/docs/android/backup-dialog.svg" alt="Caixa de diálogo Chave privada criptografada com os campos de senha e de confirmação vazios." loading="lazy" width="360" height="416" /></a><figcaption class="type-small">Use uma senha longa e única e confirme-a antes de exportar sua chave privada criptografada. Selecione a imagem para ampliar.</figcaption></figure>

Qualquer ação com a chave privada em **Chaves do perfil**, como exibir, copiar ou exportar em qualquer um dos dois formatos, primeiro pede o desbloqueio da tela ou a biometria em **Autentique-se para acessar sua chave privada**. Se o seu celular não tem bloqueio de tela, o app mostra **Configure primeiro um bloqueio de tela nas configurações do Android.**

Se você criou este perfil com **Cadastrar** neste celular, a lista de conversas mostra **Guarde sua chave privada** assim que você tem uma conversa. **Salvar chave** abre **Chaves do perfil**. **Agora não** oculta o lembrete de vez. Ele também para de aparecer depois que você copia ou exporta a chave.

1. Abra **Configurações** > **Perfil** > **Chaves do perfil**.
2. Em **Exportar**, toque em **Exportar chave privada criptografada**.
3. Digite uma **Senha** e repita-a em **Confirmar senha**. Escolha uma senha longa e única; o medidor de **Força** a classifica de **Curta demais** a **Senha-frase forte**. Você precisa dessa senha para abrir o arquivo.
4. Toque em **Exportar** para salvar o backup em um arquivo que você escolher, ou toque em **Ver backup** para vê-lo antes.
5. Conclua o salvamento no local escolhido.

Resultado esperado: um arquivo de backup criptografado no local que você escolheu. O backup só fica pronto depois que o arquivo é gravado. Confira se ele está no local escolhido. Guarde a senha em um lugar separado do backup, porque você precisa dos dois para restaurar.

**Ver backup** abre **Seu backup criptografado** com **Copiar** e **Exportar**. A prévia some após 30 segundos ou quando você sai da tela. Um backup copiado é apagado da área de transferência após cerca de um minuto.

### Copiar ou exportar a chave privada em claro

Quem tem sua chave privada controla seu perfil, e ela não pode ser recuperada nem redefinida. Use o backup criptografado, ou guarde a chave em claro apenas em um gerenciador de senhas de confiança.

- **Mostrar chave privada** revela a chave nessa tela. Ele não a copia nem compartilha. A chave volta a ficar oculta depois de 30 segundos ou quando você sai da tela.
- **Copiar chave privada** a copia para a área de transferência, marcada como sensível. O White Noise a apaga após cerca de 60 segundos, mesmo que você saia da tela. A limpeza é ignorada se você copiar outra coisa nesse meio-tempo. O Android pode executá-la com um pequeno atraso, então cole a chave logo e não conte com o temporizador.
- **Exportar nsec** abre **Mantenha sua chave privada segura**. Escolha **Compartilhar** para enviar a chave em claro a um app que você escolher, ou **Exportar nsec** para salvá-la como um arquivo de texto sem senha. Compartilhar expõe a chave ao app que você escolher.

Você pode usar a mesma chave privada para entrar em outros apps Nostr com a mesma identidade, com a mesma chave pública. Entregue-a apenas a apps em que você confie para guardá-la, ou mantenha-a em um app assinador como o Amber, que assina para outros apps sem entregar a chave a eles.

Se **Chaves do perfil** mostrar **Conectado com Amber**, o Amber guarda a chave privada deste perfil. Gerencie os backups pelo Amber. Se mostrar **Inscrito com um aplicativo de assinatura remota**, o assinador guarda a chave e aprova cada ação. Faça o backup da chave nele.

### Se uma exportação parar

- **Exportação expirada**: volte para **Chaves do perfil** e comece de novo. Nenhum dado da chave foi gravado.
- **Não foi possível salvar o arquivo**: escolha outro local e tente de novo.
- **Não foi possível abrir o compartilhamento**: escolha outro app ou salve a chave em um arquivo.

## Sair

Faça backup da sua chave privada primeiro, se ainda não o fez. Em **Configurações**, ou em **Chaves do perfil**, na seção **Sessão da conta**, toque em **Sair**. Sair mantém os dados locais da conta no dispositivo, incluindo grupos, histórico de mensagens e rascunhos de texto, junto com o acesso salvo. As notificações da conta param e os dados temporários são apagados enquanto a sessão estiver encerrada. As mensagens de voz que não foram enviadas são excluídas. Entre novamente pelo seletor de contas.

A janela de saída tem a opção **Remover as chaves de convite dos relays**, ativada por padrão. Enquanto ela está ativada, sair remove dos relays as suas chaves de convite publicadas, então ninguém pode convidar você para novos grupos até você entrar de novo. Desative-a para deixá-las publicadas.

Um aviso de que algumas chaves de convite ainda podem estar nos relays significa que você saiu da conta e a remoção das chaves dos relays ficou incompleta.

## Sair e apagar

> **Aviso:** **Sair & apagar** exclui permanentemente as mensagens e os dados de criptografia de grupo desta conta, remove deste dispositivo a chave de login da conta e remove dos relays as chaves de convite publicadas pela conta. Você pode entrar de novo mais tarde com a mesma chave. Os grupos, as mensagens e a mídia anteriores somem definitivamente deste dispositivo, e voltar aos grupos exige novos convites.

1. Faça antes o backup da sua chave privada e confirme que o backup foi salvo.
2. Em **Sessão da conta**, toque em **Sair & apagar** e revise **O que é destruído**.
3. Toque em **Sair & apagar** para continuar.
4. Digite WIPE em **Confirmação necessária** e depois toque em **Apagar**.

Resultado esperado: o app sai dos grupos, remove as chaves de convite e apaga os dados locais, terminando em **Conta apagada deste dispositivo**. Isso pode levar até um minuto. Mantenha o White Noise aberto até terminar.

Se algo não for concluído, o app mostra **Limpeza concluída com** e o número de problemas. A lista também pode informar que algumas conversas ficaram para os outros dispositivos finalizarem ou que o app não conseguiu pedir a eles que terminassem de encerrar a sessão deste dispositivo. Nesse caso, esses dispositivos podem continuar exibindo este na lista até que você o remova em um deles.

Se o resultado mostrar **Limpeza dos dados locais incompleta** ou **Não foi possível apagar a conta**, leia a lista de resultados e anote o que ela informa antes de tocar em **Fechar**. Use uma ação de recuperação apenas se o app oferecer uma explicitamente. Depois entre em contato com o suporte com esses detalhes. Deixe para reinstalar, limpar o armazenamento do app ou iniciar a exclusão de novo somente quando o suporte recomendar, pois repetir passos destrutivos pode dificultar a análise do estado restante.

## Relacionados

- [Configurações de privacidade e segurança](/docs/using/privacy/android)
