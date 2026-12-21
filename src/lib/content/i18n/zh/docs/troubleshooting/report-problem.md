# 报告问题

一份好的报告会描述发生了什么以及在哪里发生，然后把它与你的预期作比较。它会尽可能少地分享对话数据。

**隐私优先。** 截图和日志可能暴露你联系人的名称和密钥。复制的消息也会暴露其中的文字。请裁剪或遮盖其他人的详情，并在分享他们写的任何内容之前先征得他们的同意。群组诊断日志是单独的、需要主动选择加入的选项，并包含群组和消息标识符。在 iOS 和 Android 上，开启日志分享会把符合条件的日志自动上传到 IPF。在 macOS 上，开启此项也可能上传 Mac 上已有的日志。

## 在哪里报告

在 Android 上，打开 **设置 > 帮助和支持 > 联系 White Noise 团队**，它会在有个人资料处于使用状态时出现。在 iOS 上，打开 **设置 > 与支持人员聊天**。在 macOS 上，打开设置，进入**支持**，然后点击**开始聊天**或**打开聊天**。在 Windows 和 Linux 上，打开 **Settings > Help & about > Reach out to support**。以上方式都会在 White Noise 内部打开帮助。对于可以复现的错误，请选择受影响的项目：

- [Android 问题](https://github.com/marmot-protocol/whitenoise-android/issues)
- [iOS 问题](https://github.com/marmot-protocol/whitenoise-ios/issues)
- [macOS 问题](https://github.com/marmot-protocol/whitenoise-mac/issues)
- [Windows 和 Linux 问题](https://github.com/marmot-protocol/whitenoise-linux/issues)
- [智能体连接器问题](https://github.com/marmot-protocol/mdk/issues)
- [网站问题](https://github.com/marmot-protocol/whitenoise-web/issues)

## Android 错误报告界面

打开 **设置 > 帮助和支持 > 帮助 > 报告错误**。首先，White Noise 会显示一个审阅界面，说明没有附加任何内容：消息、媒体、联系人、个人资料详情、密钥和日志都不会进入表单。点按 **打开 GitHub** 打开公开的 issue 表单，然后检查你添加的任何内容。如果没有可用的浏览器，请返回“帮助”，或在安装浏览器后再试。

## 报告之前

关于 Windows 和 Linux 的日志控件及其隐私限制，请参阅 [Linux 和 Windows 诊断与本地日志](/docs/settings/linux/diagnostics)。在 macOS 上，请参阅 [macOS 诊断和本地日志](/docs/settings/macos/diagnostics)。

1. 记下你的平台和设备。也请加上你的 White Noise 版本；[兼容性](/docs/compatibility#find-your-version)说明了在哪里可以找到它。
2. 写下导致问题的步骤以及问题发生的时间。如果出现了错误标签，也请原样复制下来。
3. 把两种状态区分开。在你设备上标记为已发送的消息，只是本地状态。它并不表明收件人已读，所以请通过另一个渠道询问收件人，来确认对方是否收到或已读。在 Android 上，**消息详情** 只会对到达你设备的消息显示 **已接收**，它不是你所发送消息的送达回执。
4. 使用[连接](/docs/troubleshooting/connection)检查你的连接。中继或 VPN 可能会阻止或延迟流量。网络提供商也可能这样做，而 White Noise 的连接依赖于所有这些环节。
5. 对于通知缺失，请确认操作系统允许 White Noise 向你发送通知并在后台运行。把通知当作一种便利；送达要由收件人来确认。

## 保持本地数据完好

清除应用数据或重置应用可能会移除你的对话所依赖的本地状态，重新安装也有同样的效果。仅凭你的身份密钥并不能恢复 MLS 对话历史。在尝试这些步骤中的任何一个之前，请先报告问题。

## 智能体问题

对于已连接的智能体，请附上运行时的名称（例如 Hermes 或 Claude Code）以及智能体的回复。再加上已去除私密内容的连接器错误。连接器指南位于 MDK 代码仓库中。

## 预期结果

维护者可以复现或缩小问题范围，而你的私密对话仍然保持私密。
