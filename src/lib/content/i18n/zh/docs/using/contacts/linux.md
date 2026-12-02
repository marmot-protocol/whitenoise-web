# 联系人

打开 **Contacts**（联系人），可以浏览 **People**（人员）列表、开始对话，或在不同客户端之间迁移联系人列表。

文字内容依据[已审阅的 Linux 源码](/docs/compatibility#linux)。截图显示的是 `v2026.10.6-build.1`，使用合成的离线数据。控件可能有所不同；跨客户端消息传递和完整恢复尚未验证。

## 打开联系人并开始聊天

1. 在 People 列表中选择一个人。
2. 查看对方的名称和公钥。如有相关信息，该页面还会显示密钥包状态、共同的中继器和共同的群组。
3. 点击 **Start chat**（开始聊天）。

你也可以在 Chats 中使用 **New chat**（新建聊天）并在联系人选择器中搜索。参阅[发送消息](/docs/get-started/first-message/linux)。

显示名称并不是唯一标识符。在依赖熟悉的名称或图片之前，请通过你已信任的渠道核对对方的公钥。

## 为某人设置私人昵称

1. 打开该联系人。
2. 在 **Nickname**（昵称）中输入标签。
3. 按 Enter 保存。

昵称只改变你本地的标签，不会改变对方已发布的 Nostr 个人资料。清空该栏并按 Enter 即可移除昵称。昵称只保存在本地，但联系人导出文件会包含昵称，因此请不要把导出文件当作只含公开信息的文件来分享。

## 复制或显示联系人的公钥

点击 `npub` 旁边的 **Copy**（复制），或点击 **Show as QR**（显示为二维码）来显示对方的二维码。如果想分享你自己的账号，请打开[你的个人资料](/docs/using/profiles/linux#share-your-public-key)。

## 导出联系人

> 导出的联系人文件可在 White Noise 之外读取。其中包含名称、公钥、你的私人昵称和屏蔽状态。请把它保存在合适的位置，并在分享之前检查。

1. 打开 Contacts。
2. 在联系人栏底部，点击 **Export CSV**（导出 CSV）或 **Export JSON**（导出 JSON）。
3. 在保存对话框中选择文件保存位置。

只有在你已有联系人时才会出现这些按钮。这是联系人列表的导出，不是对你的账号、消息或群组加密状态的备份。

<figure><a href="/docs/linux/contacts.svg"><img src="/docs/linux/contacts.svg" alt="空白的 People 栏，包含 Search contacts 和 Import contacts 控件。" loading="lazy" width="365" height="250" /></a><figcaption class="type-small">People 栏包含联系人搜索和 Import contacts。导出控件在有联系人之后才会出现。点选图片可放大。</figcaption></figure>

## 导入联系人

> 导入会通过关注操作把人员添加到你的 Nostr 联系人列表。你发布的联系人列表并不是私人通讯录。新添加的记录会在本地恢复昵称和屏蔽状态。

1. 打开 Contacts，点击栏底部的 **Import contacts**（导入联系人）。
2. 选择联系人的 `.csv` 或 `.json` 导出文件。
3. 等待结果，其中会报告有多少联系人已添加、已跳过或失败。

已有联系人和重复的公钥会被跳过，而不是被覆盖。导入的名称不会取代对方已发布的个人资料名称，后者是从 Nostr 获取的。

请以 White Noise Linux 导出的文件为格式参照。CSV 文件需要完全一致的表头 `name,npub,nickname,blocked`，其中 blocked 列填 `true` 或 `false`。JSON 文件需要一个记录数组，每条记录恰好包含 `name`、`npub`、`nickname`（字符串）和 `blocked`（布尔值）。每个公钥都必须是有效的 `npub`。

如果导入失败，请修正所指出的记录，然后重新导入。如果是中继器错误，请先查看 [Linux 设置](/docs/settings/linux)再重试；已添加的联系人会被跳过。

## 移除或屏蔽某人

> 移除联系人会改变你已发布的联系人列表。它不会让你们任何一方退出你们已共同所在的群组。

在联系人页面上，选择 **Remove contact**（移除联系人）并确认 **Remove**（移除）。

屏蔽是另一个独立的本地操作。选择 **Block**（屏蔽）并确认，即可隐藏对方的消息，并阻止与对方私聊。该屏蔽不会发布任何内容。**Unblock**（取消屏蔽）可撤销。屏蔽不会把对方从共同群组中移除，也不会清除对方已经收到的消息；参阅[隐私控制](/docs/using/privacy/linux)。

## 相关内容

- [你的个人资料](/docs/using/profiles/linux)
- [群组](/docs/using/groups/linux)
- [隐私控制](/docs/using/privacy/linux)
