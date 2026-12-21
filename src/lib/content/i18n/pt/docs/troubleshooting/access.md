# Acesso à conta

**Resultado:** Você volta a usar sua identidade do White Noise e entende exatamente o que sua chave privada restaura.

**Pré-requisitos:** O dispositivo que guarda a conta ou um backup seguro da sua chave privada.

**Antes de agir:** O White Noise não pode redefinir nem recuperar sua chave privada, então mantenha seu backup seguro. Sua chave restaura apenas a sua identidade. O histórico de mensagens e o estado de criptografia dos grupos ficam no dispositivo que os guarda, e reinstalar o app ou limpar os dados dele exclui as conversas armazenadas nesse dispositivo.

Para um backup criptografado de identidade do Android, do iOS ou do macOS, siga primeiro [Importação de backup criptografado](/docs/settings/identity#encrypted-backup-import). Para o acesso ao cofre do Windows e do Linux e os limites de backup, use [Fazer backup e recuperar sua conta](/docs/using/recovery/linux) antes de alterar ou remover qualquer arquivo.

## Diagnosticar

1. Comece no dispositivo que já tem a conta. Se o app abrir, mas se comportar de forma estranha, reinicie-o e siga as instruções em [Conexão](/docs/troubleshooting/connection) antes de mudar qualquer outra coisa.
2. Mantenha a instalação existente. Os dados das conversas ficam no dispositivo, então trate a reinstalação ou a exclusão dos dados do app como último recurso.
3. Está mudando para um dispositivo novo? No Android, vincule o novo dispositivo a partir de um que você já usa para entrar em conversas compatíveis e trazer mensagens anteriores (veja [Dispositivos vinculados](/docs/using/devices/android)), ou restaure um [Backup do histórico](/docs/settings/android#history-backups). No iOS, vincule o novo dispositivo a um que já tenha o perfil para que as conversas com dispositivos vinculados ativados apareçam nele (veja [Dispositivos](/docs/settings/ios#devices) e [Dispositivos vinculados em uma conversa](/docs/using/groups/ios#linked-devices-in-a-chat)). No macOS, veja [Vincular este Mac a outro dispositivo](/docs/using/recovery/macos#link-this-mac-to-another-device). No Windows e no Linux, a vinculação de dispositivos está disponível para conversas compatíveis (não testada para estes guias; veja [Vincular outro dispositivo](/docs/using/recovery/linux#link-another-device)). Em plataformas ou conversas sem vinculação de dispositivos, importar sua chave privada mantém a mesma identidade, mas as conversas anteriores e o estado de criptografia delas ficam no dispositivo antigo e você recomeça do zero.
4. Se houver suspeita de roubo do dispositivo ou da chave, trate a identidade como comprometida e avise seus contatos por outro canal de confiança. As mensagens já armazenadas no dispositivo roubado continuam lá, porque a criptografia não consegue apagá-las.
5. Compartilhe apenas sua chave pública (`npub`). Mantenha sua chave privada fora de chats e de pedidos de suporte, e também fora de prompts de agentes.

## Resultado esperado

A conta abre com a mesma chave pública. Em uma instalação nova, seus contatos podem precisar convidar você de novo para as conversas.

## Escalonamento

Se a conta ainda não carregar, anote a versão do app e a plataforma. Copie também o texto exato do erro e siga [Informar um problema](/docs/troubleshooting/report-problem). Antes de compartilhar capturas de tela, remova chaves e nomes de contatos. Remova também o conteúdo das mensagens.
