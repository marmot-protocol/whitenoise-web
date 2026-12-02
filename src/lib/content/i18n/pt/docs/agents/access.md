# Acesso do agente

Um conector permite que um agente no seu Mac ou computador Linux leia as mensagens do White Noise e responda a elas. Planeje o acesso dele antes de aprovar a instalação.

**O que a criptografia cobre.** As mensagens são criptografadas entre o White Noise e o conector, então os relays não conseguem lê-las. Em seguida, o conector descriptografa cada mensagem que recebe. A partir desse ponto, o ambiente do seu agente, o provedor do modelo, as ferramentas e as configurações de registro tratam o conteúdo segundo as próprias políticas. Um modelo na nuvem continua sendo um modelo na nuvem quando você o acessa pelo White Noise. Só um modelo rodando no seu próprio computador mantém a inferência local.

## Pré-requisitos

- White Noise no celular e a chave pública (`npub`) da sua conta
- Um ambiente de agente funcionando, com login feito, em um Mac ou computador Linux. O suporte ao Windows não está confirmado.

## Defina o acesso

1. No prompt de configuração, informe apenas a chave pública `npub` de cada conta que deve poder enviar mensagens ao agente. Mantenha essa lista a mais curta possível.
2. Leia o plano de instalação que o agente propõe. Confira quais arquivos, diretórios, contas e ferramentas ele poderá usar e em qual host ele roda.
3. Aprove somente quando esse escopo corresponder ao que você quer que o agente faça.
4. Trate anexos recebidos, arquivos de repositório e páginas da web como dados não confiáveis. As instruções dentro deles podem tentar direcionar o agente.
5. A partir de uma conta autorizada, envie uma mensagem de teste inofensiva.

## Resultado esperado

O agente responde à conta autorizada, e o escopo das ferramentas dele corresponde ao que você aprovou. O guia do conector descreve como configurar os remetentes permitidos.

## Se o acesso parecer errado

Pare o conector antes de enviar pedidos sensíveis e depois revise a configuração com o guia do ambiente. Veja [Pare um agente](/docs/agents/stop).
