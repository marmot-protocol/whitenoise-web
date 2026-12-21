# 通知

在 Windows 和 Linux 上的 White Noise 中管理桌面提醒、声音和消息预览。

文字说明依据 `v2026.11.27-build.2` 版本（参见[兼容性](/docs/compatibility#linux-and-windows)）。除非另有说明，否则适用于 Windows 和 Linux。截图取自 Linux 应用的 `v2026.10.6-build.1` 版本，使用模拟的离线数据。跨客户端消息传递及完整恢复尚未验证。

## 选择桌面上显示什么

> 桌面通知显示在加密对话之外。你桌面的通知中心或锁屏界面可能会暴露它们。关闭消息预览只会隐藏正文，不会隐藏通知标题。

1. 打开 **Settings > Notifications**（设置 > 通知）。
2. 在 **Desktop alerts** 下，用 **Desktop notifications** 开启或关闭消息提醒。
3. 用 **Desktop alert sound** 设置通知声音。
4. 关闭 **Message previews** 可用 **New message** 代替消息正文。
5. 选择 **Send a test notification** 旁的 **Send test**，检查当前的声音和预览设置。

需先开启 **Desktop notifications**，才可使用声音、预览和测试控件。新安装的应用默认开启桌面通知、声音和预览。通过共享屏幕使用 White Noise 前，请先检查这些设置。

**In-app sounds** 下的 **Message tones** 是独立开关，用于控制发出、收到或未能发送消息时的短提示音。若想让应用内的提示音也保持静音，请关闭此开关。

在 Windows 上，提醒由通知区域的临时 White Noise 图标发出，使用 Windows 的 Asterisk 系统提示音。在 Linux 上，提醒由桌面系统的通知服务显示。

<figure><a href="/docs/linux/notifications.svg"><img src="/docs/linux/notifications.svg" alt="较早版本的桌面通知、提示音、消息预览开关和 Send test 按钮。" loading="lazy" width="1110" height="442" /></a><figcaption class="type-small">较早版本的通知设置。当前版本将这些设置归入 Desktop alerts 和 In-app sounds。选择图片可放大。</figcaption></figure>

## 将单个对话静音

1. 在聊天列表中右键点击该对话所在的行。
2. 选择 **Mute**（静音）。
3. 之后想恢复提醒时，右键点击该行并选择 **Unmute**（取消静音）。

静音改变的是你的本地偏好，不会改变群组成员关系或其他人的设置。它与为整个应用关闭桌面通知是两回事。

对话标题栏中的铃铛会打开 **Mentions** 收件箱。要静音或取消静音，请在聊天列表菜单中选择 Mute 或 Unmute。

## 了解何时会发出提醒

查看其他聊天或应用在后台运行时，收到的消息可能会触发通知。如果 White Noise 窗口处于活动状态，且你正在查看收到消息的对话，则不会发出通知。

已静音的聊天、你自己的消息和被你屏蔽的人发来的消息都不会触发提醒。编辑、回应、删除和系统消息也不会作为新消息提醒。你查看其他账号时，已连接的账号仍可在后台接收消息。

桌面提醒需要 White Noise 正在运行，且账号保持连接。使用 **Lock now** 会停止应用收发消息，直到你重新输入密钥库密码。应用关闭时，没有推送服务发出通知。

## 如果提醒或提示音缺失

1. 确认 **Desktop notifications** 已开启，然后选择 **Send test**。在 Linux 上，应用会显示通知服务是否接受了测试通知。在 Windows 上，应用会请你自行查看测试提醒。
2. 检查系统的通知设置、勿扰或专注模式，以及声音输出。这些设置可能会隐藏通知或将其静音，即使 White Noise 已请求发出通知。
3. 检查对话是否已静音。
4. 要检查实时消息，请离开该对话，或把焦点移到另一个窗口。如果你正打开该对话且应用窗口处于焦点，即使收到消息也不会发出提醒。
5. 如果消息本身尚未送达，除了通知开关，也请检查连接和签名器状态。

如果问题持续，请参阅[诊断和本地日志](/docs/settings/linux/diagnostics)。分享日志前，请移除你不想公开的消息内容和账号详情。

## 相关内容

- [Linux 和 Windows 设置](/docs/settings/linux)
- [群组](/docs/using/groups/linux)
- [隐私控制](/docs/using/privacy/linux)
