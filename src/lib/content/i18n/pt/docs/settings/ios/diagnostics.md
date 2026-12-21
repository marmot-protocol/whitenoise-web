# Diagnóstico e logs locais do iOS

O White Noise para iOS tem duas configurações opcionais de compartilhamento, e as duas valem para todos os perfis do dispositivo. Os envios só começam depois que você ativa o compartilhamento. Você também pode escolher por quanto tempo os registros ficam no seu iPhone, limpá-los e exportar registros de auditoria. Veja a [política de privacidade](/privacy).

Até que uma escolha seja registrada, o painel **Ajude a melhorar o White Noise** aparece uma vez na lista de chats com as mesmas duas configurações. As duas começam desativadas, e tocar em **Concluído** sem alterá-las mantém as duas desativadas. Você pode alterá-las depois.

## Abrir os controles

Abra **Configurações > Privacidade e segurança** e, em **Diagnóstico**, toque em **Diagnóstico e melhorias**. A linha mostra um resumo da sua escolha atual.

<figure><a href="/docs/ios/diagnostics.svg"><img src="/docs/ios/diagnostics.svg" alt="Diagnóstico e melhorias com as duas opções de compartilhamento desativadas, Manter registros por definido para 30 dias e nenhum registro de diagnóstico armazenado." loading="lazy" width="1206" height="1600" /></a><figcaption class="type-small">As duas opções de compartilhamento estão desativadas. Manter registros por aparece em 30 dias; neste exemplo não há registros de diagnóstico armazenados. Selecione a imagem para ampliar.</figcaption></figure>

## O que cada configuração compartilha

| Configuração | O que é enviado |
|---|---|
| Compartilhar uso e telemetria | Contagens de uso de recursos e métricas de desempenho do app. Os dados de uso usam identificadores de sessão temporários, e a telemetria usa um identificador de instalação que você pode redefinir. Os identificadores de conta e de grupo ficam de fora. |
| Compartilhar registros de diagnóstico de grupos | Registros técnicos que podem incluir identificadores de grupos e de mensagens, carimbos de data e hora e mudanças na composição do grupo, com referências aos membros na forma de hashes. O conteúdo das mensagens, os nomes de perfis, os nomes de grupos e as chaves privadas ficam de fora. |

> **Antes de ativar o compartilhamento de registros:** Os registros já armazenados neste dispositivo também podem ser enviados.

Os servidores do White Noise excluem os registros de diagnóstico de grupos após 30 dias, a telemetria após 90 dias e a análise de produto após 180 dias. Quando você desativa o compartilhamento, o app para de registrar novos dados e iniciar novos envios automáticos, embora um lote que já esteja sendo enviado possa terminar. Os registros armazenados neste dispositivo seguem **Manter registros por**, ou você pode limpá-los antes. Os dados enviados seguem os períodos de retenção do servidor acima.

## Limpar os registros armazenados

Em **Registros de diagnóstico armazenados**, **Manter registros por** define por quanto tempo os registros ficam neste iPhone: 1, 3, 7, 14 ou 30 dias. Os registros mais antigos que isso são excluídos deste dispositivo, inclusive os que ainda não foram enviados. Um período maior vale na hora. Para um período menor, o White Noise pergunta **Apagar registros mais antigos?**; toque em **Apagar registros mais antigos** para confirmar.

Para remover tudo:

1. Em **Registros de diagnóstico armazenados**, toque em **Limpar registros de diagnóstico**. O botão só aparece quando há registros armazenados.
2. Confirme com **Apagar registros**.

Isso remove permanentemente deste iPhone a atividade de diagnóstico registrada de todos os perfis. As cópias já enviadas permanecem nos servidores, e a gravação e os envios automáticos continuam enquanto o compartilhamento estiver ativado.

## Exportar registros de auditoria

Você pode exportar os registros de auditoria pelas Ferramentas de desenvolvedor.

1. Abra **Configurações > Ferramentas de desenvolvedor** e ative **Ferramentas de desenvolvedor**.
2. Em **Registros de diagnóstico**, toque em **Exportar os registros de auditoria recentes** e escolha **Últimas 24 horas**, **Últimas 48 horas** ou **Últimas 72 horas**. O White Noise reúne os registros alterados nesse período em um único arquivo .zip que você salva com o app Arquivos.
3. Para exportar um único registro, toque na linha dele e escolha **Compartilhar** ou **Salvar em Arquivos**.

As exportações mantêm o JSONL original completo, incluindo os detalhes dos eventos, e os registros podem incluir identificadores de grupos e de mensagens. Confira uma exportação antes de enviá-la e compartilhe-a somente com alguém de confiança. Quando a lista de registros está vazia, a tela diz Não há registros.

## Outras ferramentas

Com as **Ferramentas de desenvolvedor** ativadas, o **Modo de depuração do chat** adiciona detalhes técnicos às conversas, e **Pacotes de chaves** e **Diagnóstico de inicialização** mostram informações técnicas para testes. **Simulate Lockdown Mode** (simular o Modo de Isolamento) aplica neste dispositivo, para testes, os padrões do [Modo de Isolamento](/docs/using/privacy/ios#lockdown-mode) para mídia, avatares, prévias de links e GIFs. **Envio de registros** mostra o estado dos envios de registros deste perfil. Se o envio for pausado, **Retomar envio** tenta de novo. **Uso e diagnóstico** tem uma ação **Atualizar** que recarrega sua escolha de compartilhamento.

## Informar um problema

Use **Conversar com o suporte** nas Configurações para fazer uma pergunta ou informar um problema. Descreva o que aconteceu antes de enviar quaisquer registros. Veja [Informar um problema](/docs/troubleshooting/report-problem).
