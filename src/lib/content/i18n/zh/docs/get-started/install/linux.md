# 安装并设置 White Noise

White Noise for Linux 提供 x86-64 的 AppImage 和 Flatpak 软件包，以及适用于 x86-64 和 ARM64 的便携式 tarball。请根据你的处理器选择软件包，然后创建受密码保护的设备保险库并添加 Nostr 账号。

文字内容依据[已审阅的 Linux 源码](/docs/compatibility#linux)。截图显示的是 `v2026.10.6-build.1`，使用合成的离线数据。控件可能有所不同；跨客户端消息和完整恢复尚未验证。

## 获取应用

打开项目的 [GitHub 发布页面](https://github.com/marmot-protocol/whitenoise-linux/releases)。只需下载一个软件包，不要三种格式都下载。

ARM64 用户应使用 ARM64 tarball，而不是 x86-64 的 AppImage 或 Flatpak。已审阅的发布说明没有提供 32 位 Linux 软件包，也不保证兼容 musl/Alpine。

### AppImage

AppImage 仅适用于 x86-64，并自带所需的库、字体和表情符号。日文文本需要系统安装 Noto Sans CJK 字体：在 Arch 上安装 `noto-fonts-cjk`，在 Debian 和 Ubuntu 上安装 `fonts-noto-cjk`。

在包含你所下载文件的文件夹中，让该 AppImage 可执行并运行它。下面使用通配符的命令假定该文件夹中只有一个匹配的下载文件：

```sh
chmod +x WhiteNoise-*-x86_64.AppImage
./WhiteNoise-*-x86_64.AppImage
```

### Flatpak

Flatpak 软件包仅适用于 x86-64。它需要 Flatpak，以及该软件包所使用的 GNOME 50 运行时。

为你的用户账号安装下载好的软件包，然后启动它：

```sh
flatpak install --user WhiteNoise-*-x86_64.flatpak
flatpak run dev.ipf.whitenoise
```

Flatpak 会把应用数据保存在 `~/.var/app/dev.ipf.whitenoise/` 下。**Launch at login**（登录时启动）设置在沙盒之外运行。

### 便携式 tarball

便携式 tarball 需要 glibc 2.39 或更高版本。x86-64 请下载 `WhiteNoise-<version>-linux-amd64.tar.gz`，ARM64 请下载 `WhiteNoise-<version>-linux-arm64.tar.gz`。

请用你的归档管理器解压整个压缩包，并让其中的文件保持在一起。打开解压出的文件夹，运行其顶层的 `whitenoise` 脚本。不要在把内部二进制文件与随附资源分开之后再启动它。

“便携式”描述的是软件包，并不承诺账号数据会保存在可执行文件旁边。**Settings > Storage > Location**（设置 > 存储 > 位置）会显示应用的数据目录。

## 创建设备保险库

> **继续之前：** 目前没有能够保留机密数据的保险库密码重置方式。请把密码保存在安全的地方。丢失密码可能导致你无法使用此设备的密钥和加密数据，即使你仍有设置备份也是如此。

1. 打开 White Noise。全新安装会要求你设置一个密码。
2. 在 **Password**（密码）中输入一个独一无二的密码，然后在 **Confirm password**（确认密码）中重复输入。
3. 选择 **Continue**（继续）。如果强度检查拒绝了它，请使用互不相关的词语，或使用密码管理器生成的密码。

密码强度检查在离线状态下运行。它不要求包含特定的字符类别组合。之后每次启动都会显示 **Unlock**（解锁），需要输入此设备的保险库密码。该密码与你的 Nostr 私钥以及你为导出的备份所设置的任何密码都是分开的。

<figure><a href="/docs/linux/vault-setup.svg"><img src="/docs/linux/vault-setup.svg" alt="保险库密码设置界面，两个密码栏均为空。" loading="lazy" width="990" height="625" /></a><figcaption class="type-small">保险库设置界面。尽管措辞如此，并非所有设置文件都经过加密；请参阅<a href="/docs/using/privacy/linux#understand-what-is-stored-locally">隐私指南</a>。点选图片可放大。</figcaption></figure>

## 添加账号

登录界面提供四个选项：

- **Generate a new key**（生成新密钥）会创建一个 Nostr 身份并发布一份初始个人资料。已发布的个人资料详情和头像都是公开的。之后可在[你的个人资料](/docs/using/profiles/linux)中编辑。
- **I have an nsec**（我有 nsec）会导入已有的私钥。粘贴 `nsec1...` 值并选择 **Continue**。`npub` 是公开的，无法用来登录。
- **Connect with a bunker link**（通过 bunker 链接连接）接受由你的 NIP-46 远程签名器提供的 `bunker://` 链接。选择 **Continue**，保持签名器处于打开状态，并在其中批准它的请求。
- **Pair with a remote signer**（与远程签名器配对）会要求你提供签名器中继器，例如 `wss://...`。选择 **Create pairing link**（创建配对链接），然后在你的签名器中扫描显示的二维码，或使用 **Copy pairing link**（复制配对链接）获取其 `nostrconnect://` 链接。请在签名器中批准连接和所请求的签名。

本地账号的私钥保存在此设备的加密保险库中。远程签名器账号的身份私钥保存在签名器中；White Noise 在保险库中保存的是它的客户端会话密钥和设备本地密钥。远程签名器的私钥无法显示和导出。请在该签名器中另外保留一份备份。

登录界面上的 **Import backup**（导入备份）导入的是 Linux 设置备份，而不是账号或消息历史备份。如果你有加密的 `ncryptsec` 身份备份，请在移除旧安装之前阅读[备份并恢复你的账号](/docs/using/recovery/linux)。

如果登录失败，请阅读错误信息，需要帮助时使用 **Copy error**（复制错误）。远程连接可能会提供 **Review signer approval link**（查看签名器批准链接）或 **Cancel connection**（取消连接）。不要为了恢复你正在使用的身份而再生成一把密钥。

<figure><a href="/docs/linux/sign-in.svg"><img src="/docs/linux/sign-in.svg" alt="用于本地密钥和远程签名器的 Linux 登录选项。" loading="lazy" width="990" height="548" /></a><figcaption class="type-small">解锁设备保险库后，选择本地密钥或远程签名器。点选图片可放大。</figcaption></figure>

## 完成连接

在空白的 Chats 页面上，**Get started**（开始使用）会检查中继器连接、你已发布的密钥包以及你的第一个聊天。对于仍在等待的检查，请使用 **Check now**（立即检查）；如果没有已发布的密钥包，请使用 **Publish**（发布）。密钥包让别人可以邀请你。

在更换设备或移除账号之前，请先[备份其身份](/docs/using/recovery/linux)。然后按照[发送消息](/docs/get-started/first-message/linux)操作。
