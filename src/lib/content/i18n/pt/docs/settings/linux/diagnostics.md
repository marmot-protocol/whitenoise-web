# Diagnóstico e logs locais do Linux

O Linux tem um botão de compartilhamento de diagnóstico e um controle separado para gravar registros de auditoria. Os dois ficam desativados até você ativá-los. Ativar um não é o mesmo que ativar o outro.

O texto segue o [código-fonte revisado do Linux](/docs/compatibility#linux). As capturas de tela mostram a `v2026.10.6-build.1` com dados sintéticos off-line. Os controles podem ser diferentes; a troca de mensagens entre clientes e a recuperação completa não foram verificadas. Os controles e as informações de retenção do Linux diferem dos guias do Android e do iOS.

## Compartilhar uso e diagnóstico

Abra **Settings > Advanced > Privacy** (Configurações > Avançado > Privacidade) e encontre **Share usage and diagnostics** (compartilhar uso e diagnóstico).

Quando ativado, ele compartilha medições agregadas de tempos de execução e diagnósticos dos relays. O aviso lista:

- Um identificador de instalação aleatório, usado até você desativar o compartilhamento.
- Detalhes do app e do dispositivo, incluindo a versão do app e informações do sistema operacional.
- Rótulos dos relays.

O coletor também recebe seu endereço IP. O conteúdo das mensagens e os identificadores de conta ou de grupo ficam de fora desse fluxo de diagnóstico. A exportação de eventos de uso não está configurada no código-fonte revisado; o nome do botão não deve ser lido como uma promessa de que todo tipo de análise de produto é coletado.

O coletor de métricas padrão é `https://otlp.ipf.dev/v1/metrics`. Uma configuração `observability.toml` personalizada pode mudar o destino. A política de retenção dele não é verificada pelo código-fonte revisado do Linux, então os períodos de retenção dos guias de celular não estabelecem uma garantia de retenção no Linux.

Desative o botão para interromper os envios futuros de diagnóstico. Depois do envio, não é possível desfazer o envio dos dados. Se a alteração da configuração falhar, o app mostra **Couldn't change diagnostics sharing. Please try again.** (Não foi possível alterar o compartilhamento de diagnóstico. Tente novamente.) Não trate uma alteração com falha como confirmação de que o compartilhamento está ativado.

## Gravar e inspecionar registros de auditoria

Abra **Settings > Advanced > Audit logs** (Configurações > Avançado > Registros de auditoria). Ative **Audit logs** somente se precisar gravar a atividade de diagnóstico dos grupos. A página informa que os identificadores são representados por hashes. O uso de hashes, por si só, não torna segura a publicação de um log.

Escolha **Refresh** (atualizar) para recarregar **Audit log files** (arquivos de log de auditoria). Cada linha mostra um nome de arquivo, o tamanho e, quando disponível, a hora de modificação. Uma lista vazia diz **No audit log files.** (Nenhum arquivo de log de auditoria.)

A página oferece um botão de gravação e a exclusão de arquivos, não os controles **Export Latest Audit Log** nem **Share group diagnostic logs** do celular. Desativar o compartilhamento de métricas não desativa este gravador.

O cliente também configura um serviço de rastreamento de auditoria em `https://goggles.ipf.dev/api/v1/audit-logs/`, a menos que seja substituído. A interface revisada não estabelece o comportamento de envio nem a política de retenção desse serviço. Não presuma que a existência de uma lista local de logs signifique que os logs nunca possam ser transmitidos, nem aplique aos registros de auditoria as exclusões de identificadores do fluxo de métricas.

<figure><a href="/docs/linux/audit-logs.svg"><img src="/docs/linux/audit-logs.svg" alt="Aba Audit logs com a gravação desativada, Refresh e uma lista vazia de arquivos de log." loading="lazy" width="1036" height="340" /></a><figcaption class="type-small">A gravação de auditoria é separada do compartilhamento de diagnóstico. Esta conta isolada não tem arquivos de auditoria gravados. Selecione a imagem para ampliar.</figcaption></figure>

## Excluir um log

> **Antes de excluir:** A exclusão remove permanentemente o arquivo local selecionado. Guarde-o se o suporte precisar dele. Excluir um arquivo local não retira as cópias que você já compartilhou em outro lugar.

1. Em **Audit log files**, escolha **Delete** (excluir) ao lado do arquivo.
2. Confira o nome do arquivo de novo e escolha **Confirm delete** (confirmar exclusão).
3. Leia o status resultante. Se o arquivo estava sendo gravado, o White Noise inicia um arquivo novo e a gravação continua.

Desative também **Audit logs** se quiser que a gravação pare. A lista de arquivos pode então ser atualizada sem ativar a gravação de novo.

## Reunir um relatório de problema útil

Comece pela versão do app em **Settings > About** (Configurações > Sobre), o formato do seu pacote (AppImage, Flatpak ou tarball), a distribuição Linux e uma breve descrição do que você fez. Inclua o texto do erro e se a conta usa uma chave local ou um assinador remoto. Para problemas de conexão, anote o número de relays conectados em **Network & relays** (Rede e relays).

**Advanced > Developer > Developer mode** (Avançado > Desenvolvedor > Modo de desenvolvedor) adiciona **Debug** (depuração) e ferramentas de inspeção de pacotes de chaves. As telas técnicas podem expor informações de contas e de grupos. Revise capturas de tela e logs antes de enviá-los; nunca inclua um nsec, a senha do cofre, um segredo de pareamento do assinador nem a senha de um backup.

Não há, nestes guias, um procedimento verificado de ponta a ponta para exportar logs no Linux. Pergunte ao suporte qual arquivo é necessário e como enviá-lo antes de copiar arquivos das pastas do app. Veja [Informar um problema](/docs/troubleshooting/report-problem) e a [política de privacidade](/privacy).
