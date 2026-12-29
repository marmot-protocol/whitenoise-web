# Escribe a tu agente desde el móvil

## Primeros pasos

Cuando estés lejos del escritorio, abre la conversación de White Noise en la que iniciaste una tarea y pregunta cómo va. El agente se ejecuta con las herramientas y cuentas que configuraste en tu computadora. Puede instalar el conector después de que revises y apruebes los cambios propuestos.

Necesitarás White Noise en tu móvil, un entorno de ejecución del agente que funcione en tu computadora Mac o Linux, y la clave pública (`npub`) de tu cuenta de White Noise.

1. Elige tu agente más abajo. Copia su prompt de configuración y pégalo en ese agente en tu computadora.
2. Cuando te la pida, dale al agente tu clave pública de White Noise (`npub`). Revisa los cambios propuestos y aprueba la instalación cuando estés listo.
3. Una vez terminada la configuración, abre Nuevo mensaje en White Noise y añade la clave pública del agente. Envía un mensaje de prueba inofensivo y comprueba si responde.

También puedes seguir las guías de configuración manual enlazadas más abajo.

[Documentación completa de configuración en GitHub](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#installing-an-agent)

## Hermes

Usa este conector si ya ejecutas Hermes. Añade White Noise a la puerta de enlace (gateway) de Hermes, con compatibilidad con mensajes, reacciones, archivos multimedia y vistas previas en vivo.

Instala el plugin de Marmot, sigue las instrucciones para reiniciar la puerta de enlace y después añade el agente en White Noise.

```agent-setup
Connect this Hermes installation to White Noise through Marmot. Read the current connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, install and verify the connector, then reply with your agent public key.
```

[Documentación completa de Hermes en GitHub](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#hermes-and-openclaw)

## OpenClaw

Usa este conector si ya ejecutas OpenClaw. Añade White Noise como canal en tu puerta de enlace existente, con compatibilidad con mensajes, archivos multimedia y vistas previas en vivo.

Instala el plugin del canal y reinicia la puerta de enlace cuando se te indique. Después invita al agente a tu conversación.

```agent-setup
Connect this OpenClaw instance to White Noise through Marmot. Read the current connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, install and verify the connector, then reply with your agent public key.
```

[Documentación completa de OpenClaw en GitHub](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#hermes-and-openclaw)

## Codex

Usa este conector para trabajar con Codex a través de White Noise. Codex ya debe estar instalado y con la sesión iniciada en la computadora que ejecuta el conector.

Después de la configuración, añade el agente en White Noise. Puedes elegir un directorio de trabajo con un mensaje que contenga su ruta, como `/path/to/project`.

```agent-setup
Connect this Codex setup to White Noise through Marmot. Read the Codex harness guide at https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses and the connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Confirm that Codex CLI is installed and authenticated. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, use the documented verified installation flow, reply with your agent public key, and ask me to send a test message.
```

[Documentación completa de Codex en GitHub](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses)

## Claude

Usa este conector para trabajar con Claude Code a través de White Noise. Necesitarás Claude Code 2.1.0 o posterior, instalado y con la sesión iniciada en tu computadora Mac o Linux.

Después de la configuración, añade el agente en White Noise. Elige un directorio de proyecto de confianza dentro de tu carpeta personal y envía un mensaje de prueba solo de texto.

```agent-setup
Connect this Claude Code setup to White Noise through Marmot. Read the Claude harness guide at https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses and the connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Confirm that Claude Code 2.1.0 or newer is installed and authenticated. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, use the documented verified installation flow, reply with your agent public key, and ask me to send a text-only test message.
```

[Documentación completa de Claude en GitHub](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses)

## OpenCode

Usa este conector para trabajar con OpenCode a través de White Noise. Instala OpenCode y comprueba que funciona antes de instalar el conector.

Añade el agente en White Noise y elige el directorio del proyecto en el que quieres que trabaje.

```agent-setup
Connect this OpenCode setup to White Noise through Marmot. Read the current connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, install and verify the connector, then reply with your agent public key.
```

[Documentación completa de OpenCode en GitHub](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses)

## Pi

Usa este conector para trabajar con Pi a través de White Noise. Pi ya debe estar instalado y con la sesión iniciada en la computadora que ejecuta el conector.

Cuando termine la configuración, añade el agente en White Noise y envía un mensaje de prueba desde la cuenta que autorizaste.

```agent-setup
Connect this Pi setup to White Noise through Marmot. Read the Pi harness guide at https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses and the connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Confirm that Pi is installed and authenticated. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, use the documented verified installation flow, reply with your agent public key, and ask me to send a test message.
```

[Documentación completa de Pi en GitHub](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses)

## Goose

Usa este conector para trabajar con Goose a través de White Noise. Necesitarás Goose CLI 1.53.0 o posterior, instalado y configurado con un proveedor de modelos en la computadora que ejecuta el conector.

Cuando termine la configuración, añade el agente en White Noise y envía un mensaje de prueba desde la cuenta que autorizaste.

```agent-setup
Connect this Goose setup to White Noise through Marmot. Read the Goose harness guide at https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses and the connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Confirm that Goose CLI 1.53.0 or newer is installed and configured with a provider. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, use the documented verified installation flow, reply with your agent public key, and ask me to send a test message.
```

[Documentación completa de Goose en GitHub](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses)
