# Convites

**Resultado:** As duas pessoas veem a conversa e podem trocar mensagens.

**Pré-requisitos:** O White Noise instalado para as duas pessoas. Você também precisa da chave pública ou do link de perfil da outra pessoa; o código QR dela também funciona.

Sua chave pública é segura para compartilhar. Mantenha sua chave privada em segredo, inclusive em conversas sobre solução de problemas.

## Diagnosticar

1. Confirme a identidade. Compare o `npub` que você digitou com o que aparece no perfil da outra pessoa, usando um canal de confiança. Um único caractere diferente indica outra conta. No iOS, **This invitation is paused until you confirm.** (este convite está pausado até você confirmar) ou **Inviting this contact is paused until you confirm.** (o convite a este contato está pausado até você confirmar) significa que a chave de segurança resistente à computação quântica do contato está ausente ou mudou. Fale com a pessoa antes de confirmar; veja [Avisos sobre a chave de segurança](/docs/using/groups/ios#security-key-warnings).
2. Peça ao destinatário que abra o White Noise e fique conectado por alguns minutos. Uma conta precisa publicar os dados criptográficos necessários para que outras pessoas possam convidá-la.
3. Verifique os relays. Todos em uma conversa precisam de uma forma compartilhada de trocar mensagens. Se um de vocês usa uma lista de relays personalizada, confirme que os dois conseguem acessar pelo menos um relay em comum.
4. Verifique as listas de convites das duas pessoas antes de iniciar outra conversa. Se o White Noise oferecer uma opção para tentar de novo, use-a. No Android, um convite recebido mostra **Aceitar** e **Recusar**, ou **Convite pendente**. Se mostrar **Não foi possível verificar o convite**, toque em **Tentar novamente**. Começar de novo pode criar uma conversa duplicada.
5. Para um agente, adicione a chave pública do agente em Nova mensagem. Envie uma mensagem de teste curta da conta que você autorizou durante a configuração. Se o agente continuar em silêncio, confirme que o conector está em execução e que sua conta está na lista de remetentes permitidos dele.
6. Em grupos com 150 ou mais membros, o Android avisa que convites adicionais podem não ser entregues de forma confiável. Confira se o novo membro vê o grupo antes de contar com a entrega do convite.
7. Se você foi removido de um grupo, peça a um administrador que adicione você de novo. As mensagens enviadas enquanto você estava fora continuam fora do seu alcance.

## Resultado esperado

A conversa aparece para as duas pessoas e uma mensagem de teste chega.

## Escalonamento

Anote a versão do app e a plataforma. Acrescente o horário do convite e qualquer texto de erro. Oculte as chaves e os nomes dos contatos e siga [Informar um problema](/docs/troubleshooting/report-problem).
