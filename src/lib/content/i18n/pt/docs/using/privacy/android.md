# Configurações de privacidade e segurança

Estes controles limitam o que outras pessoas e outros apps podem ver no seu celular. Abra Configurações e depois **Privacidade e segurança**.

## Proteção do dispositivo

<figure><a href="/docs/android/privacy.svg"><img src="/docs/android/privacy.svg" alt="Configurações de Privacidade e segurança com proteção do dispositivo, pessoas bloqueadas e mensagens temporárias predefinidas." loading="lazy" width="1080" height="1870" /></a><figcaption class="type-small">Mostrado a partir da versão 2026.11.17: a proteção do dispositivo abrange a segurança da tela, o teclado anônimo e a autenticação do dispositivo; a versão 2026.12.18 adiciona Apagar ao desvincular e oculta Pessoas bloqueadas quando a lista está vazia. Selecione a imagem para ampliar.</figcaption></figure>

- **Segurança da tela** bloqueia capturas de tela e oculta o White Noise da prévia na lista de apps recentes do Android. Desative-a se quiser permitir capturas de tela. Esta é uma configuração do dispositivo.
- **Teclado anônimo** pede ao teclado que não aprenda com o que você digita no White Noise. Alguns teclados podem ignorar esse pedido. Essa configuração vale para o dispositivo.
- **Apagar ao desvincular** vem desativado. Se você ativar a opção e outro dispositivo seu desvincular este, o White Noise exclui as conversas, as mídias e as chaves dessa conta neste dispositivo assim que recebe o aviso de desvinculação. Se o celular estiver desligado ou offline, os dados são mantidos até ele se conectar novamente. Contas desvinculadas antes da ativação ficam como estavam. Se a exclusão ficar incompleta, a conta permanece aqui para que você possa removê-la. Essa configuração vale para o dispositivo.
- **Exigir autenticação do dispositivo** pede que você se autentique pelo método de desbloqueio do dispositivo ao voltar ao White Noise após o intervalo de **Bloqueio automático** passou.
- **Bloqueio automático** define por quanto tempo o White Noise pode ficar em segundo plano antes de pedir de novo: **Imediatamente**, **Após 1 minuto**, **Após 5 minutos** ou **Após 15 minutos**; a opção aparece quando a autenticação do dispositivo está ativada.

### Ativar a autenticação do dispositivo

1. Em **Proteção do dispositivo**, encontre **Exigir autenticação do dispositivo**.
2. Se aparecer **Configure primeiro um bloqueio de tela.**, toque em **Abrir as configurações de segurança do Android**, defina um bloqueio de tela e volte ao White Noise.
3. Ative a configuração e depois escolha um período de **Bloqueio automático** que funcione para você.

Resultado esperado: ao voltar ao White Noise após o intervalo de Bloqueio automático, o próprio app pede que você se autentique pelo método de desbloqueio do dispositivo. Se voltar antes desse intervalo, o app pode abrir sem pedir autenticação.

Para desativar a autenticação do dispositivo ou aumentar o prazo de **Bloqueio automático**, você precisa desbloquear a tela primeiro. Depois que o celular reinicia, o White Noise pede que você desbloqueie a tela, qualquer que seja o prazo de **Bloqueio automático**. Enquanto a autenticação do dispositivo estiver ativa, o White Noise também fica oculto da prévia de apps recentes, mesmo com **Segurança da tela** desativada. Se você remover o bloqueio de tela do celular, o White Noise abre sem pedi-lo até que você volte a configurar um bloqueio.

## Pessoas bloqueadas

Bloquear impede que uma pessoa envie mensagens diretas para você. Os grupos em comum continuam funcionando, e o histórico dos grupos permanece neste dispositivo.

Para bloquear alguém, abra o perfil da pessoa. A opção **Pessoas bloqueadas** aparece depois que você bloqueia alguém e mostra quantas pessoas estão bloqueadas.

1. Em **Pessoas bloqueadas**, toque em **Pessoas bloqueadas**.
2. Toque em **Desbloquear** ao lado da pessoa.

Às vezes o White Noise salva seu pedido antes de conseguir confirmá-lo; repetir a mesma ação o conclui. Quando a lista de bloqueios estiver indisponível, tente de novo mais tarde. Uma alteração que falhou pode ser repetida.

## Pessoas de confiança

Para limitar os downloads automáticos de mídia às pessoas que você escolher, abra **Configurações** > **Dados e armazenamento**, escolha **Apenas pessoas confiáveis** em **Downloads automáticos de** e adicione pessoas em **Gerenciar pessoas confiáveis**. A lista é privada deste perfil, fica no dispositivo e nunca é publicada. Uma lista vazia bloqueia todos os downloads automáticos. Marcar alguém como pessoa de confiança não verifica a identidade dela. Veja [Downloads e mídia](/docs/settings/android#downloads-and-media).

## Mensagens temporárias predefinidas

Em **Privacidade das mensagens**, **Mensagens temporárias predefinidas** define por quanto tempo as mensagens permanecem nos chats e grupos que este perfil inicia. Vale apenas para novas conversas, e você pode alterar o tempo em cada conversa depois.

> **Aviso:** as mensagens temporárias limitam por quanto tempo as mensagens ficam no White Noise. Os destinatários ainda podem guardar cópias, por exemplo com capturas de tela ou outra câmera, e a expiração não afeta nada que já tenha sido salvo.

## Diagnóstico

O compartilhamento fica desativado até você decidir ativá-lo. Abra **Privacidade e segurança** e, sob o título **Diagnóstico**, toque em **Diagnóstico e melhorias**. O resumo da linha mostra Ativado, Uso, Registros ou Desativado. As duas opções valem para todos os perfis neste dispositivo.

- **Compartilhar uso e telemetria** compartilha o uso de recursos e o desempenho do app, com um ID de sessão temporário e um ID de instalação que você pode redefinir. Nunca inclui IDs de conta ou de grupo.
- **Compartilhar logs de diagnóstico de grupos** envia logs técnicos sobre grupos ao coletor de auditoria do White Noise, operado pela Internet Privacy Foundation. Ativá-lo também pode enviar logs que já estejam armazenados neste dispositivo. Os logs podem incluir IDs de grupos e de mensagens, endereços de relays, carimbos de data e hora, referências pseudônimas de contas, um ID de instalação, o modelo do dispositivo e a versão do app. Nunca incluem o conteúdo das mensagens nem chaves privadas.

Os servidores excluem os logs de grupos após 30 dias, a telemetria após 90 dias e as análises após 180 dias.

Desativar uma chave interrompe novas gravações e envios, embora um que já esteja em andamento possa terminar. Isso não exclui os logs que já estão neste dispositivo ou nos servidores. Para remover as cópias neste dispositivo, toque em **Limpar logs de diagnóstico** em **Logs de diagnóstico armazenados** e confirme com **Limpar logs**. Isso exclui permanentemente os logs de diagnóstico de todos os perfis do dispositivo e não altera suas escolhas de compartilhamento.

Em uma instalação nova, o White Noise mantém os registros de diagnóstico neste dispositivo sem enviá-los por até um dia, até você responder a **Ajude a corrigir bugs mais rápido** na lista de conversas. Veja [Quando o White Noise pergunta pela primeira vez](/docs/settings/android/diagnostics#when-white-noise-first-asks).

## Relacionados

- [Faça backup e recupere sua conta](/docs/using/recovery/android)
