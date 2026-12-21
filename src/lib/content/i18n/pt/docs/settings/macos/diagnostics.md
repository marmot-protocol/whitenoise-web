# Diagnóstico e logs locais do macOS

O White Noise para macOS tem duas opções de compartilhamento. Ambas são opcionais e se aplicam a todas as contas deste Mac. Os envios só começam depois que você ativa o compartilhamento. Você também pode definir por quanto tempo os logs ficam no Mac, apagá-los e exportar logs de auditoria. Veja a [política de privacidade](/privacy).

O texto segue o [código-fonte revisado do White Noise para macOS](/docs/compatibility#macos).

Na primeira vez que você abre a lista de conversas, o painel **Ajude a melhorar o White Noise** mostra essas duas opções. Ambas vêm desativadas. Se você fechar o painel sem ativar nenhuma, as duas ficam marcadas como desativadas. Você pode mudar a escolha depois.

<figure><a href="/docs/macos/diagnostics-consent.svg"><img src="/docs/macos/diagnostics-consent.svg" alt="Painel Ajude a melhorar o White Noise no White Noise para macOS com as duas opções de compartilhamento opcional desativadas." loading="lazy" width="1040" height="700" /></a><figcaption class="type-small">O painel Ajude a melhorar o White Noise no primeiro acesso, com as duas escolhas de compartilhamento desativadas por padrão. Selecione a imagem para ampliar.</figcaption></figure>

## Abrir os controles

Abra as configurações e selecione **Privacidade e segurança**. As opções de compartilhamento estão em **Diagnóstico e melhorias**.

## O que cada opção compartilha

| Opção | Dados enviados |
|---|---|
| Compartilhar uso e telemetria | Contagens de uso dos recursos e métricas de desempenho do app. Os dados de uso são associados a identificadores temporários de sessão. A telemetria usa um identificador de instalação que pode ser redefinido. Nenhum desses dados inclui identificadores de contas ou grupos. |
| Compartilhar registros de diagnóstico de grupos | Logs técnicos com identificadores de grupos e mensagens, data e hora e mudanças de membros. Os membros são identificados apenas por referências transformadas em hashes. Os logs nunca incluem conteúdo de mensagens, nomes de perfis ou grupos, nem chaves privadas. |

> **Antes de ativar o compartilhamento de logs:** Os logs que já estão armazenados neste Mac também podem ser enviados.

Com o compartilhamento de dados de uso ativado, **Uso** e **Telemetria** mostram se cada tipo de dado pode ser enviado, por exemplo, **Pronto para compartilhar** ou **Não configurado**.

Os servidores do White Noise apagam os logs de diagnóstico de grupos após 30 dias, a telemetria após 90 dias e os dados de análise de uso do produto após 180 dias. Desativar o compartilhamento interrompe os novos registros e envios automáticos. Um envio que já estiver em andamento pode ser concluído. Os dados já armazenados no Mac ou nos servidores permanecem.

## Logs armazenados

**Logs de diagnóstico armazenados** mostra a quantidade de logs em **Neste Mac** ou informa **Nenhum log armazenado neste Mac**.

- **Enviar agora** envia os logs armazenados sem esperar pelo próximo envio automático.
- **Apagar logs…** abre **Apagar os logs de diagnóstico?**. Clique em **Apagar logs** para apagar de forma permanente todos os registros de diagnóstico deste Mac. A configuração de compartilhamento e as cópias já enviadas aos servidores permanecem.

Em **Retenção de logs**, **Manter logs por** define quantos dias os logs ficam no Mac e **Limite de armazenamento por conta** limita o espaço que ocupam. O app apaga automaticamente os logs que passam desse prazo. Se o uso passar do limite de armazenamento, o app apaga primeiro os logs mais antigos que já foram enviados ou não têm destino para envio. Os logs que aguardam envio ficam armazenados até atingir o limite de tempo.

## Exportar logs de auditoria

1. Abra as configurações, selecione **Ferramentas de desenvolvedor** e ative **Modo de desenvolvedor**.
2. Em **Arquivos de log de auditoria**, clique em **Exportar…** ao lado de um arquivo e escolha onde salvá-lo.

Os logs podem incluir identificadores de grupos e mensagens. Revise o arquivo exportado antes de enviar e compartilhe só com alguém de confiança.

## Outras ferramentas

Com **Modo de desenvolvedor** ativado, **Ferramentas de desenvolvedor** também mostra onde o White Noise guarda dados neste Mac, com **Mostrar no Finder**, e as páginas **Pacotes de chaves** e **Grupos em quarentena**. **Pacotes de chaves** mostra os pacotes de chaves ativos em **Atual neste Mac**, **Outros KeyPackages nos relays** (identificados como **Quanticamente seguro** ou **Clássico**) e **Histórico de eventos dos relays**, com **Atualizar** para consultar seus relays. Um grupo entra em quarentena quando o White Noise não consegue carregar com segurança o estado de criptografia guardado neste Mac. **Tentar recuperação novamente** tenta de novo sem apagar o histórico ou entrar novamente no grupo.

## Relatar um problema

Nas configurações, abra **Suporte** e clique em **Iniciar chat** ou **Abrir chat** para tirar uma dúvida ou relatar um problema. Descreva o que aconteceu antes de enviar logs. Veja [Relatar um problema](/docs/troubleshooting/report-problem).
