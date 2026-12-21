# Entrega de mensagens

**Resultado:** Você consegue rastrear uma mensagem do seu dispositivo até o destinatário e encontrar o ponto em que ela parou.

O status no seu dispositivo acompanha apenas o andamento local do envio. Somente o destinatário pode confirmar que a mensagem foi buscada e descriptografada, e o mesmo vale para saber se ele a leu.

No Android, suas próprias mensagens mostram **Enviando…**, **Enviada** ou **Falhou**, e uma mensagem cuja publicação o White Noise não conseguiu confirmar mostra **Entrega não confirmada**. **Recebida** aparece nas mensagens de outras pessoas: significa que a mensagem chegou e foi descriptografada no seu dispositivo. Não é um recibo das mensagens que você envia. **Detalhes da mensagem** mostra o status, os horários e o remetente de uma mensagem.

## Diagnosticar

1. Confira o status no seu dispositivo. Uma mensagem parada em **Enviando…** geralmente indica um problema de conexão ou de relay, então siga primeiro [Conexão](/docs/troubleshooting/connection). No iOS, se aparecer **Nenhum dos relays desta conversa pode ser usado, então nada foi enviado.**, abra as informações da conversa e confira **Relés**.
2. Se o envio falhar, a opção **Descartar mensagem com falha** remove a mensagem da conversa. Caso contrário, pergunte ao destinatário se ela chegou, na própria conversa ou por outro canal de confiança. A entrega fica mais lenta enquanto um participante está off-line ou enquanto os participantes não têm um relay que todos consigam alcançar.
3. Antes de reenviar, confira se a mensagem original chegou, pois duplicatas bagunçam um grupo e podem fazer um agente repetir uma ação. Guarde o texto exato da mensagem junto com o texto do erro.
4. Confirme que o destinatário ainda é membro do grupo. Depois que uma remoção entra em vigor, o membro removido perde a capacidade de descriptografar novas mensagens.
5. Para um agente, envie um teste de ida e volta inofensivo, como pedir que ele responda com uma palavra fixa. Confira se a resposta vem do runtime e da conta esperados e se corresponde ao grupo e ao projeto esperados. Dê a cada ambiente um grupo exclusivo.
6. Se uma tarefa de um agente pode ter sido executada pela metade, confira os resultados externos dela antes de pedir que tente de novo. Veja os arquivos alterados e os commits, além de quaisquer serviços que a tarefa tenha tocado.

## Resultado esperado

O destinatário confirma o recebimento, ou você identificou o participante ou o relay que não consegue se conectar.

## Escalonamento

Anote a versão do app e a plataforma, além dos horários e dos textos exatos dos erros e siga [Informar um problema](/docs/troubleshooting/report-problem).

**Antes de compartilhar logs:** os logs de diagnóstico de grupos são opcionais e incluem identificadores de grupos e de mensagens. No iOS, no Android e no macOS, ativar o compartilhamento de logs envia automaticamente os logs elegíveis à Internet Privacy Foundation. No Android, o botão é **Compartilhar logs de diagnóstico de grupos**, e no macOS é **Compartilhar registros de diagnóstico de grupos**. Ele vale para todos os perfis do dispositivo, e os logs já armazenados também podem ser enviados. Peça o consentimento dos outros participantes antes de compartilhar logs ou capturas de tela que os revelem.
