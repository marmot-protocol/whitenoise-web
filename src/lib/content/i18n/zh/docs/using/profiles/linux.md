# 你的个人资料

在 Windows 和 Linux 上的 White Noise 中编辑公开的 Nostr 个人资料，并选择要使用的账号。

文字说明依据 `v2026.11.27-build.2` 版本（参见[兼容性](/docs/compatibility#linux-and-windows)），适用于 Windows 和 Linux。截图取自 Linux 应用的 `v2026.10.6-build.1` 版本，使用模拟的离线数据。跨客户端消息传递及完整恢复尚未验证。

> 你的个人资料详情和照片都是公开的。个人资料照片会上传到公开的 Blossom 图片服务器，不像聊天附件那样经过加密。请只发布你愿意让别人看到的信息。

## 编辑你的详细信息

> **发布前请注意：** 发布后，你的显示名称、个人简介、已验证的地址和闪电网络地址会在 Nostr 中继器上公开。

1. 在导航栏中打开 **Your profile**（你的个人资料）。
2. 在账号列表中查看标有 **ACTIVE** 的账号。
3. 点击 **Edit profile**（编辑个人资料）。
4. 填写 **DISPLAY NAME**。也可以填写 **ABOUT**、**VERIFIED ADDRESS**（例如 `name@example.com` 这样的 NIP-05 Nostr 地址）和 **LIGHTNING**（`you@wallet.com`）。发布时必须填写显示名称。
5. 查看按钮上方的提示，再选择 **Publish text changes**。

可以按 Tab 在字段间移动。选择 **Cancel text edit** 会丢弃文字草稿，不会发布。

<figure><a href="/docs/linux/profile.svg"><img src="/docs/linux/profile.svg" alt="较早版本的虚构个人资料 Tame Badger，显示 Edit profile 和公钥二维码。" loading="lazy" width="1050" height="758" /></a><figcaption class="type-small">较早版本的虚构离线账号，展示如何编辑个人资料和分享公钥。图中没有演示资料发布。选择图片可放大。</figcaption></figure>

## 更换头像

> **更改照片前：** 一旦选中新的照片，应用会立即上传并发布，与文字表单分开处理。**Cancel text edit** 无法撤销上传。

编辑个人资料时，点击 **Change picture** 或个人资料头像，然后从电脑中选择图片。等待 **Uploading and publishing your picture…** 完成。

如果文件无法读取或解码，请选择另一张图片。已发布头像的副本即使在你更换之后，也可能仍留在其他服务器上。

## 分享你的公钥

在个人资料的 **IDENTITY** 卡片中，点击 `npub` 旁边的 **Copy**（复制），或让别人扫描显示的二维码。即使你更改了名称或头像，公钥仍然标识此账号。

只分享公钥 `npub`，切勿分享私钥 `nsec`。有关私钥控件，请参阅 [Linux 和 Windows 设置](/docs/settings/linux#account--devices)。

## 切换账号

点击个人资料账号列表中的另一个账号。你也可以点击左侧栏中的头像，打开 **Accounts**（账号）切换器，并在那里选择账号。

使用本地密钥的账号和使用远程签名器的账号可以并行使用。已连接的账号会在后台继续接收消息。应用通常会打开你上次使用的账号；如果该账号使用远程签名器，则会在签名器重新连接期间先打开一个本地账号。

在编辑个人资料或发送消息之前，请先确认当前活动的账号。切换账号会清除“搜索所有聊天”中的搜索条件和结果。

## 添加另一个账号

1. 在个人资料的账号列表或 Accounts 切换器中点击 **Add account**（添加账号）。
2. 要创建新身份，请选择 **Create an account**。要使用已有的账号，请选择 **Use an existing account**，然后用 **Import a secret key (nsec)**、**Connect with a bunker link** 或 **Pair with a remote signer** 登录。
3. 完成登录流程。如果使用远程签名器，请保持其处于打开状态，并在其中批准连接和所请求的签名。

请参阅[安装并设置 White Noise](/docs/get-started/install/linux#add-an-account)中的账号创建和登录步骤。远程签名器的私钥保存在签名器内，White Noise 无法显示或导出。

<a id="sign-out-or-remove-an-account"></a>

## 退出登录或清除账号

> **退出登录前：** **Sign out** 会从此设备删除该账号的私有联系人备注和照片。

在个人资料页面选择 **Sign out** 后，界面会询问 **Sign out of this account?**。本地账号会把密钥和聊天保留在此设备的保险库中，你无需输入私钥即可重新登录。如果账号使用远程签名器，聊天会保留，重新登录时需要再次连接签名器。

> **清除前：** **Sign out and wipe** 会删除该账号在此设备上的密钥和聊天，且无法撤销。如果没有已关联的设备，此设备会先尝试退出聊天。其他已关联的设备会保留各自的聊天。请先阅读[备份并恢复你的账号](/docs/using/recovery/linux)，并备份身份。

要清除账号，请在其个人资料页面选择 **Sign out and wipe**，查看 **Sign out and wipe your profile?** 提示，再选择 **Sign out and wipe** 确认。

## 相关内容

- [联系人](/docs/using/contacts/linux)
- [Linux 和 Windows 设置](/docs/settings/linux)
- [备份并恢复你的账号](/docs/using/recovery/linux)
