# 发送消息

你和你的朋友都需要设置并连接 White Noise 或其他兼容的 Marmot 客户端。Nostr 公钥（以 `npub` 开头的地址）用于识别对方。对方的应用还需要发布邀请密钥，才能让你发起聊天。如果发布失败，请参阅[邀请问题](/docs/troubleshooting/invitations)。

本指南依据[已审阅的 macOS 源代码](/docs/compatibility#macos)。

## 开始聊天

1. 选择 **文件 > 新聊天…**，或按 Command-N。也可以点击聊天列表上方的 **新聊天** 按钮。
2. 在 **名称或 npub** 中输入名称，或粘贴 Nostr 地址（例如 name@example.com）、npub 或个人资料链接。
3. 选择你的朋友。你关注的人会出现在 **联系人** 下，White Noise 找到的其他人会出现在 **用户** 下。

White Noise 查找你的朋友时，面板会显示 **正在搜索你的网络...**。如果显示 **无匹配项**，请与对方核对地址。如果显示 **搜索无法完成。**，请检查连接并点击 **重试**。

如果你们已有聊天，White Noise 会显示带有对方姓名的 **与[姓名]的对话**。选择一个对话继续，或点击 **开始新的对话**。

<figure><a href="/docs/macos/new-chat.svg"><img src="/docs/macos/new-chat.svg" alt="macOS 版 White Noise 中的“新聊天”搜索面板，显示一个合成个人资料的联系人查找结果。" loading="lazy" width="1040" height="700" /></a><figcaption class="type-small">在“新聊天”中粘贴 npub 或输入名称来查找联系人。点选图片可放大。</figcaption></figure>

## 发送第一条消息

1. 在对话底部的 **输入消息** 输入框中输入内容。
2. 按 Return 发送。若想换行，请按 Shift-Return。

**预期结果：** 文字会出现在聊天中。状态仅表示这台 Mac 上的进度。收件人可能仍处于离线状态，或还没有读到消息。

<figure><a href="/docs/macos/conversation.svg"><img src="/docs/macos/conversation.svg" alt="macOS 版 White Noise 界面，显示一个包含虚构消息的合成群组对话和消息输入栏。" loading="lazy" width="1040" height="700" /></a><figcaption class="type-small">显示已发送消息和消息输入栏的合成群组对话。点选图片可放大。</figcaption></figure>

如果消息显示 **未交付**，请点击 **重试**。如果多次发送失败，请参阅[消息送达问题](/docs/troubleshooting/delivery)。

如果对话显示 **你已屏蔽此用户**，取消屏蔽前无法向对方发送消息。请参阅[联系人](/docs/using/contacts/macos#block-someone)。

## 邀请新联系人

如果你选择的人还不在用 White Noise，界面会显示提示并提供 **邀请**。点击按钮后，选择如何分享下载应用的邀请。

## 接受或拒绝邀请

收到邀请时，聊天会出现在列表中并标为 **邀请待处理**，看到对话中的 **有人 邀请你加入安全聊天。** 提示后，点击 **接受** 加入，或点击 **拒绝** 拒绝。拒绝后，聊天会从列表中移除。如果只想查看邀请，请在聊天列表筛选器中选择 **邀请**。

如需帮助，请参阅[邀请问题](/docs/troubleshooting/invitations)。
