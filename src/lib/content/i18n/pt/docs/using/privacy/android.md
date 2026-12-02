# Configurações de privacidade e segurança

Estes controles limitam o que outras pessoas e outros apps podem ver no seu celular. Abra Configurações e depois **Privacidade e segurança**.

## Proteção do dispositivo

<figure><a href="/docs/android/privacy.svg"><img src="/docs/android/privacy.svg" alt="Configurações de Privacidade e segurança com proteção do dispositivo, pessoas bloqueadas e mensagens temporárias predefinidas." loading="lazy" width="1080" height="1870" /></a><figcaption class="type-small">A proteção do dispositivo abrange a segurança da tela, o teclado anônimo e a autenticação do dispositivo, que exige antes um bloqueio de tela. Selecione a imagem para ampliar.</figcaption></figure>

- **Segurança da tela** bloqueia capturas de tela e oculta o White Noise da prévia na lista de apps recentes do Android. Desative-a se quiser permitir capturas de tela. Esta é uma configuração do dispositivo.
- **Teclado anônimo** pede ao seu teclado que não aprenda com o que você digita no White Noise. O teclado pode ignorar o pedido, por isso o resultado depende do teclado que você usa.
- **Exigir autenticação do dispositivo** pede que você se autentique pelo método de desbloqueio do dispositivo ao voltar ao White Noise após o intervalo de **Bloqueio automático** passou.
- **Bloqueio automático** define por quanto tempo o White Noise pode ficar em segundo plano antes de pedir de novo: **Imediatamente**, **Após 1 minuto**, **Após 5 minutos** ou **Após 15 minutos**; a opção aparece quando a autenticação do dispositivo está ativada.

### Ativar a autenticação do dispositivo

1. Em **Proteção do dispositivo**, encontre **Exigir autenticação do dispositivo**.
2. Se aparecer **Configure primeiro um bloqueio de tela.**, toque em **Abrir as configurações de segurança do Android**, defina um bloqueio de tela e volte ao White Noise.
3. Ative a configuração e depois escolha um período de **Bloqueio automático** que funcione para você.

Resultado esperado: ao voltar ao White Noise após o intervalo de Bloqueio automático, o próprio app pede que você se autentique pelo método de desbloqueio do dispositivo. Se voltar antes desse intervalo, o app pode abrir sem pedir autenticação.

## Pessoas bloqueadas

Bloquear impede que uma pessoa envie mensagens diretas para você. Os grupos em comum continuam funcionando, e o histórico dos grupos permanece neste dispositivo.

1. Em **Pessoas bloqueadas**, toque em **Pessoas bloqueadas**.
2. Toque em uma pessoa e depois em **Desbloquear**.

Às vezes o White Noise salva seu pedido antes de conseguir confirmá-lo; repetir a mesma ação o conclui. Quando a lista de bloqueios estiver indisponível, tente de novo mais tarde. Uma alteração que falhou pode ser repetida.

## Mensagens temporárias predefinidas

Em **Privacidade das mensagens**, **Mensagens temporárias predefinidas** define por quanto tempo as mensagens permanecem nos chats e grupos que este perfil inicia. Vale apenas para novas conversas, e você pode alterar o tempo em cada conversa depois.

> **Aviso:** as mensagens temporárias limitam por quanto tempo as mensagens ficam no White Noise. Os destinatários ainda podem guardar cópias, por exemplo com capturas de tela ou outra câmera, e a expiração não afeta nada que já tenha sido salvo.

## Diagnóstico

O compartilhamento fica desativado até você decidir ativá-lo. Abra **Privacidade e segurança** e, sob o título **Diagnóstico**, toque em **Diagnóstico e melhorias**. O resumo da linha mostra Ativado, Uso, Registros ou Desativado. As duas opções valem para todos os perfis neste dispositivo.

- **Compartilhar uso e telemetria** compartilha o uso de recursos e o desempenho do app, com um ID de sessão temporário e um ID de instalação que você pode redefinir. Nunca inclui IDs de conta ou de grupo.
- **Compartilhar logs de diagnóstico de grupos** envia logs técnicos sobre grupos ao coletor de auditoria do White Noise, operado pela Internet Privacy Foundation. Ativá-lo também pode enviar logs que já estejam armazenados neste dispositivo. Os logs podem incluir IDs de grupos e de mensagens, endereços de relays, carimbos de data e hora, referências pseudônimas de contas, um ID de instalação, o modelo do dispositivo e a versão do app. Nunca incluem o conteúdo das mensagens nem chaves privadas.

Os servidores excluem os logs de grupos após 30 dias, a telemetria após 90 dias e as análises após 180 dias.

Desativar uma chave interrompe novas gravações e envios, embora um que já esteja em andamento possa terminar. Isso não exclui os logs que já estão neste dispositivo ou nos servidores. Para remover as cópias neste dispositivo, toque em **Limpar logs de diagnóstico** em **Logs de diagnóstico armazenados** e confirme com **Limpar logs**. Isso exclui permanentemente os logs de diagnóstico de todos os perfis do dispositivo e não altera suas escolhas de compartilhamento.

A escolha que você faz durante a configuração é salva sem uma janela de confirmação. Veja [Instalar o White Noise no Android](/docs/get-started/install/android).

## Relacionados

- [Faça backup e recupere sua conta](/docs/using/recovery/android)
