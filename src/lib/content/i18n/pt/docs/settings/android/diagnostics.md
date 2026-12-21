# Diagnóstico e logs locais do Android

O White Noise para Android tem dois botões opcionais de compartilhamento, e os dois valem para todos os perfis do dispositivo. Os envios só começam depois que você ativa o compartilhamento. Você pode revisar, exportar ou limpar a qualquer momento os logs de diagnóstico guardados no dispositivo. Veja a [política de privacidade](/privacy).

## Abrir os controles

1. Abra **Configurações > Privacidade e segurança**.
2. Toque em **Diagnóstico e melhorias**. O valor da linha mostra Ativado, Uso, Registros ou Desativado. A tela abre com **Compartilhar uso e telemetria** e **Compartilhar logs de diagnóstico de grupos**, depois **Envio de registos de auditoria** e **Logs de diagnóstico armazenados**.

Se a tela mostrar **Não foi possível carregar ou salvar as configurações.**, toque em **Tentar novamente**. Se mostrar **O compartilhamento de uso agora inclui a atividade dos recursos. Revise e escolha novamente.**, leia o aviso e escolha novamente.

## Quando o White Noise pergunta pela primeira vez

Em uma instalação nova, o White Noise grava registros de diagnóstico só neste dispositivo, sem enviá-los. Quando você tem uma conversa ou após cerca de cinco minutos de uso, a lista de conversas mostra **Ajude a corrigir bugs mais rápido**.

- **Revisar e compartilhar** abre **Ajude a melhorar o White Noise**, com **Compartilhar dados de uso** e **Compartilhar registros de diagnóstico**. A opção **Detalhes**, abaixo de cada chave, lista quais dados ela compartilha. Ativar **Compartilhar registros de diagnóstico** também pode enviar os registros elegíveis que já estão no dispositivo. Cada chave entra em vigor sem outro aviso de confirmação.
- **Não, obrigado** mantém as duas opções desativadas e apaga os registros guardados desde a configuração.

Fechar o painel sem compartilhar nada ou deixar a pergunta sem resposta por 24 horas também interrompe a gravação e apaga esses registros. Os dados de uso só são coletados depois que você ativa o compartilhamento.

## Compartilhar uso e telemetria

**Compartilhar uso e telemetria** compartilha o uso de recursos e o desempenho de todos os perfis deste dispositivo. Os dados incluem um ID de sessão temporário e um ID de instalação que você pode redefinir, e deixam de fora os IDs de conta e de grupo.

## Compartilhar logs de diagnóstico de grupos

Quando você ativa essa opção, o White Noise registra logs de diagnóstico de grupos de todos os perfis deste dispositivo e os envia ao coletor de auditoria do White Noise, operado pela Internet Privacy Foundation.

> **Antes de ativar:** Os logs já guardados neste dispositivo também podem ser enviados. Os logs podem incluir IDs de grupos e de mensagens, endereços de relays, carimbos de data e hora, referências pseudônimas de contas, um ID de instalação, o modelo do seu dispositivo e a versão do app, com os membros indicados por referências com hash. O conteúdo das mensagens, os nomes de perfis, os nomes de grupos e as chaves privadas ficam de fora.

1. Ative **Compartilhar logs de diagnóstico de grupos**.
2. Leia a confirmação e toque em **Ativar envio automático**, ou toque em **Cancelar** para deixar o compartilhamento desativado.

Se os detalhes do compartilhamento mudarem, o app mostra **Os detalhes de compartilhamento mudaram. Revise-os antes de reativar os logs.**

## Retenção e desativação do compartilhamento

Os servidores do White Noise excluem os logs de diagnóstico de grupos após 30 dias, a telemetria após 90 dias e a análise de produto após 180 dias. Quando você desativa o compartilhamento, o app para de registrar novos dados e iniciar novos envios, embora um envio já em andamento possa terminar. Os logs neste dispositivo permanecem até você limpá-los, e as cópias enviadas seguem os períodos de retenção acima.

## Mensagens de status

| Status | Significado |
|---|---|
| Pronto para partilhar | O compartilhamento está configurado. |
| Consentimento necessário | Uma permissão é necessária antes. |
| Não configurado, Indisponível nesta versão | O compartilhamento está desativado nesta versão. |
| Configuração rejeitada | A configuração foi recusada. |
| Não carregado | O status ainda não foi carregado. |
| **Não foi possível carregar ou salvar as configurações.** | Toque em **Tentar novamente**. |

## Envio de registos de auditoria

<figure><a href="/docs/android/audit-delivery.svg"><img src="/docs/android/audit-delivery.svg" alt="Envio de registos de auditoria em pausa após uma resposta HTTP 403, última verificação bem-sucedida Nunca, 8,2 kB aguardando envio, com Retomar envio e Atualizar." loading="lazy" width="360" height="325" /></a><figcaption class="type-small">A tela Envio de registos de auditoria mostra se os envios estão em pausa, a última verificação bem-sucedida e quanto está aguardando. Retomar envio reinicia os envios em pausa. Selecione a imagem para ampliar.</figcaption></figure>

**Envio de registos de auditoria** mostra se os logs de grupos estão chegando ao coletor: Desativado, Não configurado, Ativo, Nova tentativa automática, Em pausa, Status indisponível ou Carregando. Ele acrescenta o código HTTP quando há um.

- **Última verificação bem-sucedida** mostra uma data e hora, ou **Nunca**. Fica oculta enquanto o envio está Desativado ou Não configurado.
- **A aguardar envio** mostra o volume de dados armazenados que ainda precisa ser enviado, se houver.
- **Retomar envio** só aparece enquanto o envio está Em pausa. Se falhar, o app mostra **Não foi possível retomar o envio**.
- **Atualizar** verifica o status de novo, a menos que o envio esteja Desativado.

**Guardar registos de auditoria durante** define por quanto tempo este dispositivo guarda os registros de auditoria: 1, 3, 7, 14 ou 30 dias, ou o valor já armazenado. Funciona com o compartilhamento ativado ou não. Um período menor exclui permanentemente os logs mais antigos deste dispositivo, inclusive os que ainda aguardam envio, então o app pede que você confirme com **Eliminar registos antigos** em **Eliminar registos de auditoria antigos?**.

## Exportar os logs guardados

Para exportar só alguns arquivos, toque em **Escolher ficheiros de auditoria**, selecione os arquivos e toque em **Exportar**. Se não houver nada para exportar, o app diz **Não há logs de diagnóstico para exportar**.

Para exportar tudo:

1. Em **Logs de diagnóstico armazenados**, toque em **Exportar logs de diagnóstico**.
2. Leia o aviso de que os logs contêm identificadores técnicos e detalhes de atividade e toque em **Continuar**.
3. Escolha **Guardar no dispositivo** ou **Partilhar**.

Os logs são reunidos em um único arquivo .zip. Compartilhe-o somente com alguém de confiança. Se a preparação ou o salvamento falhar, o app mostra um erro e você pode tentar de novo.

## Limpar os logs guardados

1. Toque em **Limpar logs de diagnóstico**.
2. Confirme com **Limpar logs**.

A caixa de diálogo **Limpar logs de diagnóstico?** avisa que isso exclui permanentemente deste dispositivo os logs de diagnóstico de todos os perfis. Suas configurações de compartilhamento continuam como estão, e as cópias já enviadas permanecem nos servidores.

## Diagnóstico para desenvolvedores

Ative o **Modo de desenvolvedor** em **Configurações > Ajuda e suporte > Ferramentas de desenvolvedor** e abra **Diagnóstico**. O menu **Ações** dele tem **Estado e desempenho** (Relay Health, Tempo de execução e logs de desempenho), **Enviar para si mesmo** e **Limpar**, e a tela lista os Eventos. **Enviar para si mesmo** executa um teste de entrega. Ele cria um grupo temporário, envia uma mensagem de teste e depois arquiva o grupo.

Os **Registos de desempenho** coletam medições de tempo que preservam a privacidade neste dispositivo por um período limitado, parando após 30 minutos ou quando o White Noise é reiniciado. **Copiar registos de desempenho** copia os eventos da sessão atual ou da mais recente, e essa sessão também é incluída na sua próxima exportação dos logs guardados.

## Informar um problema

**Configurações** > **Ajuda e suporte** > **Ajuda** > **Relatar um bug** abre uma tela de revisão que informa que nada foi anexado e depois abre um formulário público vazio no GitHub. Tudo que você adicionar será público. Se for anexar registros, exporte-os primeiro e remova qualquer dado que queira manter em sigilo. Você também pode tocar em **Fale com a equipe do White Noise**, em **Ajuda e suporte**, e depois em **Iniciar conversa**, na tela **Suporte do White Noise**. A opção só aparece enquanto há um perfil ativo, e esse perfil precisa ter um relay de recebimento publicado. Veja [Relatar um problema](/docs/troubleshooting/report-problem).
