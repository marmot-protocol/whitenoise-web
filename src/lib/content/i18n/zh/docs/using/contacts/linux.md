# 联系人

导航栏中的 **People** 会列出你的联系人。你可以从这里打开与某人的聊天，也可以在客户端之间迁移联系人列表。

文字说明依据 `v2026.11.27-build.2` 版本（参见[兼容性](/docs/compatibility#linux-and-windows)），适用于 Windows 和 Linux。截图取自 Linux 应用的 `v2026.10.6-build.1` 版本，使用模拟的离线数据。跨客户端消息传递及完整恢复尚未验证。

## 打开联系人并开始聊天

1. 在 People 列表中选择一位朋友。
2. 查看对方的名称和公钥。如有相关信息，该页面还会显示密钥包状态、共同的中继器和共同的群组。
3. 点击 **Start chat**（开始聊天）。

你也可以在 Chats 中使用 **New chat**（新建聊天）并在联系人选择器中搜索。参阅[发送消息](/docs/get-started/first-message/linux)。

显示名称并不是唯一标识符。在依赖熟悉的名称或图片之前，请通过你已信任的渠道核对对方的公钥。

## 为某人设置私人昵称

1. 打开该联系人。
2. 在 **Nickname**（昵称）中输入标签。
3. 按 Enter 保存。

昵称只会更改你在本地看到的名称，不会修改朋友已发布的 Nostr 个人资料。要移除昵称，请清空字段并按 Enter。昵称保留在此设备上，但会包含在联系人导出文件中，因此请将导出文件视为私密资料。

## 添加私有备注和照片

> **退出登录前：** 退出账号时，私有备注和照片会从此设备删除。设置备份不包含这些内容。

1. 打开此联系人，找到 **PRIVATE NOTE AND PHOTO**。
2. 选择 **Edit private note and photo**。
3. 在 **Private note** 中输入备注，再用 **Choose photo** 或 **Change photo** 设置只有你能看到的图片。**Remove private photo** 可清除图片。
4. 选择 **Save**。

备注和照片会在设备保险库中加密，不会发布。联系人导出文件也不包含它们。

## 复制或显示联系人的公钥

在 **IDENTITY** 下点击 `npub` 旁的 **Copy**，或让对方扫描显示的二维码。若要分享你自己的账号，请打开[你的个人资料](/docs/using/profiles/linux#share-your-public-key)。

## 导出联系人

> 导出的联系人文件可在 White Noise 之外读取。其中包含名称、公钥、你的私人昵称和屏蔽状态。请把它保存在合适的位置，并在分享之前检查。

1. 打开 **People**。
2. 在联系人栏底部，点击 **Export CSV**（导出 CSV）或 **Export JSON**（导出 JSON）。
3. 在保存对话框中选择文件保存位置。

有联系人后，这些按钮才会出现。导出的文件只包含联系人列表，无法备份你的账号、消息、私有备注或群组加密状态。

<figure><a href="/docs/linux/contacts.svg"><img src="/docs/linux/contacts.svg" alt="较早版本中没有联系人的 People 栏，显示联系人搜索和 Import contacts 控件。" loading="lazy" width="365" height="250" /></a><figcaption class="type-small">较早版本的 People 栏，提供联系人搜索和 Import contacts。有联系人后才会出现导出控件。选择图片可放大。</figcaption></figure>

## 导入联系人

> 导入会通过关注操作把人员添加到你的 Nostr 联系人列表。你发布的联系人列表并不是私人通讯录。新添加的记录会在本地恢复昵称和屏蔽状态。

1. 打开 **People**，然后点击栏底部的 **Import contacts**。
2. 选择联系人的 `.csv` 或 `.json` 导出文件。
3. 等待界面显示 **Contacts imported:**，以及添加、跳过和失败的数量。

现有联系人和重复的公钥会被跳过，并保持原样。应用会从 Nostr 获取联系人的公开名称，导入的名称不会替换它。

请以 White Noise 桌面应用导出的文件为格式示例。CSV 文件的表头必须为 `name,npub,nickname,blocked`，其中 blocked 列填入 `true` 或 `false`。JSON 文件必须是由记录组成的数组，每条记录必须正好包含 `name`、`npub`、`nickname`（字符串）和 `blocked`（布尔值）。每个公钥都必须是有效的 `npub`。

如果导入失败，请修正提示所指的记录后重试。遇到中继器错误时，请先参阅 [Linux 和 Windows 设置](/docs/settings/linux#connection)中的 **Settings > Connection**，再重试。已添加的联系人会自动跳过。

## 移除或屏蔽某人

> 移除联系人会改变你已发布的联系人列表。它不会让你们任何一方退出你们已共同所在的群组。

在联系人页面选择 **Remove contact**，查看 **Remove this contact?** 提示，然后选择 **Remove** 确认。

屏蔽是单独的本地操作。选择 **Block** 并确认后，对方的消息会隐藏，你也无法与对方私聊。屏蔽不会发布任何内容。选择 **Unblock** 可解除屏蔽。屏蔽不会将对方从你们共同加入的群组中移除，也不会删除对方已收到的消息。参阅[隐私控件](/docs/using/privacy/linux)。

## 相关内容

- [你的个人资料](/docs/using/profiles/linux)
- [群组](/docs/using/groups/linux)
- [隐私控制](/docs/using/privacy/linux)
