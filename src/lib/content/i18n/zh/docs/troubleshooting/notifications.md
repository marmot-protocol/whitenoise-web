# 通知

**结果：** White Noise 在后台运行时，新消息会触发提醒。

通知只是提醒。没有提醒并不意味着消息失败，有提醒也不能证明消息已送达。

## 诊断

1. 打开 White Noise，查找你期待的消息。如果它出现了，请重点查看下面的提醒设置。如果它缺失，也请查看[消息送达](/docs/troubleshooting/delivery)。
2. 确保你的操作系统允许 White Noise 发送通知。你可以在设备的系统设置中管理这一权限。在 Android 上，**设置 > 通知 > 送达和电量** 会在 **Android 控制** 下把 **通知权限** 显示为已允许或已阻止，而“通知”界面上的 **Android 通知设置** 会打开系统页面。
3. 检查后台条件。省电模式、流量节省、专注模式以及后台应用限制都可能延迟或隐藏提醒。在 Android 上，**设置 > 通知 > 送达和电量** 会显示提醒是通过 **推送** 还是 **本地** 到达的，以及 **电池策略** 是已优化、不受限制还是受限制。
4. 确保设备在后台保持连接。VPN 和受限的网络可能会阻止提醒所依赖的服务。
5. 检查该聊天的静音设置（以及在支持该选项时的提及设置）。群组请参阅 [Android](/docs/using/groups/android#notifications-and-disappearing-messages)、[iOS](/docs/using/groups/ios#notifications-and-disappearing-messages)、[macOS](/docs/using/groups/macos) 或 [Linux](/docs/using/groups/linux)。
6. 检查 [Android](/docs/using/notifications/android)、[iOS](/docs/using/notifications/ios) 或 [Linux](/docs/using/notifications/linux) 的送达选项。手机推送通知有它们自己的数据流，详见[隐私政策](/privacy)。在 macOS 上，请参阅[通知](/docs/using/notifications/macos)。
7. 保留你的安装。为了修复提醒而重新安装，可能会删除设备上存储的对话。

## 预期结果

当应用在后台时，联系人发来的测试消息会产生提醒，并且你打开应用时消息就在那里。

## 升级处理

报告应用版本、平台、操作系统版本以及你更改过的所有设置。在截图中隐藏消息预览和联系人名称。
