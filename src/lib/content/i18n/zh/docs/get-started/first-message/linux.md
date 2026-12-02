# 发送消息

双方都需要使用 White Noise 或其他兼容的 Marmot 客户端，并账号已连接且已发布邀请密钥。Nostr 公钥以 `npub` 开头，用于标识一个人；仅有 Nostr 个人资料，并不表示对方已准备好接收加密聊天邀请。

文字内容依据[已审阅的 Linux 源码](/docs/compatibility#linux)。截图显示的是 `v2026.10.6-build.1`，使用合成的离线数据。控件可能有所不同；跨客户端消息传递和完整恢复尚未验证。

## 检查你的设置

如果 Chats（聊天）显示 **Get started**（开始使用），请先检查 **Connect to relays**（连接中继器）和 **Publish your key package**（发布你的密钥包）。使用 **Check now**（立即检查）刷新仍在等待的检查，必要时再点 **Publish**（发布）。已完成的密钥包一行会显示 **Key package published**。

如果你的账号使用远程签名器，请保持它处于打开状态，并在其中批准请求。即使已连接中继器，签名器断开也可能延迟操作。

## 开始私聊

1. 在 Chats 或 **Get started** 清单中选择 **New chat**（新建聊天）。
2. 使用 **Search contacts...**（搜索联系人）查找已保存的联系人。
3. 选择该联系人。White Noise 会创建并打开对话。

你也可以打开某人的联系人页面并选择 **Start chat**（开始聊天）。如果对方不在你的联系人列表中，请参阅[联系人](/docs/using/contacts/linux)。

## 改用 Nostr 地址开始

新建聊天中的联系人搜索是联系人选择器，不是移动端那种输入地址的界面。要与未保存为联系人的人创建群组：

1. 在 **New chat** 中选择 **New group**（新建群组）。
2. 输入 **Group name**（群组名称）。照片是可选的。
3. 在 **First member**（第一位成员）中，粘贴对方的 npub，或搜索并选择一个联系人。
4. 选择 **Create group**（创建群组）。如果你输入的地址需要解析，该操作可能会先显示 **Look up**（查找）；请在创建群组前确认解析出的对象。

群组除了你之外，至少还需要一位成员。使用此流程会创建群组；它不提供单独的私聊查找功能。管理群组请参阅[群组](/docs/using/groups/linux)。

如果因为对方没有邀请密钥而创建失败，请让对方打开其兼容客户端，连接中继器并发布密钥包。再次尝试之前，请通过你信任的渠道确认对方的公钥。

## 发送你的第一条消息

1. 打开对话。空聊天会显示 **No messages yet**（暂无消息），并提示你发送第一条消息。
2. 在 **Send a message...**（发送消息）中输入内容。
3. 按 **Enter** 发送。按 **Shift+Enter** 换行。

预期结果：你的文字会出现在对话中。本地发送结果并不能证明对方已收到或读过消息。离线写下的消息会进入设备的发送队列，等待重新连接；请不要为了解决连接问题而删除保险库或移除账号。

如果你看到 **You can't send messages to someone you blocked**（你不能给已屏蔽的人发送消息），请确认对方身份，只有在你想恢复私聊时才选择 **Unblock**（取消屏蔽）。其他失败情况请保留错误详情，并参阅[送达问题](/docs/troubleshooting/delivery)和 [Linux 诊断](/docs/settings/linux/diagnostics)。

<figure><a href="/docs/linux/composer.svg"><img src="/docs/linux/composer.svg" alt="消息输入框中的虚构草稿“松鼠借走了会议议程”，旁边有附件和麦克风控件。" loading="lazy" width="692" height="107" /></a><figcaption class="type-small">真实输入框中的虚构草稿。回形针用于添加附件；麦克风用于开始录音。没有发送任何内容。点选图片可放大。</figcaption></figure>

## 回应邀请

待处理的对话会显示 **You were invited to this group.**（你已被邀请加入此群组。）选择 **Accept**（接受）即可加入，选择 **Decline**（拒绝）即可谢绝。接受之前请先阅读邀请内容；不要把移除账号当作拒绝邀请的方式。

要分享你自己的地址，请打开 **Settings > Keys & identity > Identity**（设置 > 密钥与身份 > 身份），然后使用 **Public key (npub)** 旁边的 **Copy**（复制）。请分享 npub，切勿分享你的私钥 `nsec` 或备份密码。
