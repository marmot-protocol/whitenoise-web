# 参与贡献

Marmot 的工作分布在多个公开的代码仓库中。选择与你的更改相符的那个，并先阅读它的 README，了解构建和贡献说明。

| 领域 | 代码仓库 |
|---|---|
| 协议规范 | [marmot-protocol/marmot](https://github.com/marmot-protocol/marmot) |
| Rust MDK 与智能体集成 | [marmot-protocol/mdk](https://github.com/marmot-protocol/mdk) |
| TypeScript 库 | [marmot-protocol/marmot-ts](https://github.com/marmot-protocol/marmot-ts) |
| 网站内容 | [marmot-protocol/whitenoise-web](https://github.com/marmot-protocol/whitenoise-web) |

如果你在使用应用时遇到问题，请先看[报告问题](/docs/troubleshooting/report-problem)。

## 分享任何内容之前

议题（issue）是公开的。发布前请删去这些细节：

- 私钥和令牌
- 对方的公钥
- 群组和消息标识符，以及消息文本
- 显示他人会话的截图

如果你认为自己发现了安全漏洞，请先在代码仓库中查找安全政策，再发布任何细节。

## 写出有用的报告

1. 写明代码仓库，并给出完整的提交 SHA。
2. 附上你的工具链版本和操作系统，以及你运行的确切命令及其完整输出。
3. 说明你预期的结果，然后说明实际发生了什么。
4. 注明任何外部影响，例如可能已经发出的消息。

## 更改代码或文档

- 让每次更改只专注于一个问题。
- 只报告你亲眼看到的结果。将只覆盖特定范围的测试明确标注出来，并与完整测试套件或设备上的结果分开列出。
- 在文档中，为每个说法链接到公开来源，并说明哪些仍未测试。

## 预期结果

维护者仅凭你报告中的公开信息就能复现该问题。
