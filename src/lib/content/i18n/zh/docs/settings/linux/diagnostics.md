# Linux 诊断和本地日志

Linux 有一个诊断分享开关和一个独立的审计日志记录器。两者在你启用之前都是关闭的。开启其中一个并不等于开启另一个。

文字依据[已审阅的 Linux 源码](/docs/compatibility#linux)。截图显示的是 `v2026.10.6-build.1`，使用合成的离线数据。控件可能有所不同；跨客户端消息和完整恢复尚未验证。Linux 的控件和保留期限信息与 Android 和 iOS 指南不同。

## 分享使用情况和诊断

打开 **Settings > Advanced > Privacy**（设置 > 高级 > 隐私），然后找到 **Share usage and diagnostics**（分享使用情况和诊断）。

启用后，它会分享汇总的性能计时和中继诊断。披露说明列出：

- 一个随机的安装标识符，在你关闭分享之前一直使用。
- 应用和设备详情，包括应用版本和操作系统信息。
- 中继标签。

收集器还会收到你的 IP 地址。消息内容以及账号或群组标识符不包含在此诊断流中。已审阅的源码中未配置使用事件导出；不应把该开关的名称理解为承诺会收集每一种产品分析数据。

默认的指标收集器是 `https://otlp.ipf.dev/v1/metrics`。自定义的 `observability.toml` 配置可以更改目标地址。其保留政策未在已审阅的 Linux 源码中得到验证，因此移动端指南中的保留期限并不能确立 Linux 的保留保证。

关闭该开关即可停止今后的诊断上传。已经发送的数据无法召回。如果更改设置失败，应用会显示 **Couldn't change diagnostics sharing. Please try again.** 不要把更改失败当作分享已启用的确认。

## 记录和查看审计日志

打开 **Settings > Advanced > Audit logs**（设置 > 高级 > 审计日志）。只有在你需要记录群组诊断活动时，才开启 **Audit logs**。该页面称标识符已做哈希处理；仅靠哈希并不能让日志可以安全公开。

选择 **Refresh**（刷新）来重新加载 **Audit log files**（审计日志文件）。每一行显示文件名、大小，以及（如有）修改时间。列表为空时会显示 **No audit log files.**

该页面提供记录开关和文件删除，但没有移动端的 **Export Latest Audit Log** 或 **Share group diagnostic logs** 控件。关闭指标分享并不会关闭此记录器。

除非被覆盖，客户端还会配置位于 `https://goggles.ipf.dev/api/v1/audit-logs/` 的审计跟踪服务。已审阅的界面并不能确定该服务的上传行为或保留政策。不要因为存在本地日志列表，就认为日志绝不会被传输，也不要把指标流的标识符排除规则套用到审计日志上。

<figure><a href="/docs/linux/audit-logs.svg"><img src="/docs/linux/audit-logs.svg" alt="Audit logs 标签页，记录已关闭，有 Refresh，日志文件列表为空。" loading="lazy" width="1036" height="340" /></a><figcaption class="type-small">审计记录与诊断分享是分开的。这个独立账号没有已记录的审计文件。点选图片可放大。</figcaption></figure>

## 删除日志

> **删除之前：** 删除会永久移除所选的本地文件。如果支持人员需要它，请保留。删除本地文件不会召回已在别处分享的任何副本。

1. 在 **Audit log files** 中，选择文件旁边的 **Delete**（删除）。
2. 再次核对文件名，然后选择 **Confirm delete**（确认删除）。
3. 阅读随后出现的状态。如果该文件正在被记录，White Noise 会开始一个新文件，记录继续进行。

如果你想停止记录，也请关闭 **Audit logs**。之后可以刷新文件列表，而不会再次启用记录。

## 整理一份有用的问题报告

从 **Settings > About**（设置 > 关于）中的应用版本开始，再写上你的软件包格式（AppImage、Flatpak 或压缩包）、Linux 发行版，以及你做了什么的简短描述。附上错误文字，并说明该账号使用的是本地密钥还是远程签名器。对于连接问题，请记下 **Network & relays**（网络和中继）下已连接的中继数量。

**Advanced > Developer > Developer mode**（高级 > 开发者 > 开发者模式）会添加 **Debug** 和密钥包检查工具。技术界面可能暴露账号和群组信息。发送截图和日志之前请先检查；切勿包含 nsec、保险库密码、签名器配对密钥或备份密码。

这些指南中没有经过验证的端到端 Linux 日志导出流程。在从应用的文件夹中复制文件之前，请先询问支持人员需要哪个文件以及如何发送。参见[报告问题](/docs/troubleshooting/report-problem)和[隐私政策](/privacy)。
