# Faça backup e recupere sua conta

Sua chave privada é o que permite entrar de novo neste perfil, e só você a possui. O White Noise não tem como recuperá-la por você, então faça o backup antes de sair da conta, apagar uma conta ou trocar de celular.

## O que um backup da chave restaura

Um backup da chave privada restaura sua identidade: seu perfil e a capacidade de entrar como você mesmo. O histórico de mensagens e o estado da criptografia dos grupos (MLS) ficam no dispositivo onde foram criados e não entram no backup. Se você mudar para um celular novo só com a sua chave, sua identidade vai com você e suas conversas permanecem no dispositivo antigo. Para voltar aos grupos a partir de um dispositivo novo, peça aos membros que convidem você de novo.

## Importação de backup criptografado

O White Noise exporta backups de identidade como strings `ncryptsec1` NIP-49 protegidas pela sua frase secreta. As telas de login atuais exigem uma chave privada descriptografada, mostrada como `nsec` nestes guias. Antes de excluir uma identidade ou os dados dela no app, mantenha a sessão do perfil aberta no dispositivo e deixe à mão o backup `ncryptsec1` e a frase secreta. Peça aos mantenedores do runtime ou do app um método confiável para descriptografar NIP-49 localmente e verifique se o método recupera sua chave `nsec` antes de remover qualquer coisa. Mantenha a chave e a frase secreta em dispositivos de confiança; evite conversores online e envios para a web.

## Fazer backup da sua chave privada

<figure><a href="/docs/android/backup-dialog.svg"><img src="/docs/android/backup-dialog.svg" alt="Caixa de diálogo Chave privada criptografada com os campos de senha e de confirmação vazios." loading="lazy" width="360" height="416" /></a><figcaption class="type-small">Use uma senha longa e única e confirme-a antes de exportar sua chave privada criptografada. Selecione a imagem para ampliar.</figcaption></figure>

1. Vá em **Configurações** > **Perfil** > **Chaves do perfil**.
2. Em **Exportar**, toque em **Exportar chave privada criptografada**.
3. Digite uma **Senha** e repita-a em **Confirmar senha**. Escolha uma senha longa e única; o medidor de **Força** a classifica de **Curta demais** a **Senha-frase forte**. Você precisa dessa senha para abrir o arquivo.
4. Toque em **Exportar** para salvar o backup em um arquivo que você escolher, ou toque em **Ver backup** para vê-lo antes.
5. Conclua o salvamento no local escolhido.

Resultado esperado: um arquivo de backup criptografado no local que você escolheu. O backup só fica pronto depois que o arquivo é gravado. Confira se ele está no local escolhido. Guarde a senha em um lugar separado do backup, porque você precisa dos dois para restaurar.

**Ver backup** abre **Seu backup criptografado** com **Copiar** e **Exportar**. A prévia some após 30 segundos ou quando você sai da tela. Um backup copiado é apagado da área de transferência após cerca de um minuto.

### Copiar ou exportar a chave privada em claro

Quem tem sua chave privada controla seu perfil, e ela não pode ser recuperada nem redefinida. Use o backup criptografado, ou guarde a chave em claro apenas em um gerenciador de senhas de confiança.

- **Mostrar chave privada** revela a chave nesta tela. Não a copia nem a compartilha.
- **Copiar chave privada** a copia para a área de transferência, marcada como sensível. O White Noise a apaga após cerca de 60 segundos, mesmo que você saia da tela. A limpeza é ignorada se você copiar outra coisa nesse meio-tempo. O Android pode executá-la com um pequeno atraso, então cole a chave logo e não conte com o temporizador.
- **Exportar nsec** abre **Mantenha sua chave privada segura**. Escolha **Compartilhar** para enviar a chave em claro a um app que você escolher, ou **Exportar nsec** para salvá-la como um arquivo de texto sem senha. Compartilhar expõe a chave ao app que você escolher.

Você pode usar a mesma chave privada para entrar em outros apps Nostr com a mesma identidade, com a mesma chave pública. Entregue-a apenas a apps em que você confie para guardá-la, ou mantenha-a em um app assinador como o Amber, que assina para outros apps sem entregar a chave a eles.

Se Chaves do perfil mostrar **Conectado com Amber**, o Amber guarda a chave privada deste perfil. Gerencie os backups no Amber.

### Se uma exportação parar

- **Exportação expirada**: volte a Chaves do perfil e comece de novo. Nenhum dado da chave foi gravado.
- **Não foi possível salvar o arquivo**: escolha outro local e tente de novo.
- **Não foi possível abrir o compartilhamento**: escolha outro app ou salve a chave em um arquivo.

## Sair

Faça antes o backup da sua chave privada, se ainda não fez. Em **Configurações**, ou em Chaves do perfil em **Sessão da conta**, toque em **Sair**. Sair mantém os dados locais desta conta no dispositivo, incluindo grupos, histórico de mensagens e rascunhos, além das credenciais de login salvas. As notificações desta conta param e os dados temporários são apagados enquanto você está fora. Entre de novo pelo seletor de contas para voltar.

A janela de saída tem a opção **Remover as chaves de convite dos relays**, ativada por padrão. Enquanto ela está ativada, sair remove dos relays as suas chaves de convite publicadas, então ninguém pode convidar você para novos grupos até você entrar de novo. Desative-a para deixá-las publicadas.

Um aviso de que algumas chaves de convite ainda podem estar nos relays significa que você saiu da conta e a remoção das chaves dos relays ficou incompleta.

## Sair e apagar

> **Aviso:** **Sair & apagar** exclui permanentemente as mensagens e os dados de criptografia de grupo desta conta, remove deste dispositivo a chave de login da conta e remove dos relays as chaves de convite publicadas pela conta. Você pode entrar de novo mais tarde com a mesma chave. Os grupos, as mensagens e a mídia anteriores somem definitivamente deste dispositivo, e voltar aos grupos exige novos convites.

1. Faça antes o backup da sua chave privada e confirme que o backup foi salvo.
2. Em **Sessão da conta**, toque em **Sair & apagar** e revise **O que é destruído**.
3. Toque em **Sair & apagar** para continuar.
4. Digite WIPE em **Confirmação necessária** e depois toque em **Apagar**.

Resultado esperado: o app mostra o progresso enquanto sai dos grupos, remove as chaves de convite e apaga os dados locais. Ao concluir, exibe **Conta apagada deste dispositivo**.

Se o resultado mostrar **Limpeza dos dados locais incompleta** ou **Não foi possível apagar a conta**, leia a lista de resultados e anote o que ela informa antes de tocar em **Fechar**. Use uma ação de recuperação apenas se o app oferecer uma explicitamente. Depois entre em contato com o suporte com esses detalhes. Deixe para reinstalar, limpar o armazenamento do app ou iniciar a exclusão de novo somente quando o suporte recomendar, pois repetir passos destrutivos pode dificultar a análise do estado restante.

## Relacionados

- [Configurações de privacidade e segurança](/docs/using/privacy/android)
