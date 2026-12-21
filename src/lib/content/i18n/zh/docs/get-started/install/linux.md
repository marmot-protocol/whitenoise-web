# 安装并设置 White Noise

White Noise 的桌面应用可在 Windows 和 Linux 上运行。Windows 提供安装程序和便携版 zip。Linux 提供适用于 x86-64 的 AppImage 和 Flatpak，以及适用于 x86-64 和 ARM64 的便携版 tar 包。请选择与你的系统匹配的软件包，然后创建一个受密码保护的设备密钥库，并添加 Nostr 账号。

文字说明依据 `v2026.11.27-build.2` 版本（参见[兼容性](/docs/compatibility#linux-and-windows)）。截图取自 Linux 应用的 `v2026.10.6-build.1` 版本，使用模拟的离线数据，因此部分界面已有变化。编写本指南时未运行 Windows 软件包。跨客户端消息传递及完整恢复尚未验证。

## 获取应用

打开项目的 [GitHub 最新版本](https://github.com/marmot-protocol/whitenoise-linux/releases/latest)，只下载适用于你的系统的软件包。

发布页面也提供 `SHA256SUMS.txt`。要验证下载文件，请将它的 SHA-256 哈希值与该文件中的对应行对照。

### Windows

White Noise 需要运行 Windows 10 或更高版本的 64 位 x86-64 电脑。Windows 暂无适用于 ARM 处理器的软件包。

> **卸载或重新运行安装程序前：** 卸载 White Noise 会删除此电脑上的设备密钥库、本地账号的密钥、聊天和设置。如果安装程序询问是否替换现有安装，确认后也会删除这些数据，即使先前使用的是便携版 zip。Windows 会把安装文件夹 `%LOCALAPPDATA%\WhiteNoise` 和数据文件夹 `%LOCALAPPDATA%\whitenoise` 视为同一个文件夹。请先[导出每个本地账号的加密身份](/docs/using/recovery/linux#export-a-local-identity)，如有需要，也可[备份设置](/docs/using/recovery/linux#create-a-settings-backup)。请将备份保存在其他位置。更新时，请使用 White Noise 内置的更新程序。

请选择以下任一软件包。

- [`WhiteNoise-win-Setup.exe`](https://github.com/marmot-protocol/whitenoise-linux/releases/latest/download/WhiteNoise-win-Setup.exe) 为你当前的 Windows 用户账号安装 White Noise，无需管理员权限。它会添加桌面和开始菜单快捷方式，在 Windows 已安装的应用列表中添加一条记录，然后打开 White Noise。
- [`WhiteNoise-win-Portable.zip`](https://github.com/marmot-protocol/whitenoise-linux/releases/latest/download/WhiteNoise-win-Portable.zip) 无需安装。将整个压缩包解压到你有权写入的文件夹，保持其中的文件在一起，然后运行解压文件夹根目录中的 `White Noise.exe`。

Windows 软件包没有代码签名。打开时，Microsoft Defender SmartScreen 可能会显示 **Windows protected your PC**（Windows 已保护你的电脑）和未知发布者。请只从项目的 GitHub 发布页面下载。要用 PowerShell 检查文件，请运行 `Get-FileHash .\WhiteNoise-win-Setup.exe`（或改用 zip 文件名），然后将哈希值与 `SHA256SUMS.txt` 核对。接着选择 **More info**（更多信息），再选择 **Run anyway**（仍要运行）。

两种软件包都会将设备密钥库、本地账号的密钥、消息、媒体和设置保存在 `%LOCALAPPDATA%\whitenoise`。便携版 zip 不会把数据保存在应用旁边。**Settings > Privacy & storage > Data folder** 会显示实际使用的文件夹。

备份完成后，如果要移除 White Noise，请在 Windows 已安装的应用列表中卸载。若使用便携版 zip，请删除解压后的文件夹。你的数据仍会留在 `%LOCALAPPDATA%\whitenoise`，直到你自行删除。

### AppImage

AppImage 只支持 x86-64，并附带所需的库、字体和表情符号。显示日语和韩语需要系统安装 Noto Sans CJK 字体。在 Arch 上安装 `noto-fonts-cjk`，在 Debian 和 Ubuntu 上安装 `fonts-noto-cjk`。

在包含你所下载文件的文件夹中，让该 AppImage 可执行并运行它。下面使用通配符的命令假定该文件夹中只有一个匹配的下载文件：

```sh
chmod +x WhiteNoise-*-x86_64.AppImage
./WhiteNoise-*-x86_64.AppImage
```

请将 AppImage 保存在只有你自己的用户账号有权写入的文件夹，以便它自行更新。

### Flatpak

Flatpak 只支持 x86-64，并使用 GNOME 50 运行时。有两种安装方式。

- 使用 [Orchard](https://github.com/Letdown2491/orchard) 0.3 或更高版本，从其目录安装 White Noise，并继续通过它接收更新。安装前，Orchard 会检查已签名的发布文件。White Noise 存储库中的 `orchard.txt` 列出了用于比对的发布者公钥。
- 使用发布页面提供的独立安装包。此安装包不会自行更新。请为当前用户账号安装，然后启动应用。

```sh
flatpak install --user WhiteNoise-*-x86_64.flatpak
flatpak run dev.ipf.whitenoise
```

Flatpak 会把应用数据保存在 `~/.var/app/dev.ipf.whitenoise/` 下。**Launch at login**（登录时启动）设置在沙盒之外运行。

### 便携式 tarball

便携版 tar 包需要 glibc 2.39 或更高版本。x86-64 下载以 `-linux-amd64.tar.gz` 结尾的文件，ARM64 下载以 `-linux-arm64.tar.gz` 结尾的文件。ARM64 用户请选用对应的 tar 包。x86-64 AppImage 或 Flatpak 无法用于 ARM64。此版本没有 32 位 Linux 软件包，也不保证与 musl/Alpine 兼容。

请用你的归档管理器解压整个压缩包，并让其中的文件保持在一起。打开解压出的文件夹，运行其顶层的 `whitenoise` 脚本。不要在把内部二进制文件与随附资源分开之后再启动它。

“便携版”指软件包形式，账号数据未必与可执行文件放在一起。请在 **Settings > Privacy & storage > Data folder** 中查看应用的数据文件夹。

## 更新 White Noise

White Noise 的更新方式取决于软件包。

- **Windows 安装程序和便携版 zip：** White Noise 会在启动时及之后每隔六小时检查项目的 GitHub 发布页面，并在后台下载较新的稳定版。准备就绪后，提示栏会显示 **White Noise *version* is ready to install.**。选择 **Restart now** 可立即安装，选择 **Later** 会在下次启动 White Noise 时安装。**Settings > Help & about > Updates** 会显示更新状态，并提供 **Check now**。检查更新时，应用会直接连接 GitHub，不经过应用的 SOCKS5 代理。
- **AppImage：** 打开 **Settings > Help & about > Updates**，选择 **Check now**。如需在启动时及之后每隔六小时检查一次，请开启 **Automatically download updates**。此选项默认关闭。更新必须使用与你运行的 AppImage 相同的密钥签名。更新准备就绪后，请选择 **Restart now**。配置 SOCKS5 代理时，应用会关闭更新检查，请自行下载新版本。
- **Flatpak：** Orchard 会安装更新。独立安装包不会更新，请自行安装下一个版本的安装包。
- **便携版 tar 包：** 请自行下载并解压每个新版本。

在 Windows 上，重新运行安装程序来更新会删除你的数据。请参阅 [Windows](#windows) 一节的警告。

## 创建设备保险库

> **继续前请注意：** White Noise 无法重置该密码来解锁已有的密钥库。请将密码保存在安全的地方。如果忘记密码，要继续在此设备上使用应用，只能删除密钥库。这样会删除其中的密钥、聊天和待发送消息。备份设置也无法恢复这些内容。

1. 打开 White Noise。刚安装的应用会显示 **First, protect your saved keys.**，请选择 **Continue**。
2. 在 **Choose a vault password** 下输入一个专用密码，然后选择 **Continue**。
3. 在 **Confirm your password** 下再次输入密码，再选择 **Create vault**。

密码强度检查在离线状态下进行，不要求混用特定字符类型。如果提示密码太弱，请换一个更长的密码，例如拼接几个互不相关的词，或使用密码管理器生成的密码。选择 **Use this password anyway** 会保留弱密码。

此后每次启动，应用都会先询问这个密码，再打开密钥库。密钥库密码与你的 Nostr 私钥及导出备份时设置的密码各自独立。

<figure><a href="/docs/linux/vault-setup.svg"><img src="/docs/linux/vault-setup.svg" alt="较早版本的密钥库密码设置，两个密码栏均为空。" loading="lazy" width="990" height="625" /></a><figcaption class="type-small">较早版本的密钥库设置在同一界面显示两个密码栏。当前版本会先要求输入密码，然后再确认。部分设置文件未加密，详情参阅<a href="/docs/using/privacy/linux#understand-what-is-stored-locally">隐私指南</a>。选择图片可放大。</figcaption></figure>

## 添加账号

设置密钥库后，White Noise 会请你选择账号。

- **Create an account** 会创建一个新的 Nostr 身份，与原先使用的账号相互独立。随后，White Noise 会显示 **Review your public profile**，其中已有初始名称和图片。如有需要，请更改 **DISPLAY NAME**，然后选择 **Create and publish**。你的名称和图片链接会发给公共 Nostr 中继器，图片则会上传到界面上所示的公共图片服务器。聊天内容不会发布。日后可以参阅[你的个人资料](/docs/using/profiles/linux)来编辑。
- **Use an existing account** 会打开登录方式列表。
  - **Import a secret key (nsec)** 会把已有的私钥保存在此设备的密钥库中。粘贴 `nsec1...` 格式的值，再选择 **Continue**。`npub` 是公钥，不能用于登录。
  - **Connect with a bunker link** 接受你的 NIP-46 远程签名器提供的 `bunker://` 链接。选择 **Continue**，保持签名器打开，并在其中批准请求。
  - **Pair with a remote signer** 会要求输入签名器使用的中继器，例如 `wss://...`。选择 **Create pairing link**，再用签名器扫描显示的二维码，或用 **Copy pairing link** 复制 `nostrconnect://` 链接。在签名器中批准连接及签名请求。

本地账号将私钥保存在此设备的加密密钥库中。使用远程签名器的账号会把身份私钥保存在签名器中，White Noise 则在密钥库中保存客户端会话密钥和设备本地密钥。此设备无法显示或导出远程签名器的密钥。请在签名器中单独备份。

账号界面上的 **Import settings backup** 只恢复设置，无法恢复账号、私钥或聊天。若要使用加密的 `ncryptsec` 身份备份，请在移除旧安装前阅读[备份并恢复你的账号](/docs/using/recovery/linux)。

如果登录失败，请查看错误。需要帮助时，可用 **Copy error** 复制错误信息。远程连接可能会提供 **Review signer approval link** 或 **Cancel connection**。请勿为了找回已有身份而另建账号。

<figure><a href="/docs/linux/sign-in.svg"><img src="/docs/linux/sign-in.svg" alt="较早版本的登录方式，列出了本地私钥和远程签名器。" loading="lazy" width="990" height="548" /></a><figcaption class="type-small">较早版本的登录界面把所有方式列在一起。当前版本会先要求选择 Create an account 或 Use an existing account。选择图片可放大。</figcaption></figure>

## 完成连接

首次聊天前，Chats 页面会显示三项需要检查的内容：连接中继器、你的密钥包和首次聊天。如果尚未连接中继器，用 **Check now** 检查。用 **Check for a key package** 查找已有的密钥包，若尚未发布则选择 **Publish**。密钥包可让别人邀请你加入加密聊天。

在更换设备或移除账号之前，请先[备份其身份](/docs/using/recovery/linux)。然后按照[发送消息](/docs/get-started/first-message/linux)操作。
