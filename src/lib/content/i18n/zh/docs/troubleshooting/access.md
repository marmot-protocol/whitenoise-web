# 账号访问

**结果：** 你可以再次使用你的 White Noise 身份，并且清楚地了解你的私钥究竟能恢复什么。

**前提条件：** 持有该账号的设备，或你私钥的安全备份。

**操作前：** White Noise 无法重置或找回你的私钥，所以请妥善保管你的备份。你的密钥只能恢复你的身份。消息历史和群组加密状态保存在持有它们的设备上，重新安装应用或清除其数据会删除该设备上存储的对话。

对于 Android、iOS 或 macOS 的加密身份备份，请先按照[加密备份导入](/docs/settings/identity#encrypted-backup-import)操作。关于 Windows 和 Linux 保险库访问和备份限制，请在更改或删除任何文件之前，使用[备份并恢复你的账号](/docs/using/recovery/linux)。

## 诊断

1. 从已经有该账号的设备开始。如果应用能打开但行为异常，请先重启它，并按照[连接](/docs/troubleshooting/connection)逐项排查，再去改动其他内容。
2. 保留现有的安装。对话数据保存在设备上，所以请把重新安装应用或清除应用数据当作最后手段。
3. 要换到新设备？在 Android 上，从现有设备关联新设备，即可加入兼容的聊天并同步较早的消息（参阅[已关联设备](/docs/using/devices/android)），或恢复[历史记录备份](/docs/settings/android#history-backups)。在 iOS 上，将新设备关联到已登录此个人资料的设备，这样已开启关联设备的聊天就会显示在新设备上（参见[设备](/docs/settings/ios#devices)和[聊天中的关联设备](/docs/using/groups/ios#linked-devices-in-a-chat)）。在 macOS 上，请参阅[将这台 Mac 关联到另一台设备](/docs/using/recovery/macos#link-this-mac-to-another-device)。在 Windows 和 Linux 上，兼容的聊天支持关联设备（本指南尚未测试；请参阅[关联另一台设备](/docs/using/recovery/linux#link-another-device)）。在不支持设备关联的平台或聊天中，导入你的私钥会保留同一个身份，但以前的对话及其加密状态会留在旧设备上，你需要重新开始。
4. 如果你的设备或密钥可能已被盗，请把该身份视为已泄露，并通过另一个可信渠道警告你的联系人。已经存储在被盗设备上的消息会留在那里，因为加密无法抹除它们。
5. 只分享你的公钥（`npub`）。不要把私钥放进聊天和支持请求，也不要放进智能体提示词中。

## 预期结果

账号会以同一个公钥打开。在新安装上，联系人可能需要重新邀请你加入对话。

## 升级处理

如果账号仍然无法加载，请记下你的应用版本和平台。同时复制确切的错误标签，然后按照[报告问题](/docs/troubleshooting/report-problem)操作。在分享截图之前，请移除所有密钥和联系人名称。也请移除消息内容。
