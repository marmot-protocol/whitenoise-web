# 群组

在 White Noise for Linux 中创建群组、查看邀请和管理成员。

文字内容依据[已审阅的 Linux 源码](/docs/compatibility#linux)。截图显示的是 `v2026.10.6-build.1` 和模拟的离线数据。控件可能有所不同；跨客户端消息收发和完整恢复尚未验证。

## 创建群组

1. 在 Chats（聊天）中，打开 **New chat**（新聊天），然后选择 **New group**（新建群组）。
2. 输入 **Group name**（群组名称）。
3. 如有需要，可点击 **Choose image**（选择图片）或 **Create from emoji**（用表情创建）来设置群组照片。**Remove**（移除）会清除你在设置过程中选择的照片。
4. 在 **First member**（第一位成员）下，搜索你的联系人并选择一人，或粘贴一个 Nostr 地址。
5. 如果地址旁出现 **Look up**（查找），请先完成查找，然后点击 **Create group**（创建群组）。

在 Linux 版，必须先选一位其他成员，才能通过这个流程创建群组。创建之后，可以使用 Members（成员）邀请更多人。

## 接受邀请

打开待处理的对话，先查看是谁邀请了你，再点击 **Accept**（接受）。要拒绝，请点击 **Decline**（拒绝）并确认。拒绝后，该聊天会从你的列表中移除；以后如果想加入，需要再次获得邀请。

## 打开群组设置或成员列表

点击对话名称或头像，或点击标题栏的 **Settings**（设置）控件，即可打开 **Group settings**（群组设置）。单独的 **Members** 控件会打开成员列表。

成员可以查看群组的名称、描述、照片和阅后即焚计时。只有管理员才能看到用于更改群组详情、邀请他人和管理管理员权限的控件。

<figure><a href="/docs/linux/group-settings.svg"><img src="/docs/linux/group-settings.svg" alt="虚构的 Acorn expedition 群组的群组设置，显示其照片、描述和 Rename 控件。" loading="lazy" width="700" height="610" /></a><figcaption class="type-small">打开 Group settings 可编辑你管理的群组。截图使用的是一个虚构的单人群组；邀请的送达未经测试。点击图片可放大。</figcaption></figure>

## 编辑群组详情

作为管理员，打开 Group settings（群组设置）：

- 输入新的 **Group name**（群组名称），然后点击 **Rename**（重命名）。
- 点击描述旁边的 **Edit**（编辑），修改后点击 **Save**（保存）。**Cancel**（取消）会保留当前描述。
- 点击 **Change photo**（更改照片），然后选择 **From file**（从文件）或 **From emoji**（从表情）。

这些更改会与群组共享。如果照片无法解码，请尝试 PNG 或 JPEG 格式。

**Search images**（搜索图片）是另一种设置照片的方式。使用网络图片搜索会联系外部搜索服务和图片托管方；如果不想发出这些请求，请使用本地文件。

## 邀请和管理成员

1. 打开 **Members**（成员）。
2. 作为管理员，在 **Add member**（添加成员）下输入 `npub`、十六进制公钥、`name@domain` 或 `.bit` 地址。
3. 在需要时使用 **Look up**（查找），然后点击 **Invite**（邀请）。

对于已有成员，打开其 **...** 菜单。管理员可以选择 **Promote**（提升）、**Demote**（降级）或 **Remove**（移除），然后查看确认提示。提升会让此人获得添加和移除成员以及更改群组详情的权限。降级会让此人作为普通成员留在群组中。

> 移除成员会切断他们对新群组消息的访问。它无法删除他们已经保存的消息、文件、导出内容或截图。

在你自己的管理员行上，**Step down**（卸任）会取消你的管理员权限，但你仍留在群组中。之后需要由另一名管理员把这些权限授予你。

成员无需管理员权限，即可对其他人所在的行使用 **Nickname**（昵称）。输入昵称并按 Enter 键。这只会更改本地标签，不会更改此人的公开名称或群组成员资格。

## 设置阅后即焚消息

> 更改计时会同时影响聊天中已有的消息和新消息。它对所有人生效。计时无法删除别人已保存、导出、转发或截取的副本。

作为管理员，打开 Group settings，在 **Disappearing messages**（阅后即焚消息）下选择 **Off**（关）、**1h**、**1d**、**1w** 或 **4w**。查看提示后点击 **Change timer**（更改计时）使其生效。非管理员只能看到当前计时，没有更改的控件。

## 静音、归档或退出

要让某个对话静音，请在聊天列表中右键点击其所在行，然后选择 **Mute**（静音）。**Unmute**（取消静音）会重新开启提醒。这与全局的[通知设置](/docs/using/notifications/linux)是分开的。

同一菜单中的 **Archive**（归档）会把对话从主聊天列表中隐藏，但不会退出该对话。搜索所有聊天时，仍可找到已归档聊天中保存在本地的消息。

> 退出后你将不再收到新消息。要重新加入，需要新的邀请。如果需要由其他人管理群组，请在退出或卸任之前先提升对方为管理员。

打开 Group settings，点击 **Leave group**（退出群组），并确认 **Leave**（退出）。

## 保存聊天记录

Group settings 中包含 **Export chat**（导出聊天），提供 **HTML** 和 **Markdown** 两个选项。它们会根据已加载的聊天窗口生成可阅读的文件，而不是可恢复的账号备份。请阅读[消息](/docs/using/messages/linux#export-a-conversation)中的导出警告和步骤。

## 相关内容

- [消息](/docs/using/messages/linux)
- [联系人](/docs/using/contacts/linux)
- [通知](/docs/using/notifications/linux)
