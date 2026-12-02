# 用 Marmot 构建

## 开始使用

Marmot 是协议。你的起点是一个 Marmot 库，而你的应用负责提供账号、会话和消息的界面。

Marmot 开发工具包（MDK）是 White Noise 使用的 Rust 库。Marmot 的大部分研究和开发工作都投入在 MDK 上。

Marmot 库也有其他语言的版本：

- TypeScript：[marmot-ts](https://github.com/marmot-protocol/marmot-ts)
- Kotlin：[marmot-kmp](https://github.com/vitorpamplona/marmot-kmp)，从 Amethyst 中提取
- C#：[Scramble.Marmot](https://github.com/DavidGershony/Scramble/tree/master/src/Scramble.Marmot.Engine)，Scramble 背后的引擎
- Odin：[mdk-odin](https://gitworkshop.dev/cyberguy.fyi/relay.ngit.dev/mdk-odin)
- Common Lisp：[cl-marmot](https://github.com/modus-lisp/cl-marmot)

下面列出的代码库包含可供你学习的库和现有应用。

## 选择 Marmot

Marmot 适合这样的应用：人或智能体在端到端加密的群组中交流，用 Nostr 密钥标识自己，并通过任何人都能运行的网络中继器交换消息。

你能得到：

- 一个 Rust 引擎，White Noise 在 Android 和 iOS 上使用它，并提供 Swift 和 Kotlin 绑定（MarmotKit）以及 C 接口。
- 基于消息层安全（MLS）的群组加密，包括添加和移除成员。
- 由 Nostr 密钥提供的账号身份，无需手机号或电子邮件地址。
- MIT 许可的源代码。

你的应用需要负责：

- 妥善保管每个账号的私钥和本地数据库。丢失其中任何一个，都可能意味着丢失账号，或丢失该设备上的会话历史。
- 选择网络中继器。每位参与者都需要能连上其他人发布邀请和消息的网络中继器。
- 告诉用户网络中继器能看到什么：加密的消息、时间和连接信息。

如果你需要服务器读取、搜索或审核消息内容，或需要通过手机号发现联系人，其他方案可能更合适。

如果你的应用已有私信功能，试点期间请保留该流程，并同时测试 Marmot 的群组功能。

[构建一个两人聊天](/docs/build/first-chat)，看看一个账号如何通过临时的本地 Nostr 中继器接受邀请并收到加密消息。该教程还会检查重启后群组和消息是否仍然存在。

## MDK

Marmot 开发工具包是一个用于构建消息客户端的 Rust 工作区。它包含应用运行时、账号和群组管理、加密存储以及网络传输。

对于应用，从 `marmot-app` 开始。语言绑定通过 `marmot-uniffi` 提供。需要更多控制时，可以使用更底层的库。

要探索这个工作区，请安装其工具链文件中指定的 Rust 版本，然后运行：

```sh
git clone https://github.com/marmot-protocol/mdk.git
cd mdk
cargo test -p cgka-engine
```

[GitHub 上的完整 MDK 文档](https://github.com/marmot-protocol/mdk/blob/master/README.md)

## TypeScript

marmot-ts 为 TypeScript 项目提供客户端、群组、存储和网络接口。

```sh
npm install @internet-privacy/marmot-ts
```

该库处于 alpha 阶段；其维护者建议不要用于生产环境。

[GitHub 上的完整 TypeScript 文档](https://github.com/marmot-protocol/marmot-ts/blob/master/README.md)

## 客户端流程

一个基本的消息客户端需要：

1. 创建或加载账号身份。
2. 发布他人邀请该账号所需的密钥材料。
3. 创建群组或接受邀请。
4. 通过群组发送和接收加密消息。
5. 保存本地状态，让会话在重启后可以继续。

使用 MDK 的群组和消息操作来实现这个流程。

## 协议基础

Marmot 使用 Nostr 公钥作为账号身份，并使用消息层安全（MLS）管理群组内的加密。客户端通常通过 Nostr 中继器传递加密消息。

兼容的客户端必须在如何处理身份、邀请和群组变更上保持一致。规范定义了这些规则；MDK 为你的应用实现它们。

[GitHub 上的完整协议规范](https://github.com/marmot-protocol/marmot/blob/master/README.md)
