# Diagnóstico e logs locais no Linux e no Windows

<a id="linux-diagnostics-and-local-logs"></a>

O White Noise no Linux e no Windows tem uma opção para compartilhar dados de diagnóstico e outra para gravar logs de auditoria. As duas vêm desativadas e podem ser ativadas separadamente.

As instruções seguem a versão `v2026.11.27-build.2` (veja [compatibilidade](/docs/compatibility#linux-and-windows)) e se aplicam ao Windows e ao Linux. As capturas mostram o aplicativo para Linux na versão `v2026.10.6-build.1`, com dados fictícios e sem conexão. A troca de mensagens entre clientes diferentes e a recuperação completa não foram verificadas. Esses controles e as informações de retenção são diferentes dos guias de Android e iOS.

## Compartilhar uso e diagnóstico

Abra **Settings > Privacy & storage** e encontre **Share usage and diagnostics** em **Usage reporting**.

Quando ativado, ele compartilha medições agregadas de desempenho e diagnósticos dos relays. O aviso lista:

- Um identificador de instalação aleatório, usado até você desativar o compartilhamento.
- Detalhes do app e do dispositivo, incluindo a versão do app e informações do sistema operacional.
- Rótulos dos relays.

O serviço de coleta também recebe seu endereço IP. O conteúdo das mensagens e os identificadores de contas e grupos ficam fora desse fluxo de diagnóstico. A exportação de eventos de uso não está configurada nesta versão. O nome da opção não garante que todos os tipos de métricas de uso sejam coletados.

O serviço de coleta de métricas padrão é `https://otlp.ipf.dev/v1/metrics`. Você pode alterar o destino com uma configuração personalizada em `observability.toml`. O aplicativo informa que a política de retenção não foi verificada. Os prazos de retenção dos guias para celular não se aplicam como garantia ao aplicativo para computador.

Desative o botão para interromper os envios futuros de diagnóstico. Não é possível recuperar os dados já enviados. Se a alteração da configuração falhar, o app mostra **Couldn't change diagnostics sharing. Please try again.** (Não foi possível alterar o compartilhamento de diagnóstico. Tente novamente.) Não trate uma alteração com falha como confirmação de que o compartilhamento está ativado.

## Gravar e inspecionar logs de auditoria

Abra **Settings > Advanced** e encontre **Audit logs**. Ative **Audit logs** somente se precisar registrar a atividade de diagnóstico de grupos. A página informa que os identificadores são transformados em hashes. Isso, por si só, não torna os logs seguros para publicação.

Escolha **Refresh** (atualizar) para recarregar **Audit log files** (arquivos de log de auditoria). Cada linha mostra um nome de arquivo, o tamanho e, quando disponível, a hora de modificação. Uma lista vazia diz **No audit log files.** (Nenhum arquivo de log de auditoria.)

A página oferece um botão de gravação e a exclusão de arquivos, não os controles **Export Latest Audit Log** nem **Share group diagnostic logs** do celular. Desativar o compartilhamento de métricas não desativa este gravador.

O cliente também configura um serviço de coleta de logs de auditoria em `https://otlp.whitenoise.chat/v1/logs`, salvo se você alterar a configuração. As telas do aplicativo não indicam como o serviço recebe esses logs nem qual é sua política de retenção. A presença de uma lista de arquivos locais não garante que os logs nunca sejam enviados. Também não presuma que as exclusões de identificadores das métricas se aplicam aos logs de auditoria.

<figure><a href="/docs/linux/audit-logs.svg"><img src="/docs/linux/audit-logs.svg" alt="Configurações dos logs de auditoria em uma versão anterior, com a gravação desligada, o controle Refresh e a lista de arquivos vazia." loading="lazy" width="1036" height="340" /></a><figcaption class="type-small">Captura de uma versão anterior (v2026.10.6-build.1), em que Advanced usava abas. Na versão atual, Audit logs fica diretamente em Settings &gt; Advanced. A gravação de auditoria é independente do compartilhamento de diagnóstico, e essa conta isolada não tem arquivos de auditoria gravados. Selecione a imagem para ampliar.</figcaption></figure>

## Excluir um log

> **Antes de excluir:** A exclusão remove permanentemente o arquivo local selecionado. Guarde-o se o suporte precisar dele. Excluir um arquivo local não retira as cópias que você já compartilhou em outro lugar.

1. Em **Audit log files**, escolha **Delete** (excluir) ao lado do arquivo.
2. Confira o nome do arquivo de novo e escolha **Confirm delete** (confirmar exclusão).
3. Leia o status resultante. Se o arquivo estava sendo gravado, o White Noise inicia um arquivo novo e a gravação continua.

Desative também **Audit logs** se quiser que a gravação pare. A lista de arquivos pode então ser atualizada sem ativar a gravação de novo.

## Reunir um relatório de problema útil

Comece pela versão do aplicativo em **Settings > Help & about**, informe seu pacote (instalador ou ZIP portátil para Windows, AppImage, Flatpak ou tarball), a versão do Windows ou a distribuição do Linux e uma breve descrição do que você fez. Inclua o texto do erro e diga se a conta usa uma chave local ou um assinador remoto. Para problemas de conexão, anote o número de relays conectados em **Settings > Connection > Relay status**.

**Settings > Advanced > Developer mode** adiciona **Debug** e **KP inspector**. As telas técnicas podem expor informações de contas e grupos. Revise as capturas e os logs antes de enviá-los. Nunca inclua um nsec, a senha do cofre, o segredo de pareamento do assinador ou a senha de backup.

Estes guias não incluem um procedimento verificado para exportar logs. Antes de copiar arquivos das pastas do aplicativo, pergunte ao suporte qual arquivo é necessário e como enviá-lo. Veja [Informar um problema](/docs/troubleshooting/report-problem) e a [política de privacidade](/privacy).
