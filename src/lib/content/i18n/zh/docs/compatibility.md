# 兼容性

本页列出这些指南所核对的发布版本和源码基线。其他指南会链接到这里，以便把版本细节集中在一处。iPhone、Android 和 Mac 下载请前往[下载](/download)。Linux 软件包和 Mac 应用也有各自的安装指南：[Linux](/docs/get-started/install/linux) 和 [macOS](/docs/get-started/install/macos)。

## 平台基线

### iPhone

需要 iOS 18 或更高版本。请从 App Store 获取；参见[下载](/download)。

- App Store 版本：2026.11.16，发布于 2026 年 11 月 18 日。App Store 页面不显示构建号。最新的 2026.11.16 标签是构建 52，即 `v2026.11.16-build.52`。
- 已审阅源码：版本 2026.11.16，构建 52，提交 `c2ee45e980f71f175abba1948022163a9bc11cf1`，检查于 2026 年 11 月 17 日。在构建 52 标签之后，它新增了一处针对置顶对话滚动的修复和一些测试改动；这些都不会改变指南内容。
- 当前构建的图片：消息输入框、自定义表情、贴纸、听写控件、外观、数据使用和诊断页面，截取自该源码未经修改的本地 Debug-Production 构建。图中是合成的个人资料和只有一名成员的虚构群组，不是真实对话。
- 较早的图片：其他部分界面使用版本 2026.11.10 (48)，源码 `9e8e60372b2cbedfd77062342b9bc6c3821b55a7`。较旧的 **Download Storage** 图片已标注为历史图片：该界面已从审阅的源码中移除。每张截图在图片清单中都保留了各自的源码和构建信息。
- 截取环境：iPhone 17，iOS 27.2 模拟器，2026 年 11 月 17 日。这些不是 App Store 二进制文件，也不是 iPhone 真机截图。按住听写需要 iOS 26 或更高版本以及受支持的语音模型；应用本身仍支持 iOS 18。
- 尚未检查：实时语音转写、真机和 App Store 构建测试、跨设备消息送达、推送通知、恢复和管理功能。截取期间通知和诊断分享均处于关闭状态。合成的个人资料和单人群组仍留在本地生产版应用中；尚未确认已清理。此前已有的 staging 应用未被改动。其余图片覆盖进度记录在 [issue14](https://github.com/marmot-protocol/whitenoise-web/issues/14)。

### Android

需要 Android 11 或更高版本。请从 Zapstore（推荐）、Google Play 或 GitHub 获取；参见[下载](/download)。

- 版本：`android-v2026.11.17`，构建 27，源码 `045fd9be34aa05de3347a9337622c6a671a8a703`。
- 依据：对该版本的源码审阅。英文设备截图来自 [pull request 3879](https://github.com/marmot-protocol/whitenoise-android/pull/3879) 的 CI 预览构建，源码 `f2e491ccc2350fcc2e5fb0a0fda0d0c70e9a2221`，Android SDK 37，使用合成测试数据，在设备上操作获得。该构建早于正式版，相差四项媒体和图片加载改动、聊天页眉快捷方式、PDF 和 HTML 阅读器以及一处成员页面修复。这些都不会改变所示界面。
- 尚未检查：完整的送达测试。

其他语言的 Android 设备截图使用 [PR 4289](https://github.com/marmot-protocol/whitenoise-android/pull/4289) 的 CI 预览构建和合成测试数据。

### Linux

提供 x86-64 软件包，以及适用于 ARM64 的便携压缩包。[GitHub Releases](https://github.com/marmot-protocol/whitenoise-linux/releases) 提供 AppImage、Flatpak 和便携压缩包。便携压缩包需要 glibc 2.39 或更高版本。

- 最新公开版本：`v2026.10.6-build.1`。
- 已审阅源码：`7d961e3526b534bd7283e5d409677806c5c64f2c`。
- 截图源码：已发布构建 `acbc3bb812c4676b550b0b42451c8ec2fcc64ec8`。
- 依据：x86-64 便携压缩包已核对校验和，并使用 SDL 的 dummy 视频驱动、合成账号和禁用网络的方式启动并操作。截图保留了应用渲染出的原始像素；说明文字会区分草稿和已发送的消息。
- 尚未检查：AppImage 和 Flatpak 安装、远程签名器、完整恢复、桌面通知集成以及跨客户端送达。这些截图无法确定哪些较新的源码控件已包含在发布版本中。

这些基线之间的新建聊天控件有所不同。已发布的构建会打开一个包含地址和群组名称的表单，并允许创建没有其他成员的群组。已审阅的源码使用联系人选择器，随后是 **New group**，并要求至少有一名成员。指南描述的是已审阅的源码；截图则放在该次截图所用发布版本中已有的控件旁边。

### macOS

需要搭载 Apple 芯片且运行 macOS 15.6 或更新版本的 Mac。请从[下载](/download)或 [GitHub Releases](https://github.com/marmot-protocol/whitenoise-mac/releases/latest) 获取经 Developer ID 公证的磁盘映像（`White-Noise-macOS-arm64.dmg`），或从[源代码仓库](https://github.com/marmot-protocol/whitenoise-mac)自行构建；请参阅[安装并设置 White Noise](/docs/get-started/install/macos)。

- 发布版本：`v2026.12.21`，构建号 34，提交 `8b8a10744f2c1e4993c4151e5f4efcf75f2d984c`，于 2026 年 12 月 21 日核查。直接分发的 DMG 构建包含通过 Sparkle 2 实现的自动更新（**White Noise > 检查更新…**）。
- 截图：十六张英文截图，截取自 macOS 27.2.1 上未经修改的 `v2026.12.21`（构建号 34）本地 Debug 构建，使用合成的个人资料和一个两名成员的虚构群组，且诊断共享处于关闭状态。截取后已移除隔离的开发数据。
- 尚未检查：跨独立设备的端到端消息送达、桌面通知操作、设备关联和恢复。

### 代理连接器电脑

目前网站上的设置指南列出了 Mac 和 Linux。是否支持 Windows 尚不清楚。

## 这意味着什么

- iOS 和 Android 的说明使用上面列出的已审阅源码。iOS 截图来自两个分别标明的本地构建。如果某个控件与你看到的不同，请对照你的应用版本和对应平台基线，并在有新版本时更新应用。
- macOS 的操作步骤依据上面核查的发布版本。如果某个控件与你看到的不同，请对照你的应用版本和 macOS 基线，并选择 **White Noise > 检查更新…**（或从 GitHub Releases 安装最新的 DMG）。
- Linux 的说明使用上面的已审阅源码，其中可能包含比公开版本更新的控件。Linux 应用使用密码加密的保险库，并有自己的备份流程；手机上的恢复说明不适用于该保险库。
- 设备截图使用合成测试数据，展示如何在应用中操作。真实设备之间的消息送达不在其范围内。其他应用插图使用 Android 项目在已审阅源码处检入的 UI 参考渲染图。它们用来说明控件，并不表示这些功能已在设备上运行过。
- 这些指南已对照上述来源核对过，但尚未在每个版本上做端到端测试。
- 混合使用不同应用版本和不同客户端的整体情况仍未测试。
- iPhone、Android 和 Linux 的设备关联功能仍在开发中，另装一份应用不会同步历史记录。审查的 Mac 源码支持设备关联，前提是设置中出现**设备**。请参阅[将这台 Mac 关联到另一台设备](/docs/using/recovery/macos#link-this-mac-to-another-device)。
- 代理连接器运行在你的 Mac 或 Linux 电脑上，与手机应用相互独立。

关于固定的 MDK 源码、Rust 工具链和重点测试结果，请参阅[构建快速入门](/docs/build/quickstart)。

## 查看你的版本

在 iPhone 上，打开“设置”，然后依次进入“通用”和“iPhone 储存空间”，选择 White Noise 即可查看已安装的版本。在 Android 上，打开 **设置 > 帮助和支持 > 帮助 > 关于与许可证**。**版本**和**版本号**分别显示当前安装的版本和构建号。请把它们与 GitHub Releases 上的发布名称对照，例如 `android-v2026.11.17`。Android 系统中 White Noise 的应用详情也会显示版本。

在 Linux 上，打开 **Settings > About**，并把版本与 Linux 的 GitHub 发布标签对照。

在 macOS 上，打开设置。在侧边栏底部的 **White Noise ·** 后面可以看到版本和构建号。

## 报告问题

报告问题时，请附上你的平台和系统版本，以及应用版本和构建号。请先从截图中移除他人的信息。然后按照[报告问题](/docs/troubleshooting/report-problem)操作。
