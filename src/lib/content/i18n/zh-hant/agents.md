# 在手機上傳訊息給你的代理程式

## 開始使用

離開電腦時，打開你開始任務的那個 White Noise 對話，詢問進度如何。代理程式會用你在電腦上設定好的工具和帳號執行。在你檢視並核准建議的變更後，它可以自行安裝連接器。

你需要：手機上的 White Noise、Mac 或 Linux 電腦上可正常運作的代理程式執行環境，以及你的 White Noise 帳號公開金鑰（`npub`）。

1. 在下方選擇你的代理程式。複製它的設定提示詞，貼到你電腦上的該代理程式中。
2. 代理程式詢問時，把你的 White Noise 公開金鑰（`npub`）告訴它。檢視它提出的變更，準備好後核准安裝。
3. 設定完成後，在 White Noise 中開啟「新訊息」，新增該代理程式的公開金鑰。傳送一則無害的測試訊息，看看是否有回覆。

你也可以依照下方連結的手動設定指南操作。

[GitHub 上的完整設定文件](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#installing-an-agent)

## Hermes

如果你已經在執行 Hermes，請使用此連接器。它會把 White Noise 加入 Hermes 閘道，支援訊息、回應、媒體和即時預覽。

安裝 Marmot 外掛程式，依照說明重新啟動閘道，然後在 White Noise 中新增該代理程式。

```agent-setup
Connect this Hermes installation to White Noise through Marmot. Read the current connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, install and verify the connector, then reply with your agent public key.
```

[GitHub 上的完整 Hermes 文件](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#hermes-and-openclaw)

## OpenClaw

如果你已經在執行 OpenClaw，請使用此連接器。它會把 White Noise 作為一個頻道加入你現有的閘道，支援訊息、媒體和即時預覽。

安裝頻道外掛程式，並在提示時重新啟動閘道。然後邀請該代理程式加入你的對話。

```agent-setup
Connect this OpenClaw instance to White Noise through Marmot. Read the current connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, install and verify the connector, then reply with your agent public key.
```

[GitHub 上的完整 OpenClaw 文件](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#hermes-and-openclaw)

## Codex

使用此連接器，透過 White Noise 與 Codex 協作。執行連接器的電腦上必須已安裝 Codex 並已登入。

設定完成後，在 White Noise 中新增該代理程式。你可以傳送一則包含路徑的訊息來選擇工作目錄，例如 `/path/to/project`。

```agent-setup
Connect this Codex setup to White Noise through Marmot. Read the Codex harness guide at https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses and the connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Confirm that Codex CLI is installed and authenticated. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, use the documented verified installation flow, reply with your agent public key, and ask me to send a test message.
```

[GitHub 上的完整 Codex 文件](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses)

## Claude

使用此連接器，透過 White Noise 與 Claude Code 協作。你需要在 Mac 或 Linux 電腦上安裝 Claude Code 2.1.0 或更新版本並已登入。

設定完成後，在 White Noise 中新增該代理程式。選擇你家目錄下的一個受信任專案目錄，然後傳送一則純文字測試訊息。

```agent-setup
Connect this Claude Code setup to White Noise through Marmot. Read the Claude harness guide at https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses and the connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Confirm that Claude Code 2.1.0 or newer is installed and authenticated. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, use the documented verified installation flow, reply with your agent public key, and ask me to send a text-only test message.
```

[GitHub 上的完整 Claude 文件](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses)

## OpenCode

使用此連接器，透過 White Noise 與 OpenCode 協作。安裝連接器之前，請先裝好 OpenCode 並確認它能正常運作。

在 White Noise 中新增該代理程式，並選擇你希望它工作的專案目錄。

```agent-setup
Connect this OpenCode setup to White Noise through Marmot. Read the current connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, install and verify the connector, then reply with your agent public key.
```

[GitHub 上的完整 OpenCode 文件](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses)

## Pi

使用此連接器，透過 White Noise 與 Pi 協作。執行連接器的電腦上必須已安裝 Pi 並已登入。

設定完成後，在 White Noise 中新增該代理程式，並用你授權的帳號傳送一則測試訊息。

```agent-setup
Connect this Pi setup to White Noise through Marmot. Read the Pi harness guide at https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses and the connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Confirm that Pi is installed and authenticated. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, use the documented verified installation flow, reply with your agent public key, and ask me to send a test message.
```

[GitHub 上的完整 Pi 文件](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses)

## Goose

使用此連接器，透過 White Noise 與 Goose 協作。你需要在執行連接器的電腦上安裝 Goose CLI 1.53.0 或更新版本，並已設定好模型供應商。

設定完成後，在 White Noise 中新增該代理程式，並用你授權的帳號傳送一則測試訊息。

```agent-setup
Connect this Goose setup to White Noise through Marmot. Read the Goose harness guide at https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses and the connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Confirm that Goose CLI 1.53.0 or newer is installed and configured with a provider. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, use the documented verified installation flow, reply with your agent public key, and ask me to send a test message.
```

[GitHub 上的完整 Goose 文件](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses)
