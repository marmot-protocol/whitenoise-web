# Telefonunuzdan ajanınıza mesaj gönderin

## Başlarken

Masanızdan uzaktayken, bir görevi başlattığınız White Noise sohbetini açın ve işin nasıl gittiğini sorun. Ajan, bilgisayarınızda kurduğunuz araçlar ve hesaplarla çalışır. Siz önerilen değişiklikleri inceleyip onayladıktan sonra ajan bağlayıcıyı kurabilir.

Telefonunuzda White Noise, Mac veya Linux bilgisayarınızda çalışan bir ajan çalışma ortamı ve White Noise hesabınızın açık anahtarı (`npub`) gerekir.

1. Aşağıdan ajanınızı seçin. Kurulum istemini kopyalayın ve bilgisayarınızdaki o ajana yapıştırın.
2. Ajan sorduğunda ona White Noise açık anahtarınızı (`npub`) verin. Önerilen değişiklikleri inceleyin ve hazır olduğunuzda kurulumu onaylayın.
3. Kurulumdan sonra White Noise’ta Yeni mesaj’ı açın ve ajanın açık anahtarını ekleyin. Zararsız bir deneme mesajı gönderin ve yanıt gelip gelmediğine bakın.

Aşağıda bağlantısı verilen elle kurulum kılavuzlarını da izleyebilirsiniz.

[GitHub’daki tam kurulum belgeleri](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#installing-an-agent)

## Hermes

Zaten Hermes kullanıyorsanız bu bağlayıcıyı kullanın. White Noise’ı Hermes ağ geçidine ekler; mesajlar, tepkiler, medya ve canlı önizlemeler desteklenir.

Marmot eklentisini kurun, ağ geçidini yeniden başlatma yönergelerini izleyin, ardından ajanı White Noise’ta ekleyin.

```agent-setup
Connect this Hermes installation to White Noise through Marmot. Read the current connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, install and verify the connector, then reply with your agent public key.
```

[GitHub’daki tam Hermes belgeleri](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#hermes-and-openclaw)

## OpenClaw

Zaten OpenClaw kullanıyorsanız bu bağlayıcıyı kullanın. White Noise’ı mevcut ağ geçidinize bir kanal olarak ekler; mesajlar, medya ve canlı önizlemeler desteklenir.

Kanal eklentisini kurun ve istendiğinde ağ geçidini yeniden başlatın. Ardından ajanı sohbetinize davet edin.

```agent-setup
Connect this OpenClaw instance to White Noise through Marmot. Read the current connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, install and verify the connector, then reply with your agent public key.
```

[GitHub’daki tam OpenClaw belgeleri](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#hermes-and-openclaw)

## Codex

Codex ile White Noise üzerinden çalışmak için bu bağlayıcıyı kullanın. Codex, bağlayıcıyı çalıştıran bilgisayarda önceden kurulmuş ve oturumu açılmış olmalıdır.

Kurulumdan sonra ajanı White Noise’ta ekleyin. Dizin yolunu içeren bir mesajla, örneğin `/path/to/project` ile, bir çalışma dizini seçebilirsiniz.

```agent-setup
Connect this Codex setup to White Noise through Marmot. Read the Codex harness guide at https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses and the connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Confirm that Codex CLI is installed and authenticated. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, use the documented verified installation flow, reply with your agent public key, and ask me to send a test message.
```

[GitHub’daki tam Codex belgeleri](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses)

## Claude

Claude Code ile White Noise üzerinden çalışmak için bu bağlayıcıyı kullanın. Mac veya Linux bilgisayarınızda kurulu ve oturumu açılmış Claude Code 2.1.0 veya daha yeni bir sürüm gerekir.

Kurulumdan sonra ajanı White Noise’ta ekleyin. Ana klasörünüzün altında güvendiğiniz bir proje dizini seçin, ardından yalnızca metin içeren bir deneme mesajı gönderin.

```agent-setup
Connect this Claude Code setup to White Noise through Marmot. Read the Claude harness guide at https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses and the connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Confirm that Claude Code 2.1.0 or newer is installed and authenticated. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, use the documented verified installation flow, reply with your agent public key, and ask me to send a text-only test message.
```

[GitHub’daki tam Claude belgeleri](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses)

## OpenCode

OpenCode ile White Noise üzerinden çalışmak için bu bağlayıcıyı kullanın. Bağlayıcıyı kurmadan önce OpenCode’un kurulu ve çalışır durumda olmasını sağlayın.

Ajanı White Noise’ta ekleyin ve çalışmasını istediğiniz proje dizinini seçin.

```agent-setup
Connect this OpenCode setup to White Noise through Marmot. Read the current connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, install and verify the connector, then reply with your agent public key.
```

[GitHub’daki tam OpenCode belgeleri](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses)

## Pi

Pi ile White Noise üzerinden çalışmak için bu bağlayıcıyı kullanın. Pi, bağlayıcıyı çalıştıran bilgisayarda önceden kurulmuş ve oturumu açılmış olmalıdır.

Kurulum tamamlanınca ajanı White Noise’ta ekleyin ve yetkilendirdiğiniz hesaptan bir deneme mesajı gönderin.

```agent-setup
Connect this Pi setup to White Noise through Marmot. Read the Pi harness guide at https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses and the connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Confirm that Pi is installed and authenticated. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, use the documented verified installation flow, reply with your agent public key, and ask me to send a test message.
```

[GitHub’daki tam Pi belgeleri](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses)

## Goose

Goose ile White Noise üzerinden çalışmak için bu bağlayıcıyı kullanın. Bağlayıcıyı çalıştıran bilgisayarda kurulu ve bir model sağlayıcısıyla yapılandırılmış Goose CLI 1.53.0 veya daha yeni bir sürüm gerekir.

Kurulum tamamlanınca ajanı White Noise’ta ekleyin ve yetkilendirdiğiniz hesaptan bir deneme mesajı gönderin.

```agent-setup
Connect this Goose setup to White Noise through Marmot. Read the Goose harness guide at https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses and the connector guide at https://raw.githubusercontent.com/marmot-protocol/marmot-agents/canary/INSTALL.md. Explain how the connector works and what installation will change. Confirm that Goose CLI 1.53.0 or newer is installed and configured with a provider. Ask me for my White Noise public key (npub), then propose setup for that account. Ask for my approval before making changes. After approval, use the documented verified installation flow, reply with your agent public key, and ask me to send a test message.
```

[GitHub’daki tam Goose belgeleri](https://github.com/marmot-protocol/marmot-agents/blob/canary/README.md#supported-harnesses)
