# Protocolo Marmot

## Primeiros passos

O White Noise usa o Marmot para mensagens em grupo com criptografia de ponta a ponta. Os clientes identificam contas com chaves públicas Nostr, gerenciam a criptografia do grupo com o Messaging Layer Security (MLS) e, atualmente, entregam as mensagens por relays Nostr.

A especificação define os formatos, as regras de validação e o comportamento que os clientes precisam seguir.

[Leia a especificação completa no GitHub](https://github.com/marmot-protocol/marmot/blob/master/README.md)

## Identidade

O Marmot usa chaves públicas Nostr para identificar contas. Um grupo também registra os dispositivos que participam dele, com chaves separadas para a participação no MLS.

Essa distinção permite que o protocolo associe um dispositivo a uma conta e, ao mesmo tempo, valide o papel dele em um grupo específico. Os clientes verificam se a conta autorizou a chave de participação do dispositivo.

[Especificação de identidade no GitHub](https://github.com/marmot-protocol/marmot/blob/master/foundation/identity.md)

## Grupos e criptografia

O Messaging Layer Security (MLS) gerencia o estado de criptografia do grupo. Entrar, sair e enviar mensagens seguem regras combinadas, para que os membros processem as alterações de forma consistente.

O Marmot define as operações que se apoiam no MLS: criar um grupo, convidar membros, processar as mensagens recebidas e atualizar a composição do grupo. Essas regras ajudam clientes diferentes a concordar sobre o estado do grupo, mesmo quando as atualizações chegam em outra ordem.

[Fluxos de grupo e criptografia no GitHub](https://github.com/marmot-protocol/marmot/blob/master/protocol-core/README.md)

## Entrega de mensagens

Atualmente, os clientes usam relays Nostr para transportar as mensagens criptografadas. O Marmot exige que o transporte permita a entrega por vários endpoints, em vez de depender de um único servidor.

A camada de entrega define onde os clientes publicam as mensagens e como os destinatários as buscam. Ela transporta os dados criptografados; a participação no grupo e a criptografia ficam a cargo da camada superior do protocolo. Manter essas responsabilidades separadas permite definir outros transportes sem alterar as identidades das contas.

[Especificações de transporte de mensagens no GitHub](https://github.com/marmot-protocol/marmot/blob/master/transports/README.md)
