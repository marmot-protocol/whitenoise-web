# 你的个人资料

编辑你公开的 Nostr 个人资料，并选择你在 White Noise for Linux 中使用哪个账号。

文字内容依据[已审阅的 Linux 源码](/docs/compatibility#linux)。截图显示的是 `v2026.10.6-build.1`，使用合成的离线数据。控件可能有所不同；跨客户端消息传递和完整恢复尚未验证。

> 你的个人资料详情和头像是公开的。头像会公开上传到 Blossom，而不是作为加密聊天附件发送。请只发布你愿意让别人看到的信息。

## 编辑你的详细信息

1. 在导航栏中打开 **Your profile**（你的个人资料）。
2. 在账号列表中查看标有 **ACTIVE** 的账号。
3. 点击 **Edit profile**（编辑个人资料）。
4. 填写 **DISPLAY NAME**（显示名称），也可以选填 **ABOUT**（简介）、**NIP-05**（`name@example.com`）和 **LIGHTNING**（`you@wallet.com`）。发布时必须有显示名称。
5. 点击 **Publish changes**（发布更改）或按 Enter。

使用 Tab 键在各字段之间移动。**Cancel**（取消）或 Escape 会退出文本编辑，且不发布草稿。

<figure><a href="/docs/linux/profile.svg"><img src="/docs/linux/profile.svg" alt="虚构的 Tame Badger 个人资料，包含“Edit profile”和公钥二维码。" loading="lazy" width="1050" height="758" /></a><figcaption class="type-small">在一个虚构的离线账号上编辑个人资料并分享公钥。这并不演示个人资料的发布。点选图片可放大。</figcaption></figure>

## 更换头像

编辑个人资料时，点击 **Change picture**（更换头像）或个人资料头像，然后从你的电脑中选择一张图片。应用会把头像与文本表单分开上传和发布；取消文本编辑并不会撤销该上传。请等待 **Uploading picture** 完成。

如果文件无法读取或解码，请选择另一张图片。已发布头像的副本即使在你更换之后，也可能仍留在其他服务器上。

## 分享你的公钥

在个人资料的 **IDENTITY** 卡片中，点击 `npub` 旁边的 **Copy**（复制），或让别人扫描显示的二维码。即使你更改了名称或头像，公钥仍然标识此账号。

请分享公开的 `npub`，而不是私有的 `nsec`。私钥相关的控制项请参阅 [Linux 设置](/docs/settings/linux)。

## 切换账号

点击个人资料账号列表中的另一个账号。你也可以点击左侧栏中的头像，打开 **Accounts**（账号）切换器，并在那里选择账号。

使用本地密钥的账号和使用远程签名器的账号可以并行使用。已连接的账号会在后台继续接收消息。应用通常会打开你上次使用的账号；如果该账号使用远程签名器，则会在签名器重新连接期间先打开一个本地账号。

在编辑个人资料或发送消息之前，请先确认当前活动的账号。切换账号会清除“搜索所有聊天”中的搜索条件和结果。

## 添加另一个账号

1. 在个人资料的账号列表或 Accounts 切换器中点击 **Add account**（添加账号）。
2. 选择 **I have an nsec**、**Generate a new key**、**Connect with a bunker link** 或 **Pair with a remote signer**。
3. 完成登录流程。如果使用远程签名器，请保持其处于打开状态，并在其中批准连接和所请求的签名。

[Linux 设置指南](/docs/get-started/install/linux)介绍了账号创建和登录。远程签名器的私钥保存在该签名器中，无法从 White Noise 显示或导出。

## 退出登录或移除账号

个人资料页面上的 **Sign out**（退出登录）会把本地账号的密钥保留在此设备的保险库中。对于远程签名器，它会移除已保存的签名器会话并尝试远程登出；请让签名器保持可用，以便再次连接。继续之前请阅读确认提示。

> **Remove account**（移除账号）则不同：垃圾桶按钮会从此设备上删除该账号的密钥和聊天。此操作无法撤销。其他群组成员仍会把该账号视为成员；移除账号并不会让它退出其群组。在移除任何你需要保留的内容之前，请阅读[备份并恢复你的账号](/docs/using/recovery/linux)。

要移除账号，请点击账号列表或 Accounts 切换器中它的垃圾桶按钮，然后确认 **Remove**（移除）。

## 相关内容

- [联系人](/docs/using/contacts/linux)
- [Linux 设置](/docs/settings/linux)
- [备份并恢复你的账号](/docs/using/recovery/linux)
