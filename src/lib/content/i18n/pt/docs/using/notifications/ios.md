# Notificações

Permita alertas, escolha como o White Noise verifica as mensagens e decida o que aparece nas notificações. Abra **Configurações** e depois **Notificações**.

## Permitir notificações

Se o iOS ainda não perguntou, a tela mostra **Permita as notificações para usar estas opções** com um botão **Permitir notificações**.

1. Toque em **Permitir notificações**.
2. Aceite o pedido de permissão do iOS.

Resultado esperado: as opções de notificação ficam disponíveis.

Se a tela mostrar **As notificações estão desativadas**, toque em **Abrir Configurações**, ative as notificações do White Noise nas Configurações do iOS e volte.

<figure><a href="/docs/ios/notifications.svg"><img src="/docs/ios/notifications.svg" alt="As notificações estão desativadas, com Abrir Configurações e as opções de Pré-visualização de notificações esmaecidas." loading="lazy" width="1206" height="2340" /></a><figcaption class="type-small">Quando as notificações do iOS estão desativadas, use Abrir Configurações para permiti-las. As opções de pré-visualização ficam indisponíveis até que as notificações locais possam ser entregues. Esta imagem não demonstra a entrega por push. Selecione a imagem para ampliar.</figcaption></figure>

## Escolher como as mensagens chegam

Em **Perfil atual**, cada perfil tem suas próprias opções:

- **Notificações locais** mostra as notificações de mensagens neste iPhone. Com o Native Push desativado, a entrega pode esperar até que o White Noise esteja ativo.
- **Native Push** usa um sinal genérico de ativação para que o White Noise possa verificar novas mensagens em segundo plano e ajuda as notificações a chegar quando o White Noise está fechado. Os detalhes das mensagens ficam neste iPhone.

Para ser alertado enquanto o White Noise está em segundo plano, ative as duas chaves. Se aparecer **A configuração das notificações push nativas está incompleta**, toque em **Tentar novamente** logo abaixo.

## Menções em chats silenciados

Com **Menções em chats silenciados** ativado, você continua recebendo notificações quando alguém menciona você em chats silenciados, inclusive nos chats definidos como **Nada**. A configuração vale para todos os perfis neste dispositivo. Desative a opção para que os chats silenciados não gerem nenhum alerta.

## Pré-visualizações na tela de bloqueio

Em **Todos os perfis neste dispositivo**, **Pré-visualização de notificações** vale para todos os perfis. Escolha **Remetente e mensagem**, **Apenas o remetente** ou **Genérico**; a linha de exemplo mostra o que cada modo exibe. Escolha uma pré-visualização com menos detalhes se outras pessoas puderem ver seu celular. Uma menção em uma pré-visualização mostra o nome da pessoa, ou um npub abreviado quando o nome é desconhecido.

Quando este iPhone é desvinculado de um perfil, o White Noise remove deste iPhone as notificações desse perfil. As notificações dos seus outros perfis continuam.

As opções de pré-visualização e de menções ficam indisponíveis até que **Notificações locais** esteja ativado e as notificações do iOS estejam permitidas.

## Ferramentas de desenvolvedor

Depois que você ativar **Ferramentas de desenvolvedor** em **Configurações > Ferramentas de desenvolvedor**, a tela de notificações também mostra uma seção **Desenvolvedor**. Ela mostra o estado do token APNS e do servidor de push, com **Solicitar token APNS**, **Atualizar token APNS** e **Sincronizar registro nativo** para diagnosticar o registro de push. A configuração normal de notificações precisa apenas das opções acima.

## Se as notificações estiverem atrasadas ou faltando

1. Confirme que as notificações estão permitidas para o White Noise nas Configurações do iOS.
2. Verifique se **Notificações locais** está ativado para o perfil atual.
3. Ative o **Native Push** para que as verificações possam rodar em segundo plano.
4. Abra o White Noise. As mensagens que estavam esperando chegam enquanto o app está ativo.

## Relacionados

- [Mídia e downloads no iOS](/docs/using/media/ios)
- [Notificações no Android](/docs/using/notifications/android)
