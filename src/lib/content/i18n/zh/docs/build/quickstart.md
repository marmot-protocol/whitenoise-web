# 构建快速入门

本快速入门让你获得一份固定版本的 Marmot Development Kit（MDK），并在本地运行一小组测试。在你开始开发客户端之前，它可以确认你的工具链能够构建并测试引擎的一部分。

## 前提条件

- git
- Rust 1.97.1，即固定提交中工具链文件设定的版本

## 步骤

1. 克隆 MDK 并检出固定的提交：

```sh
git clone https://github.com/marmot-protocol/mdk.git
cd mdk
git checkout d20329e9ac6337294a9b4414a55f97bc76b6581d
```

2. 运行指定的存储测试：

```sh
cargo test --locked -p cgka-engine --lib message_processor::store::tests
```

`--locked` 标志让 Cargo 使用已提交的锁文件中的依赖版本。

## 预期结果

在这个提交上，该命令运行了 3 个测试，0 个失败。该结果仅涵盖一小组引擎存储测试，无法验证完整测试套件、网络消息传递或任何设备。

## 如果失败

1. 运行 `git rev-parse HEAD`，检查它输出的是否是上面显示的完整提交。
2. 运行 `rustc --version`，并把结果与 1.97.1 比较。
3. 原样保存完整的命令输出。
4. 在 MDK 代码仓库中提交一个议题（issue）。附上提交、你的 Rust 版本、你的操作系统和输出。“参与贡献”页面列出了发布前应删去的内容。

## 后续步骤

对于应用，从 `marmot-app` 开始。语言绑定在 `marmot-uniffi` 中。阅读“构建”页面上的客户端流程，然后按照“构建一个两人聊天”发送第一条加密消息。
