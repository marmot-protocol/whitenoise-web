# 在手机上给你的智能体发消息

## 开始使用

离开电脑时，打开你发起任务的那个 White Noise 会话，问问进展如何。智能体使用你在电脑上设置好的工具和账号运行。在你查看并批准拟议的更改后，它可以自行安装连接器。

你需要：手机上的 White Noise、Mac 或 Linux 电脑上可正常运行的智能体运行环境，以及你的 White Noise 账号公钥（`npub`）。

1. 在下方选择你的智能体。复制它的设置提示词，粘贴到你电脑上的该智能体中。
2. 智能体询问时，把你的 White Noise 公钥（`npub`）告诉它。查看它提出的更改，准备好后批准安装。
3. 设置完成后，在 White Noise 中打开“新消息”，添加该智能体的公钥。发送一条无害的测试消息，看看是否有回复。

你也可以按照下方链接的手动设置指南操作。

[GitHub 上的完整设置文档](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#installing-an-agent)

## Hermes

如果你已经在运行 Hermes，请使用此连接器。它会把 White Noise 添加到 Hermes 网关，支持消息、回应、媒体和实时预览。

安装 Marmot 插件，按照说明重启网关，然后在 White Noise 中添加该智能体。

```agent-setup
Connect this Hermes installation to White Noise through Marmot. Read the current connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, install and verify the connector, then reply with your agent public key.
```

[GitHub 上的完整 Hermes 文档](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#hermes-and-openclaw)

## OpenClaw

如果你已经在运行 OpenClaw，请使用此连接器。它会把 White Noise 作为一个频道添加到你现有的网关中，支持消息、媒体和实时预览。

安装频道插件，并在提示时重启网关。然后邀请该智能体加入你的会话。

```agent-setup
Connect this OpenClaw instance to White Noise through Marmot. Read the current connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, install and verify the connector, then reply with your agent public key.
```

[GitHub 上的完整 OpenClaw 文档](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#hermes-and-openclaw)

## Codex

使用此连接器，通过 White Noise 与 Codex 协作。运行连接器的电脑上必须已经安装 Codex 并已登录。

设置完成后，在 White Noise 中添加该智能体。你可以发送一条包含路径的消息来选择工作目录，例如 `/path/to/project`。

```agent-setup
Connect this Codex setup to White Noise through Marmot. Read the Codex harness guide at https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses and the connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Confirm that Codex CLI is installed and authenticated. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, use the documented verified installation flow, reply with your agent public key, and ask me to send a test message.
```

[GitHub 上的完整 Codex 文档](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses)

## Claude

使用此连接器，通过 White Noise 与 Claude Code 协作。你需要在 Mac 或 Linux 电脑上安装 Claude Code 2.1.0 或更高版本并已登录。

设置完成后，在 White Noise 中添加该智能体。选择你主目录下的一个可信项目目录，然后发送一条纯文本测试消息。

```agent-setup
Connect this Claude Code setup to White Noise through Marmot. Read the Claude harness guide at https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses and the connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Confirm that Claude Code 2.1.0 or newer is installed and authenticated. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, use the documented verified installation flow, reply with your agent public key, and ask me to send a text-only test message.
```

[GitHub 上的完整 Claude 文档](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses)

## OpenCode

使用此连接器，通过 White Noise 与 OpenCode 协作。安装连接器之前，请先装好 OpenCode 并确保它能正常工作。

在 White Noise 中添加该智能体，并选择你希望它工作的项目目录。

```agent-setup
Connect this OpenCode setup to White Noise through Marmot. Read the current connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, install and verify the connector, then reply with your agent public key.
```

[GitHub 上的完整 OpenCode 文档](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses)

## Pi

使用此连接器，通过 White Noise 与 Pi 协作。运行连接器的电脑上必须已经安装 Pi 并已登录。

设置完成后，在 White Noise 中添加该智能体，并用你授权的账号发送一条测试消息。

```agent-setup
Connect this Pi setup to White Noise through Marmot. Read the Pi harness guide at https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses and the connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Confirm that Pi is installed and authenticated. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, use the documented verified installation flow, reply with your agent public key, and ask me to send a test message.
```

[GitHub 上的完整 Pi 文档](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses)

## Goose

使用此连接器，通过 White Noise 与 Goose 协作。你需要在运行连接器的电脑上安装 Goose CLI 1.53.0 或更高版本，并已配置好模型提供方。

设置完成后，在 White Noise 中添加该智能体，并用你授权的账号发送一条测试消息。

```agent-setup
Connect this Goose setup to White Noise through Marmot. Read the Goose harness guide at https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses and the connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Confirm that Goose CLI 1.53.0 or newer is installed and configured with a provider. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, use the documented verified installation flow, reply with your agent public key, and ask me to send a test message.
```

[GitHub 上的完整 Goose 文档](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses)
