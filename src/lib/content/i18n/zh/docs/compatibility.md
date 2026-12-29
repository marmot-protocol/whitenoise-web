# 兼容性

本页列出这些指南所核对的发布版本和源码基线。其他指南会链接到这里，以便把版本细节集中在一处。要获取 iPhone、Android、Mac、Windows 和 Linux 软件包，请参阅[下载](/download)。

## 平台基线

### iPhone

需要 iOS 18 或更高版本。请从 App Store 获取；参见[下载](/download)。

- App Store 版本：截至 2026 年 12 月 20 日，App Store 提供的是 2026 年 11 月 18 日发布的 2026.11.16 版。App Store 页面不显示构建号。
- 已审阅源码：2026 年 12 月 20 日核查，iOS `master` 分支的 `0d165f0a4243c55a2b9b3594cb31cea6380441cc` 提交，版本 2026.12.18，构建 61。这是正在为下一个 App Store 版本测试的构建，包含关联设备、抗量子加密状态、聊天中的代理会话等 2026.11.16 版没有的功能。如果你的应用显示 2026.11.16，部分步骤涉及的控件在该版本中还不可用。
- 当前构建的图片：欢迎、登录、聊天、设置、设备、外观、隐私与安全、Data & Storage、管理存储空间、AI 代理、新建投票、群组信息、群组中继和群组内容管理界面，均于 2026 年 12 月 21 日截取自未修改的已审阅源码本地 Debug-Production 构建，版本为 2026.12.18 (61)，提交 `0d165f0a4243c55a2b9b3594cb31cea6380441cc`。这些截图展示的是合成个人资料和只有一名成员的虚构群组，并非个人对话。
- 较早的图片：消息输入框、自定义表情、贴纸、听写控件和诊断页面使用版本 2026.11.16 (52)，源码 `c2ee45e980f71f175abba1948022163a9bc11cf1`。其他部分界面使用版本 2026.11.10 (48)，源码 `9e8e60372b2cbedfd77062342b9bc6c3821b55a7`。较旧的 **Download Storage** 图片已标注为历史图片：该界面已从已审阅源码中移除。每张截图在图片清单中都保留了各自的源码和构建信息。
- 截取环境：iPhone 17，iOS 27.2 模拟器（2026 年 11 月 17 日和 12 月 21 日）。这些不是 App Store 二进制文件，也不是 iPhone 真机截图。按住听写和语音消息的 **转录** 需要 iOS 26 或更高版本以及受支持的语音模型；应用本身仍支持 iOS 18。
- 尚未检查：实时语音转写、真机和 App Store 构建测试、关联设备、升级到抗量子加密、跨设备消息送达、推送通知、恢复和内容审核。截取期间通知和诊断分享均处于关闭状态。合成的个人资料和单人群组仍留在本地生产版应用中；尚未确认已清理。此前已有的 staging 应用未被改动。其余图片覆盖进度记录在 [issue14](https://github.com/marmot-protocol/whitenoise-web/issues/14)。

### Android

需要 Android 11 或更高版本。请从 Zapstore（推荐）、Google Play 或 GitHub 获取；参见[下载](/download)。

- 最新公开版本：`android-v2026.11.17`。
- 已审阅源码：版本 2026.12.18，构建 31，提交 `a9e483251263dc3d31e32530527958b93eb4e98f`。在 2026.12.18 发布前，根据已审阅源码记录的控件可能比最新公开版本更新。
- 依据：源码审阅。英文设备截图来自[拉取请求 3879](https://github.com/marmot-protocol/whitenoise-android/pull/3879)的 CI 预览构建，源码为 `f2e491ccc2350fcc2e5fb0a0fda0d0c70e9a2221`，使用 Android SDK 37 和合成测试数据，在设备上操作获得。该构建早于 2026.11.17 版。部分界面后来有变更。若截图与应用不一致，指南正文以审阅过的源码为准。
- 尚未检查：完整的送达测试。

其他语言的 Android 设备截图使用 [PR 4289](https://github.com/marmot-protocol/whitenoise-android/pull/4289) 的 CI 预览构建和合成测试数据。

<a id="linux"></a>

### Linux 和 Windows

桌面应用支持 Windows 10 或更高版本以及 Linux。[GitHub Releases](https://github.com/marmot-protocol/whitenoise-linux/releases) 提供适用于 x86-64 的 Windows 安装程序和便携版 zip、适用于 x86-64 的 AppImage 和 Flatpak，以及适用于 x86-64 和 ARM64 的便携版 tar 包。便携版 tar 包需要 glibc 2.39 或更高版本。请参阅[安装并设置 White Noise](/docs/get-started/install/linux)。

- 最新稳定版：`v2026.11.27-build.2`，于 2026 年 11 月 27 日发布。（GitHub Releases 上还发布了较新的预发布版 `v2026.11.28-build.1`，部分本地化截图取自该版本。）
- 核对使用的源代码：发布提交 `084ac37092f613167f255546fb26e331540aeb98`。
- 截图来源：较早的 `v2026.10.6-build.1` 版本，构建 `acbc3bb812c4676b550b0b42451c8ec2fcc64ec8`。我们核对了 x86-64 便携版 tar 包的校验和，用 SDL 的虚拟视频驱动启动并浏览了应用，使用模拟账号，并关闭网络。图注标出了与当前版本的差别。
- Windows 核对依据：发布文件清单、`SHA256SUMS.txt`、无代码签名的安装程序文件头和便携版 zip 的文件清单。安装位置、数据文件夹、更新和卸载行为以应用源代码及其 Velopack 1.2.158 更新程序为准。
- 尚未验证：运行任一 Windows 软件包、安装 AppImage 和 Flatpak、远程签名器、关联设备、完整恢复、桌面通知集成、跨客户端消息送达。

### macOS

需要搭载 Apple 芯片且运行 macOS 15.6 或更新版本的 Mac。请从[下载](/download)或 [GitHub Releases](https://github.com/marmot-protocol/whitenoise-mac/releases/latest) 获取经 Developer ID 公证的磁盘映像（`White-Noise-macOS-arm64.dmg`），或从[源代码仓库](https://github.com/marmot-protocol/whitenoise-mac)自行构建；请参阅[安装并设置 White Noise](/docs/get-started/install/macos)。

- 发布版本：`v2026.12.21`，构建号 34，提交 `8b8a10744f2c1e4993c4151e5f4efcf75f2d984c`，于 2026 年 12 月 21 日核查。直接分发的 DMG 构建包含通过 Sparkle 2 实现的自动更新（**White Noise > 检查更新…**）。
- 截图：十六张英文截图，截取自 macOS 27.2.1 上未经修改的 `v2026.12.21`（构建号 34）本地 Debug 构建，使用合成的个人资料和一个两名成员的虚构群组，且诊断共享处于关闭状态。截取后已移除隔离的开发数据。
- 尚未检查：跨独立设备的端到端消息送达、桌面通知操作、设备关联和恢复。

### 代理连接器电脑

目前网站上的设置指南列出了 Mac 和 Linux。是否支持 Windows 尚不清楚。

## 这意味着什么

- iOS 和 Android 的说明使用上面列出的已审阅源码。已审阅的 iOS 源码比 App Store 版本新。iOS 截图来自三个分别标明的本地构建，其中包括 14 张来自已审阅的 2026.12.18 (61) 构建的截图。如果某个控件与你看到的不同，请对照你的应用版本和对应平台基线，并在有新版本时更新应用。
- macOS 的操作步骤依据上面核查的发布版本。如果某个控件与你看到的不同，请对照你的应用版本和 macOS 基线，并选择 **White Noise > 检查更新…**（或从 GitHub Releases 安装最新的 DMG）。
- Linux 和 Windows 的说明依据最新稳定版。桌面应用使用密码加密的保险库，并有自己的备份步骤。手机端的恢复步骤不适用于该保险库。
- 设备截图使用合成测试数据，展示如何在应用中操作。真实设备间的消息传递不在截图验证范围内。其他应用插图来自 Android 项目提交的 2026.11.17 版界面参考图，只用于说明控件，未验证这些功能在设备上的运行情况。Android 版“聊天”和“注册”界面的示意图是 2026.12.21 版本的渲染图，其中展示了虚构的聊天内容和随机生成的名称。
- 这些指南已对照上述来源核对过，但尚未在每个版本上做端到端测试。
- 混合使用不同应用版本和不同客户端的整体情况仍未测试。
- 在 Android、已审阅的 iOS 源码和 macOS 中，关联设备后可以在多台设备上使用同一账号；关联设备可以加入兼容的聊天，这些聊天也可以共享较早的消息（参阅 Android 上的[已关联设备](/docs/using/devices/android)、iOS 上的[设备](/docs/settings/ios#devices)和 macOS 上的[将这台 Mac 关联到另一台设备](/docs/using/recovery/macos#link-this-mac-to-another-device)）。关联设备也是 Linux 和 Windows 应用的新功能，本指南尚未测试；设备不关联时，第二个安装实例不会同步历史记录。
- 代理连接器运行在你的 Mac 或 Linux 电脑上，与手机应用相互独立。

关于固定的 MDK 源码、Rust 工具链和重点测试结果，请参阅[构建快速入门](/docs/build/quickstart)。

## 查看你的版本

在 iPhone 上，打开“设置”，然后依次进入“通用”和“iPhone 储存空间”，选择 White Noise 即可查看已安装的版本。在 Android 上，打开 **设置 > 帮助和支持 > 帮助 > 关于与许可证**。**版本**和**版本号**分别显示当前安装的版本和构建号。请把它们与 GitHub Releases 上的发布名称对照，例如 `android-v2026.11.17`。Android 系统中 White Noise 的应用详情也会显示版本。

在 Windows 和 Linux 上，打开 **Settings > Help & about**，将显示的版本与桌面应用的 GitHub 发布标签对照。

在 macOS 上，打开设置。在侧边栏底部的 **White Noise ·** 后面可以看到版本和构建号。

## 报告问题

报告问题时，请附上你的平台和系统版本，以及应用版本和构建号。请先从截图中移除他人的信息。然后按照[报告问题](/docs/troubleshooting/report-problem)操作。
