# 备份并恢复你的账号

清除账号、删除保险库、卸载 White Noise 或换电脑前，请先备份每个身份。保险库密码、导出的身份和设置备份各自保护不同的数据。

文字说明依据 `v2026.11.27-build.2` 版本（参见[兼容性](/docs/compatibility#linux-and-windows)），适用于 Windows 和 Linux。截图取自 Linux 应用的 `v2026.10.6-build.1` 版本，使用模拟的离线数据。跨客户端消息传递及完整恢复尚未验证。

## 了解每种备份涵盖什么

### 本地身份导出

用本地账号的 nsec 私钥或导出的加密 `ncryptsec`，可用同一个 Nostr 身份登录。它无法恢复此设备的消息历史记录、MLS 群组状态、待发送消息或媒体缓存。

### 远程签名器备份

远程签名器自身的备份会按其恢复流程，保护由该签名器管理的身份。它不会恢复 White Noise 在设备本地的对话状态。

<a id="storage-settings-backup"></a>

### 设置备份

`.wnbk` 设置备份包括以下内容。

- 设置和草稿。
- 私人昵称和屏蔽状态。
- 隐藏消息的 ID。
- 自定义表情符号和用户主题。

它无法恢复账号私钥、MLS 状态、消息历史记录、离线发送队列、私有的联系人备注和照片，以及与保险库绑定的媒体、贴纸和 GIF。仅保存 `.wnbk` 文件后，请勿删除原先安装的应用。

### 保险库密码

你的保险库密码用于解锁此设备的加密保险库。没有保险库及其相关应用数据，它无法提供恢复。

密钥可以恢复你的身份，无法恢复对话。请保留旧设备和应用数据，直到你确认哪些内容已恢复。这些指南不提供已经验证的完整状态迁移或跨平台对话恢复方法。如果本地群组状态丢失，请群组管理员重新邀请你。原有聊天记录不会因此恢复。

## 在 Windows 上卸载或重新安装前

> **在 Windows 上卸载或重新运行安装程序前：** 两种操作都会删除这台电脑上的设备保险库、本地账号密钥、聊天和设置。Windows 将安装程序文件夹 `%LOCALAPPDATA%\WhiteNoise` 和数据文件夹 `%LOCALAPPDATA%\whitenoise` 视为同一个文件夹，两种操作都会清空它。之前用过便携版 zip 也一样。请先导出每个本地账号的身份，如有需要，也可备份设置，然后将备份保存在其他文件夹中。

在 Windows 上，请使用 White Noise 内置的更新程序，方法见[更新 White Noise](/docs/get-started/install/linux#keep-white-noise-up-to-date)。请勿通过重新运行安装程序更新。

## 导出本地身份

> **导出之前：** 任何拿到你的 nsec 的人都可以冒充你。任何拿到加密密钥导出文件及其密码的人同样可以。请使用可信的存储，并把密码与导出文件分开保存。

1. 切换到你要备份的账号。
2. 打开 **Settings > Account & devices**。
3. 在 **Device vault** 下找到 **Export encrypted key (ncryptsec)**，然后选择 **Export**。
4. 在 **Back up your key** 中，分别在 **PASSWORD** 和 **CONFIRM PASSWORD** 输入此导出文件专用的密码。它可以与设备保险库的密码不同。
5. 选择 **Export key**（导出密钥）。
6. 使用 **Save file**（保存文件）或 **Copy**（复制）来保存得到的加密密钥，然后用 **Done**（完成）关闭对话框。

请确认你选择的保存位置保存了完整的内容。对每个本地账号都要重复这一操作；导出当前账号并不会备份其他账号。

在 **Security actions** 下，**Reveal secret key (nsec)** 会先提供 **Reveal**，然后是 **Confirm reveal**，之后会出现 **Show/Hide** 和 **Copy**。只有在需要原始私钥时才使用这项操作，并直接将私钥保存到可信的密码管理器中。请勿截图、用聊天消息发送私钥或使用在线密钥转换工具。

<figure><a href="/docs/linux/security.svg"><img src="/docs/linux/security.svg" alt="较早版本的控件，包括修改保险库密码、导出加密密钥和显示私钥，界面中没有显示私钥。" loading="lazy" width="1036" height="457" /></a><figcaption class="type-small">较早版本的密钥控件。当前版本可在 Settings &gt; Account &amp; devices 下找到这些控件（已更名为 Reveal secret key (nsec)）。图中没有显示私钥。选择图片可放大。</figcaption></figure>

### 导入加密的身份导出文件

**Import a secret key (nsec)** 登录表单没有用于解密 NIP-49 `ncryptsec` 导出文件的密码栏。**Import settings backup** 只接受 `.wnbk` 设置备份，不能导入加密的身份密钥。

删除原账号或应用数据前，请找一种可信的本地方法来解密 NIP-49 导出文件，并确认可以恢复正确的 nsec。确认恢复成功前请保留原有安装，切勿将密钥和密码上传到网站。

要使用恢复出的 nsec 登录，请按照[安装并设置 White Noise](/docs/get-started/install/linux)操作。这是登录到该身份，而不是恢复旧消息数据库的副本。

### 远程签名器账号

White Noise 无法显示或导出远程签名器的身份私钥。请在签名器中备份。请保留它的恢复说明，需要时用 **Connect with a bunker link** 或 **Pair with a remote signer** 重新连接。设置备份无法代替签名器备份，重新连接签名器也无法恢复消息历史记录。

## 关联另一台设备

请保留原电脑和身份备份，直到新电脑显示你需要的聊天。本指南尚未测试关联设备。部分聊天需要管理员允许关联设备，较早的消息可能需要一段时间才会出现。

1. 在两台电脑上登录同一账号。在新电脑上打开 **Settings > Account & devices > Linked devices**，选择 **Link to another device**，然后选择 **Start linking**。
2. 在有聊天记录的电脑上，打开 **Your devices** 上方的请求。如果还没出现，请选择 **Add a new device**，然后选择 **Check now**。
3. 比对两台电脑上编号的七个表情符号。只有所有表情符号及排列顺序都一致时，才选择 **They match**。
4. 在有聊天记录的电脑上，**Add to all chats** 和 **Bring chat history** 默认开启。批准关联请求前，请检查这两个选项。然后在新电脑上选择 **Open chats**，查看哪些聊天已可使用。

## 创建设置备份

1. 打开 **Settings > Privacy & storage**。
2. 在 **Encrypted backups** 下找到 **Back up local data**，选择 **Create backup...**。
3. 为备份选择一个密码，再输入一次，然后选择 **Create backup**。
4. 完成保存对话框。默认文件名是 `whitenoise-backup.wnbk`。

文件写入后，应用会报告 **Backup created.**（备份已创建），并更新 **Last backup**（上次备份）。取消保存并不算已保存备份。请记住这个密码：除非你特意使用了相同的值，否则保险库密码和身份密钥密码都无法打开该文件。

## 导入设置备份

> **导入前：** 备份会替换此设备上的设置、草稿、自定义表情符号和主题。请先保存目标安装中仍需要的内容。备份不会合并账号，也不会恢复密钥和对话。

1. 打开 **Settings > Privacy & storage**。
2. 在 **Import a backup** 下选择 **Import...**，再选择 **Confirm import**。
3. 选择 `.wnbk` 文件。
4. 输入创建该文件时选择的密码，然后选择 **Import backup**。
5. 阅读 **Backup imported: … files restored.**（备份已导入：已恢复……个文件），并检查你需要的设置。

账号界面也提供同样格式的 **Import settings backup**。如果无法打开文件，请检查文件和密码是否正确。导入成功时会显示文件数量，并不能用来确认所需的每项设置均已恢复。

## 密码丢失、退出登录和移除账号

如果知道当前的保险库密码，可在 **Settings > Account & devices > Device vault** 下更改。选择 **Change vault password** 旁的 **Change...**，输入当前密码、新密码，再确认新密码，然后选择 **Change password**。这不会更改先前导出的密钥或 `.wnbk` 文件的密码。

> **退出登录前：** 退出后，此账号的私有联系人备注和照片会从此设备删除。

在个人资料中选择 **Sign out** 会将此账号的密钥和聊天保留在设备保险库中，因此再次登录时无需输入私钥。如果使用远程签名器，重新登录时需要再次连接签名器。

> **清除账号前：** 在个人资料中选择 **Sign out and wipe** 会删除此设备上该账号的密钥和聊天，且无法撤销。如果没有已关联的设备，此设备会先尝试退出聊天。已关联的设备会保留各自的聊天。请先备份身份，密钥备份无法恢复此设备上的对话。

清除时会询问 **Sign out and wipe your profile?**，请选择 **Sign out and wipe** 确认。如果希望在此设备上保留该账号的聊天，请选择 **Sign out**。

> **删除保险库前：** 在密码界面删除保险库是会删除数据的重置，而不是找回密码。它会删除此电脑的保险库中的所有账号、账号访问权限、待发送消息、缓存媒体和已保存的贴纸与 GIF。`.wnbk` 备份无法恢复这些内容。其他设备、公开个人资料和群组成员资格不会受影响。

如果忘记密码，**Forgot password?** 会说明可用选项。**Review local data deletion** 会列出删除保险库时移除的内容。**Keep vault** 会保留保险库，**Delete vault** 则会删除它。请勿为了排查密码错误而删除保险库。重置前，请先保留现有的应用数据，并检查单独保存的身份或签名器备份。请参阅[账号访问问题](/docs/troubleshooting/access)，了解如何说明遇到的问题。
