# Informar um problema

Um bom relato descreve o que aconteceu, onde aconteceu e o que você esperava. Inclua o mínimo de dados das conversas.

**Privacidade em primeiro lugar.** Capturas de tela e logs podem expor os nomes e as chaves dos seus contatos. As mensagens copiadas expõem também as palavras delas. Recorte ou oculte os dados de outras pessoas e peça permissão antes de compartilhar qualquer coisa que tenham escrito. Você pode optar por compartilhar logs de diagnóstico de grupos em uma configuração separada. Esses logs incluem identificadores de grupos e de mensagens. No iOS e no Android, ativar o compartilhamento de logs envia automaticamente os logs elegíveis à IPF. No macOS, ativar essa opção também pode enviar logs já armazenados no seu Mac.

## Onde informar

No Android, abra **Configurações > Ajuda e suporte > Fale com a equipe do White Noise**, que aparece enquanto um perfil está ativo. No iOS, abra **Configurações > Conversar com o suporte**. No macOS, abra as configurações, vá para **Suporte** e clique em **Iniciar chat** ou **Abrir chat**. No Windows e no Linux, abra **Settings > Help & about > Reach out to support**. Qualquer uma dessas opções abre a ajuda dentro do White Noise. Para um bug reproduzível, escolha o projeto afetado:

- [Issues do Android](https://github.com/marmot-protocol/whitenoise-android/issues)
- [Issues do iOS](https://github.com/marmot-protocol/whitenoise-ios/issues)
- [Issues do macOS](https://github.com/marmot-protocol/whitenoise-mac/issues)
- [Issues do Windows e do Linux](https://github.com/marmot-protocol/whitenoise-linux/issues)
- [Issues do conector de agentes](https://github.com/marmot-protocol/mdk/issues)
- [Issues do site](https://github.com/marmot-protocol/whitenoise-web/issues)

## Tela de relatório de bug do Android

Abra **Configurações > Ajuda e suporte > Ajuda > Relatar um bug**. Primeiro, o White Noise mostra uma tela de revisão explicando que nada é anexado: mensagens, mídia, contatos, detalhes do perfil, chaves e logs ficam fora do formulário. Toque em **Abrir o GitHub** para abrir o formulário público da issue e depois revise tudo o que você adicionar. Se não houver nenhum navegador disponível, volte à seção Ajuda ou tente de novo depois de instalar um.

## Antes de informar

Para os controles de logs do Windows e do Linux e seus limites de privacidade, veja [Diagnóstico e logs locais no Linux e no Windows](/docs/settings/linux/diagnostics). No macOS, veja [Diagnóstico e logs locais do macOS](/docs/settings/macos/diagnostics).

1. Anote sua plataforma e seu dispositivo. Acrescente também a versão do seu White Noise; [Compatibilidade](/docs/compatibility#find-your-version) explica onde ela aparece.
2. Escreva os passos que levaram ao problema e quando ele aconteceu. Copie também o texto exato do erro, se algum apareceu.
3. Mantenha separados dois tipos de status. Uma mensagem marcada como enviada no seu dispositivo tem um status local. Isso não mostra que o destinatário a leu, então confirme o recebimento ou a leitura perguntando ao destinatário por outro canal. No Android, **Detalhes da mensagem** mostra **Recebida** apenas para as mensagens que chegaram ao seu dispositivo, não como um recibo de entrega das mensagens que você enviou.
4. Verifique sua conexão com [Conexão](/docs/troubleshooting/connection). Um relay ou uma VPN pode bloquear ou atrasar o tráfego. Os provedores de rede podem fazer o mesmo, e o White Noise depende de todos eles para a conectividade.
5. Se as notificações estiverem faltando, confirme que o sistema operacional permite que o White Noise notifique você e rode em segundo plano. Trate a notificação como uma comodidade; a entrega é confirmada pelo destinatário.

## Mantenha os dados locais intactos

Apagar os dados do app ou redefini-lo pode remover o estado local de que suas conversas dependem, e reinstalar tem o mesmo efeito. Sua chave de identidade sozinha não restaura o histórico de conversas MLS. Informe o problema antes de tentar qualquer um desses passos.

## Problemas com agentes

Para um agente conectado, inclua o nome do runtime (por exemplo Hermes ou Claude Code) e o que o agente respondeu. Remova o conteúdo privado das mensagens de erro do conector antes de incluí-las. Os guias dos conectores ficam no repositório do MDK.

## Resultado esperado

Os mantenedores conseguem reproduzir ou delimitar o problema enquanto suas conversas privadas continuam privadas.
