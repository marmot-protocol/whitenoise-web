# 群组

在 Windows 和 Linux 上的 White Noise 中创建和管理群聊。

文字说明依据 `v2026.11.27-build.2` 版本（参见[兼容性](/docs/compatibility#linux-and-windows)），适用于 Windows 和 Linux。截图取自 Linux 应用的 `v2026.10.6-build.1` 版本，使用模拟的离线数据。跨客户端消息传递及完整恢复尚未验证。

## 创建群组

1. 在 Chats（聊天）中，打开 **New chat**（新聊天），然后选择 **New group**（新建群组）。
2. 输入 **Group name**（群组名称）。
3. 如需设置群组照片，可选择 **Choose image** 或 **Create from emoji**。设置时可选择 **Remove** 清除已选的照片。
4. 在 **Members** 下搜索联系人，或粘贴一个或多个公钥，再选择 **Add**。如果输入的是 Nostr 地址，请选择 **Look up**，并核对找到的人。
5. 如有需要，可以填写 **Description**，并为 **Disappearing messages** 选择计时器。
6. 选择 **Create group**。

输入群组名称并添加至少一位其他成员后，才可选择 **Create group**。群组创建后，可用 **Members** 邀请更多成员。

## 接受邀请

打开待处理的对话，先查看是谁邀请了你，再点击 **Accept**（接受）。要拒绝，请点击 **Decline**（拒绝）并确认。拒绝后，该聊天会从你的列表中移除；以后如果想加入，需要再次获得邀请。

## 打开群组设置或成员列表

点按对话名称、头像或标题栏中的设置控件，即可打开 **Group settings**。点按独立的 **Members** 控件可打开成员列表。Group settings 中的 **Group relays** 会显示群组使用的中继器。

成员可以查看群组名称、描述、照片和阅后即焚计时器。只有管理员能看到用于更改群组详情、管理成员及管理员权限的控件。

<figure><a href="/docs/linux/group-settings.svg"><img src="/docs/linux/group-settings.svg" alt="虚构的橡果探险队的群组设置，显示群组照片、描述和 Rename 控件。" loading="lazy" width="700" height="610" /></a><figcaption class="type-small">较早版本的群组设置，使用虚构的单人群组。未测试邀请是否送达。选择图片可放大。</figcaption></figure>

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

打开 Group settings，点按 **Leave group**。查看 **Leave this group?** 提示，再选择 **Leave** 确认。

> **删除群组前：** 如果群组里只剩你一人，Group settings 会显示 **Delete group**，取代 **Leave group**。删除后，对话及消息会从此设备中移除，且无法撤销。请先导出需要保留的内容。

要删除群组，请选择 **Delete group**，查看 **Delete this group?** 提示，然后选择 **Delete**。

## 保存聊天记录

在 Group settings 中，**Export chat** 提供 **HTML** 和 **Markdown** 两种格式。应用会将已加载的历史记录导出为可以阅读的文件，无法将该文件用作恢复账号的备份。请在[消息](/docs/using/messages/linux#export-a-conversation)中查看导出前的警告和操作步骤。

## 相关内容

- [消息](/docs/using/messages/linux)
- [联系人](/docs/using/contacts/linux)
- [通知](/docs/using/notifications/linux)
