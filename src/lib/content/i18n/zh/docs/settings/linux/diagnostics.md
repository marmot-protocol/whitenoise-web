# Linux 和 Windows 诊断与本地日志

<a id="linux-diagnostics-and-local-logs"></a>

Linux 和 Windows 上的 White Noise 有诊断共享开关，也有独立的审计日志记录功能。两者默认都关闭。开启其中一项并不等于开启另一项。

文字说明依据 `v2026.11.27-build.2` 版本（参见[兼容性](/docs/compatibility#linux-and-windows)），适用于 Windows 和 Linux。截图取自 Linux 应用的 `v2026.10.6-build.1` 版本，使用模拟的离线数据。跨客户端消息传递及完整恢复尚未验证。这里的控件和数据保留说明与 Android 和 iOS 指南不同。

## 分享使用情况和诊断

打开 **Settings > Privacy & storage**，在 **Usage reporting** 中找到 **Share usage and diagnostics**。

启用后，它会分享汇总的性能计时和中继诊断。披露说明列出：

- 一个随机的安装标识符，在你关闭分享之前一直使用。
- 应用和设备详情，包括应用版本和操作系统信息。
- 中继标签。

数据收集服务也会收到你的 IP 地址。这项诊断数据不会包含消息内容和账号或群组的标识符。此版本没有配置使用事件导出，开关名称并不表示应用会收集所有类型的产品分析数据。

默认的指标收集地址是 `https://otlp.ipf.dev/v1/metrics`。可通过自定义 `observability.toml` 配置更改地址。应用提示尚未验证该服务的数据保留政策，因此手机指南中所述的保留期限并不能保证桌面应用的数据保留期限。

关闭该开关即可停止今后的诊断上传。已经发送的数据无法召回。如果更改设置失败，应用会显示 **Couldn't change diagnostics sharing. Please try again.** 不要把更改失败当作分享已启用的确认。

## 记录和查看审计日志

打开 **Settings > Advanced**，找到 **Audit logs**。只有在需要记录群组诊断活动时才开启 **Audit logs**。页面说明标识符会经过哈希处理，但仅凭这一点无法保证日志可以安全公开。

选择 **Refresh**（刷新）来重新加载 **Audit log files**（审计日志文件）。每一行显示文件名、大小，以及（如有）修改时间。列表为空时会显示 **No audit log files.**

该页面提供记录开关和文件删除，但没有移动端的 **Export Latest Audit Log** 或 **Share group diagnostic logs** 控件。关闭指标分享并不会关闭此记录器。

客户端还会配置审计日志收集地址，未自定义时为 `https://otlp.whitenoise.chat/v1/logs`。应用界面没有说明该服务的上传行为或保留政策。本地日志列表的存在不代表日志永远不会被发送，也不要以为指标数据流排除标识符的做法同样适用于审计日志。

<figure><a href="/docs/linux/audit-logs.svg"><img src="/docs/linux/audit-logs.svg" alt="较早版本的审计日志设置，记录功能关闭，显示 Refresh 和空白的日志文件列表。" loading="lazy" width="1036" height="340" /></a><figcaption class="type-small">图示取自较早版本（v2026.10.6-build.1），当时 Advanced 使用选项卡布局。当前版本将 Audit logs 直接放在 Settings &gt; Advanced 下。审计日志记录独立于诊断共享，此隔离的账号没有记录任何审计文件。选择图片可放大。</figcaption></figure>

## 删除日志

> **删除之前：** 删除会永久移除所选的本地文件。如果支持人员需要它，请保留。删除本地文件不会召回已在别处分享的任何副本。

1. 在 **Audit log files** 中，选择文件旁边的 **Delete**（删除）。
2. 再次核对文件名，然后选择 **Confirm delete**（确认删除）。
3. 阅读随后出现的状态。如果该文件正在被记录，White Noise 会开始一个新文件，记录继续进行。

如果你想停止记录，也请关闭 **Audit logs**。之后可以刷新文件列表，而不会再次启用记录。

## 整理一份有用的问题报告

请先提供从 **Settings > Help & about** 查到的应用版本、软件包类型（Windows 安装程序或便携版 zip、AppImage、Flatpak 或 tar 包）、Windows 版本或 Linux 发行版，以及简要的操作过程。请附上错误文本，并说明账号使用本地私钥还是远程签名器。如果是连接问题，请记下 **Settings > Connection > Relay status** 中已连接的中继器数量。

**Settings > Advanced > Developer mode** 会添加 **Debug** 和 **KP inspector**。技术界面可能显示账号和群组信息。发送截图和日志前请仔细检查，切勿在其中包含 nsec、保险库密码、签名器配对密钥或备份密码。

这些指南尚未验证日志导出的操作步骤。从应用文件夹复制文件前，请先询问支持团队需要哪个文件，以及如何发送。请参阅[报告问题](/docs/troubleshooting/report-problem)和[隐私政策](/privacy)。
