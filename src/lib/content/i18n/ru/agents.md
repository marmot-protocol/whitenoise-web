# Пишите своему агенту с телефона

## Начало работы

Когда вы вдали от компьютера, откройте в White Noise чат, в котором вы поставили задачу, и спросите, как идут дела. Агент работает с инструментами и учётными записями, которые вы настроили на своём компьютере. Он может установить коннектор после того, как вы проверите и одобрите предложенные изменения.

Вам понадобятся White Noise на телефоне, рабочая среда выполнения агента на компьютере Mac или Linux и публичный ключ вашей учётной записи White Noise (`npub`).

1. Выберите своего агента ниже. Скопируйте запрос для настройки и вставьте его в чат с этим агентом на своём компьютере.
2. Когда агент попросит, назовите ему свой публичный ключ White Noise (`npub`). Проверьте предложенные изменения и одобрите установку, когда будете готовы.
3. После настройки откройте в White Noise «Новое сообщение» и добавьте публичный ключ агента. Отправьте безобидное тестовое сообщение и проверьте, пришёл ли ответ.

Можно также воспользоваться руководствами по ручной настройке, ссылки на которые приведены ниже.

[Полная документация по настройке на GitHub](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#installing-an-agent)

## Hermes

Используйте этот коннектор, если Hermes у вас уже работает. Он добавляет White Noise в шлюз Hermes и поддерживает сообщения, реакции, медиафайлы и живой предпросмотр.

Установите плагин Marmot, выполните инструкции по перезапуску шлюза, затем добавьте агента в White Noise.

```agent-setup
Connect this Hermes installation to White Noise through Marmot. Read the current connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, install and verify the connector, then reply with your agent public key.
```

[Полная документация по Hermes на GitHub](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#hermes-and-openclaw)

## OpenClaw

Используйте этот коннектор, если OpenClaw у вас уже работает. Он добавляет White Noise как канал в ваш существующий шлюз и поддерживает сообщения, медиафайлы и живой предпросмотр.

Установите плагин канала и перезапустите шлюз, когда появится запрос. Затем пригласите агента в свой чат.

```agent-setup
Connect this OpenClaw instance to White Noise through Marmot. Read the current connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, install and verify the connector, then reply with your agent public key.
```

[Полная документация по OpenClaw на GitHub](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#hermes-and-openclaw)

## Codex

Используйте этот коннектор, чтобы работать с Codex через White Noise. Codex должен быть уже установлен, и вход в него должен быть выполнен на компьютере, где работает коннектор.

После настройки добавьте агента в White Noise. Рабочий каталог можно выбрать, отправив сообщение с путём к нему, например `/path/to/project`.

```agent-setup
Connect this Codex setup to White Noise through Marmot. Read the Codex harness guide at https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses and the connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Confirm that Codex CLI is installed and authenticated. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, use the documented verified installation flow, reply with your agent public key, and ask me to send a test message.
```

[Полная документация по Codex на GitHub](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses)

## Claude

Используйте этот коннектор, чтобы работать с Claude Code через White Noise. Вам понадобится Claude Code версии 2.1.0 или новее, установленный на вашем компьютере Mac или Linux, с выполненным входом.

После настройки добавьте агента в White Noise. Выберите доверенный каталог проекта в своей домашней папке, затем отправьте тестовое сообщение, содержащее только текст.

```agent-setup
Connect this Claude Code setup to White Noise through Marmot. Read the Claude harness guide at https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses and the connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Confirm that Claude Code 2.1.0 or newer is installed and authenticated. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, use the documented verified installation flow, reply with your agent public key, and ask me to send a text-only test message.
```

[Полная документация по Claude на GitHub](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses)

## OpenCode

Используйте этот коннектор, чтобы работать с OpenCode через White Noise. Перед установкой коннектора установите OpenCode и убедитесь, что он работает.

Добавьте агента в White Noise и выберите каталог проекта, в котором он должен работать.

```agent-setup
Connect this OpenCode setup to White Noise through Marmot. Read the current connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, install and verify the connector, then reply with your agent public key.
```

[Полная документация по OpenCode на GitHub](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses)

## Pi

Используйте этот коннектор, чтобы работать с Pi через White Noise. Pi должен быть уже установлен, и вход в него должен быть выполнен на компьютере, где работает коннектор.

Когда настройка завершится, добавьте агента в White Noise и отправьте тестовое сообщение из учётной записи, которой вы дали доступ.

```agent-setup
Connect this Pi setup to White Noise through Marmot. Read the Pi harness guide at https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses and the connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Confirm that Pi is installed and authenticated. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, use the documented verified installation flow, reply with your agent public key, and ask me to send a test message.
```

[Полная документация по Pi на GitHub](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses)

## Goose

Используйте этот коннектор, чтобы работать с Goose через White Noise. Вам понадобится Goose CLI версии 1.53.0 или новее, установленный и настроенный с поставщиком моделей на компьютере, где работает коннектор.

Когда настройка завершится, добавьте агента в White Noise и отправьте тестовое сообщение из учётной записи, которой вы дали доступ.

```agent-setup
Connect this Goose setup to White Noise through Marmot. Read the Goose harness guide at https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses and the connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Confirm that Goose CLI 1.53.0 or newer is installed and configured with a provider. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, use the documented verified installation flow, reply with your agent public key, and ask me to send a test message.
```

[Полная документация по Goose на GitHub](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses)
