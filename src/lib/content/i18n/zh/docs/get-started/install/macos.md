# 安装并设置 White Noise

macOS 版 White Noise 需要搭载 Apple 芯片且运行 macOS 15.6 或更高版本的 Mac。你可以创建新的个人资料，也可以使用现有的 Nostr 身份登录。

本指南依据[已审阅的 macOS 源代码](/docs/compatibility#macos)。截图展示的是使用合成个人资料的 `v2026.12.21`（构建号 34）本地构建。

## 获取应用

1. 从[下载](/download)或 [GitHub Releases](https://github.com/marmot-protocol/whitenoise-mac/releases/latest) 下载经公证的磁盘映像（`White-Noise-macOS-arm64.dmg`）。
2. 打开 `.dmg` 文件，将 **White Noise** 拖入 **应用程序** 文件夹。
3. 从 **应用程序** 中打开 **White Noise**。直接分发的 DMG 构建会自动检查更新，你也可以通过 **White Noise > 检查更新…** 手动检查。

如果你想自行构建应用，请按照 [GitHub 上的构建说明](https://github.com/marmot-protocol/whitenoise-mac/blob/master/README.md#building-and-running)操作。你需要配有 Swift 6 工具链的 Xcode，首次构建也需要联网。

> **从源代码构建前请注意：** 从 Xcode 运行项目会构建一个名为 **White Noise Dev** 的开发版应用。开发版和普通版 White Noise 分开保存数据。在其中一个版本创建的个人资料和聊天不会出现在另一个版本中。如果用真实身份测试登录，请先备份该身份的私钥。

**预期结果：** White Noise 会打开欢迎界面，显示 **登录** 和 **注册**。

<figure><a href="/docs/macos/welcome.svg"><img src="/docs/macos/welcome.svg" alt="macOS 版 White Noise 欢迎界面，包含“登录”和“注册”按钮。" loading="lazy" width="480" height="680" /></a><figcaption class="type-small">包含“登录”和“注册”的 macOS 欢迎界面。点选图片可放大。</figcaption></figure>

## 创建新的个人资料

**你的个人资料是公开的。** 任何人都可以看到你的名称、照片和简介，包括同一网络上使用其他应用的人。你可以使用昵称作为名称。照片从个人资料中移除后，仍可能留在网上。

1. 在欢迎界面点击 **注册**。
2. 在 **创建你的个人资料** 界面中输入 **名称**。**关于** 可留空，也可以不添加照片。
3. 要添加照片，请点击 **添加照片**，然后选择 **选取文件…** 或 **在网络上查找图片…**。在网上搜索时，搜索词会发送给 Openverse。使用前，选中的图片会复制到公共媒体服务器。
4. 点击 **创建个人资料**。

如果中途离开，White Noise 会显示 **要舍弃此个人资料吗？** 提示。点击 **舍弃** 可丢弃输入的内容，点击 **取消** 可继续编辑。

<figure><a href="/docs/macos/sign-up.svg"><img src="/docs/macos/sign-up.svg" alt="macOS 版 White Noise 中的“创建你的个人资料”界面，显示“名称”、“关于”、“添加照片”、公开可见提示以及“创建个人资料”。" loading="lazy" width="480" height="680" /></a><figcaption class="type-small">填有合成名称和“关于”文字的“创建你的个人资料”界面。点选图片可放大。</figcaption></figure>

## 使用私钥登录

公钥（`npub`）是可以分享给别人的地址。登录需要私钥（`nsec`）。任何拿到你的 `nsec` 的人都能使用你的个人资料。White Noise 无法找回丢失的私钥。

1. 在欢迎界面点击 **登录**。
2. 将以 `nsec` 开头的密钥粘贴到 **私钥**。
3. 点击 **登录**。

如果 White Noise 显示 **该私钥无效。请检查后重试。**，请确认复制了完整密钥。登录界面只接受 `nsec`，无法直接用加密的 `ncryptsec1` 备份登录。请参阅[导入加密备份](/docs/settings/identity#encrypted-backup-import)。

<figure><a href="/docs/macos/sign-in.svg"><img src="/docs/macos/sign-in.svg" alt="macOS 版 White Noise 中的“登录”界面，包含空白的“私钥”栏和“使用远程签名器”按钮。" loading="lazy" width="480" height="680" /></a><figcaption class="type-small">“登录”界面接受 nsec 私钥，或可切换到“使用远程签名器”。点选图片可放大。</figcaption></figure>

## 使用远程签名器登录

使用远程签名器时，私钥留在签名器应用中，White Noise 会向它发出签名请求。你需要从签名器获取 NIP-46 bunker 链接。

1. 在 **登录** 界面点击 **使用远程签名器**。
2. 将以 `bunker://` 开头的链接粘贴到 **Bunker 链接**，然后点击 **继续**。
3. 在 **允许此签名器** 下检查 White Noise 请求的权限。只有批准后才会连接。点击 **批准并连接**。
4. 在签名器应用中批准连接请求。如果显示 **需要签名器批准**，请点击 **打开批准页面**，在浏览器中完成后点击 **我已完成**。

## 完成设置

登录后，White Noise 会逐项检查 **你的个人资料**、**你关注的人**、**你的中继**、**消息收件箱**、**这台 Mac 上的聊天** 和 **安全消息**。每项会显示 **等待中**、**正在检查…**、**完成** 或 **已跳过**。标有 **查看或跳过** 或 **修复后才能继续** 的项目需要处理。点击 **查看并继续** 可查看这些项目。

**保存中继列表前：** 保存后，该列表会发布为你的公开中继列表，取代原有列表。遗漏的中继会被移除。批准前请核对每个地址。

- **你的个人资料**：如果 White Noise 没有找到个人资料，会请你填写。点击 **保存** 可发布，也可以点击 **暂时不要** 跳过。
- **你的中继** 和 **消息收件箱**：收件箱中继负责接收新聊天和群组邀请。如果找不到可用的中继列表，请选择 **使用默认中继**，或选择 **查找我的中继**，在此个人资料曾使用过的中继上搜索。搜索不会发布任何内容。每个中继可以分别设置读取和写入用途，请至少保留一个写入中继。发布前，点击 **检查更改** 检查列表。
- **这台 Mac 上的聊天**：只登录无法恢复原有聊天或消息。如果还在用其他设备，请保留其应用和数据，直到你在这台 Mac 上查看过聊天。要带入另一台设备的聊天，请参阅[将这台 Mac 关联到另一台设备](/docs/using/recovery/macos#link-this-mac-to-another-device)。
- **安全消息** 就绪后才能打开聊天。

当清单显示 **可以开始聊天了** 时，请点击 **打开聊天**。如果某一步失败，请点击 **重试**。如果设置流程无法恢复已保存的登录会话，请按照[用私钥登录](/docs/using/recovery/macos#sign-in-with-your-key)中的说明使用 **恢复登录设置**。若要停止，请点击 **取消登录**。此个人资料不会在这台 Mac 上登录，已经做出的更改会保留。

## 选择分享内容

首次进入聊天界面时，**帮助改进 White Noise** 面板会提供两项分享选项。它们默认都关闭。如果未开启任何选项就关闭面板，应用会将两项都记录为拒绝。请参阅 [macOS 诊断和本地日志](/docs/settings/macos/diagnostics)。

移除应用或换用另一台 Mac 前，请[备份私钥](/docs/using/recovery/macos)，然后参阅[发送消息](/docs/get-started/first-message/macos)。
