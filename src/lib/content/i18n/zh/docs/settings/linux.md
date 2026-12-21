# Linux 和 Windows 设置

从导航栏打开 **Settings**。设置界面按类别分组，也可以用 **Search settings** 按名称查找控件。以下路径使用英文标签。

文字说明依据 `v2026.11.27-build.2` 版本（参见[兼容性](/docs/compatibility#linux-and-windows)）。除非另有说明，否则适用于 Windows 和 Linux。截图取自 Linux 应用的 `v2026.10.6-build.1` 版本，使用模拟的离线数据。跨客户端消息传递及完整恢复尚未验证。

<figure><a href="/docs/linux/settings-overview.svg"><img src="/docs/linux/settings-overview.svg" alt="较早版本的设置类别，包括外观、常规、通知、密钥和身份、存储以及高级设置。" loading="lazy" width="1036" height="580" /></a><figcaption class="type-small">较早版本的设置界面。当前版本的类别为 Account &amp; devices、Appearance、Notifications、Chats、Language &amp; speech、Privacy &amp; storage、Connection、Advanced 和 Help &amp; about。选择图片可放大。</figcaption></figure>

<a id="linux-settings"></a>
<a id="network-and-identity"></a>

## 账号与设备

- **Profile & devices** 提供 **Edit profile** 和 **Linked devices**。参阅[你的个人资料](/docs/using/profiles/linux)。
- **Keys & identity** 可复制或显示 **Public key (npub)**。
- **Device vault** 提供 **Change vault password**，也可为使用本地私钥的账号选择 **Export encrypted key (ncryptsec)**。
- **Key packages** 中的 **Publish** 和 **Refresh** 可发布或刷新邀请密钥，让别人能够邀请你加入聊天。
- 在 **Security actions** 中，**Rotate key package now** 会停用当前密钥包并上传新的密钥包。这项操作无法备份账号。**Reveal secret key (nsec)** 会显示本地账号的私钥。

这里无法显示或导出远程签名器的私钥。更改密码、关联设备或移除账号前，请阅读[备份并恢复你的账号](/docs/using/recovery/linux)。可在个人资料中切换账号，或选择 **Sign out** 和 **Sign out and wipe**。

<a id="general-and-appearance"></a>
<a id="appearance--theme"></a>
<a id="appearance--interface"></a>
<a id="appearance--avatars"></a>

## 外观

- 在 **Theme** 中选择 **System**、**Light** 或 **Dark**，也可以选择 **Browse themes**。将指针悬停在主题上可预览，移开指针或按 Escape 会恢复已保存的主题。
- **Text & size** 提供 **Message text size** 和 **Interface zoom**。
- **Accent color** 可调整强调色。
- **Interface** 提供 **Hand-drawn filter**、**Theme font**、**Emoji style** 和 **Scroll speed**。
- **Layout** 提供 **Center the conversation**、**Message line limit** 和头像形状选项。选择 **Never** 可让消息始终展开。
- 在 **Sharing** 下选择 **Share this theme** 可向聊天发送自定义主题。
- **Accessibility** 提供 **Reduce motion** 和 **Increase contrast**。

## 通知

**Desktop alerts** 提供 **Desktop notifications**、**Desktop alert sound**、**Message previews** 和 **Send a test notification**。声音、预览和测试控件都需要先开启 **Desktop notifications**。**In-app sounds** 提供 **Message tones**。参阅[通知](/docs/using/notifications/linux)。

<a id="general--messaging"></a>

## 聊天

- **Customize composer** 可选择草稿旁边显示哪些快捷操作。
- 在 **Quick reactions** 中可设置最多 16 个 **One-tap reactions**。
- **Custom emoji** 可管理已上传的表情符号，并提供 **Browse emoji sets**。预览和导入表情包时，应用会联系图片服务器。
- **GM button** 可设置 GM 按钮发送的内容。
- **Folders** 可整理聊天并设置自动归类规则。请参阅[消息](/docs/using/messages/linux)。

按 Enter 发送消息，按 Shift+Enter 换行。

<a id="general--language"></a>
<a id="speech"></a>

## 语言和语音

- **Language and formats** 提供 **Interface language**、**Time format** 和 **Date format**。应用界面支持英语、意大利语、德语、日语和韩语。
- **Message translation** 下载约 2.5 GB 的内容后，可在此设备上翻译收到的消息。开启 **Enable local translation** 即表示你接受 Gemma 条款及禁止使用政策。此功能只在 AppImage 和 Flatpak 等原生 Linux 构建中提供。在 Windows 和便携版 tar 包中，页面会显示 **Message translation is available in native Linux builds.**。
- **On this device** 提供 **Speech to text** 和 **Read aloud**。开启 **Speech to text** 后会出现 **Transcription model**，开启 **Read aloud** 后会出现 **Speech model**。在那里下载对应的模型后，这两项功能都会在你的设备上运行。参阅[照片、文件和语音消息](/docs/using/media/linux)。

<a id="storage"></a>

## 隐私与存储

- 在 **Disappearing messages** 下，**Default disappearing messages** 会为当前账号创建的新聊天设置计时器。已有聊天会保留原来的计时器。
- 在 **Usage reporting** 下，**Share usage and diagnostics** 默认关闭。参阅[诊断](/docs/settings/linux/diagnostics)。
- **Media cache** 下有 **Cached attachments** 和 **Clear cache**。
- **Data folder** 中的 **Location** 提供 **Copy** 和 **Open folder**。Windows 上的位置为 `%LOCALAPPDATA%\whitenoise`。
- **Encrypted backups** 提供 **Back up local data**、**Import a backup** 和 **Last backup**。

> **清除或导入前：** 清除缓存会移除保存在本地缓存中的附件。导入备份会替换此设备上的设置、草稿、自定义表情符号和主题。备份不包含账号密钥、群组加密状态或消息历史记录。请单独备份身份，并先阅读[恢复指南](/docs/using/recovery/linux)。

在 Linux 上，并非应用的所有文件都在数据文件夹中。设置可能保存在单独的配置文件夹中。

## 连接

**Relay status** 会显示连接状态。**Published outbox relays** 和 **Published inbox relays** 是你已发布的中继器列表，可用 **Republish relay lists** 重新发布。**Event fetch relays** 用来打开链接指向的 Nostr 事件，与聊天使用的中继器分开。参阅[中继器](/docs/settings/relays)。

此页面还提供 **Link previews**、**Trusted link sites**、**Location maps**、**Open locations in**、**Open events in** 和 **Open git patches in**。参阅[隐私控件](/docs/using/privacy/linux)。

在 **SOCKS5 proxy** 下开启 **Use a SOCKS5 proxy**，输入数字格式的 IP 地址和端口，选择 **Save**，再重启 White Noise。**Use username and password** 会将凭据保存在保险库中。中继器名称由代理解析，检查媒体托管服务器时仍使用本地 DNS。外部浏览器和其他应用不会使用此设置。在 Windows 上，应用检查更新时也不使用代理。在 Linux 上，配置代理后，AppImage 会关闭更新检查。

<a id="general--startup"></a>
<a id="advanced-ai-agents-and-about"></a>

## 高级设置

- **Audit logs** 会在此设备上记录群组审计日志文件，默认关闭。参阅[诊断](/docs/settings/linux/diagnostics)。
- **Graphics** 提供 **Renderer**。如果窗口显示异常，请尝试 OpenGL 或 CPU，然后重启 White Noise。
- **Startup** 提供 **Launch at login**、**Start minimized to tray**、**Close to tray** 和 **Restore last selected chat on launch**。启动时最小化的设置在下次启动时生效。开启 **Close to tray** 后，关闭窗口时 White Noise 会继续在系统托盘中运行。
- **AI agents** 提供代理连接器的设置提示词。在将提示词粘贴到你自行运行并信任的代理前，请先检查内容。提示词包含当前账号的公钥 npub，不含私钥。White Noise 不会替你安装连接器。
- 在 **Developer** 下，**Developer mode** 可启用 **Debug** 和 **KP inspector**。日常聊天无需开启此模式。

在 Windows 上，**Launch at login** 会在你当前用户账号的启动程序中添加 `WhiteNoise`。如果移动了便携版的文件夹，请关闭此设置后重新开启，使它指向新位置。

## 帮助与关于

- 在 **Support** 下，**Reach out to support** 会打开与 White Noise 支持团队的私聊。**Keyboard shortcuts** 列出了快捷键。
- **Troubleshooting** 提供常见问题的帮助链接。
- 查看应用版本和 **Updates**。在 Windows 版和 AppImage 中，**Updates** 会显示更新状态，并提供 **Check now**。AppImage 还提供 **Automatically download updates**。其他 Linux 软件包不显示更新控件。参阅[更新 White Noise](/docs/get-started/install/linux#keep-white-noise-up-to-date)。
