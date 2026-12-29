# 发送消息

你和你的朋友都需要使用 White Noise 或其他兼容的 Marmot 客户端，并确保各自的账号已连接、邀请密钥已发布。Nostr 公钥以 `npub` 开头，用于标识对方；仅有 Nostr 个人资料，并不表示对方已准备好接收加密聊天邀请。

文字说明依据 `v2026.11.27-build.2` 版本（参见[兼容性](/docs/compatibility#linux-and-windows)），适用于 Windows 和 Linux。截图取自 Linux 应用的 `v2026.10.6-build.1` 版本，使用模拟的离线数据。跨客户端消息传递及完整恢复尚未验证。

## 检查你的设置

开始第一次聊天前，Chats 会显示简短的核对清单。先检查 **Connect to relays** 和 **Publish your key package**。用 **Check now** 重试连接中继器，用 **Check for a key package** 查找已有的密钥包。如果还没有发布，请选择 **Publish**。完成后，该行会显示 **Key package published**。

如果你的账号使用远程签名器，请保持它处于打开状态，并在其中批准请求。即使已连接中继器，签名器断开也可能延迟操作。

<a id="start-with-a-nostr-address-instead"></a>

## 开始私聊

1. 在 Chats 或核对清单中选择 **New chat**。
2. 在 **Search by name or Nostr address, or paste a public key...** 中，输入联系人的姓名或 `name@example.com` 这类 Nostr 地址，也可粘贴对方的 `npub`。
3. 选择你的朋友。粘贴公钥或找到地址后，会显示 **Start chat**。如果你们已有聊天，则会显示 **Open chat**。White Noise 会创建并打开对话。

如果搜索显示 **This key has a typo.**，请逐一对照原公钥的字符。也可以打开朋友的联系人页面，选择 **Start chat**。有关保存联系人的方法，请参阅[联系人](/docs/using/contacts/linux)。

在使用公钥开始聊天前，请通过可信渠道核实公钥。任何人都可以用你熟悉的姓名和照片发布个人资料。

## 创建群组

1. 在 **New chat** 中选择 **New group**（新建群组）。
2. 输入 **Group name**。照片、**Description** 和 **Disappearing messages** 都是可选项。
3. 在 **Members** 中搜索联系人，或粘贴一个或多个公钥，再选择 **Add**。如果输入的是 Nostr 地址，请选择 **Look up**，并核对找到的是谁。
4. 选择 **Create group**。

群组里至少还要有一位其他成员。有关管理方法，请参阅[群组](/docs/using/groups/linux)。

如果创建失败是因为有人没有邀请密钥，请让对方打开兼容的客户端，连接中继器并发布密钥包。

## 发送你的第一条消息

1. 打开对话。空白聊天会显示 **No messages yet**。
2. 在 **Send a message...**（发送消息）中输入内容。
3. 按 **Enter** 发送。按 **Shift+Enter** 换行。

预期结果：你的文字出现在对话中。本地显示的发送结果并不能证明有人已收到或读过消息。离线时编写的消息会留在此设备的发送队列中，直到设备重新连接。删除保险库或移除账号无法解决连接问题，还会丢弃仍在等待发送的消息。

如果看到 **You can't send messages to someone you blocked.**，请核实此人的身份。只有在你想恢复私聊时才选择 **Unblock**。遇到其他故障，请保留错误详情，参阅[消息送达问题](/docs/troubleshooting/delivery)和[诊断](/docs/settings/linux/diagnostics)。

<figure><a href="/docs/linux/composer.svg"><img src="/docs/linux/composer.svg" alt="消息输入框内有虚构的草稿「松鼠借走了会议议程」，还显示了附件和麦克风控件。" loading="lazy" width="692" height="107" /></a><figcaption class="type-small">较早版本中的一条虚构草稿。回形针用于添加附件，麦克风用于开始录音。没有发送任何内容。选择图片可放大。</figcaption></figure>

## 回应邀请

待处理的对话会显示 **You were invited to this chat.** 或 **You were invited to this group.**。选择 **Accept** 加入，或选择 **Decline** 拒绝。拒绝后，聊天会从列表中移除，日后要加入需要重新获得邀请。接受前请查看邀请内容。请使用拒绝操作，移除账号无法代替这一步。

要分享自己的地址，请打开 **Settings > Account & devices**，选择 **Public key (npub)** 旁的 **Copy**。只分享 npub，切勿分享私钥 `nsec` 或备份密码。
