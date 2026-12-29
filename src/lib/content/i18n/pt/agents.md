# Converse com seu agente pelo celular

## Primeiros passos

Longe do computador, abra a conversa do White Noise em que você iniciou uma tarefa e pergunte como ela está indo. O agente roda com as ferramentas e contas que você configurou no seu computador. Ele pode instalar o conector depois que você revisar e aprovar as alterações propostas.

Você vai precisar do White Noise no celular, de um ambiente de agente funcionando no seu Mac ou computador Linux e da chave pública (`npub`) da sua conta do White Noise.

1. Escolha seu agente abaixo. Copie o prompt de configuração dele e cole no agente, no seu computador.
2. Informe ao agente a sua chave pública do White Noise (`npub`) quando ele pedir. Revise as alterações propostas e aprove a instalação quando estiver pronto.
3. Depois da configuração, abra Nova mensagem no White Noise e adicione a chave pública do agente. Envie uma mensagem de teste inofensiva e veja se há resposta.

Você também pode seguir os guias de configuração manual indicados abaixo.

[Documentação completa de configuração no GitHub](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#installing-an-agent)

## Hermes

Use este conector se você já usa o Hermes. Ele adiciona o White Noise ao gateway do Hermes, com suporte a mensagens, reações, mídia e prévias ao vivo.

Instale o plugin do Marmot, siga as instruções para reiniciar o gateway e depois adicione o agente no White Noise.

```agent-setup
Connect this Hermes installation to White Noise through Marmot. Read the current connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, install and verify the connector, then reply with your agent public key.
```

[Documentação completa do Hermes no GitHub](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#hermes-and-openclaw)

## OpenClaw

Use este conector se você já usa o OpenClaw. Ele adiciona o White Noise como um canal no seu gateway existente, com suporte a mensagens, mídia e prévias ao vivo.

Instale o plugin de canal e reinicie o gateway quando for solicitado. Depois, convide o agente para a sua conversa.

```agent-setup
Connect this OpenClaw instance to White Noise through Marmot. Read the current connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, install and verify the connector, then reply with your agent public key.
```

[Documentação completa do OpenClaw no GitHub](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#hermes-and-openclaw)

## Codex

Use este conector para trabalhar com o Codex pelo White Noise. O Codex já precisa estar instalado e com login feito no computador que executa o conector.

Depois da configuração, adicione o agente no White Noise. Você pode escolher um diretório de trabalho enviando uma mensagem com o caminho dele, como `/path/to/project`.

```agent-setup
Connect this Codex setup to White Noise through Marmot. Read the Codex harness guide at https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses and the connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Confirm that Codex CLI is installed and authenticated. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, use the documented verified installation flow, reply with your agent public key, and ask me to send a test message.
```

[Documentação completa do Codex no GitHub](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses)

## Claude

Use este conector para trabalhar com o Claude Code pelo White Noise. Você vai precisar do Claude Code 2.1.0 ou mais recente, instalado e com login feito no seu Mac ou computador Linux.

Depois da configuração, adicione o agente no White Noise. Escolha um diretório de projeto confiável dentro da sua pasta pessoal e envie uma mensagem de teste somente com texto.

```agent-setup
Connect this Claude Code setup to White Noise through Marmot. Read the Claude harness guide at https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses and the connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Confirm that Claude Code 2.1.0 or newer is installed and authenticated. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, use the documented verified installation flow, reply with your agent public key, and ask me to send a text-only test message.
```

[Documentação completa do Claude no GitHub](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses)

## OpenCode

Use este conector para trabalhar com o OpenCode pelo White Noise. Deixe o OpenCode instalado e funcionando antes de instalar o conector.

Adicione o agente no White Noise e escolha o diretório do projeto em que ele deve trabalhar.

```agent-setup
Connect this OpenCode setup to White Noise through Marmot. Read the current connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, install and verify the connector, then reply with your agent public key.
```

[Documentação completa do OpenCode no GitHub](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses)

## Pi

Use este conector para trabalhar com o Pi pelo White Noise. O Pi já precisa estar instalado e com login feito no computador que executa o conector.

Quando a configuração terminar, adicione o agente no White Noise e envie uma mensagem de teste a partir da conta que você autorizou.

```agent-setup
Connect this Pi setup to White Noise through Marmot. Read the Pi harness guide at https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses and the connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Confirm that Pi is installed and authenticated. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, use the documented verified installation flow, reply with your agent public key, and ask me to send a test message.
```

[Documentação completa do Pi no GitHub](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses)

## Goose

Use este conector para trabalhar com o Goose pelo White Noise. Você vai precisar do Goose CLI 1.53.0 ou mais recente, instalado e configurado com um provedor de modelo no computador que executa o conector.

Quando a configuração terminar, adicione o agente no White Noise e envie uma mensagem de teste a partir da conta que você autorizou.

```agent-setup
Connect this Goose setup to White Noise through Marmot. Read the Goose harness guide at https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses and the connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Confirm that Goose CLI 1.53.0 or newer is installed and configured with a provider. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, use the documented verified installation flow, reply with your agent public key, and ask me to send a test message.
```

[Documentação completa do Goose no GitHub](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses)
