# Marmot 协议

## 开始使用

White Noise 使用 Marmot 实现端到端加密的群组消息。客户端用 Nostr 公钥标识账号，用消息层安全（MLS）管理群组加密，目前通过 Nostr 中继器传递消息。

规范定义了客户端必须遵循的格式、验证规则和行为。

[在 GitHub 上阅读完整规范](https://github.com/marmot-protocol/marmot/blob/master/README.md)

## 身份

Marmot 使用 Nostr 公钥标识账号。群组还会记录参与其中的设备，这些设备拥有各自用于 MLS 成员身份的独立密钥。

这种区分使协议能够把设备与账号关联起来，同时验证设备在特定群组中的角色。客户端会检查该账号是否已授权这台设备的成员密钥。

[GitHub 上的身份规范](https://github.com/marmot-protocol/marmot/blob/master/foundation/identity.md)

## 群组与加密

消息层安全（MLS）管理群组的加密状态。加入、退出和发送消息都遵循约定的规则，因此成员能够一致地处理各种变更。

Marmot 定义了围绕 MLS 的各个步骤：创建群组、邀请成员、处理收到的消息以及应用成员变更。即使更新以不同的顺序到达，这些规则也有助于不同的客户端对群组状态达成一致。

[GitHub 上的群组流程与加密](https://github.com/marmot-protocol/marmot/blob/master/protocol-core/README.md)

## 消息传递

客户端目前使用 Nostr 中继器来承载加密消息。Marmot 要求传输层支持通过多个端点传递，而不是依赖单一服务器。

传递层定义客户端在哪里发布消息，以及接收者如何获取消息。它承载的是加密数据；群组成员身份和加密由其上层的协议处理。把这些职责分开，就可以在不更改账号身份的情况下定义其他传输方式。

[GitHub 上的消息传输规范](https://github.com/marmot-protocol/marmot/blob/master/transports/README.md)
