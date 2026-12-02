# Linux 设置

从导航栏打开 **Settings**（设置）。主页提供任务和类别；一个类别可以有多个页面。下面的路径使用英文标签。

文字依据[已审阅的 Linux 源码](/docs/compatibility#linux)。截图显示的是 `v2026.10.6-build.1`，使用合成的离线数据。控件可能有所不同；跨客户端消息和完整恢复尚未验证。

<figure><a href="/docs/linux/settings-overview.svg"><img src="/docs/linux/settings-overview.svg" alt="Linux 设置类别，包括 Appearance、General、Notifications、Keys and identity、Storage 和 Advanced。" loading="lazy" width="1036" height="580" /></a><figcaption class="type-small">选择一个设置类别，然后选择任务或页面。点选图片可放大。</figcaption></figure>

## 常规和外观

### General > Startup

选择 **Launch at login**（登录时启动）、**Start minimized to tray**（启动时最小化到托盘）、**Close to tray**（关闭到托盘）和 **Restore last selected chat on launch**（启动时恢复上次选择的聊天）。最小化启动在下次启动时生效。关闭到托盘会隐藏窗口，而不是退出。

### General > Language

设置 **Interface language**（界面语言）、**Time format**（时间格式）和 **Date format**（日期格式）。可用语言有英语、意大利语、德语和日语。

### General > Messaging

配置 **One-tap reactions**（一键回应）和 **Custom emoji**（自定义表情），包括导入 Nostr 表情包。预览和导入表情包会联系其图片主机。

### Appearance > Theme

浏览 **Dark**（深色）和 **Light**（浅色）主题。悬停会预览主题；移开或按 Esc 会恢复你已保存的选择。点击即可保留某个主题。

### Appearance > Interface

调整阅读和对话控件：

- **Interface zoom**（界面缩放）和 **Message text size**（消息文字大小）。
- **Emoji style**（表情样式）和 **Scroll speed**（滚动速度）。
- **Reduce motion**（减少动态效果）和 **Centred conversation**（居中对话）。
- **Message line limit**（消息行数上限）。行数上限为 0 时，消息保持展开。

### Appearance > Avatars

更改头像外观。

**Folders**（文件夹）用于整理聊天及其自动归档规则。日常聊天控件请参阅[消息](/docs/using/messages/linux)。按 Enter 发送消息，按 Shift+Enter 插入换行；这些指南不假定 Linux 上存在移动端的回车键偏好设置。

## 通知

打开 **Settings > Notifications**：

- **Desktop notifications**（桌面通知）会在你当前没有查看的对话有新消息时提醒你。
- **Play a sound**（播放声音）控制通知声音。
- **Interface sounds**（界面声音）会在消息发出、收到或发送失败时播放短促的提示音。
- **Show message preview**（显示消息预览）控制通知正文。关闭时会用 **New message** 替代它；不会移除通知标题。
- **Send test**（发送测试）会使用当前的声音和预览选择发送一条测试通知，即使 Desktop notifications 已关闭。

应用需要保持运行且处于未锁定状态才能接收消息。**Close to tray** 会让它保持运行；锁定会关闭连接，直到你解锁。桌面通知的显示还取决于你的 Linux 通知服务。参见[通知](/docs/using/notifications/linux)。

## 语音

**Speech > Dictation**（听写）包含语音转文字控件，**Speech > Read aloud**（朗读）包含朗读控件。语音转文字在你启用后于本地处理音频；所需的语音模型可能需要下载。参见[照片、文件和语音消息](/docs/using/media/linux)。

## 网络和身份

**Network & relays > Relays**（网络和中继 > 中继）显示连接状态以及你已发布的发件箱和收件箱列表。**Linked events**（关联事件）设置获取事件所用的中继，以及用来打开 Nostr 事件的网页客户端。这些是不同的列表：获取事件的中继并不是你的聊天中继设置。参见[中继](/docs/settings/relays)。

**SOCKS5 proxy**（SOCKS5 代理）的控件需要 **Save**（保存）并重启应用。请使用数字 IP 地址和端口，而不是 URL 或主机名。启用凭据时，它们会存储在保险库中。中继名称由代理解析，但媒体主机检查仍使用本地 DNS，而外部浏览器和其他应用不使用此设置。

**Keys & identity**（密钥和身份）有三个页面：

- **Identity**（身份）：查看并复制你的 **Public key (npub)**（公钥）。
- **Key packages**（密钥包）：**Publish**（发布）、**Refresh**（刷新）和 **Rotate**（轮换）邀请密钥。轮换会使当前的密钥包失效；它不是账号备份。
- **Security**（安全）：**Change vault password**（更改保险库密码），以及针对本地密钥账号的 **Export encrypted key (ncryptsec)**（导出加密密钥）和 **Reveal private key (nsec)**（显示私钥）。远程签名器的私钥无法在此显示或导出。

在更改密码或移除账号之前，请阅读[备份和恢复你的账号](/docs/using/recovery/linux)。账号切换和 **Sign out**（退出登录）位于账号或个人资料界面，而不是移动端的“个人资料密钥”页面。

## 存储

**Settings > Storage**（存储）显示 **Cached attachments**（已缓存的附件）和 **Clear cache**（清除缓存）操作，以及 **Location**（位置）、**Create backup...**（创建备份）、**Import...**（导入）和 **Last backup**（上次备份）。

> **清除或导入之前：** 清除缓存会移除本地缓存的附件。导入备份会替换已保存的设置和其他包含的文件。尽管该行的标签是 **Back up everything**，存储备份并不包含账号密钥、群组加密状态或消息历史。请另外保留一份身份备份，并先阅读[恢复指南](/docs/using/recovery/linux)。

使用 **Location > Copy** 或 **Open folder**（打开文件夹）来找到应用的数据目录。设置目录是分开的，所以此位置并不是应用文件的完整清单。

## 高级、AI 代理和关于

**Advanced > Privacy**（高级 > 隐私）包含 **Link previews**（链接预览）、**Location maps**（位置地图）、**Open locations in**（用以下方式打开位置）、**Share usage and diagnostics**（分享使用情况和诊断）和 **Trusted link sites**（受信任的链接站点）。**Advanced > Audit logs**（审计日志）管理已记录的日志文件。诊断分享和审计日志记录默认都是关闭的。参见[隐私控制](/docs/using/privacy/linux)和 [Linux 诊断和本地日志](/docs/settings/linux/diagnostics)。

**Advanced > Developer > Developer mode**（开发者模式）会显示 **Debug** 和技术性的密钥包工具。普通消息收发不需要它。

**AI agents**（AI 代理）提供连接器的设置提示。在把提示复制给你自己运行并信任的代理之前，请先检查它。它包含当前账号的公开 npub，而不包含私钥；White Noise 不会替你安装连接器。

**About**（关于）显示应用版本和会话信息。不要假定 Windows 的自动更新控件在 Linux 上可用；请使用适用于你安装方式的 Linux 发布版或软件包说明。
