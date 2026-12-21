# 翻译消息

翻译由 **Offline Translator** 负责，这是一款在你的设备上运行翻译的独立应用。White Noise 会把消息文本交给该应用，语言包则在该应用中管理。

> **隐私：** Offline Translator 可能会把消息文本和译文写入 Android 系统日志。White Noise 无法保证由另一款应用处理的文本的安全。

## 设置 Offline Translator

White Noise 只支持由原开发者签名的 Offline Translator 0.8.3 或更高版本。它会拒绝由其他人签名的版本，也不会将文本发给该版本。

1. 打开**设置 > 语音和语言 > 翻译**，然后点按**安装 Offline Translator**。在大多数手机上，这会在 Zapstore 中打开 Offline Translator，或在浏览器中打开其 Zapstore 页面。在其他设备上，这会打开发行者的 GitHub 发布页面 [Offline Translator 0.8.7](https://github.com/DavidVentura/offline-translator/releases/tag/v0.8.7)。
2. 打开 Offline Translator 并安装你需要的语言包。你要翻译的源语言和目标语言都需要各装一个语言包。
3. 返回 White Noise。长按一条文本消息，然后点按 **翻译**。

首次翻译时，应用会显示隐私说明。点按**接受**继续。引擎会检测消息的语言，并翻译成该聊天的目标语言。超过 16,384 个字符的消息无法翻译。

译文准备好后，消息旁的按钮可以在译文和原文之间切换。当应用显示 **正在设备上翻译…** 时，它会显示一个进度环。消息控件请参阅[翻译消息](/docs/using/messages/android#translate-a-message)。

### 发送前翻译

将**翻译**快捷方式添加到输入框，或在输入框中开启**翻译**，即可翻译你自己的文字。首次使用时会显示同样的隐私说明。输入框会显示**译文显示在这里**和**将发送**，发送的内容是译文。译文缺失、尚未完成或已过期时，无法发送。发出文字的目标语言按聊天分别保存。如果在开启**翻译**后进行听写，听写内容会在结束后翻译。如果应用无法检测语言，会请你再输入一些内容。

### 疑难解答

- **请安装 Offline Translator 以在此设备上翻译。** 请按上述步骤安装。
- **此引擎未经验证或不受支持。未发送任何文本。** 请按上述步骤安装原开发者发布的 Offline Translator。
- **不支持此版本的 Offline Translator。请更新后重试。** 请将 Offline Translator 更新到 0.8.3 或更高版本。
- **无法连接 Offline Translator。请先打开一次，然后重试。** 打开 Offline Translator，再回来重试。
- **Offline Translator 已停止或耗时过长。请重试。** 请重试。长消息需要较长时间翻译。
- **请选择源语言并重试。** 应用无法检测语言。请在引擎中选择语言，然后重试。
- **请在引擎中安装源语言包。** 打开 Offline Translator，安装该语言的语言包，然后重试。
- **此语言需要更新版本的 Offline Translator。请更新翻译引擎后重试。** 更新 Offline Translator 后重试。
- **翻译失败。请检查引擎中的语言包后重试。** 打开 Offline Translator，检查你需要的语言包是否已安装。
- **翻译不可用。点击翻译以重试。** 再次点按 **翻译**。
- **没有应用能打开 Offline Translator 或其下载页面。请安装网页浏览器后重试。** 安装浏览器后再试。
- **已保存的目标语言在 Offline Translator 中不可用。请选择其他语言。** 请选择其他**目标语言**。

## 全局设置

<figure><a href="/docs/android/translation-settings.svg"><img src="/docs/android/translation-settings.svg" alt="翻译设置，包含 Offline Translator 说明、已关闭的“自动翻译消息”、“目标语言”和“从 GitHub 安装”。" loading="lazy" width="360" height="440" /></a><figcaption class="type-small">图示为 2026.11.17 版本（当时的安装按钮文字为“从 GitHub 安装”；2026.12.18 版本改为“安装 Offline Translator”）。点选图片可放大。</figcaption></figure>

打开**设置 > 语音和语言 > 翻译**。界面会再次显示上面的隐私警告。这些设置适用于此设备。你可以在**设置 > 个人资料 > 聊天默认设置**中为各个人资料另行设置，也可以在各聊天的**聊天设置**中分别设置。

| 控件 | 作用 |
|---|---|
| 自动翻译消息 | 为没有单独设置的所有聊天开启或关闭自动翻译。默认关闭。 |
| 目标语言 | 消息要翻译成的语言。如果 Offline Translator 支持你的设备语言，就默认使用该语言，否则默认使用英语。在列表中选择语言后，仍需在 Offline Translator 中安装该语言包。 |
| 打开 Offline Translator | 打开 Offline Translator，以安装和管理语言包。如果尚未安装，会显示**安装 Offline Translator**。 |

无论此设置如何，消息的 **翻译** 始终可用。自动翻译只会在聊天的实际设置为开启时运行。

## 单个聊天

打开聊天详情，再打开**聊天设置**，点按**自动翻译消息**或**目标语言**为此聊天设置。选择会按个人资料分别保存，并立即生效。

- **默认**遵循此个人资料的**聊天默认设置**，后者会沿用设备设置。将使用的值显示在旁边。
- 选择**开**、**关**或某种语言，只影响此聊天。
- 这些选项下面是**打开 Offline Translator**。如果尚未安装，则显示**安装 Offline Translator**。

更改模式不会改变目标语言。这些设置只保存你的选择，不包含消息文本或译文。

[Android 设置](/docs/settings/android)
