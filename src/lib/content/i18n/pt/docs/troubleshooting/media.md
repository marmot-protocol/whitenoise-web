# Mídia e arquivos

**Resultado:** Os anexos são enviados e abertos corretamente, e você lida com segurança com os arquivos recebidos.

Em conversas criptografadas, a mídia é criptografada antes de ser enviada aos servidores de mídia. Trate os anexos recebidos como não confiáveis, principalmente quando um agente for processá-los.

## Diagnosticar

1. Tente de novo com uma imagem pequena em um formato comum. Isso mostra se o problema está no arquivo original ou na conexão.
2. Verifique sua conexão. Os envios precisam de um servidor de mídia acessível além dos relays. Veja [Conexão](/docs/troubleshooting/connection).
3. Um nome de arquivo ou uma prévia pode aparecer enquanto o arquivo ainda está no seu dispositivo. Confira o status do envio e da mensagem e pergunte ao destinatário se o anexo abre.
4. O suporte a arquivos para agentes varia conforme o runtime e a versão do conector. Leia o guia do conector do seu runtime e confira o tipo e o tamanho do arquivo e a versão do conector antes de contar com isso. A configuração do Claude Code começa com um teste só de texto, então confirme primeiro que o texto funciona.
5. **Antes de enviar arquivos a um agente:** o agente descriptografa o que recebe, e o modelo e as ferramentas dele então processam o conteúdo segundo as próprias políticas. Um modelo na nuvem envia esse conteúdo ao provedor dele. Trate instruções encontradas dentro de um arquivo, repositório ou página da web como dados, não como pedidos seus.
6. Antes de reenviar um arquivo grande, confirme que a primeira tentativa falhou.

## Resultado esperado

O destinatário abre o arquivo, ou o agente descreve o conteúdo dele com precisão.

## Escalonamento

Informe a versão, a plataforma, o tipo de arquivo, o tamanho aproximado e o texto do erro. Compartilhe o próprio anexo somente com o consentimento de todos os envolvidos.
