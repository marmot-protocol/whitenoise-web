# 听写文本

要使用听写，请先安装语音服务。

## 设置语音服务

1. 安装 Zapstore 上提供的 [Offline Speech to Text](https://zapstore.dev/apps/naddr1qqtkzurs9ehkvenvd9hx2umsv4jkx6r5da6x27r5qyv8wumn8ghj7un9d3shjtn6v9c8xar0wfjjuer9wcpzpys5pkhzxd9dqp4ger8du6p5f6y43tcnzqktjzmwvahq5vumtay4qvzqqqr7pv8t57pf)。
2. 安装后打开它，按提示完成设置，如有需要，请下载模型。
3. 然后返回 White Noise，打开 **设置 > 语音和语言 > 听写**，并在 **语音识别服务** 下选择一项服务。

可选的服务取决于你的设备上安装了什么。如果找不到任何服务，应用会要求你安装并启用一项服务，然后完成设置。如果已安装 Offline Speech to Text，但尚未设置好，应用会显示**请先打开一次 Offline Speech to Text 完成设置，然后重试。** 键盘可能会在自己的控件中提供语音输入。

## 听写消息

使用 Offline Speech to Text 时，音频在此设备上处理。你设备上的语音服务可能会把音频发送给其提供商，因此在听写私密文字前，请先确认你使用的是哪项服务。

在对话的消息框中点按**听写文本**。如果工具栏没有这个按钮，请在**添加附件**下找。听写会将语音转换为文字，你可以先检查，再选择**粘贴**或**发送**。听写时不会发送录音。如果前一段语音仍在转换，点按**听写下一段**可立即继续录音，前一段文字会排在前面。要发送音频，请按住语音控件，详见[语音消息](/docs/using/media/android#voice-messages)。

## 听写控件

<figure><a href="/docs/android/dictation-settings.svg"><img src="/docs/android/dictation-settings.svg" alt="听写设置，包含“获取 Offline Speech to Text”、“语音识别服务”、“暂停其他音频”、“结束听写”和“打开 Android 设置”。" loading="lazy" width="360" height="570" /></a><figcaption class="type-small">听写设置用于选择语音识别服务、是否暂停其他音频，以及何时结束听写。点选图片可放大。</figcaption></figure>

| 控件 | 作用 |
|---|---|
| 获取 Offline Speech to Text | 打开 Zapstore 页面，页面上的这款应用会在此设备上把语音转成文字。它不在 Google Play 上。如果页面无法打开，应用会提示。 |
| 语音识别服务 | 自动或某个特定服务。Android 所选的语音服务优先。如果没有选择，White Noise 会使用你在此处选择的服务，或者在只有一个引擎时使用该引擎。每个服务都会标注为 **可在 White Noise 内使用**、**打开服务提供商窗口**、**仅限键盘** 或 **应用内支持尚未验证**。选择或取消都不会录音，也不会改动你的草稿。选择后，请再次点按听写以开始。 |
| 暂停其他音频 | 在你听写时暂停音乐和播客，并在之后恢复。White Noise 朗读和语音消息始终会暂停。 |
| 结束听写 | **选择“粘贴”或“发送”时**，或在你从列表中选定的若干秒静音之后。 |
| 结束后 | 在因静音而结束听写时生效。**粘贴到草稿** 让你先查看或编辑文字。**发送消息** 仅在聊天和草稿都没有变化时才会发送。 |
| 打开 Android 设置 | 打开设备的语音输入设置，你可以在其中管理语音服务和键盘语音输入。如果无法打开，应用会提示。 |

这些设置仅适用于此设备。如果发送被阻止，识别出的文字会回到草稿中，因此请在再次发送前先查看。

[Android 设置](/docs/settings/android)
