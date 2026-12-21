# 通知

macOS 版 White Noise 运行时，会在这台 Mac 上显示消息通知。Mac 版没有推送设置，关闭 White Noise 后便不会收到通知。打开设置，然后点击 **通知**。

本指南依据[已审阅的 macOS 源代码](/docs/compatibility#macos)。

## 允许通知

如果 macOS 尚未询问是否允许通知，页面会显示 **尚未允许通知** 和 **允许通知** 按钮。

1. 点击 **允许通知**。
2. 在 macOS 提示中点击 **允许**。

如果页面显示 **通知已关闭**，点击 **打开系统设置**，允许 White Noise 发送通知后返回应用。

## 开启消息通知

每个个人资料都有独立的通知设置。开启 **本地通知** 后，White Noise 运行时，这台 Mac 就会显示此资料的通知。

要在 Mac 重新启动后继续收到通知，请在[偏好设置](/docs/settings/macos#preferences)中开启 **登录时启动 White Noise**。

## 选择通知显示的内容

**选择前** 请留意，macOS 会在横幅中显示通知文本，将它保留在通知中心，还可以在锁定屏幕上显示它。

在 **预览** 下选择以下选项。

- **显示消息预览** 显示发送者、群组名称和消息文本。
- **仅发件人** 仅显示发送者。
- **全部隐藏** 显示通用通知，隐藏发送者和消息文本。

<figure><a href="/docs/macos/notifications.svg"><img src="/docs/macos/notifications.svg" alt="macOS 版 White Noise 中的“通知”设置，显示“允许通知”、“本地通知”和“预览”选项。" loading="lazy" width="760" height="672" /></a><figcaption class="type-small">“通知”设置，显示权限状态、“本地通知”和“预览”选项。点选图片可放大。</figcaption></figure>

## 从通知中直接操作

消息通知包含 **回复**（在 **输入消息** 中输入文字后点击 **发送**）和 **标记为已读**，让你无需将 White Noise 切到前台即可回应。两项操作都需要先解锁 Mac 才能执行。

## 哪些情况不会通知

- 当前打开且正在查看的聊天。
- 已静音的聊天。要静音，请在聊天列表中右键点击并选择 **静音**，或在聊天信息中选择 **静音**。
- 已归档的聊天。
- 尚未接受的邀请中的消息。收到邀请本身时会收到一次通知。

允许通知后，程序坞中的 White Noise 图标会显示未读数。

## 收不到通知时

1. 在系统设置中确认已允许 White Noise 发送通知。
2. 检查当前个人资料是否开启了 **本地通知**。
3. 检查聊天是否被静音或归档。
4. 保持 White Noise 运行。应用会在打开时检查新消息。

## 相关阅读

- [消息](/docs/using/messages/macos)
- [macOS 设置](/docs/settings/macos)
- [通知问题](/docs/troubleshooting/notifications)
