# 隐私控制

Windows 和 Linux 版 White Noise 的隐私控件涵盖设备保险库、通知、网络请求和本地屏蔽联系人。聊天加密可以保护消息内容的隐私。公开的个人资料、已下载的文件和部分应用设置不受此加密保护。

文字说明依据 `v2026.11.27-build.2` 版本（参见[兼容性](/docs/compatibility#linux-and-windows)）。除非另有说明，否则适用于 Windows 和 Linux。截图取自 Linux 应用的 `v2026.10.6-build.1` 版本，使用模拟的离线数据。跨客户端消息传递及完整恢复尚未验证。

## 锁定设备保险库

在状态栏或聊天列表菜单中选择 **Lock now**，也可以按 **Ctrl+P** 后从命令列表中选择它。锁定后，应用会断开连接并清除保险库密钥和会话状态。窗口会停留在密码界面。输入保险库密码即可重新连接。

锁定或重启 White Noise 时，远程签名器账号会断开连接。身份私钥仍保存在签名器中，设备保险库则保存客户端会话密钥和本地密钥。

**Close to tray** 只会隐藏窗口，保险库仍保持打开。本文的指南不包含空闲时自动锁定、生物识别登录或阻止截图的设置。离开电脑时，也请锁定电脑屏幕。

请妥善保管保险库密码。忘记密码后，只能删除保险库及其加密的私密数据。更换设备或进行会删除数据的重置前，请先阅读[备份并恢复你的账号](/docs/using/recovery/linux)。

## 了解本地存储了什么

保险库会保护账号的私密数据，以及用于加密发送队列、媒体缓存等本地存储的密钥。加密范围包括这些存储，不包括整个文件夹。White Noise 会将草稿、私有昵称和屏蔽状态等设置写入单独的设置文件，也会单独保存隐藏消息的 ID。这些文件不受保险库密码保护。

你主动保存或导出的文件也不受此保护。请保护你的电脑账号和存储设备，并在分享前检查备份内容。**Settings > Privacy & storage > Data folder** 会显示应用的数据文件夹。Linux 上，部分独立配置文件可能不在这个文件夹中。

在 Windows 上，安装程序和便携版 zip 都使用 `%LOCALAPPDATA%\whitenoise` 作为数据文件夹。卸载 White Noise 或重新运行安装程序会删除其中的内容。请先阅读[安装并设置 White Noise](/docs/get-started/install/linux#windows)中的警告。

## 限制自动链接请求

如果希望应用不自动获取消息中的链接，请打开 **Settings > Connection**，关闭 **Link previews**。此设置默认开启。提供预览的网站可看到你的 IP 地址。关闭开关只会阻止新的自动预览请求，先前的请求和附件下载不受影响。

打开消息链接时，可能会显示 **Open this link?**（打开此链接？），并附上其网站和完整 URL，然后才交给你的浏览器。选择 **Open**（打开）之前请检查这两项。选择 **Always open links to this site**（始终打开此网站的链接）会跳过以后对该网站的确认。在 **Trusted link sites** 下移除某个网站，或使用 **Forget all**，再点 **Confirm forget all**，即可恢复对列表中网站的确认。

打开链接时的确认提示不会停止自动预览请求。要停止这些请求，请单独关闭预览。

<figure><a href="/docs/linux/privacy.svg"><img src="/docs/linux/privacy.svg" alt="较早版本的隐私选项卡，Link previews 已开启，Share usage and diagnostics 已关闭。" loading="lazy" width="1036" height="356" /></a><figcaption class="type-small">较早版本的链接预览和诊断共享设置。当前版本将 Link previews 放在 Settings &gt; Connection 中，将诊断共享放在 Settings &gt; Privacy &amp; storage 中。选择图片可放大。</figcaption></figure>

<a id="location-cards"></a>

## 位置

第一张位置卡片会在加载地图数据前询问你。之后可在 **Settings > Connection > Location maps** 中更改设置。地图图片来自 OpenStreetMap，它可以看到你的 IP 地址和所查看的区域。应用会将位置按约 100 米的精度取整，并发送给 Nominatim 获取地名。关闭 **Link previews** 也会隐藏这些卡片。

**Open locations in** 可将位置卡片的外部链接设为 OpenStreetMap、Apple Maps、Kagi Maps 或 Google Maps。打开链接时，位置会发送给你选择的网站，卡片本身仍使用 OpenStreetMap。

在消息输入框的 **More tools** 下，选择 **Send location** 可将你在地图上标记的点发送到聊天。点击 **Send location** 确认前不会发送。在 Linux 上，**Use current location** 会向系统请求你的位置。在 Windows 上，此选项会报告无法获取位置，请自行在地图上放置图钉。

## 通知预览

打开 **Settings > Notifications**，关闭 **Message previews**，即可用 **New message** 替换消息正文。通知标题仍会发送到桌面。如果不希望桌面接收这些信息，请关闭 **Desktop notifications**，并检查系统的通知和锁屏设置。

已屏蔽的发送者和已静音的对话不会触发通知。其他条件参阅[通知](/docs/using/notifications/linux)。

## 屏蔽联系人

1. 打开对方的联系人页面。
2. 选择 **Block**（屏蔽），阅读 **Block this contact?**（屏蔽此联系人？），然后用 **Block** 确认。

屏蔽只在本地生效，不会发布任何内容。除非手动显示，否则对方的消息会一直隐藏，而且与对方的私聊将不再提供消息输入框。聊天记录仍会保留。要恢复聊天，请在对方的联系人页面或私聊中选择 **Unblock**。对方仍会留在共同加入的群组中，其他设备上的消息副本也会保留。

桌面应用没有手机应用的 **Block and Report** 功能。有关查找联系人和管理本地名称的方法，请参阅[联系人](/docs/using/contacts/linux)。

## 代理和诊断的限制

**Settings > Connection > SOCKS5 proxy** 下提供 **Use a SOCKS5 proxy**。保存更改并重启应用后生效。中继器名称通过代理解析，检查媒体托管服务器时仍使用本地 DNS。外部浏览器、其他应用和 Windows 版的更新检查不经过代理，所以这项设置只涵盖 White Noise 的中继器连接和应用连接。

**Share usage and diagnostics** 和 **Audit logs** 是两个需单独开启的控件，默认都关闭。指标可能包含安装标识符、应用和设备详情以及中继器标签。数据收集服务会收到你的 IP 地址。审计日志包含诊断活动和哈希处理后的标识符。服务器的数据保留期限及审计日志收集服务的传输行为尚未验证。开启前或分享日志前，请先阅读[诊断和本地日志](/docs/settings/linux/diagnostics)。

你的 Nostr 个人资料和头像是公开的。请使用你愿意公开发布的名称和照片；加密聊天附件走的是另一条路径。参阅[你的个人资料](/docs/using/profiles/linux)和[隐私政策](/privacy)。
